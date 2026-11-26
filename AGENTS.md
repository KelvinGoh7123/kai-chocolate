# Engineering boundaries

## Scope and authorization

- Work in focused, explicitly approved implementation phases. Current authorization is KAI V2.4, editorial refinement: review Signature, Geometry, the Tasting Ritual presentation and the visible copy against KAI V2.3 at 320–1920px, and keep only changes that are visibly stronger in a browser comparison; the hero, video playback, The Midnight Minute identity, chapter timecodes, fonts, colours, the Final Reveal and the approved product imagery stay as in V2.3. No new sections, features, effects, images or invented product facts. The film files, its playback semantics and every media byte stay unchanged.
- Preserve video playback policy and controls, original and delivery media bytes, fonts, palette, GSAP foundation and static/base-path behavior. No video replacement, re-encoding, playback changes, audio, new dependencies, new media, deployment or later phases. Keep section IDs and deep links, strong headings, accurate hero copy, "Crafted for the Moment.", "KAI Chocolate — Midnight Caramel" and the fictional disclosure. Improve supporting copy without invented claims; sensory language is imagined, not taste-test evidence. Use short once-only entrances, native scrolling and complete reduced-motion/no-JavaScript/failed-initialization fallbacks. No scroll-linked film, pins, loops or effects over the film. Add no developer/technology content to the brand website.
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
