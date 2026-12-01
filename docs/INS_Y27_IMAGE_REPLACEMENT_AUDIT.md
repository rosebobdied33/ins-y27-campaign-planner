# INS Y27 Image Replacement Audit

2026-12-02. Baseline: 2f4c21c. Scope: Audit + S01 Pilot only. Initial Audit/Pilot scope; later approval authorizes all 28 replacements and publication. See the final report.

## Real reference chain

- app/campaign-showcase.ts: campaignShowcase contains exactly 28 unique imageSrc values, seven campaigns x four modules.
- app/campaign-opening.tsx: OpeningPoster -> showcaseModules.map -> content.imageSrc -> .showcase-media img. prepareModuleImages preloads the same URLs; it does not introduce extra slots.
- Module order: INSLAND, INS CLUBS, INSSEA, BRAND POP-UPS.
- All business images are local public/campaign-modules/2027 assets, resolved relative to the GitHub Pages project base path. This chain has no CMS, CDN or Supabase Storage image source. No database accessed.
- Main KV files use app/campaign-opening-media.ts and are outside this replacement scope.

## All 28 mappings

| Campaign | Module | Current URL (under public) | Size / format | Reference | New candidate | Status |
|---|---|---|---|---|---|---|
| S01 | INSLAND | ./campaign-modules/2027/S01/insland-v1.webp | 900x1125 webp | app/campaign-showcase.ts:85 -> OpeningPoster | review/image-replacement/S01-pilot-v1/insland.png | Original preserved, not replaced |
| S01 | INS CLUBS | ./campaign-modules/2027/S01/insClubs-v1.webp | 900x1125 webp | app/campaign-showcase.ts:94 -> OpeningPoster | review/image-replacement/S01-pilot-v1/insClubs.png | Original preserved, not replaced |
| S01 | INSSEA | ./campaign-modules/2027/S01/inssea-v1.webp | 900x1125 webp | app/campaign-showcase.ts:103 -> OpeningPoster | review/image-replacement/S01-pilot-v1/inssea.png | Original preserved, not replaced |
| S01 | BRAND POP-UPS | ./campaign-modules/2027/S01/brandPopups-v1.webp | 900x1125 webp | app/campaign-showcase.ts:112 -> OpeningPoster | review/image-replacement/S01-pilot-v1/brandPopups.png | Original preserved, not replaced |
| S02 | INSLAND | ./campaign-modules/2027/S02/insland-v1.webp | 900x1125 webp | app/campaign-showcase.ts:123 -> OpeningPoster | Not generated; awaiting S01 approval | Original preserved, not replaced |
| S02 | INS CLUBS | ./campaign-modules/2027/S02/insClubs-v1.webp | 900x1125 webp | app/campaign-showcase.ts:132 -> OpeningPoster | Not generated; awaiting S01 approval | Original preserved, not replaced |
| S02 | INSSEA | ./campaign-modules/2027/S02/inssea-v1.webp | 900x1125 webp | app/campaign-showcase.ts:141 -> OpeningPoster | Not generated; awaiting S01 approval | Original preserved, not replaced |
| S02 | BRAND POP-UPS | ./campaign-modules/2027/S02/brandPopups-v1.webp | 900x1125 webp | app/campaign-showcase.ts:150 -> OpeningPoster | Not generated; awaiting S01 approval | Original preserved, not replaced |
| S03 | INSLAND | ./campaign-modules/2027/S03/insland-v1.webp | 900x1125 webp | app/campaign-showcase.ts:161 -> OpeningPoster | Not generated; awaiting S01 approval | Original preserved, not replaced |
| S03 | INS CLUBS | ./campaign-modules/2027/S03/insClubs-v1.webp | 900x1125 webp | app/campaign-showcase.ts:170 -> OpeningPoster | Not generated; awaiting S01 approval | Original preserved, not replaced |
| S03 | INSSEA | ./campaign-modules/2027/S03/inssea-v1.webp | 900x1125 webp | app/campaign-showcase.ts:179 -> OpeningPoster | Not generated; awaiting S01 approval | Original preserved, not replaced |
| S03 | BRAND POP-UPS | ./campaign-modules/2027/S03/brandPopups-v1.webp | 900x1125 webp | app/campaign-showcase.ts:188 -> OpeningPoster | Not generated; awaiting S01 approval | Original preserved, not replaced |
| S04 | INSLAND | ./campaign-modules/2027/S04/insland-v1.webp | 900x1125 webp | app/campaign-showcase.ts:199 -> OpeningPoster | Not generated; awaiting S01 approval | Original preserved, not replaced |
| S04 | INS CLUBS | ./campaign-modules/2027/S04/insClubs-v1.webp | 900x1125 webp | app/campaign-showcase.ts:208 -> OpeningPoster | Not generated; awaiting S01 approval | Original preserved, not replaced |
| S04 | INSSEA | ./campaign-modules/2027/S04/inssea-v1.webp | 900x1125 webp | app/campaign-showcase.ts:217 -> OpeningPoster | Not generated; awaiting S01 approval | Original preserved, not replaced |
| S04 | BRAND POP-UPS | ./campaign-modules/2027/S04/brandPopups-v1.webp | 900x1125 webp | app/campaign-showcase.ts:226 -> OpeningPoster | Not generated; awaiting S01 approval | Original preserved, not replaced |
| S05 | INSLAND | ./campaign-modules/2027/S05/insland-v1.webp | 900x1125 webp | app/campaign-showcase.ts:237 -> OpeningPoster | Not generated; awaiting S01 approval | Original preserved, not replaced |
| S05 | INS CLUBS | ./campaign-modules/2027/S05/insClubs-v1.webp | 900x1125 webp | app/campaign-showcase.ts:246 -> OpeningPoster | Not generated; awaiting S01 approval | Original preserved, not replaced |
| S05 | INSSEA | ./campaign-modules/2027/S05/inssea-v1.webp | 900x1125 webp | app/campaign-showcase.ts:255 -> OpeningPoster | Not generated; awaiting S01 approval | Original preserved, not replaced |
| S05 | BRAND POP-UPS | ./campaign-modules/2027/S05/brandPopups-v1.webp | 900x1125 webp | app/campaign-showcase.ts:264 -> OpeningPoster | Not generated; awaiting S01 approval | Original preserved, not replaced |
| S06 | INSLAND | ./campaign-modules/2027/S06/insland-v1.webp | 900x1125 webp | app/campaign-showcase.ts:275 -> OpeningPoster | Not generated; awaiting S01 approval | Original preserved, not replaced |
| S06 | INS CLUBS | ./campaign-modules/2027/S06/insClubs-v1.webp | 900x1125 webp | app/campaign-showcase.ts:284 -> OpeningPoster | Not generated; awaiting S01 approval | Original preserved, not replaced |
| S06 | INSSEA | ./campaign-modules/2027/S06/inssea-v1.webp | 900x1125 webp | app/campaign-showcase.ts:293 -> OpeningPoster | Not generated; awaiting S01 approval | Original preserved, not replaced |
| S06 | BRAND POP-UPS | ./campaign-modules/2027/S06/brandPopups-v1.webp | 900x1125 webp | app/campaign-showcase.ts:302 -> OpeningPoster | Not generated; awaiting S01 approval | Original preserved, not replaced |
| S07 | INSLAND | ./campaign-modules/2027/S07/insland-v1.webp | 900x1125 webp | app/campaign-showcase.ts:313 -> OpeningPoster | Not generated; awaiting S01 approval | Original preserved, not replaced |
| S07 | INS CLUBS | ./campaign-modules/2027/S07/insClubs-v1.webp | 900x1125 webp | app/campaign-showcase.ts:322 -> OpeningPoster | Not generated; awaiting S01 approval | Original preserved, not replaced |
| S07 | INSSEA | ./campaign-modules/2027/S07/inssea-v1.webp | 900x1125 webp | app/campaign-showcase.ts:331 -> OpeningPoster | Not generated; awaiting S01 approval | Original preserved, not replaced |
| S07 | BRAND POP-UPS | ./campaign-modules/2027/S07/brandPopups-v1.webp | 900x1125 webp | app/campaign-showcase.ts:340 -> OpeningPoster | Not generated; awaiting S01 approval | Original preserved, not replaced |

