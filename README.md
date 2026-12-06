# KAI Chocolate — Midnight Caramel

Crafted for the Moment.

A fictional chocolate brand and personal portfolio project. This is a cinematic advertisement website, not an e-commerce business.

## Current state

`main` holds the release candidate, tagged `v1.0.0-rc.1` (Phase 5B). Development is complete and the design is frozen. Public release waits for the owner: rights, sound, address, physical devices, screen readers and deployment approval. See PROJECT_STATUS.md.

Phase 5A is on `feat/kai-phase-5a-release-consolidation`: final consolidation. Development is complete, the design is frozen and the output is the Phase 4E release candidate. Every hosting and sound configuration is verified, and the Cloudflare steps are below. Public release waits for the owner: rights, sound, address, devices and screen readers. See the release checklist in PROJECT_STATUS.md.

Phase 4E is on `feat/kai-phase-4e-release-preparation`: the release candidate. The design is frozen; three measured fixes (a no-script header with enlarged text, the sound control on phones on their side, 44 px touch rows), the unused photograph derivatives removed, the public address and sound design chosen at build time, licence notices shipped, and a release checklist. It is not publicly release-ready: rights, sound, address, share image, devices and screen readers wait for the owner. See PROJECT_STATUS.md.

Phase 4D is on `feat/kai-phase-4d-responsive-mastering`: responsive mastering. Phones on their side now open on the full film, the closing and the Edition are composed for landscape and tablets, "Midnight" stays legible over the whole film, and enlarged text no longer collides with the opening. See PROJECT_STATUS.md.

Phase 4C is on `feat/kai-phase-4c-definitive-hero`: the definitive opening. On desktop the film now fills the height of 16:9 and wider screens with the header standing over its top edge, without cropping the picture; full-viewport cinema was compared and rejected because it crops the product. See PROJECT_STATUS.md.

Phase 4B is on `feat/kai-phase-4b-release-readiness`: release readiness. The site gains browser icons drawn from the KAI letterforms and metadata that waits for the confirmed address and an approved share image, two legibility fixes over photographs, and `pnpm preview:lan` for checking the site on your own phone over your own Wi-Fi. The provenance checklist, share card concepts, device checklist and portfolio case study are local review files. See PROJECT_STATUS.md.

Phase 4A is on `feat/kai-phase-4a-production-quality`: a production-quality, cross-browser, responsive, accessibility, performance and rights audit. Below the Philosophy card's copper horizon the Geometry chapter's cream now rises to meet it, portrait tablets end on the centred end card, and a jump through the story with sound on passes its moments in silence. Report: `artifacts/p4a-review/KAI-PHASE-4A-REVIEW.md` (local). See PROJECT_STATUS.md.

KAI V2.23 is on `feat/kai-v2-23-flagship-consolidation`. The original 20-second commercial stays as the site's film; the V2.22 photographic experiment is archived in `archive/v222-photographic-commercial/` and never ships. On wide screens the page now ends on the KAI end card, whole and centred above the footer, instead of a cropped logo. See PROJECT_STATUS.md.

KAI V2.22 is on `feat/kai-v2-22-definitive-cinematic-commercial`. It makes the 20-second commercial locally from the approved photographs (now archived in `archive/v222-photographic-commercial/`), compares it with the current film and keeps the current film, because the local version cannot move the break, the caramel or the liquid; the recommendation is to generate only those shots. On phones the film control's copper ring is now always clearly visible. See PROJECT_STATUS.md.

KAI V2.21 is on `feat/kai-v2-21-cinematic-film-continuity`. It audits the film frame by frame and specifies a completely new six-shot film built on the approved photographs, which waits on the owner's approval; the current film plays until then. On phones the film control now stands outside the picture, so nothing covers the product. See PROJECT_STATUS.md.

KAI V2.20 is on `feat/kai-v2-20-signature-brand-transformation`. The close is now one stage: the Midnight Caramel bar is drawn in copper face-on, then the camera pushes into its KAI emboss until it becomes the KAI lockup, engraved to foil as it lands, before "Crafted for the Moment.". On phones the lockup lifts out of the drawing instead, with no hold. The page is shorter than V2.19. The film, photographs and sound voices are unchanged. See PROJECT_STATUS.md for evidence.

KAI V2.19 is on `feat/kai-v2-19-cinematic-audiovisual-masterpiece` (from V2.18 `8013b37`). The close gains a new moment: after the last shot's lights go down, the Midnight Caramel bar is drawn in copper as a line engraving, rim, grooves and ridges first, then every fine facet line cut one by one, the facets catching a lamp as the camera turns, and last the KAI emboss, before "Crafted for the Moment.". It is drawn in code from the canonical mould; no image or media was added. See PROJECT_STATUS.md for evidence.

