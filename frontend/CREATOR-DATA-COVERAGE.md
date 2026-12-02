# GTA Town source coverage and dossier enrichment

Audit date: 2 December 2026. The 118 documents in GTA Town's public [sitemap index](https://gtatown.com/sitemap-index.xml) returned 15,291 distinct normalized URLs. This is URL inventory, including localized URLs and both hubs and individual records, not an inventory of 15,291 unique game entities. Of those URLs, 4,306 already occur in the Vice Atlas repository's source links. For this comparison only, query strings, hashes, and trailing slashes are ignored; exact identity checks do not silently strip query strings or hashes from record links.

A second pass aligns existing catalogue dossiers to the committed 27 November 2026 creator exports. It requires an exact record path, a matching category and title, a unique match on both sides, and no new spoiler exposure. It preserves the original primary citation and all existing record IDs and URLs. Source summaries replace generic introductions or move the same text from a generic field into the overview rather than show it twice. Already-supported fields, images, routing, and verified descriptions are preserved. No raw export or sitemap URL list is added.

| Kind | Exact archived matches | Overviews improved | Exact URL in current sitemap |
| --- | ---: | ---: | ---: |
| Vehicles | 560 | 560 | 540 |
| Weapons | 202 | 202 | 195 |
| Missions | 195 | 195 | 193 |
| Challenges | 80 | 0 | 20 |
| Trophies | 27 | 0 | 3 |
| **Total** | **1,064** | **957** | **951** |

The 113 exact archived URLs not listed in the latest sitemap are kept as original provenance; absence from the index does not establish that they are offline, and redirects are not inferred. No rows were added from locations or collectibles. GTA Town's [data licence](https://gtatown.com/licence/data) distinguishes legacy exports from current distribution and directs readers to original community licences for map data. This pass does not use a new export, mirror third-party pages, copy translations, or create one Vice Atlas route per source URL.

Run `node frontend/scripts/audit-gta-town-coverage.mjs [sitemap-inventory.json]` for catalogue metrics and optional sitemap comparison. The optional JSON is an array of `[sitemapName, URLs, error]` groups. Run `node --test frontend/scripts/verify-creator-dossier-enrichment.mjs` for ambiguity, provenance, redaction, and no-overwrite checks.
