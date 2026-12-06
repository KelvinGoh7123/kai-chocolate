# Original asset inventory

Audit and preservation baseline: 2026-11-12. All seven originals remain at the project root and are excluded from ordinary Git tracking. Total: 62,176,019 bytes. No original is a public application input.

All five images are RGB PNG, 1672 x 941 pixels, without embedded ICC profiles. Their publication/provenance records still need review before public use.

## KAI Phase 5D.0 — GitHub Pages and repository distribution

No media, font or original changed; the build under `/kai-chocolate` passes `verify:static` and `verify:assets`. GitHub Pages on the free plan serves only public repositories, so publishing the site this way also **distributes the delivery media through a public source repository**: the four film copies, the WebP photographs, the icons and the fonts. That is a separate permission from showing them on a website, and each rights decision in the Phase 4E table must cover both. The Git history additionally holds the retired KAI-IMG-02/03/04 (packaging, whole, break) derivatives and earlier derivative sets; a fresh public repository (option B) would carry only the current approved delivery files. No original, master, share-image source or audio file has ever been committed. Nothing in the rights table is approved.

## KAI Phase 5A — final consolidation

No media, font or original changed. `verify:assets` and `verify:static` pass at both bases, and the output is byte-identical to Phase 4E (67 files, 15,457,542 bytes) apart from the build timestamp. Git history holds no original, master or audio file. `.gitignore` now also covers any audio format and stray root photographs and films. The Phase 4E rights table below stands unchanged, and nothing in it is approved. The owner-approval form of it is the release checklist in PROJECT_STATUS.md.

## KAI Phase 4E — release candidate and publication-rights inventory

**Retired derivatives.** The twelve WebP derivatives of KAI-IMG-02, 03 and 04 (854,892 bytes) were traced through every reference: components, the media manifest, the film poster and final frame, page metadata, the no-script and reduced-motion pages, build scripts and verifiers. They are not shown anywhere on the page, and they have not been since V2.4. They left `static/`, the production output and the script bundle. Their records moved to `src/lib/media/retired-image-derivatives.json`, and `verify:static` refuses to publish or name them. `optimize-images.py` still audits the three originals but writes no derivatives for them. The three originals and every master are untouched (`verify:assets` passes).

- **Savings in the production output:** from 78 files and 16,307,682 bytes (Phase 4D) to 67 files and 15,457,542 bytes, 850,140 bytes less: the 854,892 image bytes and 2,219 bytes of script that listed their paths left, while the 6,667-byte notices file and 306 bytes of CSS (the no-script and touch rules) arrived.
- **Savings for visitors:** 2,219 bytes of script. The images were never requested, so the requests (22) and the image and film transfer are unchanged.

**Added to the output:** `THIRD-PARTY-NOTICES.txt` (6,667 bytes). It holds the MIT notices of Svelte, SvelteKit, devalue, clsx and esm-env, written by `pnpm notices`.

**Publication-rights inventory** (6 December 2026). Nothing here is legal advice, and no item is marked approved.

- **Owner-reported** means the owner said so, but there is no document.
- **Pending** means not yet established.
- **Confirmed** means licence text is in hand.

