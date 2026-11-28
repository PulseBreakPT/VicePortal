# Universal GitHub Data Engine V3

## Approved pinned inputs

- Open GTA 6 Map, `fbritoferreira/gta6`: locations, places, category and removal metadata, CC BY 4.0 (original data only).
- GTADB, `rolux/gtadb.org`: GTA VI landmarks, CC BY 4.0; use the repository, not the live site. Shared map IDs do not constitute independent corroboration.
- Awesome GTA 6, `teekamsuthar/awesome-gta-6`: mission order and verified cheat facts, CC0. Redacted/spoiler mission entries and single-source cheats remain excluded.
- GTA6 Hash Database, `NotHGM/gta6-hash-database`: only MIT radio track and station metadata; include its MIT and upstream notices. No technical game dumps or mixed-license hash lists.

## Reconciliation

Run after V2. Match explicit GTA Town location URLs or unique named locations with compatible area. Do not mix map coordinate systems. Respect source removal lists and explicit `same_as` aliases. New named places require the same GTADB identifier and name, compatible area and no conflicting canonical/source title. New recordings require a unique normalized title, exact artist, and source-listed station. No generic anonymous map markers or unmatched collectibles are promoted to dossiers. Keep conflicting data in the audit rather than overwriting documented values. No copied images, map art or guide prose. Unresolved records remain in the audit, not the catalogue.

## Other repositories reviewed

- `navanem/gta6-leonida-atlas`: GTADB-derived CC BY 4.0 data already taken from the original GTADB; AGPL code and Rockstar references excluded. Independent atlas data needs separate provenance review.
- `xpbeats00-sudo/gta6-hq`, `jerrysf/gta6-atlas`: no verified redistribution licence for the data files. Excluded.
- `SaveRift/SaveRift-Ecosystem`: software licensing does not establish provenance or reuse rights for all game metadata. Excluded pending file-specific review.
- `TheoBIET/OpenVI`: GPL extraction tool, not a licensed dossier dataset; no game archives imported.

## Validation and release

GitHub Actions imports the pinned files, validates the normalized snapshot and source notices, runs identity fixtures and the complete production dossier audit, and publishes only from main. `githubDataV3ImportReport.json` and `githubDataV3Audit.json` record exact source counts, matches, new entries, conflicts and review reasons. Counts from different providers can overlap; records do not imply unique new dossiers. The initial committed snapshot is empty; real extraction happens in CI. A failed download blocks publication rather than silently publishing an empty V3 catalogue.

## Geographic reconciliation pass

Match source names after punctuation normalization, and unique GTA Town exported map-pin identities within eight units on the GTA Town map grid. The empirical transform is Open GTA 6 Map coordinates multiplied by 64; it is enabled only with at least 100 unique named control points and at least 75% inliers. GTADB centered coordinates use the map project's documented projection, calibrated separately on shared named landmark IDs. Neither grid is presented as real geographic latitude/longitude. Reject contradictory coordinate evidence, duplicate source-to-target identities, and ambiguous recording variants. Three reviewed mission spelling aliases require matching chapters; conflicting story order is not overwritten. Source records that fail these requirements remain in review.

The second identity route recognizes GTA Town slugs ending in `-o` followed by the normalized upstream Open GTA 6 Map ID. This is accepted only when both sides have unique identifiers and their independently compared grid coordinates agree within the calibrated tolerance. Shared identifiers take priority over display names; contradictory or duplicate identifiers are not guessed.
