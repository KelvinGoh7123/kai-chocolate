# KAI Chocolate — Midnight Caramel

Crafted for the Moment.

**KAI Chocolate is a fictional brand.** This is a personal portfolio project: a cinematic, single-page advertisement for an imagined chocolate bar, Midnight Caramel. Nothing is for sale, and the site makes no real product claims (no ingredient origins, nutrition, certifications, prices or reviews).

**Live site:** _not yet published_ (planned: GitHub Pages at `https://kelvingoh7123.github.io/kai-chocolate/`, once the owner approves publication).

## Overview

The site is cut like one directed commercial, "The Midnight Minute". A 20-second film opens it; the visitor's own scrolling then carries the bar from sculpture to sensation:

| Chapter              | What happens                                                                                                                            |
| -------------------- | --------------------------------------------------------------------------------------------------------------------------------------- |
| Midnight Caramel     | The film title card: muted, inline, with its own pause and replay control.                                                              |
| 01 The signature     | The espresso wrapper and its copper peaks.                                                                                              |
| The KAI philosophy   | An intertitle drawn from the wrapper's copper horizon.                                                                                  |
| 02 The geometry      | The eight-panel bar under a raking light; the camera moves into a facet groove.                                                         |
| 03 The perfect break | The macro snaps along the groove into the break; the Tasting Ritual lets the visitor sight each detail with copper viewfinder lines.    |
| The art of contrast  | Dark chocolate, golden caramel, roasted almonds.                                                                                        |
| 04 From form to flow | Liquid chocolate.                                                                                                                       |
| The Midnight Ritual  | An intertitle on when the moment might be enjoyed.                                                                                      |
| 05 The reveal        | The closing shot carries its own credits (the Midnight Caramel Edition), then the bar is engraved in copper and becomes the KAI lockup. |

The sensory language is imagined, and the page says so.

## Creative direction and features

- **One continuous camera.** Scroll-driven choreography (GSAP ScrollTrigger timelines, CSS sticky holds, clip-path and transforms) with native scrolling: no scroll hijacking, no smooth-scroll library and no loading screen.
- **Photography first.** Each product photograph appears once. Light over a photograph may only be taken away (a lamp, a dusk), never painted on, and no photograph is enlarged past about 1.22× its source.
- **Drawn in code.** The copper peak lines, the Edition's leader lines and the closing engraving of the bar's mould are SVG drawn from the brand's own geometry, not images.
- **The Sound of Midnight.** An original score synthesised in the browser with the Web Audio API: a bowed string section, a struck copper bell and a plucked string, mastered under about -2 dBTP. No recordings, samples or audio files. It is off by default, starts only from the visitor's press of the Sound control, is never remembered and is silent in a hidden tab.
- **Art-directed for every screen.** Separate compositions for phones, phones on their side, tablets, laptops, 16:9 and ultrawide screens; the film is never cropped.

## Accessibility and resilience

- Semantic structure: one heading 1, chapters as heading 2, a skip link, native fragment navigation and a chapter index.
- Keyboard: every control is reachable, with visible focus; the Tasting Ritual answers to the arrow keys and Escape.
- **Reduced motion:** no holds, no camera moves and a still film; every chapter reads as a printed page.
- **Without JavaScript:** the whole story, photographs and navigation still work; only the motion and sound are absent.
- Text contrast measured over the photographs (at least 4.5:1 for essential text), 44 px touch areas, 200% text without overlap, forced-colours support and no horizontal overflow from 320 px.
- The film plays muted and inline, with an accessible pause and replay control; nothing ever plays sound on its own.

## Architecture and stack

| Layer      | Choice                                                                                     |
| ---------- | ------------------------------------------------------------------------------------------ |
| Framework  | SvelteKit 3, Svelte 5 (runes), strict TypeScript                                           |
| Output     | `@sveltejs/adapter-static`: prerendered HTML, no server, no SPA fallback                   |
| Styling    | Tailwind CSS 4 plus scoped component CSS                                                   |
| Motion     | GSAP 3.15.1 and ScrollTrigger, loaded as a separate chunk only when motion is allowed      |
| Sound      | Web Audio API (`src/lib/sound/`), no dependency                                            |
| Fonts      | Instrument Serif and Manrope, self-hosted WOFF2 (SIL OFL 1.1)                              |
| Quality    | svelte-check, ESLint, Prettier, Vitest (unit), Playwright (browser)                        |
| Tooling    | Node.js 24.13.0, pnpm 11.22.0, every direct dependency pinned exactly                      |
| Deployment | GitHub Pages through GitHub Actions (`.github/workflows/deploy.yml`), started by hand only |

