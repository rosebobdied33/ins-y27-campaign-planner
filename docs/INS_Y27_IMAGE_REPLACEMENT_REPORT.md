# INS Y27 Image Replacement Report

2026-12-02. Image-only release based on `afa39d4`. All 28 final illustrations generated, installed and locally validated; publication authorized by 33.

## Scope

- 28 business images and exactly 28 imageSrc path substitutions.
- UI/layout/interactions/fonts/copy/main KV/theme logic unchanged in the release. Existing local art-font, clause-line and timeline edits are preserved in the working tree, excluded from this image release.
- No Supabase schema, permissions, accounts or planner data changed. Existing public-client configuration remains in the production build.

## Replacement list

| Campaign | Module | Old path | New path |
|---|---|---|---|
| S01 | INSLAND | public/campaign-modules/2027/S01/insland-v1.webp | public/campaign-modules/2027/S01/insland-v2.webp |
| S01 | INS CLUBS | public/campaign-modules/2027/S01/insClubs-v1.webp | public/campaign-modules/2027/S01/insClubs-v2.webp |
| S01 | INSSEA | public/campaign-modules/2027/S01/inssea-v1.webp | public/campaign-modules/2027/S01/inssea-v2.webp |
| S01 | BRAND POP-UPS | public/campaign-modules/2027/S01/brandPopups-v1.webp | public/campaign-modules/2027/S01/brandPopups-v2.webp |
| S02 | INSLAND | public/campaign-modules/2027/S02/insland-v1.webp | public/campaign-modules/2027/S02/insland-v2.webp |
| S02 | INS CLUBS | public/campaign-modules/2027/S02/insClubs-v1.webp | public/campaign-modules/2027/S02/insClubs-v2.webp |
| S02 | INSSEA | public/campaign-modules/2027/S02/inssea-v1.webp | public/campaign-modules/2027/S02/inssea-v2.webp |
| S02 | BRAND POP-UPS | public/campaign-modules/2027/S02/brandPopups-v1.webp | public/campaign-modules/2027/S02/brandPopups-v2.webp |
| S03 | INSLAND | public/campaign-modules/2027/S03/insland-v1.webp | public/campaign-modules/2027/S03/insland-v2.webp |
| S03 | INS CLUBS | public/campaign-modules/2027/S03/insClubs-v1.webp | public/campaign-modules/2027/S03/insClubs-v2.webp |
| S03 | INSSEA | public/campaign-modules/2027/S03/inssea-v1.webp | public/campaign-modules/2027/S03/inssea-v2.webp |
| S03 | BRAND POP-UPS | public/campaign-modules/2027/S03/brandPopups-v1.webp | public/campaign-modules/2027/S03/brandPopups-v2.webp |
| S04 | INSLAND | public/campaign-modules/2027/S04/insland-v1.webp | public/campaign-modules/2027/S04/insland-v2.webp |
| S04 | INS CLUBS | public/campaign-modules/2027/S04/insClubs-v1.webp | public/campaign-modules/2027/S04/insClubs-v2.webp |
| S04 | INSSEA | public/campaign-modules/2027/S04/inssea-v1.webp | public/campaign-modules/2027/S04/inssea-v2.webp |
| S04 | BRAND POP-UPS | public/campaign-modules/2027/S04/brandPopups-v1.webp | public/campaign-modules/2027/S04/brandPopups-v2.webp |
| S05 | INSLAND | public/campaign-modules/2027/S05/insland-v1.webp | public/campaign-modules/2027/S05/insland-v2.webp |
| S05 | INS CLUBS | public/campaign-modules/2027/S05/insClubs-v1.webp | public/campaign-modules/2027/S05/insClubs-v2.webp |
| S05 | INSSEA | public/campaign-modules/2027/S05/inssea-v1.webp | public/campaign-modules/2027/S05/inssea-v2.webp |
| S05 | BRAND POP-UPS | public/campaign-modules/2027/S05/brandPopups-v1.webp | public/campaign-modules/2027/S05/brandPopups-v2.webp |
| S06 | INSLAND | public/campaign-modules/2027/S06/insland-v1.webp | public/campaign-modules/2027/S06/insland-v2.webp |
| S06 | INS CLUBS | public/campaign-modules/2027/S06/insClubs-v1.webp | public/campaign-modules/2027/S06/insClubs-v2.webp |
| S06 | INSSEA | public/campaign-modules/2027/S06/inssea-v1.webp | public/campaign-modules/2027/S06/inssea-v2.webp |
| S06 | BRAND POP-UPS | public/campaign-modules/2027/S06/brandPopups-v1.webp | public/campaign-modules/2027/S06/brandPopups-v2.webp |
| S07 | INSLAND | public/campaign-modules/2027/S07/insland-v1.webp | public/campaign-modules/2027/S07/insland-v2.webp |
| S07 | INS CLUBS | public/campaign-modules/2027/S07/insClubs-v1.webp | public/campaign-modules/2027/S07/insClubs-v2.webp |
| S07 | INSSEA | public/campaign-modules/2027/S07/inssea-v1.webp | public/campaign-modules/2027/S07/inssea-v2.webp |
| S07 | BRAND POP-UPS | public/campaign-modules/2027/S07/brandPopups-v1.webp | public/campaign-modules/2027/S07/brandPopups-v2.webp |

## QA results

- 28 independent masters, 28 unique public image hashes.
- 28 original backups remain byte-identical to the original SHA-256 manifest.
- No v1 business images remain in active public paths; all references use v2.
- 1440 and 390 browser checks cover all 7 themes, all 28 images, module order, loaded dimensions, runtime errors and horizontal overflow. Actual media crops captured for every image at both sizes.
- S07 is INS GALA: gala entrance, venue relay, winter supper and annual invitation. No museum/exhibition-case/collection/ice-museum visual semantics. Active app/lib and rendered copy checked for Winter Museum / retired Chinese terms and INS LABELS.
- Configured Deep/Wash/Glow values bound to every generation prompt. Main-KV runtime colour sampling remains unchanged.
- Production webpack export passed, with required public Supabase config. TypeScript passed. Existing tests: 21/21 passed.
- No lint script or ESLint configuration exists in package.json; lint was not represented as passing. git diff --check passed.

## Screenshots and generation evidence

- Local production screenshots: review/image-replacement/final-v2/local-qa/
- Online screenshots after publication: review/image-replacement/final-v2/live-qa/
- 28-image contact sheet: review/image-replacement/final-v2/final-28-contact.png
- Full prompts: docs/INS_Y27_IMAGE_GENERATION_LOG.md
- Hash and path manifest: docs/INS_Y27_IMAGE_REPLACEMENT_MANIFEST_V2.json

## Rollback

Original images: archive/INS_Y27_business_images_before_replacement_20261202/campaign-modules/2027/. For a separately requested rollback, restore each original file to its old public path and revert only the 28 v2 path substitutions; verify original hashes from INS_Y27_IMAGE_ASSET_MANIFEST.json. Do not reset unrelated working changes. The single image release commit provides a reviewable rollback boundary.

## Release readiness

Local generation + replacement + QA complete. Ready for the explicitly authorized GitHub Pages release. Online verification is recorded separately in review/image-replacement/final-v2/release-verification.json after publication.

## Remaining limitations

Native generated PNG masters are approximately 1672x941 rather than the suggested 2K size; the current approximately 300-pixel-wide web slots receive 1280-pixel WebPs. No upscaling. Extremely different future image-container ratios require a new crop review. No user password or private plan was used to test workshop connection.
