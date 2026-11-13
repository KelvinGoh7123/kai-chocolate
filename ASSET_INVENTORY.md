# Original asset inventory

Audit and preservation baseline: 2026-11-12. All seven originals remain at the project root and are excluded from ordinary Git tracking. Total: 62,176,019 bytes. No original is a public application input.

All five images are RGB PNG, 1672 x 941 pixels, without embedded ICC profiles. Their publication/provenance records still need review before public use.

## KAI-IMG-01 — Master Product Reference.png

- Size: 2,205,004 bytes.
- SHA-256: `D1C85E996709F3D939FF390D1825442CB5929590CF2AB4A2644682A5CE8FE6E9`.
- Intended use: visual reference and final ensemble reveal.
- Future derivatives: kai-master-480.webp, kai-master-800.webp, kai-master-1200.webp, kai-master-1672.webp.
- Proposed focal position: desktop 50% 50%; mobile 48% 50%, subject to crop review.

## KAI-IMG-02 — Packaging Hero.png

- Size: 1,932,266 bytes.
- SHA-256: `9FDB52F4046ED741EBC3FC309AE38215E13318ED8504D32212C60A172C1AB247`.
- Intended use: packaging introduction and candidate loading poster.
- Future derivatives: kai-packaging-480.webp, kai-packaging-800.webp, kai-packaging-1200.webp, kai-packaging-1672.webp.
- Proposed focal position: desktop 62% 50%; mobile 64% 50%.

## KAI-IMG-03 — Whole Chocolate.png

- Size: 1,974,769 bytes.
- SHA-256: `6264CF87B32B761065C6771035F5C00323C8EDDAD3B0D2FAD5BF5F8C9295291E`.
- Intended use: geometric chocolate-bar study.
- Future derivatives: kai-whole-480.webp, kai-whole-800.webp, kai-whole-1200.webp, kai-whole-1672.webp.
- Proposed focal position: desktop 58% 60%; mobile 58% 60%.

## KAI-IMG-04 — Chocolate Break.png

- Size: 2,076,313 bytes.
- SHA-256: `A339C576BB048FC3F8BEDAA56DF20C8CAC98D4F85DC16D58F6D1FF1DD0CA50E6`.
- Intended use: caramel and almond cross-section.
- Future derivatives: kai-break-480.webp, kai-break-800.webp, kai-break-1200.webp, kai-break-1672.webp.
- Proposed focal position: desktop 50% 50%; mobile 52% 52%.

## KAI-IMG-05 — Liquid Chocolate Transition.png

- Size: 1,781,734 bytes.
- SHA-256: `6E85CFC0DA794CFEB2A90F523834CFDDFE01ECF2B7FED81A8898A7AF4C3480F7`.
- Intended use: liquid transition and texture.
- Future derivatives: kai-liquid-480.webp, kai-liquid-800.webp, kai-liquid-1200.webp, kai-liquid-1672.webp.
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

All seven hashes matched the audit before Git initialization. Derivatives must be separate files created only in an approved phase. Original PNGs total 9,970,086 bytes; responsive WebP variants are proposed to reduce delivery size, with explicit dimensions to prevent layout shifts. Phase 0 generated no derivatives. Phase 1 now includes the separately approved WebP derivatives below; video/audio remain excluded.

Phase 0 records these facts in `src/lib/media/manifest.ts`, including proposed desktop/tablet/mobile focal positions. All `publicBuildApproved` flags remain false. `pnpm verify:assets` checks all seven exact identities, sizes, and SHA-256 hashes; a missing, duplicate, or dropped identity fails. Phase 0 root and `/kai-chocolate` build inspections found no original/private media in the generated output. No original was copied to static/ or imported into the application.

IMG-01 and IMG-02 have different packaging artwork; resolve visual continuity before final art direction. Typed manifest focal positions are proposals, not approved crops.

