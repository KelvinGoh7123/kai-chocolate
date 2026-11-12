# KAI Chocolate — Midnight Caramel

Crafted for the Moment.

A fictional chocolate brand and personal portfolio project. This is a cinematic advertisement website, not an e-commerce business.

## Current state

Phase 0 is approved. This baseline records the audited source assets and engineering boundaries before application setup. No application dependencies are installed in this commit.

## Intended foundation

SvelteKit + Svelte 5, strict TypeScript, Tailwind CSS 4, pnpm, ESLint, Prettier, Vitest, Playwright, and `@sveltejs/adapter-static`. Node.js 24.13.0 is the audited development runtime. GSAP/ScrollTrigger are deferred until required.

The application will prerender static HTML. Local development uses `/`; a future GitHub Pages project build must accept a configurable path such as `/kai-chocolate`. No repository, remote, CI deployment, or hosting setup is authorized.

## Media and rights

Seven original assets stay untouched at the project root and are ignored by Git. See ASSET_INVENTORY.md for exact metadata and SHA-256 hashes. Originals must not be imported or copied into public build inputs. The Suno soundtrack remains private pending review. Dreamina overlay authorization is user-confirmed, not independently verified.

## Project records

- AGENTS.md: engineering and approval boundaries.
- PROJECT_PLAN.md: implementation tasks and future phase boundaries.
- PROJECT_STATUS.md: actual progress and verification evidence.
- DESIGN_SYSTEM.md: brand, typography, layout, and accessibility strategy.
- ASSET_INVENTORY.md: original assets, rights, derivative plans, and preservation evidence.

Git ignore rules are not a backup. Preserve a separate backup of the original media before relying on this repository for source-code recovery.
