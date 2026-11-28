"""Opt-in Vice Fits community. Public posts are moderated before publication."""
import base64
import hashlib
import hmac
import io
import os
import re
import secrets
from datetime import datetime, timedelta, timezone
from typing import Literal

import bcrypt
from fastapi import APIRouter, Header, HTTPException, Query, Request, Response
from PIL import Image, ImageOps, UnidentifiedImageError
from pydantic import BaseModel, ConfigDict, Field, field_validator
from pymongo import ASCENDING, DESCENDING, ReturnDocument
from pymongo.errors import DuplicateKeyError

ID = re.compile(r"^[A-Za-z0-9_-]{1,180}$")
HANDLE = re.compile(r"^[a-zA-Z0-9_]{3,24}$")
Image.MAX_IMAGE_PIXELS = 12_000_000

def now():
    return datetime.now(timezone.utc)

def digest(value):
    return hashlib.sha256(value.encode()).hexdigest()

class Account(BaseModel):
    model_config = ConfigDict(extra="forbid")
    handle: str = Field(min_length=3, max_length=24)
    password: str = Field(min_length=12, max_length=64)

    @field_validator("handle")
    @classmethod
    def handle_format(cls, value):
        if not HANDLE.fullmatch(value):
            raise ValueError("Use letters, numbers or underscores.")
        return value

    @field_validator("password")
    @classmethod
    def password_bytes(cls, value):
        if len(value.encode()) > 72:
            raise ValueError("Password exceeds 72 UTF-8 bytes.")
        return value

class Look(BaseModel):
    model_config = ConfigDict(extra="forbid")
    name: str = Field(min_length=1, max_length=80)
    character: Literal["Jason", "Lucia", "Unspecified"]
    ids: list[str] = Field(min_length=1, max_length=30)
    screenshot: str | None = Field(default=None, max_length=1_600_000)

    @field_validator("name")
    @classmethod
    def clean_name(cls, value):
        value = value.strip()
        if not value or any(ord(c) < 32 for c in value):
            raise ValueError("Invalid title.")
        return value

    @field_validator("ids")
    @classmethod
    def clean_ids(cls, values):
        if any(not ID.fullmatch(v) for v in values) or len(set(values)) != len(values):
            raise ValueError("Use distinct catalog IDs.")
        return values

class Moderation(BaseModel):
    status: Literal["approved", "rejected"]

class Report(BaseModel):
    reason: Literal["inappropriate", "copyright", "spam", "incorrect"]

def clean_image(encoded):
    if not encoded:
        return None
    try:
        raw = base64.b64decode(encoded, validate=True)
        if len(raw) > 1_200_000:
            raise ValueError("Image too large")
        with Image.open(io.BytesIO(raw)) as im:
            if im.format not in {"JPEG", "PNG", "WEBP"} or getattr(im, "n_frames", 1) != 1:
                raise ValueError("Unsupported image")
            im = ImageOps.exif_transpose(im).convert("RGB")
            im.thumbnail((1200, 1200))
            output = io.BytesIO()
            im.save(output, format="JPEG", quality=78, optimize=True)
            data = output.getvalue()
            if len(data) > 700_000:
                raise ValueError("Image too large")
            return data
    except (ValueError, OSError, UnidentifiedImageError, Image.DecompressionBombError):
        raise HTTPException(422, "Invalid screenshot. Use a JPEG, PNG or WebP under 1.2 MB.")

async def initialize(db):
    await db.fits_users.create_index("handle_key", unique=True)
    await db.fits_sessions.create_index("expires", expireAfterSeconds=0)
    await db.fits_posts.create_index([("status", ASCENDING), ("created", DESCENDING)])
    await db.fits_posts.create_index([("author", ASCENDING), ("created", DESCENDING)])
    await db.fits_posts.create_index([("author", ASCENDING), ("fingerprint", ASCENDING)], unique=True)
    await db.fits_votes.create_index([("post", ASCENDING), ("user", ASCENDING)], unique=True)
    await db.fits_reports.create_index([("post", ASCENDING), ("user", ASCENDING)], unique=True)
    await db.fits_rate.create_index("expires", expireAfterSeconds=0)