## Actual crop behavior

app/styles.css sets object-fit:cover, object-position:50% 50%. Desktop image height is flexible, tablet uses two columns, mobile media uses 16:9. No UI changes made for these assets.

| Viewport | First media bounds | Ratio | Fit |
|---|---|---|---|
| 1440x900 | 296.55x174.10 | 1.703 | cover / center |
| 1024x900 | 425.52x195.81 | 2.173 | cover / center |
| 768x900 | 302.63x195.81 | 1.545 | cover / center |
| 390x900 | 300.59x169.08 | 1.778 | cover / center |

All original images are portrait 4:5. A 16:9 container crops approximately 55% of their source height. Pilot generation therefore targets 16:9 landscape; complete subject stays inside the central 65% width and height to tolerate measured ratios 1.55-2.17. The package permits actual container requirements to override its suggested 4:3.

## Configured theme colors

app/campaign-gallery.tsx:117-125 defines campaignTitles. app/login-editions.ts:35-37 derives deep=cover[0], wash=wash, glow=glow.

| Campaign | Deep | Wash | Glow |
|---|---|---|---|
| S01 | #342039 | #b19acc | #f3bb93 |
| S02 | #203436 | #73b5aa | #f5a5b8 |
| S03 | #302039 | #ad80c9 | #f481cb |
| S04 | #213047 | #73abd9 | #b7ebf7 |
| S05 | #3a2531 | #dc8868 | #fbbb72 |
| S06 | #342035 | #a78bb8 | #ee8eb1 |
| S07 | #272b38 | #81a49e | #edca91 |