```text
src/routes/+page.svelte          the single page
src/lib/components/              header, hero film, sound control, chapter index, footer
src/lib/components/sections/     the eight chapters and intertitles
src/lib/motion/                  the scroll choreography runtime (client only)
src/lib/sound/                   the synthesised score, its cues and the sound designs
src/lib/media/                   typed media manifest and exact derivative inventories
src/lib/config/                  base path, public address and page metadata
scripts/                         build, static-output and media verification
static/                          delivery media, icons, font notices, third-party notices
tests/                           Playwright suites and tests/unit/ (Vitest)
```

## Local development

Requires Node.js 24.13.0 (`.node-version`) and pnpm 11.22.0.

```powershell
pnpm install --frozen-lockfile
pnpm dev
```

Checks:

```powershell
pnpm check
pnpm lint
pnpm format:check
pnpm test
pnpm build
pnpm verify:static
pnpm test:e2e
```

- `pnpm preview` serves the last build; `pnpm test:e2e` tests that build, so build the base you want to test first.
- `pnpm verify:static` inspects the build: only approved files and exact media bytes, the fonts' and libraries' notices, every reference resolving under the base path, no remote resources, and no address or share image unless deliberately configured.
- `pnpm verify:assets` checks the private original media (kept outside Git) by SHA-256. It runs on the owner's copy only.
- `pnpm preview:lan` shows the last build to phones on the same trusted Wi-Fi (`scripts/preview-lan.ps1`). It refuses Public networks and never changes the firewall or router.
- Playwright uses an installed Google Chrome (`channel: chrome`).

## Build settings

| Variable    | Meaning                                                                                                                                                                    |
| ----------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `BASE_PATH` | Empty for a site at the root of its address, or a prefix such as `/kai-chocolate` (leading slash, no trailing slash). Every link and asset follows it.                     |
| `SITE_URL`  | The public https address, ending in the base path and a slash. With it the page publishes a canonical link and `og:url`; without it, neither. Never written into the code. |
| `KAI_SOUND` | The sound design: `v218` (direction D, default), `v217-c` (direction C) or `off` (no control, no audio). An unknown value stops the build.                                 |

`pnpm build:pages` builds for `/kai-chocolate` unless `BASE_PATH` says otherwise. The output is `build/`.

## Deployment: GitHub Pages (prepared, not performed)

Nothing has been published, and no remote or repository exists yet. The workflow `.github/workflows/deploy.yml` runs **only when started by hand** (Actions → Deploy to GitHub Pages → Run workflow); a push never publishes.

What it does:

1. Checks out the repository (credentials not kept) and installs Node.js from `.node-version` and pnpm from `packageManager`, then `pnpm install --frozen-lockfile`.
2. Asks GitHub Pages for the site's address and base path (`actions/configure-pages`), so no domain is written in the repository.
3. Runs `pnpm check`, `pnpm lint`, `pnpm format:check` and `pnpm test`.
4. Builds with `BASE_PATH`, `SITE_URL` and the chosen `KAI_SOUND`, then runs `pnpm verify:static`, which checks every published file's exact bytes against the approved inventories.
5. Uploads only `build/` and publishes it through the official Pages deployment, in the `github-pages` environment.

Permissions are minimal (`contents: read` to build; `pages: write` and `id-token: write` only in the publish job), one deployment runs at a time, and each action is pinned to a release commit. Add a required reviewer to the `github-pages` environment so every publication waits for approval.

GitHub Pages notes:

- No `.nojekyll` is needed with Actions deployments (`static/.nojekyll` still ships for other hosts; the Pages upload skips hidden files, which is harmless).
- No custom 404 page or SPA fallback is needed: the site is one prerendered page, and its chapters are `#` anchors.
- GitHub Pages serves every file with its own short cache and no header control; the content-hashed scripts change name with every build, so this is safe.
- Enforce HTTPS in Settings → Pages.