KAI V2.18 is on `feat/kai-v2-18-final-creative-direction` (from V2.17 `0d2e5ea`). A full review in the browser found the visual film complete; two refinements were kept. The sound keeps direction C's score but plays it on organic instruments (a bowed string section, a struck copper bell, a plucked string) instead of synthesiser voices, provisionally until the owner listens. In the Midnight Caramel Edition the credit being read now takes the copper of its leader while the others step back. The recommendation is to stop creative iteration and move to quality assurance and recorded sound. See PROJECT_STATUS.md for evidence.

KAI V2.17 is on `feat/kai-v2-17-cinematic-sound-mastering` (from V2.16 `a7602c7`). The Midnight Caramel Edition's copper lines are now one continuous leader per credit, from its register mark to the exact detail it names (the wrapper's peaks, the KAI emboss, the caramel), and the shot and its credits stay aligned on any window width. The sound is redesigned and mastered (directions A, B and C rendered for review; C plays provisionally); `src/lib/sound/config.ts` switches back to V2.16's sound or turns sound off in one line. See PROJECT_STATUS.md for evidence.

KAI V2.16 is on `feat/kai-v2-16-multisensory-finishing` (from V2.15 `d45e395`). It adds the Sound of Midnight: an original score synthesised in the browser with the Web Audio API (a low midnight room, the snap of the break, felted Tasting notes, the Liquid pour and a warm resolution as the KAI foil fills), off by default and started only from the copper-horizon Sound control in the header. No audio files, no new media; visuals otherwise unchanged. See PROJECT_STATUS.md for evidence.

KAI V2.15 is on `feat/kai-v2-15-art-of-indulgence` (from V2.14 `0e9b861`). The closing credits now read as an editorial composition: each object leads with one headline (Midnight Caramel, Eight sculptural panels, Golden caramel) under a small kicker. The copper KAI signature is first cut in the bar's fine parallel engraving and fills to solid foil as it lands, and the last visible seam, between the liquid wave and the Midnight Ritual, is gone. Same facts, media and film; page length within 0.7%. See PROJECT_STATUS.md for evidence.

KAI V2.14 is on `feat/kai-v2-14-flagship-luxury-experience` (from V2.13 `99e8648`). The ending is one composition: the last photograph carries its own credits, the Midnight Caramel Edition, with each entry (the wrapper, the bar, inside) standing beneath the object it describes. Only what the wrapper prints or the bar shows is listed, and the one sensory line is marked as imagined. Pointing at an entry dims the room around its object and climbs a copper hairline to it; on tall phones the shot holds at the top of the screen while the credits pass beneath it and the camera finds each object, then the whole. The lights go down only after the credits have been read. The liquid wave now runs into the cocoa of the Midnight Ritual instead of stopping on a hard edge. The page is 1.4% longer at 1440×900 and about 5% on phones. No media, film or playback change. See PROJECT_STATUS.md for evidence.

KAI V2.13 is on `feat/kai-v2-13-multisensory-experience` (from V2.12 `e016ea1`). The Tasting Ritual becomes an optical examination: approaching a detail sights it on the broken bar with copper viewfinder hairlines, choosing it goes inside the piece where the hairlines cross at the camera's detail, and the lens pulls focus once as it arrives. On tall phones the photograph stays at the top of the screen while the three controls pass beneath it, so every choice is seen. Sound was designed but deferred, because the only local audio is an unlicensed private file. A focus-plane blur and a copper seal for the end slate were prototyped and rejected. Page length, media and film are unchanged. See PROJECT_STATUS.md for evidence.

KAI V2.12 is on `feat/kai-v2-12-immersive-interaction` (from V2.11 `b802f77`). It finishes the campaign rather than adding to it. The Geometry → macro → break sequence is one camera with no empty frame: the macro arrives with a feathered edge, its notes stand at the feet of their leaders, the caramel half parts first and both halves fall into shadow, and the broken bar holds the screen while its chapter heading rides up with the photograph as it settles. The chapter index is an editorial folio that takes the tone of the surface beneath it and opens into a full index on hover or focus. The tasting controls ring their detail on the photograph before a choice, move with the arrow keys and close with Escape. Arrows travel their own direction as their links are approached, and the closing shot's lights go down as it leaves for the end slate. The page length is unchanged (13,146px against 13,185px at 1440×900). No media, film or playback change. See PROJECT_STATUS.md for evidence.