| Asset                                                                                | Source and provider                                                                | Known generation or acquisition                                  | Licence evidence                                                                                                            | Attribution                                                                                    | Portfolio / commercial use                                               | Owner decision outstanding                                                                                                                                                                                                     |
| ------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------- | ---------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Original commercial (`dreamina-2026-11-12-7449-…mp4`, 4 delivery copies on the site) | Dreamina (CapCut / ByteDance), from the filename                                   | 12 November 2026; account and plan unknown                       | None supplied. Presentation and mark concealment are owner-reported. The Dreamina terms read in Phase 4A do not settle them | Unknown: depends on the plan's terms                                                           | **Pending**                                                              | Record the account, plan and terms that applied; decide on crediting Dreamina                                                                                                                                                  |
| Dreamina mark and AI badge in the film                                               | Burned into every frame                                                            | Present in the original and every delivery copy, bytes unchanged | —                                                                                                                           | AI-content labelling rules may apply (China, effective 1 September 2025; EU AI Act Article 50) | **Pending**                                                              | Choose one: keep concealing with written permission; let the mark show; or keep the overlay and state on the page that the film is AI-generated. Forced colours already reveal it. Nothing was concealed further in this phase |
| KAI-IMG-01 to 05                                                                     | Supplied by the owner; generator unknown                                           | Audited 12 November 2026                                         | None                                                                                                                        | Unknown                                                                                        | **Pending**. 01 and 05 are on the page; 02 to 04 are no longer published | Record the tool, account, date and terms; confirm the artwork and the "KAI" name are your own                                                                                                                                  |
| KAI-IMG-06 to 10                                                                     | Supplied by the owner on 27 November 2026; generator not stated                    | Approved visually for the site in V2.10                          | None                                                                                                                        | Unknown                                                                                        | **Pending**. 06 to 10 are on the page                                    | As for 01 to 05                                                                                                                                                                                                                |
| Canonical wrapper and bar masters                                                    | OpenAI ImageGen, Phase 3.9A                                                        | Account and plan unknown; outside the repository                 | None saved. OpenAI's terms generally assign output to the user, but the applicable version was not saved                    | None known                                                                                     | **Pending**                                                              | Record the account and date; save the terms; proofread the wrapper's small print                                                                                                                                               |
| Share card concept A (not published)                                                 | Made in this project from the wrapper master's derivative and the site's OFL fonts | Phase 4B, in ignored `artifacts/p4b-review/share/`               | Follows the wrapper master                                                                                                  | —                                                                                              | **Pending**. Kept off: `verify:static` refuses `og:image`                | Approve the master's rights, then publish                                                                                                                                                                                      |
| Instrument Serif, Manrope                                                            | Google Fonts sources                                                               | Phase 1, hashes in `font-assets.json`                            | **Confirmed**: SIL OFL 1.1, notices ship in `fonts/`                                                                        | Notices ship                                                                                   | Usable                                                                   | None                                                                                                                                                                                                                           |
| Favicon and touch icon                                                               | Drawn in this project from Manrope outlines                                        | Phase 4B                                                         | OFL allows artwork from glyphs                                                                                              | None                                                                                           | Usable                                                                   | Confirm the mark itself                                                                                                                                                                                                        |
| Synthesised sound (`src/lib/sound/`)                                                 | Code written for this project                                                      | V2.16 to V2.18                                                   | **Confirmed**: project code, with no samples, recordings or downloads                                                       | None                                                                                           | Usable                                                                   | Choose D, C or silent (see PROJECT_STATUS.md)                                                                                                                                                                                  |
| `Refined Moments.mp3`                                                                | Suno free plan                                                                     | Private prototype                                                | Free plan: not cleared                                                                                                      | —                                                                                              | **Never published**: `verify:static` refuses audio                       | None, unless it is wanted one day on a paid plan                                                                                                                                                                               |
| Runtime code (Svelte, SvelteKit, devalue, clsx, esm-env; GSAP 3.15.1)                | npm                                                                                | Pinned in `package.json`                                         | **Confirmed**: MIT (notices now ship); GSAP standard licence (notice in the script)                                         | Notices ship                                                                                   | Usable                                                                   | None                                                                                                                                                                                                                           |

## KAI Phase 4D

