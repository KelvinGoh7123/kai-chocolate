# Engineering boundaries

## Scope and authorization

- Work in focused, explicitly approved implementation phases. Current authorization is Phase 1 static visual design only (2026-11-13).
- Phase 1 permits responsive photographic storytelling, optimized WebP derivatives of the five supplied PNGs, and verified open-licensed self-hosted fonts. Do not implement video/audio playback, watermark overlays, GSAP, or later-phase motion.
- Use feature branches. Keep `main` stable; the initial documentation baseline is explicitly approved on `main`.
- Do not create remotes, push, merge, rebase, delete branches, destructively reset, or deploy without explicit permission.
- Implement directly in this project directory as requested; do not relocate the project into another worktree.

## Original media and licensing

- Preserve all seven root-level media files listed in ASSET_INVENTORY.md, including exact names, locations, bytes, and SHA-256 hashes.
- Never delete, rename, move, overwrite, recompress, modify, or force-add the originals.
- Exclude originals from ordinary Git tracking, public static assets, and production build inputs.
- Generate derivatives only when the current phase explicitly allows them, using separate output names and directories. Phase 1 allows deliberate WebP image derivatives, never video or audio derivatives. Keep exact public derivative/font hashes in the publication inventory.
- Dreamina website presentation and watermark-concealing CSS overlays are user-confirmed authorization, not independently verified. Preserve the watermark in the original and defer implementation/publication checks.
- The Suno free-plan soundtrack remains private and excluded from public builds pending licensing review.
- Git ignore rules do not prevent publication; inspect production output separately.

## Engineering

- Use pnpm and the official npm registry. Pin direct package versions and commit only a genuine package-manager-generated pnpm-lock.yaml.
- Use SvelteKit, Svelte 5, strict TypeScript, Tailwind CSS 4, and adapter-static. No server-only application features.
- Do not introduce unnecessary dependencies. GSAP/ScrollTrigger are deferred until a phase requires animation.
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
