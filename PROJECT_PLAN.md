# Phase 0 Foundation Implementation Plan

**Goal:** Create a verified, minimal static SvelteKit application and protected local Git history without implementing the homepage.

**Architecture:** A prerendered route uses shared brand tokens and system font fallbacks. A typed media manifest contains metadata only; public build inputs contain no original media. An environment-aware SvelteKit base path supports local root URLs and future GitHub Pages project URLs.

**Tech stack:** Node.js 24.13.0, pnpm, SvelteKit/Svelte 5, strict TypeScript, Tailwind 4, adapter-static, ESLint, Prettier, Vitest, Playwright.

**Spec:** User-approved Phase 0 implementation instructions in this chat, 2026-11-12. Execute in place on `feat/phase-0-foundation`; no extra worktree or implementation approval round is required.

## Global constraints

- Preserve all seven originals and their audited SHA-256 hashes.
- Use exact compatible package versions and a genuine pnpm-generated lockfile.
- Use the official registry; do not change global network configuration or use mirrors.
- Stop dependency-dependent work if required packages cannot be obtained.
- No homepage sections, video playback, derivatives, overlays, animation packages, remotes, merge, push, or deployment.

## Review focus

- Nonempty deployment base paths must preserve navigation and generated asset references.
- Missing local originals must not prevent application builds; integrity checks must report missing files explicitly.
- Private source media must remain absent from Git and public build output.
- Small viewports, keyboard navigation, reduced motion, and JavaScript-disabled reading must remain usable.
- Documentation must distinguish actual checks from intended future behavior.

## Task 1: Protected Git baseline

- [x] Compare seven originals to the audit; verify no preexisting repository or application.
- [x] Initialize `main`; add ignore rules, line-ending rules, and six baseline documents.
- [x] Inspect staged files, verify all seven originals are ignored, and run whitespace checks.
- [x] Commit baseline on `main`; switch to `feat/phase-0-foundation`.

## Task 2: Verified dependencies and static configuration

Files: package.json, pnpm-lock.yaml, .npmrc, .node-version, tsconfig.json, vite.config.ts, vitest.config.ts, eslint.config.js, .prettierrc.json, .prettierignore, playwright.config.ts, src/app.d.ts, src/app.html, src/routes/+layout.ts, static/.nojekyll. SvelteKit 3 configuration lives in the Vite plugin, not a svelte.config.js file.

- [x] Query official package metadata and select intersecting peer/engine ranges.
- [x] Pin direct versions; install with pnpm and preserve the genuine lockfile.
- [x] Configure strict checking, Tailwind's Vite plugin, adapter-static, and prerendering.
- [x] Configure a validated deployment base path through `BASE_PATH`, with `/` locally.
- [x] Add meaningful scripts for checks, unit tests, build, browser tests, static output, and original integrity.

## Task 3: Minimal shell and media boundaries

Files: src/app.css, src/routes/+layout.svelte, src/routes/+page.svelte, src/lib/media/manifest.ts, src/lib/config/base-path.js, tests/unit/base-path.test.ts, tests/unit/media.test.ts, tests/smoke.spec.ts, scripts/verify-originals.mjs, scripts/verify-static.mjs.

- [x] Write tests for base-path validation and source-media publication boundaries before implementing their behavior.
- [x] Run failing tests once required tooling is installed; implement only the tested behavior.
- [x] Add brand metadata, one accessible heading, responsive shell, visible focus, and system font fallbacks.
- [x] Define seven typed asset records with identity, hashes, intended use, derivative names, focal points, rights, and performance notes.
- [x] Verify that the shell imports no original media and contains no video or animation features.

## Task 4: Verification and focused local commit

- [x] Run type checking, ESLint, Prettier, unit tests, root and `/kai-chocolate` production builds, static-output checks, and original hash comparison.
- [x] Run browser smoke tests if available; otherwise record the exact limitation.
- [x] Review the whole branch against the approved scope and resolve material findings.
- [x] Update all project records with actual package versions, commands, results, and remaining decisions.
- [x] Inspect staged changes; run whitespace checks; commit foundation locally on the feature branch.
- [x] Verify branch state, ignored originals, unchanged hashes, and no remotes. Stop.

## Future phases (not authorized)

Phase 1 proposal: approve typography and static responsive composition, then implement image-led sections using separately authorized image derivatives. Cinematic playback, overlays, and storytelling motion require a later explicit scope. Publication and deployment remain separate approval gates.
