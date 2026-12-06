# Project implementation plan

## KAI Phase 5D.3 — Approved Git history sanitisation

Back up every ref to a verified ignored bundle, rewrite all commits and the tag to the no-reply address, clean the Markdown records of the personal email, its user name and local paths, audit everything reachable from the public refs, and re-verify `main`. Status: done locally (see PROJECT_STATUS.md). Next, with the owner: the rights decisions, listening to sound D, then the manual push, Pages setup and deployment.

## KAI Phase 5D.1 — Original repository integration and GitHub preparation

Option A chosen by the owner: fast-forward `main` to the 5D.0 branch, keep every branch, tag and record, add `origin` (`KelvinGoh7123/kai-chocolate`, private), verify `main`, and hand over manual push and Pages instructions. Status: done locally (see PROJECT_STATUS.md). Next, with the owner: the no-reply identity, the push, the plan or visibility that Pages needs, the rights, and the first deployment.

## KAI Phase 5D.0 — GitHub Pages release preparation

On `feat/kai-phase-5d-github-pages-release` from `main` `79aa0e3`, with the website unchanged. Scope: a hand-started GitHub Actions workflow that verifies, builds under `/kai-chocolate` with the Pages address and publishes only `build/`; base-path and metadata compatibility; a privacy audit of the tracked files and full history, comparing publication options A (existing repository), B (clean public repository) and C (static output only); the rights distinction between display and repository distribution; a recruiter-friendly README; GitHub setup and rollback instructions; local commits only. Status: done (see PROJECT_STATUS.md). Next, with the owner: choose the repository option and visibility, the GitHub account and its no-reply address, the rights decisions, the sound, and approve the creation, push and first deployment (Phase 5D.1).

## KAI Phase 5B — Main integration and release-candidate lock

Fast-forward `main` to the Phase 5A release candidate after the safety checks, with no merge commit, keeping every branch and a backup reference to the old `main`. Verify everything on `main` with retries off, compare it with 5A, update the docs, tag `v1.0.0-rc.1` and preview on port 4232. Status: done (see PROJECT_STATUS.md). Next, with the owner: rights, devices, sound and address, then an approved deployment phase.

## KAI Phase 5A — Final repository consolidation and release approval

On `feat/kai-phase-5a-release-consolidation` from Phase 4E `2b124c1`, with the design frozen. Scope: verify the repository and its history; review hygiene and sensitive material; verify every production configuration; prepare owner-approval tables for rights, devices and accessibility; check metadata readiness; run full verification with retries off and compare with 4E; plan the integration into `main`; write Cloudflare deployment instructions; local commits only; preview on port 4231. Status: done (see PROJECT_STATUS.md). Next, with the owner: rights, devices, sound and address, then approval of the fast-forward of `main` and of a deployment phase.

## KAI Phase 4E — Release preparation and production candidate

On `feat/kai-phase-4e-release-preparation` from Phase 4D `7994f1b`, with the creative and responsive design frozen. The scope:

- a no-script fallback for the header over the title card with enlarged text;
- a review of the docked sound control on short landscape screens;
- touch comfort measured as usable area;
- tracing and removing the unused KAI-IMG-02/03/04 derivatives;
- a publication-rights inventory;
- sound release options (D, C, silent) without a redesign;
- search and social metadata with a build-time address and no invented domain;
- device and screen-reader checklists, and a Wi-Fi preview within the existing safeguards;
- automated accessibility checks;
- full verification at both bases with retries off, cross-browser, and a comparison with 4D;
- deployment instructions without deploying;
- a release checklist;
- local commits only, with a preview on port 4230.

Status: done (see PROJECT_STATUS.md). Next, all with the owner: the rights decisions, physical devices and real Safari, screen readers, the sound choice, the hosting address, and approval of the share image. Then deployment, which needs explicit approval.

## KAI Phase 4D — Responsive art direction and final mastering

On `feat/kai-phase-4d-responsive-mastering` from Phase 4C `033c2fe`: a whole-site responsive review at 29 sizes with automatic checks; the hero's 17.2 s contrast dip; scroll pacing, rotation, resizing and enlarged text; cross-browser at both bases; implement only demonstrated improvements with fluid, content-driven rules; verification with retries off; local commits only; preview on port 4229. Status: done (see PROJECT_STATUS.md). Next: creative and responsive freeze, then release preparation.

## KAI Phase 4C — Definitive cinematic hero

On `feat/kai-phase-4c-definitive-hero` from Phase 4B `06a1a77`: capture the existing hero; prototype full-viewport cinema (B) and expanded editorial cinema (C); compare at identical film timestamps across twelve desktop sizes with cropping, contrast and recordings; review the opening journey; implement only a direction that is stronger without regressions; review the whole site; verify at both bases with retries off; local commits only; preview on port 4228. Status: done (see PROJECT_STATUS.md). Accepted: C refined (C5). Rejected: B. Next: creative freeze, then the Phase 4B owner blockers.

## KAI Phase 4B — Release readiness

