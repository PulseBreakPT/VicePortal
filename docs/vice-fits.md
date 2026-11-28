# Vice Fits

A fashion discovery and outfit planning tool integrated into /guides/fits, using canonical atlas dossiers and GTA Town source metadata. Inspired by the community fashion and shop discovery concept at https://gtafits.com/; no copied code, images or community posts.

Features: pieces, catalog outfits, shops, exact source-listed shop matching, filters, source-price range estimates, local private saved looks and shareable URLs. Character compatibility, clipping, variants and bundle contents are not inferred. Unknown prices are excluded, and no placeholder is presented as an authentic item image.

GitHub Pages is static; public uploads, accounts, shared votes and public leaderboards require a separately designed, moderated backend. This release intentionally does not simulate them. Run node scripts/verify-vice-fits.mjs from frontend.

## Community service (opt-in)

Deploy the existing FastAPI backend with persistent MongoDB, HTTPS, MONGO_URL, DB_NAME, VICE_FITS_ENABLED=true, VICE_FITS_ADMIN_TOKEN (a random server-only secret of at least 32 characters), and CORS_ORIGINS=https://pulsebreakpt.github.io. Set the GitHub Actions repository variable VICE_FITS_API_URL to the HTTPS origin of that backend, then rebuild Pages. Do not put database credentials or moderator secrets in the frontend or GitHub variables. No paid infrastructure is created by this change.

Accounts use bcrypt and seven-day hashed bearer sessions. Public posts require moderator approval; screenshots are size-limited, decoded and re-encoded as JPEG. Votes are unique per account and post, rankings are derived from actual votes, and users can retract votes, report posts, or delete their own posts. Rate limits are basic abuse controls, not Sybil resistance. Configure reverse proxy trusted client IPs, request body limits and production logging/monitoring. Moderators use GET /api/fits/moderation with X-Fits-Admin, inspect IDs against the canonical live catalog and screenshot via /api/fits/looks/{id}/image with the same header, and PATCH /api/fits/moderation/{id} with status approved or rejected. Review approved posts with ?status=approved for report counts. No public image is served before approval. Test deployment and DB-backed flows before enabling the variable. No real-time 3D assets or game integration included.