Git ignores are not publication controls or backups. Keep originals outside public build inputs and maintain an independent backup. Git LFS is installed but not configured or needed for this code-only baseline.

## Phase 1 publication derivatives — 2026-11-13

The user explicitly approved use of the supplied product photographs and separate optimized WebP files for this static phase. This permits local public-build derivatives, not original-source publication or an assertion of independently verified ownership. All original `publicBuildApproved` flags remain false; only the curated derivative definitions are imported by the application. Source provenance/publication review remains documented.

Generated with existing Pillow 12.3.0, Lanczos resizing, WebP quality 88 and method 6. No upscaling, original mutation, recoloring, generative edits, or video processing. Each source was checked again against the original audit. The generator now validates all five exact source names/hashes before any output write; `--check` is read-only.

Twenty files total **1,449,166 bytes**, compared with 9,970,086 bytes for the five PNGs. Full SHA-256 hashes, dimensions and byte sizes are recorded in `src/lib/media/image-derivatives.json` and enforced by static-output verification.

### Master

- `kai-master-480.webp` — 480 x 270, 22,880 bytes.
- `kai-master-800.webp` — 800 x 450, 56,282 bytes.
- `kai-master-1200.webp` — 1200 x 675, 110,556 bytes.
- `kai-master-1672.webp` — 1672 x 941, 177,862 bytes.

### Packaging

- `kai-packaging-480.webp` — 480 x 270, 11,204 bytes.
- `kai-packaging-800.webp` — 800 x 450, 27,364 bytes.
- `kai-packaging-1200.webp` — 1200 x 675, 55,688 bytes.
- `kai-packaging-1672.webp` — 1672 x 941, 95,710 bytes.

### Whole

- `kai-whole-480.webp` — 480 x 270, 20,612 bytes.
- `kai-whole-800.webp` — 800 x 450, 47,672 bytes.
- `kai-whole-1200.webp` — 1200 x 675, 87,966 bytes.
- `kai-whole-1672.webp` — 1672 x 941, 137,692 bytes.

### Break

- `kai-break-480.webp` — 480 x 270, 27,626 bytes.
- `kai-break-800.webp` — 800 x 450, 61,448 bytes.
- `kai-break-1200.webp` — 1200 x 675, 111,406 bytes.
- `kai-break-1672.webp` — 1672 x 941, 170,504 bytes.

### Liquid

- `kai-liquid-480.webp` — 480 x 270, 20,064 bytes.
- `kai-liquid-800.webp` — 800 x 450, 39,946 bytes.
- `kai-liquid-1200.webp` — 1200 x 675, 67,174 bytes.
- `kai-liquid-1672.webp` — 1672 x 941, 99,510 bytes.

## Phase 1 fonts and favicon

Instrument Serif regular Latin WOFF2: 21,032 bytes; Manrope Latin variable WOFF2 (400–600): 24,128 bytes. Font hashes, official download URLs, license paths and exact license hashes are recorded in `src/lib/media/font-assets.json`. Source binaries live under `src/lib/assets/fonts`; Vite emits one hashed copy of each with base-aware URLs. Both OFL 1.1 notices accompany the build under `fonts/`. No external font request is made by the site.

Both upstream OFL notices contain a trailing space on one line. They are retained verbatim for exact notice-hash verification. `.gitattributes` exempts only these two notices from the blank-at-end-of-line whitespace diagnostic; all other whitespace checks remain in force.

The favicon is a small original SVG rendering of the established K wordmark on espresso. It is code-authored here, not an external logo or stock asset.

Hero and signature reuse the same packaging derivative set. All other photographs appear once. Mobile packaging crops remove empty background rather than logos; whole-bar, break, liquid and final compositions preserve the full source frame. Wide heroes contain the frame, and portrait/tablet hero source hints account for cover scaling to preserve sharpness.

Dreamina and Suno status is unchanged. No MP4/MP3, video/audio derivative, player, watermark-concealing overlay, or stock photograph is included.