KAI V2.11 is on `feat/kai-v2-11-cinematic-mastering` (from V2.10 `2c4ab55`). The campaign plays more like one directed commercial. In the Geometry hold the house lights go down, the camera moves into the surface macro, a copper crack runs along one of its facet grooves and the two halves part to find the broken bar, caramel first, in the gap. The Art of Contrast is one continuous camera move with a travelling light, the Tasting Ritual inspects each element through a facet-shaped aperture with an optical reticle, and the Midnight Ritual's evening carries into the closing shot as a warm ember. Chapters are numbered 01 to 05 instead of timecoded, a slim copper chapter index sits at the right edge of large screens once the film has passed, and links draw a copper line from the left. The desktop page is about 18% shorter (13,185px against 16,144px at 1440×900). Phones see the three elements in one panning frame. No media, film or playback change. See PROJECT_STATUS.md for evidence.

KAI V2.10 is on `feat/kai-v2-10-cinematic-sensory-experience` (from V2.9 `56832ae`). Five supplied photographs now carry the campaign from sculpture to sensation. In the Geometry hold the light surveys the whole bar, then the camera moves towards its emboss and the surface macro (KAI-IMG-07) opens around it, so the closest view is a real photograph rather than an enlargement; the canonical break (KAI-IMG-06) then cuts in on the facet diagonal, which resolves the mould conflict at the cut. The Tasting Ritual opens a lens onto the caramel interior (KAI-IMG-08) for each element. A new chapter, The art of contrast, travels through Three Elements (KAI-IMG-10) one element at a time on wide screens and gives each its own frame on phones. The Midnight Ritual is set beside its own photograph (KAI-IMG-09). The film, its playback and the original media are unchanged; the new photographs' publication rights are still to be reviewed. See PROJECT_STATUS.md for evidence.

KAI V2.9 is on `feat/kai-v2-9-cinematic-photographic-experience` (from V2.8 `0988333`). The signature sequence now plays as one directed shot: in the held dark room a raking light crosses the canonical bar, notes ("Eight panels.", "One emboss.") are set beside it with a copper leader to the emboss, and the light returns as the copper edge of the diagonal cut to the broken bar. Phones see the same light cross the bar once. The new photographs proposed in V2.8 (KAI-IMG-06 to 09) had not been supplied, so no image was added and the Tasting Ritual and Midnight Ritual keep their V2.8 treatment. See PROJECT_STATUS.md for evidence.

KAI V2.8 is on `feat/kai-v2-8-sculptural-product-experience`. A real-time 3D Midnight Caramel bar was built as an isolated prototype in raw WebGL2 (no library), as a sculptural stage with light that follows the pointer and a scroll-driven study of its surface, measured on this laptop and compared with the photography; it reads as computer graphics beside the photograph, so it is not on the site, and the evidence, the professional-model requirements and five proposed new photographs with generation prompts are in the review folder. On the site: the philosophy manifesto is readable at every scroll position and its hold follows the window; in the Midnight Ritual one warm lamp finds each occasion and the room falls dark into the closing shot. No dependency, media, film or playback change. See PROJECT_STATUS.md for evidence.

KAI V2.7 is on `feat/kai-v2-7-brand-storytelling`. The campaign now says what KAI stands for, what Midnight Caramel is made of and when it might be enjoyed, and type moves as much as the photographs do. Between Signature and Geometry, The KAI philosophy sets "Some moments are worth keeping." as an oversized statement that assembles from both sides as the card rises; on wide screens the card then holds while its manifesto is lit word by word with the scroll and the wrapper's copper peaks are drawn beneath it. The Tasting Ritual names its three elements as one idea, "Three elements. One experience.", with Depth, Softness and Texture. Between Liquid and the close, The Midnight Ritual sets three imagined occasions (After dinner, A quiet interval, Made for sharing) as large type on a cocoa ground, drifting like lines of a score. Phones get the same type motion on native scroll with no hold; reduced motion and no JavaScript show every word. No media, film or playback change. See PROJECT_STATUS.md for evidence.

KAI V2.6 is on `feat/kai-v2-6-advanced-scroll-choreography`. Scrolling now changes the picture, not just the timing. Leaving the opening, the film's stage falls back and recedes while "Midnight" and "Caramel" leave outward, and Signature rises over it with the wrapper first seen through a window the width of the package. In the signature sequence on wide screens, Geometry holds while the room goes dark around the bar and the frame closes on it; then the broken bar cuts in as a full-screen stage, holds, and settles into the Tasting Ritual plate as the chapter rises. Liquid opens on a soft ellipse and follows the wave; the closing shot opens from a deep letterbox and the copper KAI rises into place. Phones get short once-only versions of the same cuts, reduced motion gets none. The film, its playback and every media byte are unchanged. See PROJECT_STATUS.md for evidence.