**After a deployment, check on the live address:** the page loads over https with no console errors; the film plays muted and inline and its control works; `#geometry` lands on its chapter; the canonical link and `og:url` equal the address; `THIRD-PARTY-NOTICES.txt` and `fonts/manrope-OFL.txt` open; a link preview shows "KAI Chocolate — Midnight Caramel" and the fictional-brand line.

**Rollback:** re-run the last good workflow run (or run the workflow on an earlier commit or tag); to take the site down, unpublish it in Settings → Pages. The site stores no visitor data.

An alternative Cloudflare configuration (Workers static assets, cache headers) is kept on the branch `feat/kai-phase-5c-production-configuration` and is not part of this deployment.

## Verified test results

Local verification of this release (Windows 11, Chrome, build under `/kai-chocolate/` with a GitHub Pages address):

| Check                                | Result                |
| ------------------------------------ | --------------------- |
| svelte-check (TypeScript and Svelte) | 0 errors              |
| ESLint, Prettier                     | pass                  |
| Unit tests (Vitest)                  | 79/79                 |
| `verify:static` at `/kai-chocolate/` | pass                  |
| Original media integrity             | 7 originals unchanged |
| Browser suite (Playwright, Chrome)   | 246/246, retries off  |

**Not verified:** physical phones and tablets, Safari (macOS and iOS), Firefox, and screen readers (NVDA, VoiceOver, TalkBack). Browser coverage is desktop Chrome with emulated viewports, not a device audit.

## Credits, media and rights

- **Brand, copy, design and code:** Goh Kai Boon. KAI Chocolate and Midnight Caramel are fictional.
- **Film:** an AI-generated commercial made with Dreamina; its mark is covered by the site's overlay with the owner's reported permission. Delivered as re-encoded, silent copies.
- **Photographs:** AI-generated product images (the canonical wrapper and bar masters with OpenAI ImageGen; the others supplied by the owner), delivered as WebP derivatives.
- **Fonts:** Instrument Serif and Manrope, SIL Open Font License 1.1; the notices ship with the site in `static/fonts/`.
- **Libraries:** Svelte, SvelteKit, devalue, clsx and esm-env (MIT, `static/THIRD-PARTY-NOTICES.txt`, regenerate with `pnpm notices`); GSAP under the [GSAP Standard No Charge license](https://gsap.com/community/standard-license/), its notice kept in the script.
- **Sound:** synthesised in code for this project; no recordings.

**Rights status:** the publication rights for the film and photographs are under the owner's review (ASSET_INVENTORY.md). Permission to show them on a website is not the same as permission to redistribute the files in a public source repository; both must be confirmed before either happens.

**No licence is granted.** The source code, copy, design, film and photographs are © Goh Kai Boon, all rights reserved, except the third-party components above, which keep their own licences. The repository is shown for portfolio review; please don't reuse its media or brand.

## Project records

- AGENTS.md: engineering and approval boundaries.
- PROJECT_PLAN.md: phases and their boundaries.
- PROJECT_STATUS.md: the full phase history, verification evidence and the release checklist.
- DESIGN_SYSTEM.md: brand, typography, layout and accessibility.
- ASSET_INVENTORY.md: original media, derivatives, hashes and rights.

## Maintenance notes

**Original media.** Seven originals stay at the project root, untouched and ignored by Git (ASSET_INVENTORY.md has their hashes). They never enter the build. Git ignore rules are not a backup: keep a separate backup of the originals.

**Images.** `python scripts/optimize-images.py --check` validates the audited sources read-only; `python scripts/optimize-images.py` writes only the approved WebP derivatives and their inventory (Pillow 12.3.0 with WebP). Builds use the committed derivatives and need neither Python nor the originals.

**Video.** `python scripts/optimize-video.py --bin <ffmpeg bin>` re-creates the film's delivery copies from the private original, checking the source hash before and after. Normal builds need neither FFmpeg nor the original. Don't regenerate without reviewing the updated metadata.

**Motion.** Selectors and motion values live in one scoped runtime (`src/lib/motion/`). Never animate the film, its overlay or controls, or the scroll position itself. Reduced-motion first loads skip the motion chunk entirely.