Runtime difference: OpeningPoster.sampleArtwork samples the MAIN KV average, accent and four tones. The popup background, labels and module surfaces may therefore differ from the configured base palette. Generation prompts follow the configured values as the brief requires. No colors inferred from old business pictures; no theme configuration or sampling code modified.

S07 is INS GALA, with gala main stage, venue relay, winter micro-vacation and year-end cultural events. Winter Museum, display cases, collections and ice museum semantics are prohibited for subsequent generation. The originals are backup evidence, not the new visual authority.

## Backup and rollback

All 28 original WebP files are copied byte-for-byte into archive/INS_Y27_business_images_before_replacement_20261202/campaign-modules/2027/. SHA-256, byte sizes and precise backup/local paths are recorded in docs/INS_Y27_IMAGE_ASSET_MANIFEST.json. Existing source files were not overwritten.

No rollback is currently needed: production images and mappings remain unchanged. After future replacement, restore each manifest backup to its local path and verify the recorded SHA-256, then perform the separately authorized release.

## Phase status

Audit complete. S01 four independent pilot illustrations pending review. S02-S07 not started. UI, typography, copy, interactions, main KV, palette logic and database unchanged.

## Visual inventory findings

The original 28-file contact sheet is review/image-replacement/original-28-contact-sheet.png. Most are crowded photorealistic fantasy event scenes with many people, inconsistent with the new symbolic editorial brief. S01 and S07 INSSEA originals default to pools; future seasonal illustrations must not carry these defaults forward. S07 originals visually emphasize gala ribbons, venues and a pool, not a museum, but all four still require fresh INS GALA subjects under the new brief.

## Final mapping, 2026-12-02

