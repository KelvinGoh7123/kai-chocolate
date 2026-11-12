# Original asset inventory

Audit and preservation baseline: 2026-11-12. All seven originals remain at the project root and are excluded from ordinary Git tracking. Total: 62,176,019 bytes. No original is a public application input.

All five images are RGB PNG, 1672 x 941 pixels, without embedded ICC profiles. Their publication/provenance records still need review before public use.

## KAI-IMG-01 — Master Product Reference.png

- Size: 2,205,004 bytes.
- SHA-256: `D1C85E996709F3D939FF390D1825442CB5929590CF2AB4A2644682A5CE8FE6E9`.
- Intended use: visual reference and final ensemble reveal.
- Future derivatives: kai-master-640.webp, kai-master-960.webp, kai-master-1280.webp, kai-master-1672.webp.
- Proposed focal position: desktop 50% 50%; mobile 48% 50%, subject to crop review.

## KAI-IMG-02 — Packaging Hero.png

- Size: 1,932,266 bytes.
- SHA-256: `9FDB52F4046ED741EBC3FC309AE38215E13318ED8504D32212C60A172C1AB247`.
- Intended use: packaging introduction and candidate loading poster.
- Future derivatives: kai-packaging-640.webp, kai-packaging-960.webp, kai-packaging-1280.webp, kai-packaging-1672.webp.
- Proposed focal position: desktop 62% 50%; mobile 64% 50%.

## KAI-IMG-03 — Whole Chocolate.png

- Size: 1,974,769 bytes.
- SHA-256: `6264CF87B32B761065C6771035F5C00323C8EDDAD3B0D2FAD5BF5F8C9295291E`.
- Intended use: geometric chocolate-bar study.
- Future derivatives: kai-whole-640.webp, kai-whole-960.webp, kai-whole-1280.webp, kai-whole-1672.webp.
- Proposed focal position: desktop 58% 60%; mobile 58% 60%.

## KAI-IMG-04 — Chocolate Break.png

- Size: 2,076,313 bytes.
- SHA-256: `A339C576BB048FC3F8BEDAA56DF20C8CAC98D4F85DC16D58F6D1FF1DD0CA50E6`.
- Intended use: caramel and almond cross-section.
- Future derivatives: kai-break-640.webp, kai-break-960.webp, kai-break-1280.webp, kai-break-1672.webp.
- Proposed focal position: desktop 50% 50%; mobile 52% 52%.

## KAI-IMG-05 — Liquid Chocolate Transition.png

- Size: 1,781,734 bytes.
- SHA-256: `6E85CFC0DA794CFEB2A90F523834CFDDFE01ECF2B7FED81A8898A7AF4C3480F7`.
- Intended use: liquid transition and texture.
- Future derivatives: kai-liquid-640.webp, kai-liquid-960.webp, kai-liquid-1280.webp, kai-liquid-1672.webp.
- Proposed focal position: desktop 58% 50%; mobile 62% 50%.

## dreamina-2026-11-12-7449-The geometric dark chocolate bar slowly ....mp4

- Size: 51,736,214 bytes. Dimensions: 1248 x 704. Container duration: 20.184 seconds.
- SHA-256: `3F9C5835D22BA67724F8F1428EE3789CC42E663C4143335AD2AA19C2DF3FDDEC`.
- H.264/avc1, High Profile, Level 5.0; 485 frames, variable timing, approximately 24.03 fps average. No audio track.
- Approximately 20.5 Mb/s overall. `moov` metadata precedes `mdat`. All 485 frames decoded during audit.
- Intended use: eventual cinematic hero. Future derivatives: kai-midnight-desktop.mp4, kai-midnight-mobile.mp4, kai-film-poster.webp, kai-film-final.webp.
- Proposed focal position: desktop 50% 50%; mobile 50% 50%, contained presentation preferred to destructive portrait cropping. All focal positions need full-scene validation.
- Rights: website presentation and CSS overlay concealment authorization are user-confirmed, not independently verified. No supporting license file was supplied. Preserve the original watermark and bytes; final implementation and publication checks remain outstanding.
- Sampled visible marks: Dreamina bottom right; small AI badge top left. Future overlay geometry must follow the displayed video rectangle and protect product details.
- Future targets only: desktop 1248 x 704 around 4-8 MB; mobile 936 x 528 around 2-4 MB. No compression results or derivatives exist. No upscaling.

## Refined Moments.mp3

- Size: 469,719 bytes. Indexed duration: 20.040 seconds. MPEG-1 Layer III, stereo, 48 kHz, variable bitrate.
- SHA-256: `EFDDD8D2C4B96E1DD9B7BA5B0F239ECC7304F3BB470BFB8ED1C46E3DB9C2FC16`.
- Intended use: private prototype soundtrack only. No public derivative is approved or planned.
- Focal positioning: not applicable to audio.
- Rights: Suno free-plan source, private prototype pending licensing review. Never include in public static assets or build inputs. No automatic audio playback.
- Official reference: https://help.suno.com/en/articles/9601601 (free-plan guidance; not a clearance for this asset).

## Preservation and future handling

All seven hashes matched the audit before Git initialization. Derivatives must be separate files created only in an approved phase. Original PNGs total 9,970,086 bytes; responsive WebP variants are proposed to reduce delivery size, with explicit dimensions to prevent layout shifts. No image or video derivatives are generated during Phase 0.

Phase 0 records these facts in `src/lib/media/manifest.ts`, including proposed desktop/tablet/mobile focal positions. All `publicBuildApproved` flags remain false. `pnpm verify:assets` checks all seven exact identities, sizes, and SHA-256 hashes; a missing, duplicate, or dropped identity fails. Root and `/kai-chocolate` build inspections found no original/private media in the generated output. No original was copied to static/ or imported into the application.

IMG-01 and IMG-02 have different packaging artwork; resolve visual continuity before final art direction. Typed manifest focal positions are proposals, not approved crops.

Git ignores are not publication controls or backups. Keep originals outside public build inputs and maintain an independent backup. Git LFS is installed but not configured or needed for this code-only baseline.