KAI V2.5 is on `feat/kai-v2-5-cinematic-motion`. The motion is redesigned so each chapter moves in its own way. The signature moment is the passage from the intact bar to the break: on wide screens Geometry holds still while a copper score line draws under "Before the break." and the light dims, then the break slides over it on native scroll behind a copper-edged diagonal seam, and "break" lands as the seam closes. Phones get a single diagonal cut instead of a held passage, and reduced motion gets none. The wrapper now comes up out of the film's darkness, Geometry opens from a ruled slit, Liquid drifts slowly with layered type, and the close opens from a letterbox and rises word by word. The film, its playback and every media byte are unchanged. See PROJECT_STATUS.md for evidence.

KAI V2.4 is on `feat/kai-v2-4-editorial-refinement`. Each product photograph now appears once. The Signature and Geometry close-ups and the Tasting Ritual lens were crops that showed the photograph at about the same size as, or smaller than, the shot beside them, so they are removed. The Signature copy stands beneath the wrapper like a plaque, between the two words of the title. On desktop the whole Geometry bar is about a third larger, and its copy and "Before the break." share the row beneath it. The Tasting Ritual prompt now has the same two-line shape as a selected detail. Two lines of copy that repeated themselves were tightened. The hero, the film and every media byte are unchanged. See PROJECT_STATUS.md for evidence.

KAI V2.3 is on `feat/kai-v2-3-creative-finishing`. A final creative review of the whole site found one defect that visitors see: on load the hero name was painted at rest, hidden when the scripts arrived and revealed a second time. The opening title sequence now runs in CSS from the first paint, so the name rises once, and it ends on the same layout with or without JavaScript. A re-aimed Signature close-up was prototyped and rejected. The film, media bytes and every chapter are unchanged. See PROJECT_STATUS.md for evidence.

KAI V2.2 is on `feat/kai-v2-2-immersive-cinema`. On desktop the film is a full-bleed title card: as wide as the first screen allows with the whole picture visible, edge to edge on 16:10 screens (1440px at 1440×900) and 88–92vw on 16:9 laptops. "Midnight" and the tagline sit inside the darkened top-left corner and "Caramel", the description and the CTA in the solid lower band, never over the product. Tablets show the film edge to edge. A left-rail editorial alternative was built and rejected because it made the film smaller. Media bytes and film playback are unchanged. See PROJECT_STATUS.md for evidence.

KAI V2.1 is on `feat/kai-v2-1-cinematic-hero`. On desktop the film is now the hero: "Midnight" and "Caramel" rest on its dark masked edges instead of reserving rows, so it is 14–24% wider (1124px at 1440×900, 1407px at 1920×1080) with the whole opening still on the first screen. Navigation uses clean chapter names; the timecodes stay beside chapter headings as still editorial marks, and none sits beside the film. Mobile is unchanged apart from the removed slate. Media bytes and film playback are unchanged. See PROJECT_STATUS.md for evidence.

KAI V2 is on `feat/kai-v2-creative-reinvention`. The site is now cut like one commercial, "The Midnight Minute", timecoded from 00:00 (the film) to 01:00 (the final shot). "Midnight" and "Caramel" bracket the film, each product chapter pairs a wide shot with a close-up of the same photograph, the Tasting Ritual has a close-up lens that follows the selected detail, and the campaign ends on a full-width product shot and an end slate with the copper KAI lockup, above a separate cocoa footer. Media bytes and film playback are unchanged. See PROJECT_STATUS.md for evidence.

Phase 3.14 is on `feat/phase-3-14-cinematic-art-direction`. The campaign now ends like a commercial. The tagline sits on a cream title card above the complete product, which is shown unframed at full width, and edge to edge on phones. The product line follows, then an espresso end card with KAI in the wrapper's copper-foil lockup. See PROJECT_STATUS.md for the evidence.

Phase 3.13 is a final refinement on `feat/phase-3-13-final-creative-polish`. The copper thread now runs from the end of the opening into the Signature folio. A gentler warm light picks out the selected Tasting Ritual detail without dimming the photograph. On phones the selected-detail caption sits below the detail names, and a copper rule opens the notes. See PROJECT_STATUS.md for the evidence.
Phase 3.12 is a visible design upgrade on `feat/phase-3-12-luxury-experience-upgrade`. The hero tagline is set in the display serif behind a copper rule, and a copper "Discover the details" cue continues as a thread into Signature. Copper chapter folios (I–V) connect the five chapters. The Tasting Ritual is now an editorial plate: the uncropped Break photograph sits beside an index of three details (Dark chocolate shell, Golden caramel filling, Roasted almond texture). A copper light, ring and large caption follow the selected detail. Liquid is the one full-bleed photograph, and Final Reveal is a centered closing frame. The film, its controls and all media bytes are unchanged. See PROJECT_STATUS.md for evidence and test results.

Phase 3.11 adds **The Tasting Ritual** inside Perfect Break. Three photographed details can be explored by pointer, touch or keyboard. The existing tasting notes and a link to the complete bar remain readable without scripting. The photo and film use the existing approved media. See PROJECT_STATUS.md for the baseline comparison.