def create_router(db):
    router = APIRouter(prefix="/api/fits", tags=["Vice Fits"])

    async def throttle(key, limit, seconds):
        bucket = int(now().timestamp()) // seconds
        record = await db.fits_rate.find_one_and_update(
            {"_id": digest(f"{key}:{bucket}")},
            {"$inc": {"count": 1}, "$setOnInsert": {"expires": now() + timedelta(seconds=seconds*2)}},
            upsert=True, return_document=ReturnDocument.AFTER,
        )
        if record["count"] > limit:
            raise HTTPException(429, "Too many requests. Try again later.")

    async def user(auth):
        if not auth or not auth.startswith("Bearer ") or len(auth) > 160:
            raise HTTPException(401, "Sign in first.")
        session = await db.fits_sessions.find_one({"_id": digest(auth[7:]), "expires": {"$gt": now()}})
        if not session:
            raise HTTPException(401, "Session expired. Sign in again.")
        account = await db.fits_users.find_one({"_id": session["user"]})
        if not account:
            raise HTTPException(401, "Account unavailable.")
        return account

    async def session(account):
        token = secrets.token_urlsafe(32)
        await db.fits_sessions.insert_one({"_id": digest(token), "user": account["_id"], "expires": now()+timedelta(days=7)})
        return {"token": token, "handle": account["handle"]}

    def admin(value):
        secret = os.getenv("VICE_FITS_ADMIN_TOKEN", "")
        if len(secret) < 32 or not value or not hmac.compare_digest(secret, value):
            raise HTTPException(403, "Moderator access required.")

    @router.get("/health")
    async def health():
        await db.command("ping")
        return {"ready": True, "moderated": True}

    @router.post("/register", status_code=201)
    async def register(data: Account, request: Request):
        await throttle("register:"+str(request.client.host), 5, 3600)
        account = {"_id": secrets.token_hex(16), "handle": data.handle, "handle_key": data.handle.lower(),
                   "password": bcrypt.hashpw(data.password.encode(), bcrypt.gensalt()).decode()}
        try:
            await db.fits_users.insert_one(account)
        except DuplicateKeyError:
            raise HTTPException(409, "Handle already registered.")
        return await session(account)

    @router.post("/login")
    async def login(data: Account, request: Request):
        await throttle("login:"+str(request.client.host), 20, 900)
        account = await db.fits_users.find_one({"handle_key": data.handle.lower()})
        if not account or not bcrypt.checkpw(data.password.encode(), account["password"].encode()):
            raise HTTPException(401, "Invalid credentials.")
        return await session(account)

    @router.post("/logout")
    async def logout(authorization: str | None = Header(default=None)):
        await user(authorization)
        await db.fits_sessions.delete_one({"_id": digest(authorization[7:])})
        return {"ok": True}

    @router.post("/looks", status_code=201)
    async def publish(data: Look, authorization: str | None = Header(default=None)):
        account = await user(authorization)
        await throttle("publish:"+account["_id"], 5, 3600)
        image = clean_image(data.screenshot)
        doc = {"_id": secrets.token_hex(16), "author": account["_id"], "handle": account["handle"],
               "name": data.name, "character": data.character, "ids": data.ids,
               "fingerprint": digest(data.character+":"+":".join(sorted(data.ids))),
               "image": image, "has_image": bool(image), "created": now(), "status": "pending"}
        try:
            await db.fits_posts.insert_one(doc)
        except DuplicateKeyError:
            raise HTTPException(409, "You already submitted this combination.")
        return {"id": doc["_id"], "status": "pending"}

    @router.get("/looks")
    async def gallery(sort: Literal["new", "top"] = "new", offset: int = Query(0, ge=0, le=5000)):
        pipeline = [
            {"$match": {"status": "approved"}},
            {"$project": {"image": 0, "fingerprint": 0, "author": 0}},
            {"$lookup": {"from": "fits_votes", "let": {"pid": "$_id"}, "pipeline": [
                {"$match": {"$expr": {"$eq": ["$post", "$$pid"]}}}, {"$count": "n"}], "as": "vote_total"}},
            {"$set": {"votes": {"$ifNull": [{"$arrayElemAt": ["$vote_total.n", 0]}, 0]}}},
            {"$sort": ({"votes": -1, "created": -1, "_id": 1} if sort == "top" else {"created": -1, "_id": 1})},
            {"$skip": offset}, {"$limit": 24}, {"$project": {"vote_total": 0, "status": 0}},
        ]
        rows = await db.fits_posts.aggregate(pipeline).to_list(24)
        return [{"id": row.pop("_id"), **row} for row in rows]

    @router.get("/mine")
    async def mine(authorization: str | None = Header(default=None)):
        account = await user(authorization)
        rows = await db.fits_posts.find({"author": account["_id"]}, {"image": 0, "fingerprint": 0, "author": 0}).sort("created", -1).limit(100).to_list(100)
        return [{"id": row.pop("_id"), **row} for row in rows]

    @router.get("/looks/{post}/image")
    async def screenshot(post: str, x_fits_admin: str | None = Header(default=None)):
        if x_fits_admin:
            admin(x_fits_admin)
            selector = {"_id": post}
        else:
            selector = {"_id": post, "status": "approved"}
        row = await db.fits_posts.find_one(selector, {"image": 1})
        if not row or not row.get("image"):
            raise HTTPException(404, "Screenshot unavailable.")
        return Response(content=bytes(row["image"]), media_type="image/jpeg", headers={"X-Content-Type-Options": "nosniff", "Cache-Control": "no-store"})

    @router.put("/looks/{post}/vote")
    async def vote(post: str, authorization: str | None = Header(default=None)):
        account = await user(authorization)
        await throttle("vote:"+account["_id"], 60, 60)
        if not await db.fits_posts.find_one({"_id": post, "status": "approved"}, {"_id": 1}):
            raise HTTPException(404, "Look unavailable.")
        try:
            await db.fits_votes.update_one({"post": post, "user": account["_id"]}, {"$setOnInsert": {"created": now()}}, upsert=True)
        except DuplicateKeyError:
            pass
        return {"votes": await db.fits_votes.count_documents({"post": post})}

    @router.delete("/looks/{post}/vote")
    async def unvote(post: str, authorization: str | None = Header(default=None)):
        account = await user(authorization)
        await db.fits_votes.delete_one({"post": post, "user": account["_id"]})
        return {"votes": await db.fits_votes.count_documents({"post": post})}

    @router.post("/looks/{post}/report")
    async def report(post: str, data: Report, authorization: str | None = Header(default=None)):
        account = await user(authorization)
        await throttle("report:"+account["_id"], 10, 3600)
        if not await db.fits_posts.find_one({"_id": post, "status": "approved"}, {"_id": 1}):
            raise HTTPException(404, "Look unavailable.")
        await db.fits_reports.update_one({"post": post, "user": account["_id"]}, {"$setOnInsert": {"reason": data.reason, "created": now()}}, upsert=True)
        return {"ok": True}

    @router.delete("/looks/{post}")
    async def remove(post: str, authorization: str | None = Header(default=None)):
        account = await user(authorization)
        row = await db.fits_posts.delete_one({"_id": post, "author": account["_id"]})
        if not row.deleted_count:
            raise HTTPException(404, "Look unavailable.")
        await db.fits_votes.delete_many({"post": post})
        await db.fits_reports.delete_many({"post": post})
        return {"ok": True}

    @router.get("/moderation")
    async def queue(x_fits_admin: str | None = Header(default=None), status: Literal["pending", "approved", "rejected"] = "pending"):
        admin(x_fits_admin)
        rows = await db.fits_posts.find({"status": status}, {"image": 0, "fingerprint": 0}).sort("created", -1).limit(100).to_list(100)
        return [
            {"id": row["_id"], **{k:v for k,v in row.items() if k != "_id"}, "reports": await db.fits_reports.count_documents({"post": row["_id"]})} for row in rows]

    @router.patch("/moderation/{post}")
    async def moderate(post: str, data: Moderation, x_fits_admin: str | None = Header(default=None)):
        admin(x_fits_admin)
        result = await db.fits_posts.update_one({"_id": post}, {"$set": {"status": data.status, "moderated": now()}})
        if not result.matched_count:
            raise HTTPException(404, "Look unavailable.")
        return {"status": data.status}

    return router
