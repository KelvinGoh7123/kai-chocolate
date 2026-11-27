# Engineering boundaries

## Scope and authorization

- KAI V2.11 (cinematic mastering and signature interactions): the Geometry hold is 110vh, the contrast hold 100vh and the philosophy hold 50vh; the macro (KAI-IMG-07) snaps along a facet groove and the canonical break (KAI-IMG-06) is found in the gap, so the two photographs are only clipped and moved, never morphed or doubled at rest. Chapters are numbered 01 to 05 (no timecodes, nothing that reads as a playback clock); the three intertitles carry no number. The slim copper chapter index (`ChapterIndex.svelte`) is plain fragment navigation on screens of at least 1024×640, waits beyond the edge while the film is on screen (keyboard focus still shows it) and needs scripts; header and footer navigation serve without them. Interaction lines are one short move each (`.kai-line`): no magnetic buttons, custom cursors, glows or idle motion. No "Experience again" control was added, because it would duplicate "Back to top" or change film playback. Every V2.10 boundary below still applies.
- KAI V2.10 (cinematic sensory experience): the five supplied photographs KAI-IMG-06 to 10 are approved by the user for the site and are used only through their WebP derivatives (`supplied-image-derivatives.json`); the PNG originals stay at the root, ignored, and are verified by `pnpm verify:assets`. Never regenerate, retouch, upscale or upload them to an external service without approval. Their publication-rights review stays outstanding. V2.10 added one unnumbered chapter, The art of contrast (`#contrast`), whose desktop hold is CSS sticky with no controls. No camera move may enlarge a photograph past about 1.22x its source on screen; a closer view must be another photograph. Every V2.9 boundary below still applies.
- KAI V2.9 (cinematic photographic experience, "From Sculpture to Sensation"): the canonical-photography direction is approved and the procedural 3D bar stays rejected. New photographs KAI-IMG-06 to 09 may be integrated only after they are supplied and pass the checks in ASSET_DIRECTION.md (canonical mould, eight panels, KAI emboss, colour, caramel and almonds, light, crop safety, resolution); none had been supplied when V2.9 was built, so the site uses only the approved set. Lighting over a photograph may only take light away (a lamp), never paint highlights onto it; drawn copper lines are allowed as graphics. Every other V2.8/V2.7 boundary below still applies.
- KAI V2.8 (sculptural product study): real-time 3D may be prototyped only outside the site (ignored `artifacts/`), with local tools and no new package; integrating a rendering engine, installing a dependency (including Three.js) or adding any new photograph needs explicit user approval first. Shipped V2.8 changes stay within the V2.7 boundaries below (no WebGL on the site). Kinetic emphasis must never take essential text below 4.5:1, and the philosophy hold must follow resizes. New assets must follow the canonical mould described in DESIGN_SYSTEM.md.
- Work in focused, explicitly approved implementation phases. Previous authorization was KAI V2.7, brand storytelling, content expansion and kinetic motion: new sections are allowed where they genuinely improve the brand experience (V2.7 added two unnumbered intertitles, The KAI philosophy and The Midnight Ritual, and a richer Tasting Ritual), with original editorial copy, kinetic typography, scroll-drawn SVG line art from the wrapper's copper peaks and choreography that changes composition with scroll. The V2.6 motion system stays: GSAP/ScrollTrigger timelines, scrubbing, CSS sticky, transforms and clip-path; holds are desktop-only, never contain interactive controls, add no empty scroll and have a natural mobile alternative and none under reduced motion. Keep the V2.4 visual design, the V2.3 CSS opening, the hero and its film, The Midnight Minute identity and its five chapter timecodes (intertitles carry none), fonts, colours and the approved product imagery; do not bring back the close-ups or the Tasting Ritual lens removed in V2.4, and never leave a duplicate photograph on the resting page. No new images, media, product facts (cocoa percentages, nutrition, certifications, origins, processes, prices, awards, company history), testimonials, reviews, e-commerce, forms, WebGL, smooth-scrolling libraries, loading screens or infinite loops. The film files, its playback semantics and every media byte stay unchanged.
- Preserve video playback policy and controls, original and delivery media bytes, fonts, palette, GSAP foundation and static/base-path behavior. No video replacement, re-encoding, playback changes, audio, new dependencies, new media, deployment or later phases. Keep section IDs and deep links, strong headings, accurate hero copy, "Crafted for the Moment.", "KAI Chocolate — Midnight Caramel" and the fictional disclosure. Improve supporting copy without invented claims; sensory language is imagined, not taste-test evidence. Use short once-only entrances or position-locked scrubs, native scrolling and complete reduced-motion/no-JavaScript/failed-initialization fallbacks. Never scroll-link film playback, add loops or lay effects over the film; the film's stage may recede as the visitor leaves the hero, with playback and controls untouched; no GSAP pins. Add no developer/technology content to the brand website.
- Use feature branches. Keep `main` stable; the initial documentation baseline is explicitly approved on `main`.
- Do not create remotes, push, merge, rebase, delete branches, destructively reset, or deploy without explicit permission.
- Implement directly in this project directory as requested; do not relocate the project into another worktree.

## Original media and licensing

- Preserve all seven root-level media files listed in ASSET_INVENTORY.md, including exact names, locations, bytes, and SHA-256 hashes.
- Never delete, rename, move, overwrite, recompress, modify, or force-add the originals.
- Exclude originals from ordinary Git tracking, public static assets, and production build inputs.
- Generate derivatives only when the current phase explicitly allows them, using separate output names and directories. Phase 3 reuses the approved WebP and silent MP4 delivery copies without re-encoding; no new media derivatives are authorized. Keep exact public derivative/font hashes in the publication inventory.
- Dreamina website presentation and watermark-concealing CSS overlays are user-confirmed authorization, not independently verified. Preserve the watermark in the original and defer implementation/publication checks.
- The Suno free-plan soundtrack remains private and excluded from public builds pending licensing review.
- Git ignore rules do not prevent publication; inspect production output separately.

## Engineering

- Use pnpm and the official npm registry. Pin direct package versions and commit only a genuine package-manager-generated pnpm-lock.yaml.
- Use SvelteKit, Svelte 5, strict TypeScript, Tailwind CSS 4, and adapter-static. No server-only application features.
- Do not introduce unnecessary dependencies. GSAP/ScrollTrigger are authorized in Phase 3; do not add another scrolling/animation library.
- Preserve GitHub Pages compatibility: prerender static HTML, configure deployment base paths, and avoid root-relative asset assumptions.
- Use semantic HTML, keyboard-accessible controls, visible focus, responsive layouts, and reduced-motion support.
- Keep content readable without JavaScript or animation. Avoid layout shifts and horizontal overflow.
- Never commit secrets, environment files, dependencies, caches, generated builds, or test artifacts.

## Evidence and documentation

- Document assumptions, unresolved issues, rights status, and actual progress in the six project documents.
- Before commits, inspect staged names and diff; run `git diff --check` and `git diff --cached --check`.
- Run relevant Svelte/TypeScript, lint, formatting, unit, build, static-output, and media-integrity checks when available.
- Run browser smoke tests only when their dependencies and browser environment are available.
- Never claim unexecuted checks passed. Record exact blockers and distinguish failures from skipped checks.
- Report local commit hashes and branch state. Stop at the approved phase boundary.