Phase 3.9B retains two canonical product photographs for local review. Signature centers the espresso wrapper and Geometry uses the full source aspect ratio to show the intact eight-panel bar. The protected hero, Perfect Break and Final Reveal keep their previous assets. Publication requires separate approval. See ASSET_INVENTORY.md and PROJECT_STATUS.md for provenance, delivery and review evidence.

Phase 3.7D refines the editorial photo entrances and gives Back to top a native header destination. Geometry keeps the full bar visible, and Perfect Break moves the photo and frame together at full opacity.

Phase 3.7B brings the approved Luxury Editorial direction into Geometry, Perfect Break and Final Reveal. Warm cream frames the surface study and the complete product. The dark Break spread places the caramel and almond close-up beside the existing imagined tasting notes. See PROJECT_STATUS.md for visual evidence and verification.

Phase 3.6B adds chapter-specific motion on `feat/phase-3-6b-cinematic-storytelling`: a packaging lift, finite Geometry discovery mask, stronger Perfect Break photograph entrance and once-only paired sensory-note stagger, then a calm final reveal. Liquid retains its existing gentle drift. The Phase 3.6A narrative, imagined tasting profile, seven-section layouts and all media remain intact. No audio, dependencies or deployment. Full motion settings, evidence, verification and limitations are recorded in PROJECT_STATUS.md and DESIGN_SYSTEM.md.

Motion is an optional enhancement: `src/lib/motion/action.ts` loads a separate runtime only on the client when motion is allowed, and cancels safely if destroyed before import completes. `runtime.ts` scopes animations through `gsap.context` and `gsap.matchMedia`, reverts on destruction/preference changes and uses reduced travel at <=768px. Static HTML remains visible before load and if the module fails. Initial reduced motion requests neither GSAP runtime nor video. Existing `CinematicVideo`, `CinematicOverlay` and `VideoPlaybackControl` remain independent of scroll progress.

Dreamina presentation/overlay permission is user-reported, not independently verified. Publication rights remain a deployment gate. Suno audio stays private and is never requested.

Future audio remains deferred: publication rights for the private Suno soundtrack are unresolved. Any approved future integration must require explicit user interaction, provide an accessible sound control and coordinate pause/completion with the independent video state. Muted video, reduced-motion behavior and complete silent content remain defaults. No audio element, toggle, dependency or public soundtrack is implemented.

## Foundation

SvelteKit 3 + Svelte 5, strict TypeScript, Tailwind CSS 4, pnpm, ESLint, Prettier, Vitest, Playwright, and `@sveltejs/adapter-static`. Use Node.js 24.13.0 and pnpm 11.22.0. All direct dependencies are exact pins in package.json; pnpm-lock.yaml was generated by pnpm and verified with a frozen install. GSAP 3.15.1 and its bundled ScrollTrigger are the sole added runtime dependency; native scrolling remains unchanged.

SvelteKit 3 is configured directly in `vite.config.ts` through `sveltekit(...)`; it rejects legacy `svelte.config.js`. TypeScript extends `$app/tsconfig`, generated by `pnpm prepare`. The deployment base validator is shared by the build and browser configuration.

The application prerenders static HTML with the static adapter's strict mode and trailing-slash URLs. There is no SPA fallback or runtime server requirement. Local development uses `/`; a configurable prefix supports future GitHub Pages project URLs. No remote, CI deployment, or hosting setup is configured.

## Local commands

```powershell
pnpm install --frozen-lockfile
pnpm prepare
pnpm dev
```

Verification:

```powershell
pnpm check
pnpm lint
pnpm format:check
pnpm test
pnpm build
pnpm verify:static
pnpm verify:assets
pnpm test:e2e
git diff --check
git diff --cached --check
```

`pnpm format` formats project text. `pnpm preview` previews the latest production build. Unit tests and builds do not require original media. `verify:assets` deliberately fails if an original is missing or changed; do not run it as a prerequisite in a source-only CI clone. `verify:static` accepts only deliberate build artifacts and exact approved image/font bytes, requires the fonts' OFL notices, resolves image src/srcset and CSS font references under the selected base, and rejects original hashes/names, unapproved media formats, remote resources and inline media data URLs. An optional second script argument supplies an alternate output directory for fixtures.

Playwright uses an already-installed Google Chrome (`channel: chrome`), so no browser download was needed here. Browser coverage is a smoke check, not a full cross-browser audit. On a machine without Chrome, install an approved browser or deliberately adjust this configuration. Screenshots, traces, and results are ignored by Git.

## Deployment (prepared, not performed)