No photograph, film file, icon or original was added, changed, regenerated or uploaded; `verify:assets` and `verify:static` (the original film's four files byte for byte) pass. Image downloads are unchanged at every size measured. Evidence is local in ignored `artifacts/p4d-review/`. Every rights item stays open.

## KAI Phase 4C

No photograph, film file, icon or original was added, changed, regenerated or uploaded. The hero shows the original film's four delivery files unchanged (`verify:static` passes at both bases); only the layout around them changed. Prototype captures, recordings and comparison sheets are local files in ignored `artifacts/p4c-review/`. Every Phase 4B rights item stays open.

## KAI Phase 4B

No photograph, film file or original was added, changed, regenerated or uploaded. New public files are three browser icons drawn in the project from Manrope (SIL OFL 1.1): `favicon.svg` (323 bytes, `3CAED0AB…7CC29`, replaces the earlier SVG), `favicon.ico` (917 bytes, `38470CED…93233`) and `apple-touch-icon.png` (3,913 bytes, `8486155F…71C4E`); full hashes in `src/lib/media/brand-icons.json`, enforced by `verify:static`. The three share card concepts (1200 × 630, from the kai-canonical-wrapper, kai-master and kai-canonical-bar WebP derivatives) are local review files in ignored `artifacts/p4b-review/share/`, not in `static/` or any build: they inherit their sources' pending rights. Finding: the WebP derivatives of KAI-IMG-02, 03 and 04 (12 files, 854,892 bytes) ship in every build but are never displayed; removing them needs an approved phase. In forced colours the film overlay's gradients drop and the Dreamina mark and AI badge show; this was left for the owner's rights decision. Owner checklist: `artifacts/p4b-review/RIGHTS-AND-PROVENANCE.md`. `Refined Moments.mp3` stays private.

## KAI Phase 4A

No media file was added, changed, regenerated or uploaded; `pnpm verify:assets` and `pnpm verify:static` (both bases, the original film's four files byte for byte) pass. Publication-rights checklist (full table in `artifacts/p4a-review/KAI-PHASE-4A-REVIEW.md`, section 14): confirmed for Instrument Serif and Manrope (SIL OFL 1.1, notices shipped), the synthesised sound (project code, no samples) and GSAP 3.15.1 (standard no-charge licence, free commercial use). Owner-reported, not independently verified: the Dreamina film and its four delivery copies, including whether its mark may be concealed (the current Dreamina terms, updated 22 January 2026, were read and do not settle it); KAI-IMG-01 to 10 (origin and licence not documented). Concealing a watermark does not establish permission. The Suno track stays private. A share image (`og:image`) would be a new derivative and needs an approved phase.

## KAI V2.23

No media file was added, changed, regenerated or uploaded. The site's film is the original commercial: `kai-midnight-desktop.mp4` (`22C54A1A…C06CFB`), `kai-midnight-mobile.mp4` (`0DC94832…22F1A2F`), `kai-film-poster.webp` (`279EA648…85B2`) and `kai-film-final.webp` (`CD73A422…7FBE`), unchanged since Phase 2; `pnpm verify:static` now fails if any of them is missing or changed. The owner accepted the film's differences from the canonical product for this fictional portfolio; its publication rights (Dreamina, user-confirmed authorisation, not independently verified, mark concealed by the CSS overlay) still need review, as do KAI-IMG-06 to 10, and the Suno track stays private. The V2.22 candidate renders remain ignored local files in `artifacts/v222-film/`. `pnpm verify:assets` passes.

## KAI V2.22

No media file in the repository was added, changed or uploaded, and the site's film and its four delivery files are unchanged. The local commercial was rendered from the root originals KAI-IMG-01, 05, 06, 07, 08 and 10 (their SHA-256 match the table below) and the two canonical masters read in place (`149A338C…D13A2`, `ED30433D…D394`), all opened read-only. KAI-IMG-02, 03, 04 and 09 and every frame of the current film were not used. The `REF-A`/`REF-B` PNGs in `artifacts/v30-asset-generation/` are lossy WebP round-trips (up to 55 levels off the masters) and were not used. All renders (1920 × 1080 masters, site-size copies, previews, frames) are ignored local files in `artifacts/v222-film/`. A film that replaces the current one would be entered here with its name, size, SHA-256 and licence record before use. `pnpm verify:assets` passes.

## KAI V2.21

No media file was added, changed, regenerated or uploaded, and the film is unchanged. Contact sheets of the film and the references for the continuity audit (`artifacts/v221-review/frames/`) are ignored local evidence read from the existing delivery copy and WebP derivatives. The definitive film is specified, not made: it would be a new original with its own name, size, SHA-256 and licence record, entered here before use. KAI-IMG-02 (cocoa-pod wrapper) and KAI-IMG-04 (star-mould break) are not references for it. `pnpm verify:assets` passes.

## KAI V2.20

No media file was added, changed, regenerated or uploaded, and the film is unchanged. The closing plate is still SVG drawn from code. Sound is unchanged (procedural, no audio file); `Refined Moments.mp3` stays private and unused. The minimum recorded-asset plan (recording specification, tab "V2.20 minimum asset plan") lists recordings that do not exist yet; each must be entered here with source, licence and SHA-256 before use. `pnpm verify:assets` passes.

## KAI V2.19

No media file was added, changed, regenerated or uploaded. The engraver's plate is SVG drawn at runtime and prerendered from code (`src/lib/engraving/mould.ts`); it is not an image asset. Sound is unchanged (procedural, no audio file). `Refined Moments.mp3` stays private and unused.

## KAI V2.18

No media file was added, changed, regenerated or uploaded. Sound is still synthesised at runtime by code (`src/lib/sound/cinema.ts`); no audio file exists in the source or the build and none is requested. `Refined Moments.mp3` stays private and unused. Review renders (`artifacts/v218-review/sound/wav/*.wav`) are ignored local evidence. Recorded assets, if approved later, must be listed here with source, licence and SHA-256 before use (see the recording specification). `pnpm verify:static` (both bases) and `pnpm verify:assets` pass.

## KAI V2.17

No media file was added, changed, regenerated or uploaded, and no photograph was retouched. Sound is still synthesised at runtime by code (`src/lib/sound/cinema.ts`, with V2.16's `voices.ts` kept); no audio file exists in the source or the build and none is requested. `Refined Moments.mp3` stays private and unused. The review renders (`artifacts/v217-review/sound/wav/*.wav`) are ignored local evidence, not site assets. `pnpm verify:static` (both bases) and `pnpm verify:assets` pass.

## KAI V2.16

No media file was added, changed, regenerated or uploaded. Sound is synthesised at runtime by code (`src/lib/sound/`), so no audio file exists in the source or the build and none is requested; `Refined Moments.mp3` stays private and unused. Review renders (`artifacts/v216-review/sound/*.wav`) are ignored local evidence, not site assets. `pnpm verify:static` (both bases) and `pnpm verify:assets` pass.

## KAI V2.15

No media file was added, changed, regenerated or uploaded, and no audio enters the site. The engraving is a CSS mask (repeating linear gradient) on the existing text lockup; the edition uses only the V2.14 approved facts. `pnpm verify:static` (both bases) and `pnpm verify:assets` pass.

## KAI V2.14

No media file was added, changed, regenerated or uploaded, and no audio enters the site. The Midnight Caramel Edition is text beneath the existing master photograph (KAI-IMG-01's WebP derivatives); the sighting is a CSS mask and a 1px gradient that only take light away; the phone camera slides `object-position` within the existing crop and pushes in at most 1.14x the frame. The Liquid photograph's cocoa foot is a CSS gradient. The only product facts shown are those printed on the approved wrapper (KAI Chocolate, Midnight Caramel, dark chocolate with caramel and roasted almonds, 70 g) or visible on the bar (eight panels, one KAI emboss); "Depth, softness, texture" is marked as imagined. `pnpm verify:static` (both bases) and `pnpm verify:assets` pass.

## KAI V2.13

No media file was added, changed, regenerated or uploaded, and no audio enters the site. The viewfinder is CSS gradients and the rack focus is a short CSS filter on the existing interior photograph; it ends on the unfiltered image. Audio review: the only audio file on this machine inside the project is `Refined Moments.mp3` (SHA-256 unchanged, `EFDDD8D2…2FC16`), a Suno free-plan output with no licence document; it stays private and excluded, so the sound concept is deferred.

## KAI V2.12

No media file was added, changed, regenerated or uploaded. The published WebP derivatives, fonts and film delivery copies are byte-identical to V2.11 (`pnpm verify:static` and `pnpm verify:assets` pass). The halves' shade, the lens feather and the closing dusk are CSS gradients and masks over the existing photographs; they only take light away.

## KAI V2.11

No media file was added, changed, regenerated or uploaded. The 20 published WebP derivatives and the film delivery copies are byte-identical to V2.10 (`pnpm verify:static` and `pnpm verify:assets` pass). The macro's second half in the Geometry snap is a second `<img>` of the same KAI-IMG-07 derivative (decorative, `aria-hidden`, not displayed at rest); it shares the URL, so it is not downloaded twice. Phones no longer show three crops of KAI-IMG-10; they pan one frame of it.

## KAI V2.10 supplied photographs

Supplied by the user on 2026-11-27 as attachments to the V2.10 brief and copied byte-for-byte from the user's Downloads folder to the project root, where `/KAI-IMG-*.png` keeps them out of Git. They were not regenerated, retouched or uploaded anywhere. All five are RGB PNG, 1672 x 941, with no embedded ICC profile; origin and generator were not stated, so provenance and publication rights are **pending review** (`publicBuildApproved: false` in the manifest, as for the original set).

| ID         | File                                   |     Bytes | SHA-256                                                            |
| ---------- | -------------------------------------- | --------: | ------------------------------------------------------------------ |
| KAI-IMG-06 | `KAI-IMG-06 — The Signature Break.png` | 2,310,137 | `66FA55DE6E4AF71E4911A4F8774693309F74B53EC5E6C05BB2B65E057C585A7B` |
| KAI-IMG-07 | `KAI-IMG-07 — The Art of Detail.png`   | 2,003,955 | `944144F5E31D538B01318BF3B53314FD23D443AA9D58EE5E50168A938EAB70D9` |
| KAI-IMG-08 | `KAI-IMG-08 — Beneath the Surface.png` | 2,008,307 | `BA6A689A7513F9F7EF920F630D1CED9776EBCE37103D647B0C16B9662EB90CE3` |
| KAI-IMG-09 | `KAI-IMG-09 — The Midnight Ritual.png` | 2,071,365 | `7C7F3A3E76A19F564722CD40218B70CAED91B79096197C7C3C87C436209E8F11` |
| KAI-IMG-10 | `KAI-IMG-10 — Three Elements.png`      | 2,047,425 | `79CA177729B2BC5C9B044CC310F6C9D97285D940A4E2E526AA7A4E30A750FFD0` |

Review against the canonical mould: IMG-06 shows two 2 x 2 pieces (eight panels), lined-half pyramids and the KAI emboss on the upper piece, with caramel and almonds in the break; the two pieces are turned relative to each other, which reads as a break, not a mould change. IMG-07 is a macro of the lined facets and one emboss. IMG-08 shows the shell wall, glossy caramel and halved almonds. IMG-09 shows the canonical wrapper (its printed text, including a weight, is not repeated in site copy) beside broken pieces. IMG-10 shows smaller broken pieces with a pool of caramel and almonds. Limitation: every source is 1672 px wide, so the site never pushes a photograph past about 1.22x on screen.

Derivatives (`python scripts/optimize-images.py --supplied`, Pillow, Lanczos, WebP quality 88, method 6), published from `static/media/images/` and recorded in `src/lib/media/supplied-image-derivatives.json`; 20 files, 1,928,598 bytes:

| Key             | 480                    | 800                    | 1200                    | 1672                    |
| --------------- | ---------------------- | ---------------------- | ----------------------- | ----------------------- |
| signature-break | 31,136 `E0562D98…E3EE` | 77,840 `DB50C08C…1E63` | 147,284 `63FCFCA2…B1B7` | 234,586 `1100B198…19A4` |
| surface-macro   | 27,840 `77ECA267…2B43` | 56,814 `B513AD8B…9D31` | 100,932 `D6AB1FE3…FDDB` | 153,368 `BF2C6EAE…37F5` |
| interior        | 29,956 `8C79696A…669A` | 63,636 `34697EFB…B146` | 114,346 `95BAE6C0…6ED6` | 174,100 `4602EC09…0173` |
| ritual          | 21,752 `217160C7…580D` | 52,238 `A6447099…5365` | 102,064 `EBD4F279…EAB6` | 167,564 `BB3EDA23…14EF` |
| elements        | 27,618 `A8DAA93D…746B` | 61,678 `558DB3B8…0233` | 109,730 `1FA2A41F…5468` | 174,116 `B7276BA7…F650` |

Full hashes are in the JSON file; `pnpm verify:static` accepts only these exact bytes and refuses any original's bytes in a build.

## KAI V2.9 media status

KAI-IMG-06 Canonical Break, KAI-IMG-07 Geometric Surface Macro, KAI-IMG-08 Caramel Interior Macro and KAI-IMG-09 The Midnight Ritual had not been supplied: none was in the project folder, the repository, the Desktop, Downloads, Pictures, Documents or the project library (searched 2026-11-27), so none was reviewed, approved or integrated and no image was rejected. No media was added, generated, re-encoded, cropped, renamed or edited. The new survey only darkens the existing kai-canonical-bar WebP set on screen (a CSS mask) and draws copper lines over it; the push-in stays at the V2.6 1.06× (no new magnification). The mould conflict recorded in V2.8 remains: the cut still goes from the canonical bar to the star-mould break photograph until KAI-IMG-06 exists. After the phase all seven originals matched the audit (`pnpm verify:assets`) and both canonical masters matched `149A338C…D13A2` and `ED30433D…1D394`; `static/` and `src/lib/media` have no diff, and both static builds contain 55 files and 46 asset references.

## KAI V2.8 media status

No media was added, generated, re-encoded, cropped, renamed or edited, and the site requests no 3D model, texture or engine. The procedural 3D prototype draws its bar entirely in code; its review page used a local copy of the existing `kai-break-1672.webp` and the two font files inside ignored `artifacts/v28-review/proto/`, never in `static/` or a build. Finding: the approved set contains two chocolate moulds. kai-canonical-bar and kai-master's bar show the canonical eight-panel pyramid mould with lined halves and the KAI emboss; the film (and so its poster and final frame) and kai-break show a radial star mould. Five new photographs are proposed, not made, with complete prompts in `artifacts/v28-review/ASSET_DIRECTION.md`: KAI-IMG-06 Canonical Break (high priority, resolves the mould conflict), KAI-IMG-07 Geometric Surface Macro (high), KAI-IMG-08 Caramel Interior Macro (medium), KAI-IMG-09 The Midnight Ritual lifestyle (medium, optional) and KAI-IMG-10 Foil Detail (low). Each needs approval before integration and would use the existing derivative workflow. No image-generation tool is installed locally and no external service was used. After the phase all seven originals matched the audit and both canonical masters matched `149A338C…D13A2` and `ED30433D…1D394`; `static/` and `src/lib/media` have no diff.

## KAI V2.7 media status

No media was added, re-encoded, cropped, renamed or edited, and no photograph is reused: the two new chapters (The KAI philosophy and The Midnight Ritual) are set in type with an inline SVG line drawing of the wrapper's copper peaks, drawn in code (`PeakLine.svelte`), not traced from or derived from any image file. The film, poster, final frame, playback logic and masking overlay are unchanged, and scrolling never drives the film. After the phase all seven originals matched the audit and both canonical masters matched `149A338C…D13A2` and `ED30433D…1D394`. `static/` and the media JSON have no diff, and both static builds still contain 55 files and 46 asset references.

## KAI V2.6 media status

No media was added, re-encoded, cropped, renamed or edited. The motion transforms, clips or shades the existing WebP sets on screen only; no photograph is cloned (the rejected facet prototype cloned the break image temporarily and was removed). The break photograph's `sizes` is now `100vw`, so browsers choose a larger existing WebP from the same approved set for its full-screen stage. The film, poster, final frame, playback logic and masking overlay are unchanged, and scrolling never drives the film. Hash results are recorded in PROJECT_STATUS.md.

## KAI V2.5 media status

No media was added, re-encoded, cropped, renamed or edited, and no image is shown twice: the motion only transforms, clips or shades the existing WebP sets on screen (the Geometry bar is never scaled on entrance; in the held passage it is pushed in to at most 1.05×). The film, poster, final frame, playback logic and masking overlay are unchanged, and scrolling never drives the film. After the phase all seven originals matched the audit and both canonical masters matched `149A338C…D13A2` and `ED30433D…1D394`. `static/` and the media JSON have no diff.

## KAI V2.4 media status

No media was added, re-encoded, cropped, renamed or edited. The two close-ups and the Tasting Ritual lens, which were CSS crops of the wrapper, bar and break WebP sets, are removed, so each approved photograph now appears once. The Geometry bar is shown larger from 1024px (at most its 1672px source width, so never upscaled) and still at its full source ratio; its `sizes` hint changed from 75vw to 96vw on wide screens, which selects from the same approved WebP set. The film, poster, final frame, playback logic and masking overlay are unchanged. After the phase all seven originals matched the audit and both canonical masters matched `149A338C…D13A2` and `ED30433D…1D394`. `static/` and the media JSON have no diff.

## KAI V2.3 media status

No media was added, re-encoded, cropped, renamed or edited, and no close-up framing changed (a re-aimed Signature close-up was prototyped in the browser only and rejected). The film, poster, final frame, playback logic and masking overlay are unchanged. After the phase all seven originals matched the audit and both canonical masters matched `149A338C…D13A2` and `ED30433D…1D394`. `static/` and the media JSON have no diff.

## KAI V2.2 media status

No media was added, re-encoded, cropped, renamed or edited. The full-bleed desktop film is the same H.264 delivery file at its original 1248:704 ratio, uncropped; at 1920×1080 it is shown at 1.42× its source width in CSS pixels (V2.1: 1.13×), and at 1440×900 at 1.15× (V2.1: 0.90×). The poster, final frame, playback logic and masking overlay are unchanged. The film map and contact sheet in `artifacts/v22-review/filmmap/` were drawn in the browser from the delivery file; nothing was written beside it. After the phase all seven originals matched the audit and both canonical masters matched `149A338C…D13A2` and `ED30433D…1D394`. `static/` and the media JSON have no diff.

## KAI V2.1 media status

No media was added, re-encoded, cropped, renamed or edited. The larger desktop film is the same H.264 delivery file shown at its original 1248:704 ratio, at most 1.13× its source width in CSS pixels. The poster, final frame, playback logic and the masking overlay are unchanged; only the small in-film signature text is hidden on desktop. After the phase all seven originals matched the audit and both canonical masters matched `149A338C…D13A2` and `ED30433D…1D394`. `static/` and the media JSON have no diff.

## KAI V2 media status

No media was added, re-encoded, renamed or edited. The close-ups and the Tasting Ritual lens reuse the existing wrapper, bar and break WebP sets, scaled uniformly by CSS inside clipped windows, with the same `sizes` as their wide shots. The film, poster and final frame are unchanged. After the phase all seven originals matched the audit and both canonical masters matched `149A338C…D13A2` and `ED30433D…1D394`. `static/` and the media JSON have no diff.

## Phase 3.14 media status

No media was added, re-encoded, renamed or edited. The closing shot reuses the existing master WebP set, cropped only by CSS below 1024px. After the phase, all seven originals matched the audit and both canonical masters matched `149A338C…D13A2` and `ED30433D…1D394`. `static/` and the media JSON have no diff.

## Phase 3.13 media status

No media was added, re-encoded, renamed or edited. After the phase all seven originals matched the audit and both canonical masters matched `149A338C…D13A2` and `ED30433D…1D394`. `static/` and the media JSON have no diff.

## Phase 3.12 media status

No media was added, re-encoded, renamed or edited. The redesign reuses the existing WebP and film delivery files. After the phase, all seven originals matched the audit and both canonical masters matched `149A338C…D13A2` and `ED30433D…1D394`. `static/` and the media JSON have no diff.

## Phase 3.9B canonical image trial

Both masters were made with OpenAI ImageGen during Phase 3.9A for the fictional KAI campaign. They remain outside this repository under `kai-phase-39a` in the local visualization workspace. KAI-IMG-01 supplied wrapper artwork and the eight-panel molding reference. KAI-IMG-04 informed the bar study's lighting and material only.

- `kai-candidate-01-canonical-wrapper.png` — 1672 × 941, 1,990,907 bytes, SHA-256 `149A338C79852E096B16C2CB2CC73BA8573EFFAB0A54243EB57AEDBDA15D13A2`.
- `kai-candidate-02-canonical-bar.png` — 1672 × 941, 2,617,959 bytes, SHA-256 `ED30433D08B696CD5D45186E4748D588D1E2E8F417C76B854D72A013EC31D394`.
- Regenerate only the trial derivatives with `python scripts/optimize-images.py --canonical-dir "<external master folder>"`. Add `--check` for hash validation only. The workflow checks both exact source names and hashes before writing, then uses the established Pillow Lanczos resize and WebP quality 88, method 6. No previous output names are reused.
- The exact sizes and delivery hashes are in `src/lib/media/canonical-image-derivatives.json`. Widths are 480, 800, 1200 and 1672 pixels. The eight WebPs total 823,242 bytes. These files are allowlisted for the local test builds. Source artwork provenance and output publication clearance remain open. Verify the wrapper's fine print against approved artwork before any public use. The Dreamina and Suno limitations remain in force.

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

## Phase 2 approved delivery copies

All seven audited originals remain private and unchanged. The following four derivatives are deliberate local application build inputs, not independent publication-rights clearance. Exact SHA-256, dimensions, bytes and encoding flags are centralized in `src/lib/media/video-derivatives.json`, which the output checker uses as an exact-hash allowlist.

- `static/media/video/kai-midnight-desktop.mp4`: 1248 × 704, 7,618,528 bytes; silent H.264 Main, level 3.1, yuv420p, CFR 24 fps, 485 frames, 20.208333s. CRF 22.
- `static/media/video/kai-midnight-mobile.mp4`: 936 × 528, 3,800,719 bytes; same codec/profile/pixel format/frame rate/duration; CRF 23.
- `static/media/video/kai-film-poster.webp`: 1248 × 704, 53,438 bytes; first source frame, WebP quality 86.
- `static/media/video/kai-film-final.webp`: 1248 × 704, 90,954 bytes; source frame extracted 0.1s before end, WebP quality 86.

Total delivery copies: 11,563,639 bytes. A viewport requests one MP4, not both; reduced-motion, unsupported and no-JavaScript sessions request no MP4. The first-frame still is always available. No soundtrack or audio derivative is included.

Tool: `ffmpeg version 9.0.2-essentials_build-www.gyan.dev`, portable ZIP from https://www.gyan.dev/ffmpeg/builds/ffmpeg-release-essentials.zip. Provider linked by https://ffmpeg.org/download.html. Download verified against the provider's SHA-256: `60F467265B1E312373DBCD92200C2618A74850F98D3D078E94296BB3FA2047BA`. This verifies archive integrity against that provider, not an independent upstream signature. No global network, system PATH or package configuration was changed. Tools/archive remain ignored and outside public output.

Exact video transform, applied to the private source (the script supplies literal filenames safely):

```text
ffmpeg -i SOURCE -map 0:v:0 -an -map_metadata -1 -vf fps=24,scale=1248:704:flags=lanczos -c:v libx264 -preset slow -crf 22 -profile:v main -level:v 3.1 -pix_fmt yuv420p -movflags +faststart DESKTOP
ffmpeg -i SOURCE -map 0:v:0 -an -map_metadata -1 -vf fps=24,scale=936:528:flags=lanczos -c:v libx264 -preset slow -crf 23 -profile:v main -level:v 3.1 -pix_fmt yuv420p -movflags +faststart MOBILE
ffmpeg -i SOURCE -frames:v 1 -c:v libwebp -quality 86 POSTER
ffmpeg -sseof -0.1 -i SOURCE -frames:v 1 -c:v libwebp -quality 86 FINAL
```

The 24fps conversion rounds duration to 485/24 seconds. Both files have `moov` at byte 32, before `mdat` (desktop 6521, mobile 6709). ffprobe verified one H.264 video stream and no audio; full-frame contact sheets and rendered 0/5/10/15/20s samples were visually reviewed. Initial CRF20/22 copies were 10.08/4.37MB; the reviewed final CRF22/23 copies meet the suggested ranges without visible loss of key caramel/packaging detail in sampled captures. This is visual assessment, not a claim of mathematically lossless compression.

The encoding process does not crop, mask or remove watermarks: both video copies and extracted stills retain their source pixels. Concealment is performed only by the separately replaceable CSS presentation layer under user-confirmed authorization. No license document has been supplied; publication verification remains open. Suno free-plan audio remains excluded from the website and production output.