| Campaign | Module | Old URL | New URL | Status |
|---|---|---|---|---|
| S01 | INSLAND | ./campaign-modules/2027/S01/insland-v1.webp | ./campaign-modules/2027/S01/insland-v2.webp | Replaced; backup verified; local QA passed |
| S01 | INS CLUBS | ./campaign-modules/2027/S01/insClubs-v1.webp | ./campaign-modules/2027/S01/insClubs-v2.webp | Replaced; backup verified; local QA passed |
| S01 | INSSEA | ./campaign-modules/2027/S01/inssea-v1.webp | ./campaign-modules/2027/S01/inssea-v2.webp | Replaced; backup verified; local QA passed |
| S01 | BRAND POP-UPS | ./campaign-modules/2027/S01/brandPopups-v1.webp | ./campaign-modules/2027/S01/brandPopups-v2.webp | Replaced; backup verified; local QA passed |
| S02 | INSLAND | ./campaign-modules/2027/S02/insland-v1.webp | ./campaign-modules/2027/S02/insland-v2.webp | Replaced; backup verified; local QA passed |
| S02 | INS CLUBS | ./campaign-modules/2027/S02/insClubs-v1.webp | ./campaign-modules/2027/S02/insClubs-v2.webp | Replaced; backup verified; local QA passed |
| S02 | INSSEA | ./campaign-modules/2027/S02/inssea-v1.webp | ./campaign-modules/2027/S02/inssea-v2.webp | Replaced; backup verified; local QA passed |
| S02 | BRAND POP-UPS | ./campaign-modules/2027/S02/brandPopups-v1.webp | ./campaign-modules/2027/S02/brandPopups-v2.webp | Replaced; backup verified; local QA passed |
| S03 | INSLAND | ./campaign-modules/2027/S03/insland-v1.webp | ./campaign-modules/2027/S03/insland-v2.webp | Replaced; backup verified; local QA passed |
| S03 | INS CLUBS | ./campaign-modules/2027/S03/insClubs-v1.webp | ./campaign-modules/2027/S03/insClubs-v2.webp | Replaced; backup verified; local QA passed |
| S03 | INSSEA | ./campaign-modules/2027/S03/inssea-v1.webp | ./campaign-modules/2027/S03/inssea-v2.webp | Replaced; backup verified; local QA passed |
| S03 | BRAND POP-UPS | ./campaign-modules/2027/S03/brandPopups-v1.webp | ./campaign-modules/2027/S03/brandPopups-v2.webp | Replaced; backup verified; local QA passed |
| S04 | INSLAND | ./campaign-modules/2027/S04/insland-v1.webp | ./campaign-modules/2027/S04/insland-v2.webp | Replaced; backup verified; local QA passed |
| S04 | INS CLUBS | ./campaign-modules/2027/S04/insClubs-v1.webp | ./campaign-modules/2027/S04/insClubs-v2.webp | Replaced; backup verified; local QA passed |
| S04 | INSSEA | ./campaign-modules/2027/S04/inssea-v1.webp | ./campaign-modules/2027/S04/inssea-v2.webp | Replaced; backup verified; local QA passed |
| S04 | BRAND POP-UPS | ./campaign-modules/2027/S04/brandPopups-v1.webp | ./campaign-modules/2027/S04/brandPopups-v2.webp | Replaced; backup verified; local QA passed |
| S05 | INSLAND | ./campaign-modules/2027/S05/insland-v1.webp | ./campaign-modules/2027/S05/insland-v2.webp | Replaced; backup verified; local QA passed |
| S05 | INS CLUBS | ./campaign-modules/2027/S05/insClubs-v1.webp | ./campaign-modules/2027/S05/insClubs-v2.webp | Replaced; backup verified; local QA passed |
| S05 | INSSEA | ./campaign-modules/2027/S05/inssea-v1.webp | ./campaign-modules/2027/S05/inssea-v2.webp | Replaced; backup verified; local QA passed |
| S05 | BRAND POP-UPS | ./campaign-modules/2027/S05/brandPopups-v1.webp | ./campaign-modules/2027/S05/brandPopups-v2.webp | Replaced; backup verified; local QA passed |
| S06 | INSLAND | ./campaign-modules/2027/S06/insland-v1.webp | ./campaign-modules/2027/S06/insland-v2.webp | Replaced; backup verified; local QA passed |
| S06 | INS CLUBS | ./campaign-modules/2027/S06/insClubs-v1.webp | ./campaign-modules/2027/S06/insClubs-v2.webp | Replaced; backup verified; local QA passed |
| S06 | INSSEA | ./campaign-modules/2027/S06/inssea-v1.webp | ./campaign-modules/2027/S06/inssea-v2.webp | Replaced; backup verified; local QA passed |
| S06 | BRAND POP-UPS | ./campaign-modules/2027/S06/brandPopups-v1.webp | ./campaign-modules/2027/S06/brandPopups-v2.webp | Replaced; backup verified; local QA passed |
| S07 | INSLAND | ./campaign-modules/2027/S07/insland-v1.webp | ./campaign-modules/2027/S07/insland-v2.webp | Replaced; backup verified; local QA passed |
| S07 | INS CLUBS | ./campaign-modules/2027/S07/insClubs-v1.webp | ./campaign-modules/2027/S07/insClubs-v2.webp | Replaced; backup verified; local QA passed |
| S07 | INSSEA | ./campaign-modules/2027/S07/inssea-v1.webp | ./campaign-modules/2027/S07/inssea-v2.webp | Replaced; backup verified; local QA passed |
| S07 | BRAND POP-UPS | ./campaign-modules/2027/S07/brandPopups-v1.webp | ./campaign-modules/2027/S07/brandPopups-v2.webp | Replaced; backup verified; local QA passed |

28 unique new files; 28 old active files removed only after backup verification. New versioned filenames avoid reusing the old browser-cache keys. Original baseline manifest is retained unchanged for rollback.