Nothing has been deployed, no remote or hosting service is configured, and no domain is chosen. These are the steps once the owner has cleared the release blockers (PROJECT_STATUS.md, Phase 4E) and chosen where to host.

**Build command.** `pnpm install --frozen-lockfile`, then `pnpm build` for a site at the root of its address, or `pnpm build:pages` for a GitHub Pages project site under `/kai-chocolate/`. The output directory is `build/`: upload its **contents** only, never the project root, `.svelte-kit/` or the originals.

**Base path.** `BASE_PATH` is empty (or `/`) for root hosting, or a prefix such as `/kai-chocolate` (leading slash, no trailing slash) for a subdirectory. `build:pages` sets `/kai-chocolate` unless `BASE_PATH` says otherwise. Every page, image, font and film reference follows it.

**Public address.** Set `SITE_URL` to the confirmed https address, ending in the base and a slash, when building and verifying. It is the only place the address is given:

```powershell
$env:SITE_URL = 'https://<your-host>/'                   # root hosting
pnpm build
pnpm verify:static
Remove-Item Env:SITE_URL
```

```powershell
$env:SITE_URL = 'https://<user>.github.io/kai-chocolate/' # GitHub Pages project site
pnpm build:pages
pnpm verify:static /kai-chocolate
Remove-Item Env:SITE_URL
```

With `SITE_URL` the page publishes a canonical link and `og:url`; without it, neither. The build stops if the address is not https, carries a query, or does not end in the base path. The share image stays off until its rights are approved; then set `shareImage` in `src/lib/config/site.ts`, add the file and its hash, and allow it in `scripts/verify-static.mjs`.

**Sound.** `KAI_SOUND` chooses the sound design for a build: `v218` (direction D, the default when unset), `v217-c` (direction C) or `off` (a silent release with no control). Other designs from `src/lib/sound/config.ts` are accepted too; any unknown value stops the build.

**HTTPS.** Serve only over https (GitHub Pages: tick "Enforce HTTPS"). The film plays muted and inline either way, but the address in `SITE_URL` must be https.

**Robots and indexing.** The page carries no `noindex`, so search engines may index it once public. No `robots.txt` ships: on a GitHub Pages project site it would sit under `/kai-chocolate/`, where crawlers never read it, and a sitemap needs the confirmed address. If the owner wants the site kept out of search until the rights review is complete, that is a one-line `robots` meta tag to add in a later approved change.

**Caching.** Files under `_app/immutable/` are named by content hash and can be cached for a year (`Cache-Control: public, max-age=31536000, immutable`). `index.html` and `_app/version.json` should be revalidated on every visit (`no-cache`). The film, photographs, fonts and icons keep fixed names; cache them for hours, not forever, unless their names change with their bytes. GitHub Pages applies its own short cache (about ten minutes) to everything and offers no header control; that is acceptable here.

**Deployment verification.** On the deployed address:

1. The page loads over https with no console errors.
2. The film plays muted and inline, and its control pauses and resumes it.
3. A chapter link, such as `#geometry`, lands on its chapter.
4. View the page source. The canonical link and `og:url` equal `SITE_URL`, and there is no `og:image` until approved.
5. `<address>/THIRD-PARTY-NOTICES.txt` and `<address>/fonts/manrope-OFL.txt` open.
6. A link-preview tester shows the title "KAI Chocolate — Midnight Caramel" and the fictional disclosure.
7. Run the device checklist on a real phone.

**Rollback.** Each deployment should be a tagged commit. To roll back, redeploy the previous tag's `build/` output: on GitHub Pages, re-run the previous successful workflow or push the previous build to the publishing branch. Nothing in the site stores visitor data, so a rollback needs no migration.

### Cloudflare static hosting (recommended, not configured)

Cloudflare now recommends Workers with static assets for new static sites (Pages still works). No Worker script is needed: Cloudflare serves the `build/` folder as it is. Nothing below has been created; these are the values to use once the owner approves a deployment.

**Settings when connecting the repository** (Workers & Pages → Create → Import a repository):

| Setting        | Value                                                                                                         |
| -------------- | ------------------------------------------------------------------------------------------------------------- |
| Build command  | `pnpm install --frozen-lockfile && pnpm build`                                                                |
| Deploy command | `npx wrangler deploy`                                                                                         |
| Node version   | the one in `.node-version`                                                                                    |
| `BASE_PATH`    | empty (the site sits at the root of its address)                                                              |
| `SITE_URL`     | the confirmed address, for example `https://<your-domain>/` or `https://kai-chocolate.<account>.workers.dev/` |
| `KAI_SOUND`    | `v218` (D), `v217-c` (C) or `off`, after the owner has listened                                               |

**`wrangler.jsonc`** at the repository root, added in the deployment phase (not yet in the repository):