On `feat/kai-phase-4b-release-readiness` from Phase 4A `aa4d1ea`: baseline verification and screenshots; three share card concepts from approved photographs (A recommended, kept local); favicon, touch icon and metadata with the address and share image held pending; a slow-network investigation (kept Phase 4A's loading, measured rejections); sound behaviour review and release options A (keep D), B (restore C), C (off); an accessibility review with measured contrast over photographs and film, forced colours, text size and Tasting announcements; a Wi-Fi-only device preview and checklist; an owner provenance checklist; a portfolio case-study draft; release-candidate verification at both bases with retries off. Next: the owner's rights review, device and screen-reader checks, the sound decision, the deployment address and share image, and removing the unused KAI-IMG-02/03/04 derivatives.

## KAI Phase 4A — Production quality and cross-browser audit

On `feat/kai-phase-4a-production-quality` from V2.23 `7489f30`: baseline verification; an independent cinematic review at normal, slow and fast scroll; the Philosophy-to-Geometry handover (at least two concepts against V2.23) and tablets; reverse, fling, resize and deep-link stability; cross-browser at both base paths; fifteen responsive sizes; a WCAG 2.2 AA oriented audit; root causes of the intermittent tests and repeated full suites; lab performance against V2.23; a sound reliability review; a publication-rights checklist; portfolio metadata; evidence outside the build; local commits only; preview on port 4225. Status: done (see PROJECT_STATUS.md). Implemented: the cream threshold, the portrait-tablet closing hold, the sound jump silence and the control's settled tone. Waiting on the owner: rights, physical devices, screen readers, real Safari, the sound decision, the share image and domain, deployment.

## KAI V2.23 — Flagship consolidation

On `feat/kai-v2-23-flagship-consolidation` from V2.22 `0de8b1d`: keep the original commercial and archive the V2.22 photographic experiment out of the build; an independent creative review of the whole site; implement only improvements that are demonstrably stronger, with before-and-after evidence; all checks at both base paths; documentation; local commits only; preview on port 4224. Status: done (see PROJECT_STATUS.md). Implemented: the film-retention guard and the closing's last frame.

## KAI V2.22 — Definitive cinematic commercial (local production)

On `feat/kai-v2-22-definitive-cinematic-commercial` from V2.21 `d348d5c` (implementation `df3168c`): before any external generator, find out whether the approved photographs can carry a professional 20-second commercial locally; inventory local tools; prototype three concepts (photographic cinematography, 2.5D layers, hybrid brand graphics); render the strongest candidate at 1920 × 1080, 30 fps, H.264, silent; compare it with the current film; an isolated site preview; a phone control with a permanently visible copper outline; a sound synchronisation specification; documentation; local commits only, no media replacement. Status: done (see PROJECT_STATUS.md). Selected: A's photography with C's copper hairline. Verdict: product-exact but not stronger than the current film as a whole; recommended to keep its 13.3 s of wrapper, bar, macro and close and generate only the break, pour and wave (about 6.7 s).

## KAI V2.21 — Cinematic film continuity

On `feat/kai-v2-21-cinematic-film-continuity` from V2.20 `53d8209`: audit the 20-second film frame by frame against the eight approved references; compare a partial replacement (A) with a completely new film (B) and recommend one; a production-ready 20-second storyboard with references, compositions, camera, light, depth of field, transitions, prompts, negatives and acceptance per shot; review the hero, sound and every chapter; implement only website changes that demonstrably improve V2.20; local commits only. Status: done (see PROJECT_STATUS.md). Recommended: B. Implemented: the phone film control leaves the picture. Waiting on the owner: approval of B, a generator and each reference upload, recordings, and the C or D choice.

## KAI V2.20 — Signature brand transformation

On `feat/kai-v2-20-signature-brand-transformation` from the V2.20 film spec `974fdfc` (V2.19 baseline `db2f9b0`, `2752ea6`): assess V2.19; make the engraver's plate part of the close so it resolves into the KAI identity and "Crafted for the Moment."; win back V2.19's added length; refine other chapters only where clearly stronger; the final film production spec; a sound assessment and minimum recorded-asset plan; a dedicated phone close without a long hold; full regression at both bases; local commits only. Status: implemented and verified (see PROJECT_STATUS.md). Accepted: one closing stage in which the camera pushes into the plate's KAI emboss until it is the lockup (desktop) or the lockup lifts out of it (phones). Other chapters unchanged. Film replacement, recorded sound and the C or D choice wait on the owner.

## KAI V2.19 — The engraver's plate

On `feat/kai-v2-19-cinematic-audiovisual-masterpiece` from V2.18 `8013b37`: the owner asked to continue with visible, substantial creative changes (not micro-polish), without touching the film or the photographs, with no audio files, and without choosing between sound directions C and D. Built one new signature moment at the close: the canonical bar drawn in copper line by line, held on wide screens, with the burin cue. Status: implemented and verified (see PROJECT_STATUS.md). Sound direction: unchanged (D plays; C one line away), still the owner's listening decision.

## KAI V2.18 — Final creative direction and sensory mastering

On `feat/kai-v2-18-final-creative-direction` from V2.17 `0d2e5ea`: review the whole site in a real browser; make the sound warmer and less electronic or specify recordings instead; review the Edition; prototype up to three opportunities and keep only what is materially stronger; full regression at both bases; local commits only. Status: implemented and verified (see PROJECT_STATUS.md). Accepted: organic instruments for the score (provisional, pending listening) and the sighted credit's copper headline. Rejected: feathering the Ritual photograph. Recommendation: stop creative iteration; next are the owner's listening review, recorded and licensed sound per the specification, and Phase 4 QA.

## KAI V2.17 — Precision annotation and cinematic sound mastering

On `feat/kai-v2-17-cinematic-sound-mastering` from V2.16 `a7602c7`: redesign the Final Edition copper annotation as one precise system; assess the V2.16 sound and its review render; design, render and measure three original procedural directions (A Cinematic Atmosphere, B Organic Material, C Hybrid Luxury) with mastering; integrate one provisionally with a one-line way back to V2.16 or to no sound; full regression at both bases; local commits only. Status: implemented and verified (see PROJECT_STATUS.md). Audio acceptance waits on the owner's listening review of the three WAVs.

## KAI V2.16 — The Sound of Midnight

On `feat/kai-v2-16-multisensory-finishing` from V2.15 `d45e395`: assess V2.15; explore an original procedural sound identity (Web Audio only, off by default); design a bespoke sound control; explore visual finishing and keep only what beats V2.15; full regression at both bases; local commits only. Status: implemented and verified (see PROJECT_STATUS.md). Accepted: the procedural score (room, snap, Tasting notes, pour, resolution) and the copper-horizon control. Rejected: snap glint, audio-reactive visuals, hover and tick sounds, music bed, remembered preference, phone docking while off. Next: the user's listening review of `artifacts/v216-review/sound/*.wav` and the live site, then Phase 4 (Safari, Firefox, physical devices, screen readers).

## KAI V2.15 — The art of indulgence

On `feat/kai-v2-15-art-of-indulgence` from V2.14 `0e9b861`: review V2.14 as a first-time visitor; find the highest-impact creative opportunities; prototype, compare with V2.14 and keep only what improves it; full regression at both bases; local commits only. Status: implemented and verified (see PROJECT_STATUS.md). Accepted: the edition's headline hierarchy, the engraved-to-foil KAI signature and the seamless Liquid → Ritual boundary. Rejected: vertical and coarse engraving; not built: slate over the last shot, shader effects, more phone holds. Recommendation: stop creative iteration here; next steps are Phase 4 (physical devices, Safari, Firefox, screen readers), the publication-rights review, and licensed sound if wanted.

## KAI V2.14 — Flagship luxury experience

On `feat/kai-v2-14-flagship-luxury-experience` from V2.13 `99e8648`: assess V2.13 at every size as a creative director; present the established product information as a luxury editorial composition inside an existing chapter; study the chapter boundaries after the break; treat the phone as its own experience; reconsider the ending as one composition; prototype, compare with V2.13 and keep only what visibly improves it; full regression at both bases; local commits only. Status: implemented and verified (see PROJECT_STATUS.md). Accepted: the Midnight Caramel Edition as the closing shot's credits (pointer sighting on wide screens, a held shot with a camera that finds each object on tall phones), the later closing dusk, the wave dissolving into the Ritual's cocoa and a shorter Ritual tail. Rejected: a facet aperture into Liquid. Next step, not started: Phase 4 physical-device, Safari, Firefox and screen-reader verification, and the publication-rights review.

## KAI V2.13 — The multisensory luxury experience

On `feat/kai-v2-13-multisensory-experience` from V2.12 `e016ea1`: review V2.12 as a first-time visitor on desktop and phone; evaluate optional sound and use only locally present, verifiably licensed audio; turn the Tasting Ritual into an optical product examination; review the motion language, the closing sequence and the phone presentation; prototype, compare with V2.12 and keep only what is clearly stronger; full regression at both bases; local commits only. Status: implemented and verified (see PROJECT_STATUS.md). Accepted: the Tasting viewfinder, the rack focus and the phone eyepiece. Rejected: a focus-plane blur and a copper peak seal for the end slate. Deferred: sound (the only local audio, `Refined Moments.mp3`, is a Suno free-plan file whose rights are unresolved); the control is designed in DESIGN_SYSTEM.md. Next step, not started: supply licensed audio if sound is wanted, a physical phone and Safari check, and the publication-rights review.

## KAI V2.12 — Immersive interaction and cinematic finishing

On `feat/kai-v2-12-immersive-interaction` from V2.11 `b802f77`: assess V2.11 as a creative director, motion designer, customer, recruiter and first-time phone visitor; perfect the Geometry → macro → break camera and its settle into the Tasting Ritual; prototype photographic 2.5D depth and keep it only if it clearly improves the product; elevate the Tasting Ritual's interaction; refine the chapter index for dark and cream chapters; unify the microinteractions; strengthen Ritual → Reveal → footer; keep the page length near 13,185px; compare with V2.11 with recordings; full regression at both bases; local commits only. Status: implemented and verified (see PROJECT_STATUS.md). Rejected: all three pointer-driven 2.5D prototypes (pointer lamp, perspective tilt, layered parallax). Next step, not started: a check on a physical phone and in Safari, and the publication-rights review.

## KAI V2.11 — Cinematic mastering and signature interactions

On `feat/kai-v2-11-cinematic-mastering` from V2.10 `2c4ab55`: review V2.10 by scrolling at four sizes; master the Geometry → macro → break sequence and the Art of Contrast camera; make the Tasting Ritual a luxury inspection; replace timecodes with chapter numbers; add a discreet chapter index and a directional link language; shorten the desktop page by about a fifth; replace the phone ingredient frames; warm the Ritual → Reveal handover; compare with V2.10 at seven sizes with recordings; full regression at both bases; local commits only. Status: implemented and verified (see PROJECT_STATUS.md). Not done on purpose: an "Experience again" control (it would duplicate "Back to top" or change film playback). Next step, not started: a check on a physical phone and in Safari, and the publication-rights review.

## KAI V2.10 — Cinematic sensory experience

On `feat/kai-v2-10-cinematic-sensory-experience` from V2.9 `56832ae`: integrate the five supplied photographs (KAI-IMG-06 Signature Break, 07 Surface Macro, 08 Caramel Interior, 09 Midnight Ritual, 10 Three Elements) as responsive WebP derivatives; move the Geometry camera from the whole bar into the macro and cut to the canonical break; make the Tasting Ritual an inspection of the interior; add The art of contrast; give the Midnight Ritual its photograph; compare with V2.9 at seven sizes with recordings; full regression at both bases; local commits only. Status: implemented and verified (see PROJECT_STATUS.md for commits). Next step, not started: a publication-rights review of all twelve images and the film, and a check on a physical phone and in Safari.

## KAI V2.9 — Cinematic photographic experience ("From Sculpture to Sensation")

On `feat/kai-v2-9-cinematic-photographic-experience` from V2.8 `0988333`: verify whether KAI-IMG-06 to 09 were supplied; integrate only supplied assets that pass the ASSET_DIRECTION.md checks; reinvent the Geometry → break passage as one directed sequence with the approved photographs; keep the Tasting Ritual and Midnight Ritual unless their new photographs arrive; compare with V2.8 at seven sizes with recordings; full regression at both bases; one implementation and one documentation commit. Status: implemented and verified (implementation `39199fd`). No new photograph was supplied, so the sequence uses the canonical bar and the existing break photograph, and the two Rituals are unchanged. Next step, not started: supply KAI-IMG-06 (canonical break) and KAI-IMG-07 (surface macro); the sequence's survey and seam are built to cut to them without new choreography.

## KAI V2.8 — Sculptural 3D product study and luxury lighting

On `feat/kai-v2-8-sculptural-product-experience` from V2.7 `9b77198`: record the V2.7 baseline, identify what the flat photography cannot do, prototype a dimensional chocolate bar with local tools only (Concept A sculptural stage, Concept B scroll-driven dimensional study), measure its cost, compare it with the approved photography, recommend new visual assets with generation prompts, and ship only improvements inside the dependency and asset boundaries: a readable philosophy manifesto with a hold that follows the window, and lighting and a nightfall for the Midnight Ritual. Stop for approval before any dependency, rendering engine or new photograph. Status: implemented and verified; the procedural 3D bar was prototyped and rejected for production (less real than the photography, and it exposes the existing mould conflict); asset prompts delivered; awaiting user review. Proposed next step, not started: generate KAI-IMG-06 (canonical break) and KAI-IMG-07 (facet macro); revisit real-time 3D only with a professionally modelled and textured bar.

## KAI V2.7 — Brand storytelling and kinetic typography

On `feat/kai-v2-7-brand-storytelling` from V2.6 `4766ab7`: review the complete V2.6 campaign for what a visitor learns, identify the content gaps, propose an information architecture, write original editorial copy, storyboard the motion, prototype in the real page, and implement the strongest content and animation: a brand philosophy, a richer presentation of the three elements, a lifestyle chapter, one distinctive kinetic typography sequence and a graphic line language from the wrapper, with dedicated phone behaviour, reduced-motion and no-JavaScript fallbacks. Investigate the V2.6 root-suite timing failure without weakening its assertion. No media, film, playback, dependency, audio, product-fact, e-commerce, push, merge or deployment changes; Phase 4 not started. Status: implemented and verified (implementation `82152c2e3c751048036dbb8e9d0c40b366e49807`); awaiting user review.

## KAI V2.6 — Advanced scroll choreography

On `feat/kai-v2-6-advanced-scroll-choreography` from V2.5 `a099b2a`: record the V2.5 experience by real scrolling, identify why it still feels conventional, write a motion storyboard with a distinct character per chapter, and build working prototypes where composition genuinely changes with scroll: the opening receding into a windowed Signature, at least two Geometry-to-Perfect Break treatments compared from recordings (the stronger kept), a fluid Liquid and a confident closing scene, with a lightweight mobile alternative and none under reduced motion. No media, film, playback, dependency, audio, section, push, merge or deployment changes; Phase 4 not started. Status: implemented and verified (receding opening and Signature window, full-screen stage cut with portrait reframing and spreading dark chosen over facet slats, ellipse Liquid, scrubbed letterbox close and rising KAI, Tasting Ritual emphasis; the V2.5 phone Signature shade defect fixed); awaiting user review.

## KAI V2.5 — Cinematic motion

On `feat/kai-v2-5-cinematic-motion` from V2.4 `18f4fb0`: review the V2.4 motion by real scrolling, develop one motion language with distinct chapter characters, prototype the Geometry-to-Perfect Break signature sequence (at most one short desktop-only held passage, native scrolling, a mobile alternative, none under reduced motion), compare it with V2.4 and implement the strongest treatment, then coordinate Signature, Geometry, the Tasting Ritual, Liquid and the Final Reveal. No media, film, playback, dependency, audio, section, push, merge or deployment changes; Phase 4A not started. Status: implemented and verified (held Geometry with a seam cut on wide screens, a diagonal cut on phones, scrubbed Signature handoff, ruled Geometry, fluid Liquid, calm close, focusing ring); awaiting user review.

## KAI V2.4 — Editorial refinement

On `feat/kai-v2-4-editorial-refinement` from V2.3 `c4d51ef`: review whether the Signature and Geometry close-ups and the Tasting Ritual lens improve the story or repeat the photograph above them; prototype editorial compositions that make the main product photograph prominent and relate type to it, compare them with V2.3 at 320, 390, 768, 1024, 1440 and 1920px, and keep only changes that are visibly stronger; refine visible copy only where it repeats itself or restates the image. No hero, film, playback, media, dependency, audio, section, push, merge or deployment changes. Status: implemented and verified (close-ups and lens removed, Signature plaque, larger Geometry bar, two-line Tasting Ritual prompt, two copy refinements); awaiting user review.

## KAI V2.3 — Creative finishing

On `feat/kai-v2-3-creative-finishing` from V2.2 `3287215`: review the rendered site from the first film frame to the footer at 320–1920px, resting and animated, on mouse, keyboard and touch; name at most three remaining weaknesses with evidence, separating defects from preferences; prototype the strongest one or two against V2.2 in the real page and keep only a clear improvement. No media, film, playback, dependency, audio, section, push, merge or deployment changes. Status: implemented and verified (opening title sequence from first paint); the close-up reframe was rejected; awaiting user review.

## KAI V2.2 — Immersive cinematic opening

On `feat/kai-v2-2-immersive-cinema` from V2.1 `14b152d`: develop and compare a full-bleed cinematic hero and an immersive editorial hero using the existing film, rebalance "Midnight", "Caramel" and the tagline around it, keep the product fully visible during real playback, keep the CTA and video controls discoverable, keep clean navigation and still chapter timecodes, and review whether repeated close-ups make the page unnecessarily long. Keep the strongest design only if it visibly improves V2.1. No media changes, audio, dependencies, new sections, push, merge or deployment. Status: implemented and verified; the full-bleed concept was kept; awaiting user review.

## KAI V2.1 — Cinematic hero and editorial navigation

On `feat/kai-v2-1-cinematic-hero` from V2 `de8d6a6`: make the existing film the desktop focal point (trial 15–25% wider), rebalance "Midnight" and "Caramel" around it, use clean chapter names in navigation with still editorial timecodes, and review mobile without enlarging its film. Keep the film files, poster, final frame, playback logic, every media byte, fonts, palette, GSAP architecture and the unrelated chapters. No audio, dependencies, new media, push, merge or deployment. Status: implemented and verified; awaiting user review.

## KAI V2 — Creative reinvention

Reinvent the whole campaign on `feat/kai-v2-creative-reinvention`, keeping Phase 3.14 as the comparison baseline. Establish one concept from the existing film and photographs, prototype it, compare against 3.14 at 1440 and 390px, and implement only if it is clearly stronger. Keep the film files and playback semantics, every media byte, the fonts and palette, section IDs, deep links, the three Tasting Ritual details and their accessibility, the fictional disclosure, and native scrolling. No audio, dependencies, new media, push, merge or deployment. Phase 4 remains cross-browser, device, assistive-technology and publication review.

## Phase 3.14 — Cinematic art direction

Inspect the live campaign, choose the two or three strongest art-direction opportunities, prototype them against the unchanged Phase 3.13 build, and implement only what is clearly better. Priorities: a memorable Final Reveal, continuity across the journey, and one restrained KAI identity treatment that does not repeat the Phase 3.10A KAI Score. Keep the Tasting Ritual, film, player, media bytes, copy strings and native scrolling. Review at 320, 390, 768, 1024, 1440 and 1920px with motion and reduced motion. Commit locally after verification. No audio, dependencies, new media, push or deployment. Phase 4 remains cross-browser, device, assistive-technology and publication review.

## Phase 3.13 — Final creative refinement

Trial three small refinements from actual browser evidence: the hero-to-Signature thread, the Tasting Ritual selection light, and the mobile caption-to-notes hierarchy. Keep only what before-and-after captures support. No new features, media, dependencies, hero or film changes, push or deployment. Phase 4 remains cross-browser, device, assistive-technology and publication review.

## Phase 3.12 — Flagship luxury design and interaction

Make a visibly stronger campaign from the existing media. Redesign the hero-to-Signature transition, The Tasting Ritual, chapter rhythm and the Final Reveal. Keep the film, playback, palette, fonts, copy facts and the seven sections. Capture before/after evidence at 390, 768, 1440 and 1920px with 320 and 1024px edge checks. Commit locally after verification. No audio, dependencies, new image assets, push or deployment. Phase 4 remains cross-browser, device, assistive-technology and publication review.

## Phase 3.9B — Controlled canonical image trial

Evaluate the two pinned Phase 3.9A masters against KAI-IMG-01, the protected film and the implemented campaign. Retain only candidates that improve the local campaign. Keep the prior derivatives, original media and hero behavior. Phase 4 should compare the trial on physical devices and additional browser engines, check assistive technology and image delivery at high DPR, and review the generated wrapper artwork and publication rights before any release.

## Phase 3.7D — Final motion and return link

Refine the two existing photo entrances identified in the 3.7C audit and point the footer return link at the header. Retain the existing layouts, chapter text, motion lifecycle and film. Verify first frames, rapid scrolling, reduced motion, resize cleanup, native fragment focus and both static base paths. Broader browser, device and assistive-technology validation belongs to Phase 4.

## Phase 3.7B — Approved Direction A

Implement the three editorial spreads with the approved palette, type, copy and existing media. Match the 3.7A visual studies while giving the product more space in Geometry and the finale. Audit native-order stacking and 200% text. Retarget existing heading animations and preserve the GSAP lifecycle and film behavior. Verify both static base paths, original hashes, Chrome regressions and desktop/mobile evidence. Keep the implementation and documentation on the local Phase 3.7B feature branch.

## Phase 3.6B — Cinematic chapter motion

Spec: user's approved Phase3.6B brief in this chat. Verified clean feat/phase-3-6a-sensory-storytelling at f8d64cb5dfb864d95bf8b1d97d9bbb37cb0e1f89, main d5a1086990c65658f44a6e478343d5da124ea98d unchanged; no remotes. Work in place on feat/phase-3-6b-cinematic-storytelling. Baseline51 unit tests/seven source hashes pass. All existing documents, selectors, actual styles and tests reviewed; unchanged historical media/license records remain authoritative.

Focused motion review: existing per-node .75s text entrances are similar throughout; Signature photo moves8/18px and scales.99–1; Geometry drifts±3/8px; Break's.985–1 scroll scale is hard to perceive and has no sensory progression; notes are static; Liquid's±6/18px drift already suits the wave; final photo/text lack deliberate emphasis. Current native scrolling, once-only intent and static fallbacks work and must remain. Before Chrome recordings capture390/768/1440px with real wheel input, staged frames and timestamp maps, outside the repository. Existing verified portable FFmpeg only encodes screenshot evidence, never product assets.

Storyboard / visual objective:

- Hero: preserve opening, film, overlays, controls and playback without change. No scroll/video coupling.
- Signature/identity: restrained but legible package lift/scale/exposure, heading and then supporting copy. Separate visibility gates respect the stacked mobile reading order rather than spending a reveal offscreen.
- Geometry/discovery: replace the barely perceptible parallax with one short directional edge reveal; heading moves subtly in a complementary direction. Clear the mask at rest. Do not layer scrub and mask on the same picture or expose clipped moving edges.
- Break/highest emphasis: short photo scale/lift/exposure, title emphasis, then sensory sentence/header and brief note entrances. Keep the complete caramel composition recognizable and all text readable. Notes animate as paired list-item units; individual visibility gates plus short indexed offsets create desktop stagger without animating offscreen mobile items.
- Liquid/contrast: retain existing flowing-image drift and soft text movement. No loop or extra lighting layer.
- Final/resolution: calm photo/title/identity entrances coordinated with their visible positions. Keep the complete ensemble and current compact resting composition. Footer static.

Architecture: reuse client action, scoped context/matchMedia and WeakSet intent. Build finite paused timelines inside the media context; play only on viewport entry. No global CSS hiding. Partially readable starting states; skip/settle skipped or focused content; cleanup reverts masks/transforms/opacity and diagnostic state. Maximum sequences around1s, shorter travel on mobile. No dependencies, media, font, palette, copy or layout changes.

- [x] Verify baseline/read records; actual Chrome motion review, source/unit preflight and matched before recordings; create requested branch.
- [x] Add failing regressions for Geometry progression and once-only sensory sequence before runtime edits. Expand six-width/short-height/200%/fast/reverse/repeated-navigation/reduced-motion/failure/real cleanup coverage.
- [x] Implement only scoped runtime choreography. Retire obsolete per-node/scrub effects rather than layering duplicates; preserve Liquid/hero. Adapt old assertions tied specifically to the removed Geometry scrub/static sensory requirement, replacing them with stronger progression/rest/cleanup checks.
- [x] Inspect matched after recordings and timed frames on desktop/tablet/mobile. Remove weak effects; verify normal/fast scroll, chapter triggers, stable framing and masks fully cleared. Record local performance/cleanup observations without physical-device certification.
- [x] Run check/lint/format/unit; both production/static builds and full Chrome suites sequentially; seven originals and all delivery hashes unchanged. No weakening/skipping video, no-JS or failure checks.
- [x] One fresh-context read-only review; update README/STATUS/DESIGN/PLAN and current engineering scope, record evidence/risks/Phase3.6C recommendations. Inspect staged names/text/whitespace; separate local implementation/documentation commits and clean tree. No merge/push/remote/deployment/audio.

Ruling: meaningful noticeability comes from distinct finite sequences, not longer pinned scenes or additional libraries. Per-element visibility gates avoid wasting choreography below the fold, especially with200% text. Native scrolling and the stable CSS layout take precedence over enforcing a fixed film-like duration.

Ruling: first-frame sampling exposed a late jump on delayed notes: they stayed at their resting pose until their tween began. A new regression failed against that behavior. Prepare each context-owned pose at timeline entry, while retaining individually gated mobile units; delay only the movement. Stagger coverage measures actual movement starts, not the common prepared opacity. Mid-mask resize/reduced-motion and pending-stagger preference changes are also explicitly tested following independent review.

Test rulings: responsive motion checks explicitly cross the88% trigger line; scrollIntoViewIfNeeded can leave a fully visible short header below that line, where pending/static is correct. Reduced-motion video state is the existing static poster state, not paused; tests now also verify explicit user pause survives re-enabling motion without reattaching video. Partial-failure fixtures strip enhancement diagnostic attributes inherited from the live original before mounting, so only new runtime-owned state is measured. Protected playback logic is unchanged.

Final verification ledger:51 unit tests/5 files;94 Chrome tests at root and94 at /kai-chocolate; check/lint/format and both47-file/46-reference static builds passed. All seven original hashes and delivery bytes unchanged. Final matched three-width recordings, isolated sensory clips, timed frames and seven inspector sheets reviewed; inspector0 failures/3 defended existing warnings. Local native-scroll comparison observed no frames over50ms and negligible identical CLS with/without optional runtime; not a physical-device benchmark. Independent reviewer found no blocker, including final pose-preparation fix. Exact settings, evidence paths, test corrections, limitations and recommendations are in PROJECT_STATUS.md. No video/audio/media/layout/copy/dependency changes, merge, remote, push or deployment. Focused local commits follow staged inspection.

## Archived Phase 3.6A plan

## Phase 3.6A — Sensory storytelling

Spec: user's approved Phase 3.6A brief in this chat. Work in place on feat/phase-3-6a-sensory-storytelling. Verified clean baseline f10bc2f788f71dad0760f3e8b62186de6c65d51b; main d5a1086990c65658f44a6e478343d5da124ea98d unchanged; no remotes. Baseline 51 unit tests and seven original hashes pass. Reuse the established art direction, media, fonts, palette and all seven sections.

Narrative: hero establishes anticipation/product identity; packaging introduces the midnight mood and copper contrast; facets encourage discovery before the snap; the break reveals texture and filling through a sensory portrait; liquid prolongs the moment; the existing ensemble/tagline closes the idea. Keep headings, navigation, hero, final and footer wording. Change only supporting copy in Signature/Geometry/PerfectBreak/Liquid. No ingredient, manufacturing or certification claims beyond established dark chocolate, caramel and roasted almonds.

Design: extend the existing Break caption area into a wrapping editorial band. The primary sensory sentence sits beside a native ordered list, with Dark Cocoa/Caramel/Roasted Almond terms and descriptions. Explicitly label the profile imagined. Use decimal-leading-zero markers in copper and cream text; no cards/icons/new panel/section. Mobile uses compact label/description rows; sufficiently wide note containers use three columns. Make actual section-height growth attributable to useful content, not added spacers. Keep the full photograph/title overlay intact.

Architecture: retain .break-copy h2/p selectors, but use semantic dt/dd inside the ordered notes so they do not accidentally inherit existing paragraph entrances. New .sensory-note hooks remain unanimated for Phase 3.6B. No motion/runtime/player/global CSS/media/package changes. Content is SSR HTML, with native list semantics and visible normal-flow fallbacks.

- [x] Read current records/code and verify exact clean Git state; inspect Chrome/wheel scrolling and capture before images/section heights at all six required widths outside repo. Verify baseline unit tests/original hashes and create requested branch.
- [x] Add meaningful content/list/reading-order/no-JS/200% text browser regressions; observe missing-note test fail against baseline.
- [x] Implement four concise chapter paragraphs and the typed three-note list within Perfect Break. Preserve strong headings and protected components/assets. Inspect actual wrap/height/contrast at all six widths and short/enlarged-text layouts; refine only evidenced problems.
- [x] Run check/lint/format/unit; root and prefixed production/static builds and full Chrome suites sequentially. Preserve all existing assertions/video tests. Check no incidental note animations, source/derivative hashes and zero diff in protected code/media/dependencies.
- [x] Fresh-context read-only review; document copy before/after, narrative, height changes, browser evidence, licensing/audio deferral and Phase 3.6B recommendations. Inspect staged names/text/whitespace; separate focused local implementation/documentation commits. Clean tree; main unchanged, no merge/push/remote/deployment.

Ruling: no extra approval interview is needed for the user's detailed approved editorial/content brief. Keep the existing photographic layouts; only the caption band must adapt to real new information. Numerical sequencing is an explicit content requirement, implemented as a real ordered list rather than decorative section numbering. No new animation is authorized.

Ruling: the first fixed-column mobile note rows failed the320/390px enlarged-text regressions and visibly overlapped. Replace those rows with wrapping rem-based flex items so labels and descriptions stack naturally when required. Keep the same semantic list and all assertions. Initial1440px Break height is1106.39px versus1052.19px before: only54.20px additional height for the complete new sensory treatment.

Verification ledger:51 unit tests;77 Chrome tests at root and 77 at /kai-chocolate; strengthened sensory suite8/8 at root; check/lint/format and both47-file/46-reference static builds passed. Seven original hashes and all delivery media unchanged. Inspector0 failures/3 reviewed warnings; final seven sheets reviewed. Independent review found no blocker and its optional overlap coverage was added. Exact copy, height changes, evidence and limitations are in PROJECT_STATUS.md. Retain local feature branch; focused implementation/documentation commits follow staged review.

## Archived Phase 3.5B.2 plan

## Phase 3.5B.2 — Signature art direction

Approved specification: the user's Phase 3.5B.2 brief in this chat. Execute in place on feat/phase-3-5b2-signature-art-direction, using the existing documented photographic direction (seed1920725742), not a new brand system. Baseline exactly322cbc6f0ab700ae7522cb1eb5ffaad6ad2f6fc5, clean; main d5a1086990c65658f44a6e478343d5da124ea98d, no remotes. Baseline51 unit tests and seven original hashes pass.

Idea: the bar's facets become a tightly framed surface study, then open into the caramel bridge; the complete ensemble and tagline share one closing composition. Every image is existing approved material. No new assets, dependencies, audio, hero/player/nav/footer changes or publication.

Section objectives and risks:

- Hero: retain the working film and responsive typography. Risk: downstream changes must not affect playback or initial loading.
- Signature: retain offset packaging; it already gives the label sufficient prominence. No change justified by the baseline screenshots.
- Geometry: mirror the packaging chapter with an image-left/text-right study on wide screens and a shallow2.15:1 window trimming only empty background/stone. Preserve the bar silhouette and existing subtle parallax. Mobile uses the complete landscape frame. Risks: crop boundaries, image sharpness, tiny columns or clipped text at enlarged sizes.
- Perfect Break: place the heading in the photograph's empty upper-left field only where the container is wide enough, with a localized neutral legibility scrim; full-width caramel remains the central focus. Phones/tablets/enlarged text put heading above the complete photograph and description below. Risks: contrast and product obstruction; reject an overlay that reaches the chocolate. Keep existing scale reveal unless visuals demonstrate a need to change it.
- Liquid: retain cocoa color-block pause and existing native-scroll motion. No extra lighting or repetitive copy needed.
- Final: pair tagline and complete ensemble side by side in a wrapping layout; stacked on smaller/enlarged-text screens. Reduce separated vertical stages without cropping the photo. Risks: product too small, forced word breaks, inflated gaps.
- Footer: unchanged fictional disclosure and working anchors.

Implementation sequence / ledger (inline execution; one fresh-context review at the end):

- [x] Read project records/code, verify clean Git baseline, source hashes and51 unit tests; inspect real Chrome scrolling at320/390/768/1024/1440/1920 and capture before evidence outside repo.
- [x] Add failing browser regressions for connected Break title, differentiated Geometry frame and cohesive final shot. Run against baseline build; confirm intended failures.
- [x] Change only PerfectBreak.svelte, Geometry.svelte and FinalReveal.svelte; preserve selectors and motion/runtime/media. Look-and-fix screenshots at six widths; reject weak trials.
- [x] Verify short heights/200% text, no-JS, reduced motion/live changes, scroll reversal, crop landmarks, contrast and focus; retain/add meaningful browser regressions.
- [x] Run check/lint/format/unit; root and prefixed production/static checks and complete Chrome suites sequentially. Verify original hashes and zero diff in protected media/video/hero/nav/motion/package files.
- [x] Independent read-only review, resolve material issues; update README/STATUS/DESIGN/PLAN and inventory only if warranted. Inspect staged files/diffs/whitespace; separate local implementation/documentation commits and clean tree. No merge, push, remote or deployment.

Ruling: use native CSS container queries for any wide photographic title treatment so enlarged rem text returns to a normal-flow layout. No new motion is the default; existing restrained GSAP already provides the intended reveal without risk to the film. The user has already authorized these visual refinements and defined scope; no additional design-approval pause is needed.

Ruling: the first Break scrim had a visible rectangular edge; replaced it with a radial neutral text-legibility fade that reaches transparency before its boundaries. Geometry retains full-bleed mobile framing. All existing GSAP values/selectors stay unchanged. Reviewer-requested live scrolling exposed clipping at the newly framed image edge; a browser regression failed with geometry-window as the clipping ancestor. Removing the unnecessary overflow clipping lets the existing image transform move intact; object-fit alone supplies the intended static crop.

Testing note: Chrome no-JavaScript contexts stalled on Playwright addStyleTag load events. Diagnostic showed fonts/images already loaded; synchronous root font-size assignment corrected the test harness. No application workaround or test weakening was needed.

Verification ledger:51 unit tests passed; final root Chrome69/69 in46.3s, prefixed Chrome69/69 in41.5s; both production/static builds47 files/46 references; check/lint/format passed; all seven original hashes and approved derivatives unchanged. Inspector0 failures/3 reviewed warnings. Independent review identified no blocker; its motion concern was reproduced and fixed with a failing-then-passing test, and crop fallback coverage strengthened. Exact files, visual measurements, limitations and evidence paths are in PROJECT_STATUS.md. Focused local commits follow staged inspection; retain the feature branch and main unchanged.

## Archived Phase 3.5B.1 plan

## Phase 3.5B.1 — Luxury visual and editorial refinement

Goal: correct the audited hero breakpoint and sharpen the existing campaign's copy, with only small evidence-supported Perfect Break refinements. Baseline verified clean at f03a08b9a4d71dcf9ed6970703c64c6230849a63; no remote. Work in place on feat/phase-3-5b-visual-editorial. Main is not changed.

Architecture/design: keep the current video components, playback policy, GSAP runtime, fonts, tokens and every original/delivery media byte unchanged. Use one continuous hero headline scale, and test a compact wrapping title/message composition between 701–1000px above the intact landscape film. Keep phones stacked and desktop text over the dark left field. Correct the overlapping h1 media rules rather than introducing a global font change. Copy gives each chapter a distinct purpose; keep established strong headings and the final tagline. Perfect Break retains its full photograph and .985–1 GSAP scale; trial a smaller image/copy gap only.

- [x] Verify branch, HEAD, staged/working tree, remotes,51 baseline tests and seven source hashes. Create requested branch.
- [x] Capture before hero390/1000/1001/1440, Perfect Break390/1440 and complete pages outside the repository; review Phase 3.5A evidence.
- [x] Add a failing Chrome regression for1000/1001 headline continuity before changing CSS. Add short/tall viewport coverage at all eight requested widths, including actual control hit-testing and film geometry.
- [x] Implement local hero CSS and concise copy in StaticHero, Signature, Geometry, PerfectBreak and LiquidIndulgence. Preserve final/footer compositions, no new CTA or features.
- [x] Inspect after screenshots against before, refine only evidenced issues, and verify wrapping, no-JS/enlarged text, focus, reduced motion and native scroll.
- [x] Run check/lint/format/unit, production builds/static verification and Chrome suites at both bases sequentially. Verify original SHA-256 and zero diff in all media, manifests, video/motion code and package/lock files.
- [x] Independent read-only review; document actual results, visuals, unresolved artwork continuity and future audio compatibility. Inspect staged diffs/whitespace; focused implementation and documentation commits, clean tree. No merge, push, remote or deployment.

Ruling: no video logic defect has been demonstrated; none of its implementation is in scope. The film remains the unchanged Phase 2 feature. Audio is documentation only, pending explicit future scope and publication rights. Footer and final reveal are deferred.

Ruling: the initial tablet grid failed enlarged-text visual QA at 768px. A new regression reproduced four title lines instead of two; wrapping flex items now stack with larger rem bases. The regression passes. This small local markup wrapper retains all GSAP selectors and video logic. Independent review found an encoding artifact in the arrow; it was corrected using an HTML entity. No motion change was justified.

Verification complete:51 unit tests;53 Chrome tests at each base; check/lint/format passed; both static builds47 files/46 references; seven originals unchanged. Evidence and complete copy diff are in PROJECT_STATUS.md. Focused local implementation/documentation commits follow staged review; no main integration or publication.

## Archived Phase 3 plan

## Phase 3 — Cinematic scroll storytelling

Goal: enhance the completed campaign with native-scroll GSAP motion, preserving the video and static design. Work in place on feat/phase-3-cinematic-motion after the authorized clean fast-forward of main to d5a1086990c65658f44a6e478343d5da124ea98d.

Architecture: a Svelte action owns asynchronous client-only loading and cancellation. A separate lazy runtime imports GSAP/ScrollTrigger and creates scoped context plus matchMedia variants. No SSR browser access, global hiding, pinning, scroll replacement or video seeking. Once-only entrances start from readable opacity; scrubs use only small transforms. Revert contexts and listeners on destruction or preference changes. Keep all source and derivative media unchanged.

Implementation/checklist:

- [x] Verify exact Git preflight, main ancestry, authorized fast-forward and clean new branch.
- [x] Verify/install one exact GSAP release from official npm registry with genuine lockfile.
- [x] Add failing lifecycle tests for async cancellation, loader failure, disposal and reduced-motion handling; implement the action and lazy runtime.
- [x] Add hero/nav entrance, packaging editorial reveal, geometry parallax, break macro reveal, liquid flow and final reveal. Keep footer static. Retain section-specific compositions; use existing selectors rather than rewriting components.
- [x] Add real-browser motion coverage: initialization, media changes, rapid/reverse scroll, resize, mid-page reload, failure/no-JS, keyboard and video regression. Capture actual screenshot sequences.
- [x] Verify check/lint/format/unit, both production bases/static output, Chrome at six widths, original/derivative integrity and whitespace. Compare bundle sizes against Phase 2 and enabled/blocked-runtime video-start observations without claiming controlled performance benchmarks.
- [x] Independent read-only review; fix material findings; document behavior/evidence/limits. Commit implementation and documentation separately after staging inspection. Stop at Phase 3; no merge/push/deploy.

Motion specification: hero/nav opacity .85–1 and 4–10px travel, under .7s; packaging image/headline/supporting text .78–1 and 8–18px stagger; geometry image vertical travel at most 8px each direction; break scale .985–1 with text entrance; liquid image vertical travel 18px each direction desktop / 6px mobile, slight scale down to 1; final image .99–1 plus 8px mobile /18px desktop lift and calm typography. Entrances remain readable and do not replay on reverse scroll or breakpoint rebuilding. Scrubs use ease none and normal document flow. Desktop threshold 769px, mobile at most768px. Reduced motion reverts every GSAP effect; initial reduced motion avoids the runtime download until preference changes.

Ruling: constrain Tailwind source discovery to src/. Adding test fixtures changed generated global CSS despite unchanged application styles (7.46KB to7.93KB), because default discovery scanned non-application text. The explicit source base prevents test/documentation text from changing shipped utility CSS; fonts, brand tokens and component CSS stay intact. Verified against official Tailwind 4 source-detection documentation.

Final output ruling: preserve dependency legal comments through Rolldown output.comments.legal=true; default Vite stripping removed GSAP notices. Add public-output regression/checks to prevent unnoticed notice loss. App motion/media behavior is unchanged.

## Archived Phase 2 plan

## Phase 2 — Cinematic hero (approved 2026-11-13)

Goal: replace only the hero media presentation with a modular native-video experience. Preserve all Phase 1 chapters, fonts, static HTML and original media. No audio, player library, GSAP or deployment.

Git preflight passed: clean Phase 1 branch at 9999f515fe7fc8f822ce95e6b99c80fdf0d2edae; main was an ancestor and was fast-forwarded without a merge commit. Phase 2 branch starts at that commit.

Design: landscape film inside a full-height espresso stage; preserve its entire composition at portrait/tablet ratios. Keep editorial typography outside the film on mobile. Overlay edge gradients and small KAI branding inside the actual film rectangle, separately from playback. Poster and final-frame stills share the film geometry. Use a restrained 400ms readiness fade only; reduced motion has no source attached.

Completed implementation sequence (verification evidence in PROJECT_STATUS.md):

- Verify originals; download/checksum a portable FFmpeg build from the official-linked provider into ignored artifacts. No global install or PATH edits.
- Encode separate desktop/mobile H.264, 24fps, yuv420p, fast-start files. Extract poster/final images; visually compare source/outputs before selecting quality settings. Record exact commands, sizes, hashes and provenance.
- Add targeted playback-policy tests before implementation. Isolate user intent from visibility suspension; reject stale asynchronous play results. Mount video only after motion/support/visibility checks. Keep no-JavaScript still and accessible play/pause/replay.
- Extend exact-hash publication allowlist and typed public manifest. Keep source metadata private and Suno excluded.
- Verify unit/check/lint/format, both production bases and static output, real Chrome playback/failure/accessibility/responsive scenarios and screenshots. Review visuals and request independent code review; correct material findings.
- Update five project documents and engineering scope, inspect staged diff and whitespace, verify all seven source hashes, commit locally on Phase 2. Do not merge back to main.

## Archived Phase 1 plan

## Phase 1 — Static campaign (approved 2026-11-13)

**Goal:** Develop a complete, responsive photographic campaign for Midnight Caramel on the existing verified stack; no video, overlays, GSAP, deployment, or new framework.

**Git preflight:** Clean `feat/phase-1-static-design` already exists at 17d6fea94c3d93d6242f1caed393d5e961c97b61 from the user's previous explicit handoff. main and the Phase 0 branch also point there. Reuse this correct branch rather than recreate it. Foundation tests 26/26 and original hashes 7/7 matched before changes.

**Design:** KAI's faceted bar, opening caramel bridge, and liquid wave become an editorial sequence of differently scaled photographic compositions. Predominantly espresso with a cocoa texture chapter, cream reading text, copper accents, Instrument Serif display and Manrope body. The single live interaction is navigation through the implemented chapters. No animation or invented commerce.

Direction reference: `uneven-photographs`, seed 1920725742. Adapt the dealt three-print hero to the explicitly required single-image full-viewport hero. Replace unsupported multi-frame galleries and pinned scenes with the five supplied photographs and static chapters; no stock imagery, shutter animation, or empty CTA. Keep asymmetrical placement and varied picture scales. The approved dark palette overrides the sheet's pale-ground suggestion.

### Task A — Deliberate public assets and boundaries

- [x] Verify branch/history, baseline tests, source hashes, existing stack, and image tooling.
- [x] Inspect font licenses, styles and weights; test WOFF2 specimens at desktop/mobile before integration.
- [x] Generate 480/800/1200/1672px WebP derivatives with installed Pillow, no upscaling or source writes. Record file sizes/dimensions/hashes in generated metadata.
- [x] Integrate only the two reviewed Latin WOFF2 files and their OFL licenses, recording origin and hashes. Font binaries live under src/lib/assets/fonts for Vite's base-aware hashing; notices are in static/fonts. This avoids duplicate static/imported binaries. No unused italic or font package.
- [x] Extend the central typed manifest with responsive image sources. Original records remain private; application imports only the public derivative definitions.
- [x] Add failing output-policy tests for an approved derivative, a corrupted/unapproved derivative, responsive/base-path references and fonts; update verification to permit only exact approved public files while rejecting originals/audio/video/inline media.

### Task B — Static visual composition

Files: src/app.css, src/routes/+layout.svelte, src/routes/+page.svelte, src/lib/components/SiteHeader.svelte, StaticHero.svelte, ProductImage.svelte, SiteFooter.svelte, src/lib/components/sections/Signature.svelte, Geometry.svelte, PerfectBreak.svelte, LiquidIndulgence.svelte, FinalReveal.svelte.

- [x] Build the full-viewport static hero, five distinct photographic chapters, and minimal portfolio footer.
- [x] Use image srcset/sizes and intrinsic dimensions; preload only essential fonts and prioritize only the hero image. Keep every product logo and meaningful piece visible.
- [x] Build mobile compositions explicitly; navigation stays visible without a menu script. All content and anchors remain usable without JavaScript.
- [x] Use semantic h1/h2 structure, useful alt text, visible focus and reduced-motion-safe styling. Reserve separate hero media/content slots for future video without creating video code.

### Task C — Verification, visual review and local commits

- [x] Run check, lint, formatting, unit tests, original integrity, root and /kai-chocolate builds, static publication verification and Git whitespace checks.
- [x] Browser-check 320/390/768/1024/1440/1920px, enlarged text, 200% text and zoom-equivalent reflow, keyboard anchors, fonts, images, console/HTTP errors, reduced motion and no-JavaScript reading. Capture and inspect screenshots, correcting material visual problems.
- [x] Obtain an independent read-only review, resolve material findings, update all six project documents with evidence/limitations and inspect staged files.
- [x] Commit implementation locally on the Phase 1 branch and leave main unchanged. Hashes rechecked; final clean-tree verification follows the documentation closeout. Stop at Phase 1.

## Archived Phase 0 Foundation Implementation Plan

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
