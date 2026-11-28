import base64
import io
import pytest
from PIL import Image
from pydantic import ValidationError
from fastapi import HTTPException
from vice_fits import Account, Look, clean_image

def test_invalid_account():
    with pytest.raises(ValidationError):
        Account(handle="bad handle", password="long-password")
    with pytest.raises(ValidationError):
        Account(handle="valid_handle", password="short")

def test_duplicate_ids():
    with pytest.raises(ValidationError):
        Look(name="Look", character="Jason", ids=["one", "one"])

def test_safe_image():
    image = Image.new("RGB", (20, 20), "red")
    raw = io.BytesIO()
    image.save(raw, "PNG")
    encoded = base64.b64encode(raw.getvalue()).decode()
    assert clean_image(encoded).startswith(b"\xff\xd8")
    with pytest.raises(HTTPException):
        clean_image(base64.b64encode(b"<svg/>").decode())