```jsonc
{
  "name": "kai-chocolate",
  "compatibility_date": "<the deployment date>",
  "assets": {
    "directory": "./build",
    "html_handling": "auto-trailing-slash",
    "not_found_handling": "none",
  },
}
```

**`static/_headers`**, also added in the deployment phase. Cloudflare reads it from the output and does not publish it. `scripts/verify-static.mjs` must allow it in the same change, because the check refuses unlisted files:

```text
/_app/immutable/*
  Cache-Control: public, max-age=31536000, immutable
/media/*
  Cache-Control: public, max-age=86400
/fonts/*
  Cache-Control: public, max-age=86400
```

Without a rule, Cloudflare serves every file with `max-age=0, must-revalidate`, so the page and `_app/version.json` always revalidate. Cloudflare answers the film's range requests itself.

**HTTPS** is automatic on `*.workers.dev` and on a custom domain added under the Worker's Domains & Routes. Cloudflare creates any DNS record itself, and only when the owner adds the domain.

**Subdirectory hosting** (for example `https://<portfolio>/kai-chocolate/`) instead uses `BASE_PATH=/kai-chocolate` and `pnpm build:pages`. The output must then be placed at `/kai-chocolate/` on that host.

**Rollback:** in the Worker's Deployments tab, choose the previous deployment and roll back, or run `npx wrangler rollback`. The site stores no visitor data, so nothing needs migrating.

**Portfolio integration:** link to the KAI address from the portfolio, using the share text "KAI Chocolate — Midnight Caramel" and the fictional-brand note. Do not embed it in an iframe: the film's autoplay, the scroll choreography and the sound control are designed for a full page. Any screenshots or video shown on the portfolio inherit the pending rights of the film and photographs.

## Local network preview

`pnpm preview:lan` shows the last build to phones and tablets on the same **trusted** Wi-Fi (see `scripts/preview-lan.ps1`). It refuses Public networks and never changes the firewall, the router or any network setting.

## Source structure

```text
project root
  .gitattributes, .gitignore, .node-version, .npmrc
  .prettierignore, .prettierrc.json
  AGENTS.md, ASSET_INVENTORY.md, DESIGN_SYSTEM.md
  PROJECT_PLAN.md, PROJECT_STATUS.md, README.md
  package.json, pnpm-lock.yaml, tsconfig.json
  eslint.config.js, vite.config.ts, vitest.config.ts, playwright.config.ts
  scripts/
    build-pages.mjs
    verify-originals.mjs
    verify-static.mjs
    optimize-images.py
    test_optimize_images.py
  src/
    app.css, app.d.ts, app.html
    lib/config/base-path.js
    lib/media/manifest.ts
    lib/media/image-derivatives.json, font-assets.json
    lib/assets/fonts/ [two reviewed WOFF2 files]
    lib/components/ [header, hero, responsive image, footer]
    lib/components/sections/ [signature, geometry, break, liquid, reveal]
    routes/+layout.svelte, +layout.ts, +page.svelte
  static/.nojekyll
  static/favicon.svg
  static/fonts/ [two OFL 1.1 notices]
  static/media/images/ [twenty approved WebP derivatives]
  tests/
    smoke.spec.ts
    unit/base-path.test.ts
    unit/media.test.ts
    unit/responsive-images.test.ts
  [seven untouched original media files, ignored]
  [node_modules/, .svelte-kit/, build/, test-results/, ignored]
```

The typed manifest has separate original-audit and public-derivative exports. Components use only public delivery definitions; original metadata is unused/tree-shaken from the browser bundle. CinematicVideo, CinematicOverlay and VideoPlaybackControl implement separate playback, presentation and accessible-control responsibilities.

## Phase 1 visual and media implementation

The campaign follows the bar's geometry into caramel and liquid chocolate, ending with the original complete product composition. Espresso and cream carry the reading experience, with a cocoa chapter and restrained copper accents. Desktop and mobile compositions differ deliberately; the mobile hero places text above the image and keeps visible anchor navigation without a menu script.

`src/lib/components/` contains SiteHeader, StaticHero, ProductImage and SiteFooter. `sections/` contains five individually composed chapters. ProductImage owns srcset/sizes, intrinsic dimensions, loading priority, alt text, focal position and the configurable base path. The hero has an independent media slot now occupied by the Phase 2 cinematic component.

Image definitions are centralized in `src/lib/media/manifest.ts`, with exact file metadata in image-derivatives.json and font-assets.json. Twenty WebPs (480/800/1200/1672px) occupy 1,449,166 bytes in `static/media/images`. The hero and signature reuse the same packaging set; no duplicated binary sets. The SVG favicon is authored from the existing K wordmark.

Instrument Serif regular 400 and Manrope variable 400–600 are locally hosted Latin WOFF2 fonts, 45,160 bytes total. Both licenses were inspected, the actual files were browser-tested at desktop/mobile before integration, and their OFL 1.1 notices are published with the site. No Google Fonts request occurs at runtime. Georgia and system sans fallbacks remain available; actual font-failure rendering is tested. See DESIGN_SYSTEM.md for source links, licensing and typography decisions.

Optional image maintenance uses the existing Python/Pillow environment, not a JavaScript runtime dependency:

```powershell
python scripts/optimize-images.py --check
python scripts/test_optimize_images.py
python scripts/optimize-images.py
```

The last command writes **only** approved derivative outputs and their JSON inventory after validating all five exact audited PNG names and SHA-256 hashes. It needs Pillow 12.3.0 with WebP support to reproduce the current encodings. The read-only preflight and source-protection tests use Python's standard library; app builds consume committed derivatives and need neither Python nor the originals. After deliberately regenerating images, inspect quality, inventory changes, public-output checks and all seven original hashes before committing.

Responsive browser coverage includes 320/390/768/1024/1440/1920px, 125% and 200% text, reduced motion, no JavaScript, keyboard anchors, font failure, original-media exclusion, and actual narrow/tablet/desktop image selection. Half-width 512px reflow is checked as a zoom-equivalent layout; this is not a claim that every browser's native zoom UI was exercised. Browser coverage is Chrome, not a full Firefox/WebKit or physical-device audit.

## Media and rights

Seven original assets stay untouched at the project root and are ignored by Git. See ASSET_INVENTORY.md for exact metadata and SHA-256 hashes. Originals must not be imported or copied into public build inputs. The Suno soundtrack remains private pending review. Dreamina overlay authorization is user-confirmed, not independently verified.

## Project records

- AGENTS.md: engineering and approval boundaries.
- PROJECT_PLAN.md: implementation tasks and future phase boundaries.
- PROJECT_STATUS.md: actual progress and verification evidence.
- DESIGN_SYSTEM.md: brand, typography, layout, and accessibility strategy.
- ASSET_INVENTORY.md: original assets, rights, derivative plans, and preservation evidence.

Git ignore rules are not a backup. Preserve a separate backup of the original media before relying on this repository for source-code recovery.

## Phase 2 video delivery

No package dependencies were added. A checksum-verified portable FFmpeg 9.0.2 build was obtained from [Gyan](https://www.gyan.dev/ffmpeg/builds/), a Windows provider linked by the [official FFmpeg download page](https://ffmpeg.org/download.html). It lives only in ignored `artifacts/phase2-tools/`; no global installation or PATH change was made. Neither the tool nor its archive is distributed with the website.

Optional regeneration from the private original:

```powershell
python scripts/optimize-video.py --bin artifacts/phase2-tools/ffmpeg-9.0.2-essentials_build/bin
pnpm exec prettier --write src/lib/media/video-derivatives.json
```

The script checks the source SHA-256 before encoding and after completion, writes only named derivatives, and generates exact public metadata. Encoding settings, hashes, sizes and licensing gates are documented in ASSET_INVENTORY.md and video-derivatives.json. Normal app builds require neither FFmpeg, Python nor originals. Do not regenerate derivatives without reviewing and committing their updated metadata.

The Chrome suite now covers real media playback and failure states in addition to static layout. Build the requested base first, then run `pnpm test:e2e`; for a prefixed build set `$env:BASE_PATH='/kai-chocolate'` in that test shell. Screenshots and traces are ignored test artifacts. Actual Safari/iOS/Android device behavior remains a future manual verification requirement.

## Phase 3 motion maintenance

GSAP is exactly pinned from the official npm registry and has no additional transitive package dependency. It uses the [GSAP Standard No Charge license](https://gsap.com/community/standard-license/), not MIT; upstream notices remain in the built library. The project implements a website, not a visual animation builder. Existing media/publication licensing gates are unchanged.

Selectors and motion values live in one scoped runtime, not separate component copies. Do not animate the video, its overlays/controls, or the page scroll position. Footer information stays static. Text starts no lower than .78 opacity when an entrance actually begins, and image transforms remain within the existing framing. Font readiness triggers one guarded geometry refresh. No global will-change, filters, loops or layout-property tweening.

The runtime is a separate dynamic chunk; initial route JavaScript adds a small loader. Reduced-motion initial loads skip the chunk entirely. Test-specific loader blocking uses the generated Vite manifest instead of hard-coded hashed filenames. Tests require building the selected base first. Tailwind's source discovery is explicitly restricted to src/ so test fixtures and documentation cannot add unrelated shipped utility CSS.

See PROJECT_STATUS.md for actual test counts, performance observations, evidence paths and limits. No physical-device or controlled low-bandwidth performance certification is claimed.
