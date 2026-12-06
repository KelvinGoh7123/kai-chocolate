# KAI Chocolate design foundation

Brand: KAI Chocolate. Product: Midnight Caramel. Tagline: Crafted for the Moment.

## KAI Phase 4E — Release candidate (no visual change on the designed screens)

- **No-script header.** Under `(scripting: none) and (max-width: 63.99em)` the header is `position: static` on espresso, and the title card's `--head` is 0. In em, the rule follows the reader's own text size, so on wider screens at the default size the floating header stays. Browsers without the `scripting` media feature keep the floating header.
- **Docked sound control.** A phone on its side (`max-height: 500px`) docks the control only while sound is on, like an upright phone (`max-width: 600px`).
- **Touch areas.** The wordmark has a 44 px tall area (0.25rem padding, cancelled by negative margin). On `(pointer: coarse)` each chapter-index row is 44 px tall; the ticks keep their size and only their spacing opens. A mouse keeps the 32 px rule.

## KAI Phase 4D — Responsive mastering

- Short landscape band: `(min-width: 640px) and (max-width: 1023px) and (max-height: 500px)`. It takes the Phase 4C title card; phone rules are written as `(max-width: 639px), (max-width: …) and (min-height: 501px)` so they exclude it. Header and card take the phone gutter (1.25rem); header gaps 1rem.
- `--site-header-height`: the header's measured height (ResizeObserver in SiteHeader); the card's `--head` falls back to 4.75rem.
- "Midnight" halo on the title card: `0 0 0.08em rgb(22 10 7 / 0.5), 0 0 0.25em rgb(22 10 7 / 0.35)`. Light is only taken away.
- Closing below 1024 px on screens wider than 1.3:1: the whole photograph, `width: min(100%, 100svh × 1672 / 941)`, centred; sides feathered (6%) where the screen is wider than the source.
- Edition ledger from 40rem to 63.99rem: `minmax(0, 0.8fr) minmax(0, 1.4fr)`, name and note left, the three credits right.

## KAI Phase 4C — The expanded title card

- Desktop (1024 px and wider): the header stands over the hero, `position: absolute`, transparent, its inline padding the card's own inset (`--card-inset`: the page's editorial margin measured from the frame, between 3.2% and 6% of the frame width).
- Frame: `width: min(100%, 100svh × 1.77273)`, top padding `--pad` = the header's 4.75rem only where the screen has room above the whole picture (16:10, 4:3), otherwise 0. Never cover-fit, never cropped.
- Scrim under the header: `rgb(22 10 7 / 0.86)` to `/ 0.4` at the header's foot plus 2.2rem, transparent by 5.5rem. Light is only taken away.
- Type: `--title-size` = the Phase 4B size (7.4% of a frame beneath the header), inset capped at 6cqw; the title clears the floating header.
- Ultrawide: the frame's sides feather into the espresso (`--feather`, at most 7%).

## KAI Phase 4B — Browser identity and legibility over photographs

- Favicon: the KAI K in Manrope 600 (the variable font's heaviest weight, so it holds at 16 px), traced to a path, copper `#C67C48` on espresso `#160A07`, 64-unit viewBox (`static/favicon.svg`); `favicon.ico` carries 16 and 32 px frames rendered from it. Touch icon (180 px, opaque): KAI in Manrope 400 copper over CHOCOLATE in Manrope 600 cream on espresso, the end card's lockup. No new mark.
- Theme colour `#160A07`. Title "KAI Chocolate — Midnight Caramel"; the description names only the wrapper's facts and says the brand is fictional.
- Docked sound control: a photograph beneath it is a dark ground (light ink), whatever chapter it stands in. Forced colours: the docked control takes a Canvas plate with a CanvasText hairline.
- The art of contrast mark: copper on espresso (phones); held on wide screens over the photograph's copper glow it takes the headline's cream and halo.
- Share card (not published): 1200 × 630, the canonical wrapper on espresso, centred so a square crop keeps the pack, "Crafted for the Moment." and a small fictional-brand line in the site's fonts.

## KAI Phase 4A — The cream threshold and the easel

- Philosophy to Geometry: the copper horizon is the cream's edge. `.ph-horizon::after` paints `var(--color-cream)` from the horizon to below the card's foot, full width (`left: calc(50% - 50vw); width: 100vw`), clipped by `.philosophy-stage { overflow: clip }`; `clip-path: inset(calc((1 - var(--dawn, 1)) * 100%) 0 0 0)`. Held card: `--dawn` 0 → 1 over the last fifth of the reading, `power2.inOut`, scrubbed. Everywhere else it stands at 1. The seam with Geometry is under 1 px. Rejected: a diagonal facet-edge wipe, a static copper rule.
- Closing hold condition: `cinema` or `easel` (`(min-width: 700px) and (min-height: 900px)`), so portrait tablets hold the closing like the cinema screens; the other holds stay cinema-only.
- Docked sound control: chooses its ink from the ground beneath it on scroll and again 1 s after scrolling stops; the cream threshold counts as a light ground.

## KAI V2.23 — The last frame

- Wide screens with the closing hold: the page ends on the end card. The footer overlaps the foot of the 100vh held stage by half its own height (`--close-tail`), `.reveal` has no bottom padding, and the footer is `position: relative; z-index: 1` above the stage. At the end of the page the KAI lockup, its line and "Crafted for the Moment." are centred (within 1 px) in the dark above the footer. Phones, tablets, reduced motion and no-JS keep their flow.
- Film: the original commercial; the V2.22 film grammar below is archived with the experiment.

## KAI V2.22 — Film grammar and the phone control

- Phone film control (700 px and narrower): the 44 × 44 px ring is `1.5px solid var(--color-copper)` (opaque; about 6:1 on espresso), permanently visible in every playback state; hover and press add `rgb(198 124 72 / 0.14)` inside. Mark, position and accessible name as V2.21.
- Film grammar for any film made from the photographs: camera within 6% of the frame (1.06× over the cover fit); light only taken away, in linear light; focus pulls from blurred copies of the same photograph; changes of object only on a cut, a cut on light, a defocus match cut, a crest wipe that follows the liquid, or a dip to near-black; one brand graphic, a 1 px copper hairline (#c67c48, faint 5 px halo) crossing at the wrapper's 113° engraving angle. Rejected: the foil engraving mask as a full-frame transition, 2.5D layer parallax, added highlights, grain, particles.

## KAI V2.21 — Film control and the definitive film

- Film control at 700 px and narrower: outside the picture, `bottom: 100%` of the frame at `right: var(--gutter)`, so it sits at the end of the "Midnight" line above the frame's top-right corner. A 44 × 44 px ring, 1 px `rgb(198 124 72 / 0.55)`; the mark is drawn, not typed (a typed Ⅱ beside the title reads as a numeral): a copper triangle 0.8 × 0.95rem, or two bars (0.7rem wide, each 32%) while playing. The words stay as the accessible name, visually hidden. Wider screens keep the labelled control on its dark plate in the frame's top-right corner.
- The definitive film (specification only): six shots, 485 frames at 24 fps, each anchored on an approved photograph; nothing morphs from one object into another; every change of object is a cut; grade to KAI-IMG-01 (espresso blacks, copper highlights, warm key from upper left, no blue, no flare). The poster becomes the canonical wrapper and the final still the master photograph. Full sheets in the film continuity doc, tab "V2.21 definitive film".

## KAI V2.20 — The closing stage

- One stage (`.closing`) holds the plate and the end card. The plate rests face-on and upright (`REST`: turn 0, seen from 90 degrees) and is drawn from an 11-degree turn seen from 58 degrees; its frame is sized from every pose it passes. It has no caption. Plate width at most 26rem, height at most min(78svh, 46rem), 58svh below 64rem.
- The emboss is set exactly as the lockup: body sans 400, tracked 0.12em, `#e8a06a`, centred on its facet. The lockup is the same word at the same proportions, scaled uniformly from the emboss's size to its own; its ink runs from 0.5 (engraved) to 1 (foil) over the second half of the flight.
- Desktop hold (at least 1024 × 640, motion): 100vh sticky screen over an 80vh runway, scrubbed 0.6 from the stage's top at 70% of the screen. Drawing 0 to 0.5 of the hold; the camera's push and the lockup's flight 0.53 to 0.84 (power2 in-out), the plate fading 25% to 85% into the flight; the line 0.78 to 0.88; each title word 0.82 + 0.025 i to 0.90 + 0.025 i (rising 40%, unclipping from the top). `resolve` at 85% of the flight.
- Elsewhere: the plate draws from its top at 92% of the screen to its centre at 60%; the lockup lifts from the plate's centre at 56% until the end card's top reaches 46%, the plate dimming to 55%. End card spacing: lockup, line, then the title 2 to 3.75rem below.

## KAI V2.19 — The engraver's plate

- The canonical mould as a copper line engraving (`src/lib/engraving/mould.ts`): panels 100 units, grooves 6, rim 8, slab 15 deep, pyramids rising 11; 15 fine lines on the lined half of each panel, parallel to its dividing diagonal and bending over the ridge at the pyramid's height; lined halves by row (left, right): bottom-left/top-right, bottom-right/top-right, top-left/bottom-left, top-right/bottom-right, so the KAI panel (row 2, right) keeps its lower triangle smooth for the emboss. Axonometric camera: resting pose turned 38 degrees, seen from 52 degrees above; the drawing starts at 27 and 60 and eases to rest. One 524 x 464 frame for every pose.
- Line work: copper `#c67c48`, widths in screen pixels at any size (rim 1.35, ridges 1, grooves 0.9 at 85%, sides 0.7 at 55%, fine lines 0.65 at 82%), round caps. Facets are filled with copper at 1.2% to 31% opacity by how much of a fixed lamp they catch (from the left, a little behind, above), so the light moves across the facets as the camera turns. The emboss is the body sans at 400, tracked 0.2em, `#e8a06a`, laid on its facet by an affine map.
- Choreography in the drawing's progress: rim 0 to 0.15, sides 0.10 to 0.24, grooves 0.12 to 0.34, ridges 0.24 to 0.48 (panel after panel, top of the bar first), fine lines 0.36 to 0.82 (each panel in its own window, each line after the last), facets light 0.42 to 0.80, KAI cut from its first letter 0.78 to 0.90, camera 0 to 0.92 (cubic in-out), foil light 0.84 to 1 (a pale `#f6d6b4` band crossing the strokes). Wide, tall screens: scrubbed (0.6) from the plate's top at 30% of the screen to the end of its 90vh hold. Elsewhere: from its top at 80% to its foot at 45%.
- Composition: wide screens put the caption (kicker, two lines of display serif, a foil-coloured note) bottom-left in a `minmax(18rem, 0.32fr)` column and the plate centred in the rest, at most the screen's height less 8rem, under a faint copper lamp (`rgb(198 124 72 / 0.11)` at its heart). Phones stack the plate (a little past the gutters) above the caption.

## KAI V2.18 — Final creative direction

- Sound direction D (`v218`): direction C's score, cues, balance, hall and mastering, on organic instruments. Bowed section: three players per note, a bowed-string waveform (harmonics 1/n with a notch near every seventh, 48 harmonics) through seven body modes (282 Hz +4 dB, 455 Hz −3, 610 Hz +3, 1.03 kHz +3.5, 1.52 kHz −4, 2.45 kHz +4, 3.35 kHz −3), per-player vibrato 4.7 to 5.8 Hz, 8 to 15 cents, starting 0.35 to 0.75 s in, a shared drift of a few cents and rosin noise near 3 kHz. Copper bell: modes 0.5, 1, 2.98, 4.21, 5.42, 6.83, 8.27 of the note, each a pair beating 0.6 to 2.4 Hz, with a bright strike. Plucked string: Karplus-Strong, plucked a fifth along, loss 0.9965.
- Edition: while a credit is sighted (wide screens, fine pointers) its headline turns `--color-copper` and the other credits' contents go to 0.8 opacity over 420 ms (cubic-bezier 0.22, 0.8, 0.2, 1); none under reduced motion.

## KAI V2.17 — Precision annotation and cinematic sound mastering

- Annotation: one copper leader per credit, 1 px `--color-copper`, square caps, mitred knee. It rises straight from the credit's register mark (the entry's left edge, 0.35rem below its top), then makes one angled run onto its detail at the bar's engraving angle, 23 degrees off the vertical (steeper, about 30 at most, only where a credit stands close beneath its object). It ends 4.5 px short of a 4.5 px copper ring centred on the detail. Anchors are in the photograph's pixels (KAI-IMG-01, 1672 x 941): the wrapper's copper peaks (616, 548), just under the KAI emboss (998, 488), the golden caramel (1252, 630). At rest only the register mark (the first 36 to 56 px of the path) is drawn. Sighting: the line draws in 640 ms (cubic-bezier 0.22, 0.8, 0.2, 1), the ring closes at 520 ms; leaving retracts in 380 ms. The room dims at most 0.36 around an elliptical pool fitted to the object, transparent to 62% of its radius.
- The closing shot and its credits share one centred width on wide screens, so the 100-column credit grid always spans the photograph itself; where the shot is narrower than the screen its sides feather out over 6%.
- Sound (V2.17 score, `cinema.ts`): one key (D; open fifth and ninth, D major only at the resolution) in one generated hall (24 ms pre-delay, early reflections, three-band decay so the highs die first but exist). The music is an ensemble of five detuned sawtooth/triangle voices per note through a slowly moving low-pass, voiced D3 to E5 so laptops and phones reproduce it; organic passages use breath tones (pink noise through narrow band-passes on a note's harmonics). Materials: a high, short snap (double fracture, plate modes 2.3 to 9.8 kHz, crumbs over 120 ms, a faint 420 Hz body, no wooden tock), almond crunch and burin grains, a copper bell with near-harmonic partials. Cues: opening swell, manifesto line (A4, D5), geometry burin and three copper glints, snap, Tasting Depth (bowed low fifth), Softness (gliding F#4 A4 D5) and Texture (crunch and one soft plucked E5), Liquid (three moving bands of pink noise over a G D A swell), resolution (bell D5 and A5, D major add9 bloom, burin).
- Mastering: high-pass 38 Hz, low shelf -4 dB at 180 Hz, -2 dB at 350 Hz, +3 dB at 2.8 kHz, high shelf +2.5 dB at 8 kHz, low-pass 16 kHz, glue compression (2:1 from -26 dB, 20 ms / 300 ms), make-up, limiter (20:1 from -5 dB, 1 ms / 90 ms) and a 0.8 ceiling. Directions differ only in balance: A ensemble-led, 4.8 s hall; B material-led with breath tones, 2.2 s room; C hybrid, 3.6 s hall.

## KAI V2.16 — The Sound of Midnight

- Sound palette: one key, one room. An open fifth on D (D2, A2, D3, E3 with an A3 octave) breathes beneath the story; Tasting notes climb D3, A3, E4; the fifth resolves to D major (D3 A3 D4 F#4 A4) only at the KAI lockup, with one struck copper D6 (partials 1, 2.76, 5.40, 8.93). Every voice shares one generated, frequency-damped room (3.4 s, 21 ms pre-delay). Textures are material: the snap is a dry fracture with a short wooden 1.26 kHz tock; the almonds are three dry crumbs; the engraving is a narrow breath of 5.6–7.8 kHz noise; the pour is a resonant low-pass swell kept under 1.1 kHz so it reads viscous, not windy.
- Restraint: no melody, no music bed, no hover or tick sounds, nothing from scrolling until the visitor turns sound on; scroll cues only going down, with cool-downs and silence during fast travel.
- The control is the wrapper's horizon: two nested copper peaks and a line on the label's baseline. Off, the peaks lie almost flat (scale 0.08); on, they rise with the output level (0.6 to 1.0, smoothed; still at 0.85 under reduced motion). Type is the navigation's (0.9375rem Manrope, cream; the state in 0.6875rem tracked copper capitals). Docked at the lower left on the gutter (0.8125rem), tone-aware like the chapter index (cocoa and espresso on cream), legible over photographs by a soft halo, never a box; it rests on the footer's top edge. At 360px and below the header shows the words only.

## KAI V2.15 — The art of indulgence

- The edition reads as editorial credits, not a ledger. Its name, "The Midnight Caramel Edition", is a quiet kicker (0.75rem tracked capitals in cream behind a 2.2rem copper rule), so "Midnight Caramel" is set large only once. Each entry leads with one headline value, the object's name in the photograph (wrapper: Midnight Caramel; bar: Eight sculptural panels; inside: Golden caramel), in the display serif at `clamp(1.9rem, 0.9rem + 1.7vw, 3rem)` on wide screens with its term kept for assistive technology only; the two remaining facts follow as labelled credits at `clamp(1.15rem, 0.8rem + 0.5vw, 1.45rem)`. Phones: the headline on its own line, then its two credits on one quieter line (cream at 0.86, copper middot). The note now says what it covers: "Read from the wrapper and the bar of a fictional design. *Imagined, not a tasting claim." Positions, sighting and phone camera are V2.14's.
- Engraved to foil: the closing KAI lockup is first cut in fine parallel lines (period 0.055em, 113°, the angle of the bar's facet engraving and the Geometry ray) and, as the reader arrives, the lines thicken (`--ink` 0.16 to 1, `power1.in`, scrubbed with the lockup's rise on wide screens; once over 2.2s with the foil sweep on phones and tablets) until the letters are solid foil. The mask exists only while the lockup forms (`data-engrave`): at rest, without scripts and under reduced motion the lockup is plain foil, so its contrast is V2.14's. The material story ends where the bar's surface begins: engraving becomes the wrapper's copper foil.
- The Midnight Ritual's room shade starts below its top edge (a cocoa-to-transparent layer over the first `clamp(7rem, 16vw, 14rem)`), so the cocoa the Liquid wave fades into continues without the line V2.14 left at the boundary.
- Rejected: vertical engraving lines (they run parallel to the stems, so the I and the K's stem disappear) and a coarse 0.11em period (reads as a broken, striped logo rather than engraving). Kept from V2.14 by judgement: the first half (film, signature, philosophy, Geometry → macro → break), the Tasting viewfinder, Contrast and Liquid, which are already the strongest passages.

## KAI V2.14 — The flagship ending

- The Midnight Caramel Edition is the closing shot's credits, not a specification table. The title is set in the display serif ("The Midnight Caramel" in cream, "Edition" indented 1.1em in copper) with a short note: "As printed on the wrapper of a fictional design. *Imagined, not a tasting claim." Three entries follow: The wrapper (Brand, Edition, Format), The bar (Form, Mark, Shell) and Inside (Filling, Crunch, Character). Entry titles are 0.75rem uppercase copper at 0.24em tracking; values are the display serif in cream.
- Wide screens (64rem and up): the photograph keeps its source ratio at full width, so each entry is placed on a 100-column grid with its left edge under its object's centre in the photograph (wrapper 37%, bar 56%, broken pieces 78%). A short copper register mark (a 1px gradient rule, `clamp(2.25rem, 4vw, 3.5rem)`) rises from each entry into the photograph's dark foot. Terms are 0.6875rem uppercase labels above each value, like film credits.
- The sighting (fine pointers only, never on touch): pointing at an entry dims the room around its object (espresso at 0.52 outside an elliptical window, 420ms) and draws a copper hairline from the bottom of the frame up to the object (520ms, `cubic-bezier(0.22, 0.8, 0.2, 1)`); its register mark lengthens. It only takes light away and is empty at rest. Every fact is always printed, so the pointer reveals nothing that is not already on the page.
- Phones and tablets: each entry is one line of serif credits separated by copper middots, with the terms kept for assistive technology only. On tall phones (`max-width: 40rem`, aspect ratio at most 1:2) the shot is CSS sticky while its credits pass beneath it, and the camera, exactly while the shot is held, slides within the 1.3:1 crop to the wrapper, the bar and the broken pieces (object-position 2%, 72%, 100%; push at most 1.14x) and returns to the whole before the line. It starts and ends on the resting frame and is absent under reduced motion.
- The closing dusk now begins when the shot's foot passes 52% of the screen (it was its centre at 40%), so the photograph is fully lit while its credits are read and the lights go down for the line and the copper KAI.
- Liquid into the Midnight Ritual: the wave's foot fades into cocoa (`linear-gradient(to top, cocoa, cocoa at 0.55 12%, transparent 34%)`; on phones 10% and 28%), so the two chapters share one light instead of a hard horizontal edge. The last occasion's height is 30svh (was 42svh) on wide screens, which shortens the evening's empty tail.
- Rejected: a facet (diamond) aperture opening Liquid instead of the soft ellipse; most of it plays below the fold, and where it is seen its straight edges cut across the wave and repeat the Geometry cut's vocabulary one chapter later. A conventional specification grid of cards, and leader lines drawn on the photograph at rest, were considered and not built: both put a diagram over the final product shot.

## KAI V2.13 — The optical inspection

- The Tasting Ritual plate is a viewfinder, so the reader examines the product rather than browsing a gallery. Approaching a control (hover or focus) sights its detail on the broken bar: two copper hairlines (`rgb(232 160 106 / 0.5)`) cross at the detail's mark, stopping short of it by `clamp(2.4rem, 4.8cqi, 3.9rem)` on every side, with a brighter cream index tick where each meets the frame, and the plate's four corners are set in from its edges; the whole finder is at 0.6 while sighting. Choosing the detail goes inside the piece (the V2.11 diamond aperture, unchanged): the finder is fully drawn, its corners close from 1.04x to 1x in 640ms and the hairlines travel with the camera to the reticle (620ms, the same curve as the light and the reticle). Nothing is drawn on the plate at rest, during the full-screen cut or after Escape.
- A rack focus on each new detail: the interior photograph comes into focus as the camera arrives (blur 7px and 0.92 brightness to none, 640ms, `cubic-bezier(0.22, 0.8, 0.2, 1)`), once per selection. It ends on the unfiltered photograph; under reduced motion it does not run.
- Phones, the eyepiece: on a tall phone (`max-width: 40rem` and an aspect ratio of at most 1:2, where the plate and its caption take less than half the screen) the plate and caption stay at the top of the screen with CSS sticky while the three controls pass beneath them, so every choice is seen happening on the photograph; they let go with the list (about one screen of scroll), never hold the page and contain no motion of their own. The list passes under a 1.5rem espresso fade; controls carry a `scroll-margin-top` so keyboard focus never lands beneath the plate. Short phones (375×667), landscape, tablets and desktop keep the V2.12 flow.
- The small "01/02/03" tag beside the reticle is removed: the hairlines and the caption's folio carry the number, and nothing sits on the food but the reticle.
- Rejected: a focus plane (a masked backdrop blur away from the detail) softened the almonds and caramel the reader came to see and read as a low-quality photograph; a copper peak seal beneath the end slate repeated the Midnight Ritual's horizon two screens earlier and competed with the KAI lockup.
- Sound, designed and deferred (no licensed audio is available): a text control "Sound" in the header, after the navigation, off by default, `aria-pressed`, a 44px target and the `.kai-line` hover; nothing plays until it is pressed, and nothing ever plays because of scrolling. Once on: one quiet atmosphere bed that fades in over about 1.2s and out at the footer, pauses when the tab is hidden and when the film's own controls are used; one recorded chocolate snap only on an explicit Tasting selection; the film stays muted and unchanged. The choice lasts for the visit only. It needs a recorded, licensed bed and a recorded snap, approved by the user, before it is built.

## KAI V2.12 — Immersive interaction and cinematic finishing

- Depth comes from the scroll camera, not from the pointer: the broken bar arrives at 1.06x, settles to 1.03x while it holds the screen and to 1x in its plate, and the two halves of the macro fall into shadow as they part. There is no tilt, parallax or pointer light on any photograph.
- Geometry room: the survey lamp is lighter (`rgb(14 7 5 / 0.5)`, was 0.7) and the detail lamp 0.55 (was 0.8), so the bar's own key light reads; the room's veil goes to full espresso (was 0.94), so the dark of Geometry and the dark of the break are one colour. During the approach the macro's edge is feathered (a 9% horizontal and 11% vertical mask, intersected), so it never reads as a card; the feather clears once the macro covers the screen.
- Detail notes are set at the feet of their leaders, in two columns that end before the next leader: "Fine parallel lines…" from the lines leader, "One emboss…" from the emboss leader. No leader crosses a word.
- The snap: the caramel half parts 1.5 times as far as the other, so the caramel is found first; each half carries a shade (`--half-shade`, a linear gradient along its direction of travel, up to 0.94 espresso) so its edge falls into shadow instead of showing a rectangle.
- The settle (shares of the break's rise): held as the whole screen until 0.74, then a tilt-then-pull-back to 0.985: the vertical move leads (power3.out over the first half), the width and side move follow (sine.inOut from 0.3). The chapter heading, mark and description ride directly above the photograph's top edge (`--settle-lift`) and come up as soon as there is room, so no frame is an empty dark screen. Side notes and caption keep V2.11's clearance.
- Chapter index, an editorial folio: ticks at the right edge; the current chapter's tick is 2.4rem ending in a 45° facet, with its number (Instrument Serif, tabular) at the very edge beside it, arriving from the direction of travel. Over cream it is cocoa and espresso, over dark chapters copper and cream, decided by the first opaque surface beneath its middle. On hover or focus an espresso panel is ruled in from the edge and all names and numbers are set in small tracked capitals. No box over the photographs at rest; no progress bar.
- Tasting Ritual: approaching a control (hover or focus) rings its mark on the photograph (scale 1.5 and a copper ring) before anything is chosen; ArrowUp and ArrowDown move between the three controls and wrap; Escape returns to the whole break, with focus kept. "See the complete bar" carries a diagonal arrow.
- One motion language, from the geometry: lines are drawn (`.kai-line`, from V2.11) and arrows travel their own direction (`.kai-arrow`, 380ms with a 60ms delay): ↓ drops, ↑ rises, ↘ moves along the facet diagonal. On Discover the details, See the complete bar and Back to top. No glows, bounce, magnetic pull, custom cursor or idle motion.
- Closing: as the final shot leaves the screen (from its centre at 40% to its bottom at 10%), a radial dusk of espresso (70% by 85% at 34% 46%) darkens the room around the product into the end slate. Never at rest, never under reduced motion.

## KAI V2.11 — Cinematic mastering and signature interactions

- One directed commercial: each chapter hands its light, line or colour to the next. The house lights go down around the bar (a fade of the room, not a curtain edge); the macro's own groove becomes the copper crack; the evening's cocoa is carried over the cut into the closing shot as a low ember (`rgb(68 37 23)` to espresso) instead of black.
- Geometry to Break (runway 110vh, was 170vh), as shares of the hold: survey 0.06–0.26 and notes 0.12–0.28; approach into the macro 0.28–0.50; the macro covers the screen 0.50–0.59, a light runs along the engraving and two leaders are drawn 0.55–0.645; the snap from 0.66. The crack runs out along a facet groove at 43° (the slope of the caramel seam in KAI-IMG-06) left of the emboss so the letters stay whole; then the two halves part along the normal, each turning 3.2° away and growing 5%, slow at first so the caramel is found in a narrow gap. The broken bar shows only where neither half lies (even-odd clip of the screen), arrives at 1.06x and settles to 1x as the gap opens; the two edges of the gap are drawn in copper and fade as they leave the screen. The parting runs into the first rise of the chapter; the stage then settles into its plate, and the chapter's heading, side notes and caption come up only as the settling photograph clears each of them.
- Art of Contrast (runway 100vh, was 240vh): one continuous lateral camera rather than three set-ups. The camera dwells at each element and glides between (k = f − sin 2πf / 2π), from the shell (21% 56%) to the caramel (56% 47%) to the almonds (83% 58%) at 1.16–1.2x, with a soft key light that travels with it (lamp `rgb(10 5 3 / 0.7)`, window 14vmax with a 30vmax feather, opening to 40vmax on the return). Each word enters from the far side and leaves the other way with the travel. The close is "Firm against fluid. Smooth against crisp." / "Together, in one bite." Phones: one 4:3 frame of the whole photograph pans from shell to almonds as it crosses the screen, with a copper ruler (Dark, Golden, Roasted) whose mark follows; all three are always in frame.
- Tasting Ritual: the aperture is a facet, a diamond opening from the detail's place (420ms closing, 640ms opening); the interior photograph settles from 0.1 over its scale in 720ms. The ring is an optical reticle: four copper corner brackets and a fine cream cross that close from 1.45x in 460ms; a 3px centre point. Captions are ruled in from the left when stepping forward and from the right when stepping back.
- Chapter numbers replace timecodes: 01 Signature, 02 Geometry, 03 The perfect break, 04 Indulgence, 05 The moment; intertitles carry none. Each mark's copper rule is drawn in once from the left.
- Chapter index: a slim vertical column of copper ticks fixed at the right edge on screens of at least 1024×640; numbered ticks for the chapters, shorter plain ticks for the intertitles. The current chapter's tick lengthens and its number turns cream; a name appears on hover or focus in small tracked capitals on espresso. It waits 1.5rem beyond the edge while the film is on screen.
- Link language (`.kai-line`): a 1px copper line drawn under a link from the left on hover or focus, leaving to the right; header, footer and chapter index. No magnetic buttons, custom cursor, glows or idle motion.

## KAI V2.10 — Sculpture to Sensation, in photographs

- The rule of the phase: a camera move never enlarges a photograph much past its own pixels (at most about 1.22x on screen at 1440, and the bar never past 1.9x before the macro takes over). When the story needs to be closer, it cuts or opens to a closer photograph. Lighting still only takes light away; copper is still only drawn lines.
- Geometry, in four movements inside one native-scroll hold (runway 170vh, was 80vh): the V2.9 survey of the whole bar; the approach, one scrubbed value driving both photographs, the bar scaling about its emboss (59.9% 41.7%) while the macro (KAI-IMG-07) opens around the same point through a soft radial mask and settles from its matched size to 1; the detail, a second lamp and ray along the engraving and two copper leaders with the notes "Fine parallel lines engraved across every other facet." and "One emboss set into the smooth triangle." in cream, replacing the copy; the cut, the canonical break (KAI-IMG-06) on the facet diagonal, dark under a break lamp whose band opens across the caramel. Phones and other screens: the macro is a second plate under the bar (4:5 on phones) that opens from the emboss once.
- Tasting Ritual: the plate is KAI-IMG-06; selecting Depth, Softness or Texture opens a circular lens (clip-path, aria-hidden, decorative) of the interior photograph KAI-IMG-08 at that element, while the camera eases towards the mark (1.22x). Keyboard, touch, announcements and the fictional tasting qualification are unchanged; reduced motion switches without movement.
- The art of contrast (`#contrast`, after the break, before Liquid): espresso with a low copper warmth. "Three elements." / "One experience." in Instrument Serif with the second line in copper and indented. Wide screens with motion (1024 by 640 and up): a 240vh runway holds the photograph full-bleed (CSS sticky); the camera, the photograph's own cover box, visits the shell, the caramel and the almonds at up to 1.22x, a lamp (`rgb(10 5 3 / 0.82)`, radial window 11 to 13vmax with a 16vmax feather) leaves only that element lit, and its word (Dark, Golden, Roasted) is set on the far side of the screen; then it pulls back to the whole and the three words return as one row over "Firm against fluid, smooth against crisp." / "Together, in one bite." Tablets: the whole photograph with the three words in columns beneath. Phones: each element in its own 4:5 frame of the same photograph (one download), opening from its side.
- Midnight Ritual: KAI-IMG-09 joins the occasions. On wide screens the photograph is sticky beside the occasions and bleeds to the right edge, and the lamp's three framings become three camera positions on it (the wrapper, the broken pieces, the whole table) before the room falls dark into the closing shot. Phones: a 4:5 frame above the occasions.
- Copy is imagined sensory language. No percentages, origins, processes or claims; the wrapper's printed text in KAI-IMG-09 is not repeated in copy.

## KAI V2.9 — From Sculpture to Sensation

- One shot, not four effects: in the Geometry hold (unchanged 80vh runway) the room darkens and the frame closes on the bar (now complete by 46% of the hold), then the survey: a lamp (`rgb(14 7 5 / 0.7)`) masked by a 113° linear gradient leaves a band of the photograph at full light behind a 1px copper ray (`#e8a06a` with a 3% copper glow); `--sweep` moves −20% → 120% between 18% and 58% of the hold. The angle is the cut's own diagonal, so the ray and the cut are one line.
- Light is subtracted, never painted: the lamp only darkens; what comes up in the band is the photograph's own key light. Copper appears only as drawn lines.
- Dark-room notes: "Eight panels." and "One emboss." in Instrument Serif, cream (`#f5e6d3`, about 13:1 on the darkened room), `clamp(1.75rem, 2.7cqi, 3.75rem)`, each under a 2.2em copper rule; a copper leader (non-scaling 1px, dot r5 in image space) is drawn to the right of the KAI emboss. They sit in a layer the size of the photograph's box, are `aria-hidden` (the chapter's own note carries the words) and exist only in the held sequence.
- The seam: a fixed SVG line rides the diagonal edge of the cut across the whole screen (`#e8a06a` 1.25px over a 9px copper glow at 22%), fading in and out at the screen's sides; pointer-events none.
- Phones and screens without the hold: the same lamp and ray cross the bar once (about 1.5 s) when it is 55% up the screen, then clear every inline style. Reduced motion and no JavaScript: none of it.

## KAI V2.8 — Light as storytelling; the product as an object

- Canonical mould (the reference for any future asset or model): 2 × 4 square panels; each a low four-sided pyramid divided by both diagonals; in every panel one diagonal half (two adjacent triangles) is engraved with fine parallel lines running parallel to the dividing diagonal, the other half smooth and glossy; narrow V-grooves; a thin flat rim; KAI in a thin, wide geometric sans on the lower triangle of the second panel from the top in the right column. The film and the break photograph show a different, radial star mould; new assets must follow the canonical mould.
- Reading light, not a gate: kinetic emphasis never takes essential text below 4.5:1. The philosophy manifesto's unread words rest at 55% (5.3:1 on espresso) and the light lifts them to 100%; the statement is set before the card holds.
- The Midnight Ritual lamp: one warm pool (radial `rgb(240 168 104 / 0.3)` → `rgb(198 124 72 / 0.12)` at 46% → transparent, `min(72vmax, 70rem)`) moves to each occasion beside its title (30%, 70%, 50% of the width; 38%, 62%, 50% on phones) and scales 0.82 → 0.62 → 1.3; for the quiet interval a paler cream pool (`rgb(245 230 211 / 0.13)`) takes over. Transform and opacity only. Nightfall: an espresso gradient over the chapter's lower 55% reaches full opacity when the chapter's foot is 70% down the screen, so the ritual dissolves into the close. Both are motion-only states; at rest the chapter is the V2.7 layout.
- Real-time 3D, if ever approved: the bar keeps its text outside the canvas, renders on demand, never loops, never competes with the film for loading, uses the approved photograph as the fallback, and is judged against the photograph at the same framing before it ships.

## KAI V2.7 — Intertitles, kinetic type and the copper peak line

- Structure: five timecoded chapters (shots) and two unnumbered intertitles (title cards between shots): Opening, 00:12 Signature, The KAI philosophy, 00:24 Geometry, 00:36 The break, 00:48 Liquid, The Midnight Ritual, 01:00 The moment. An intertitle uses the chapter mark without numerals (copper rule and label). Rhythm: cinematic opening, brand introduction, architectural precision, dramatic product discovery, fluid movement, emotional storytelling, confident conclusion.
- Type as picture: the philosophy statement is the largest type on the page after the hero (`min(clamp(3.3rem, 1rem + 9vw, 11.5rem), 17svh + 2rem)`; while held `min(…, 14.5vh)`), set in two lines with the second indented 0.85em and "keeping." in copper. The manifesto is display serif at `clamp(1.55rem, 1.05rem + 1.35vw, 2.7rem)` (held: `min(…, 3.4vh)`), max 31ch, with "contrast." and "moment," in copper.
- Kinetic rules: words are inline-block atoms that move; headings never move as boxes. Lines close up behind their leading word (the word nearest the far end sets off first and travels least) so words never cross in flight. Reading light: words rest at 18% and come up to 100% in reading order, each taking 6% of the passage. Everything is scrubbed (position-locked) or once-only; nothing loops.
- Philosophy hold (≥1024 × 640, motion, and only if the held card fits the screen): CSS sticky stage, 110vh runway, no controls. Assembly runs from the card's top at 82% of the screen to the top of the screen (scrub 0.6); reading runs through the runway (scrub 0.5): words over the first 72%, the copper peaks from 30%, the statement lifting 4vh in the last 16%. Below that size: the same assembly ends at 30%, the manifesto is lit as it passes from 82% to 42% of the screen and the peaks draw with it; no hold.
- The copper peak line (`PeakLine.svelte`): the wrapper's foil mountains as one rule, a horizon and two nested, overlapping peaks, 1px non-scaling copper strokes, `pathLength` 1000 (GSAP rounds pixel dash offsets, so a pathLength of 1 snaps), sliced rather than scaled so the peaks keep their size on phones. Drawn by scroll in the philosophy and the Ritual; drawn in full at rest. Use it only as a horizon that closes a type composition, never as ornament over photography.
- The Midnight Ritual: cocoa ground with two espresso radial shadows; cream type (8.3:1 on cocoa), the existing foil highlight `#f0c8a0` for "your own." and the numerals (6.5:1), copper only for lines. Occasion titles `clamp(2.9rem, 1rem + 8.4vw, 10.5rem)` (wide: `min(10.5rem, 7.2cqi)`, one line); on wide screens rows alternate sides (numeral, title, sentence; then sentence, title, numeral). Motion: each title drifts toward its numeral from 10vw (8vw on phones) and stops 20% of that past rest, never reaching it; the occasion nearest mid-screen is at full light, the others at 50% (3.3:1 for display-size type); copper rules are scrubbed from the title's side.
- Tasting Ritual: "Three elements. One experience." (display, second sentence copper) above the notes; each note carries its quality (Depth, Softness, Texture) as a copper uppercase eyebrow that turns cream when current; on selection the quality is set large beside the folio (clip from the left, 520ms). On narrow screens the folio and quality share a line and the status reads beneath; the caption height is reserved.

## KAI V2.6 — Composition that changes with scroll

- The rule: a chapter's motion changes the picture's composition, not only its easing. Each character is a different kind of edge: the opening recedes (scale, parallax), Signature opens through a window (an inset as wide as the package), Geometry is cut with straight edges (slit, portrait frame, a veil that spreads from the bar's axis), the break is a full-screen stage that settles into its plate, Liquid opens on a soft ellipse and follows the wave, the close opens from a deep letterbox.
- Opening (from scroll 0, every width): the hero stage falls behind the scroll by 45% of the hero height (wide only) and recedes to 0.8 and 25% opacity (0.9 and 55% below 1024px); "Midnight" and "Caramel" leave outward 30vw (45vw on phones) via inner `.hero-word` spans; the credits lift away. Signature is opaque and above the hero (z-index 1).
- Signature (wide, scrubbed 0.5s): window inset 35.5% → 0, shade 0.9 → 0, shot 1.16 → 1, "The"/"signature" from ∓12vw. Below 1024px a once-only window from 24% with the shade clearing to 0.
- Signature sequence (≥1024 × 640, motion): sticky Geometry through an 80vh runway; r = runway share. 0–r: portrait frame inset(0 19.5% 0 21%) and push-in to 1.06; veil at 94% espresso spreading from inset(0 50%) to 0; caption cocoa → copper; score draws. 0.6r–0.92r: the broken bar cuts in as a full-width stage centred in the screen behind a facet-diagonal polygon wipe; 0.94r: the intact bar leaves (opacity 0). r + 22% → r + 80% of the rise: the stage settles to the plate's live rectangle (power3.inOut); "break" lands at the end. The stage is `pointer-events: none` and hides the tasting marks (`data-staging`); at rest transform and clip are cleared. Below that size: one facet-diagonal wipe, once.
- Liquid (wide): ellipse(24% 18% at 64% 54%) → full, scrub 1.4s; camera drift x ±3%, y ±3.5%, scale 1.14 → 1.10; title from above, paragraph from below, "to flow" against "From form". Below 1024px a once-only ellipse.
- Close (wide): letterbox 22% → 0 with the shot 1.18 → 1 (scrub 0.8s, rests at the image centre); KAI rises 8vh with the foil highlight 100% → 55% by scroll. Below 1024px the V2.5 once-only letterbox, settle and foil sweep.
- Tasting Ritual: other marks at 45% while one is traced; name ruled in (460ms clip); 160ms press nudge on the detail buttons.
- Once-only steps may declare their resting pose (`to`), so a shade can rest at 0; every resting pose is still the static layout.

## KAI V2.5 — The Midnight Minute in motion

- One language, distinct characters. Signature emerges from darkness; Geometry is precise (ruled slits and wipes, position-locked scrub, no scaling on entrance); the break is anticipation, then a cut; Liquid is slow and fluid (lagging scrub, layered drift); the conclusion is calm (letterbox, word by word, one foil sweep). Copper is the thread: the score line under "Before the break." becomes the copper edge of the seam.
- Signature sequence (from 1024 × 640, motion allowed): Geometry holds on native scroll (CSS sticky, `--hold-top` from its height) for a 35vh runway; dolly 1 → 1.05, score line draws, ground dims to 18% and then 78% espresso. The break slides over behind a 16vh diagonal seam (espresso wedge, 2px copper edge) that scales flat as the chapter lands; the photograph rises 12vh slower and opens from a 34% diagonal; "break" lands from 6vw with `power4.in`. It ends below the scroll padding, where `#break` lands. At most one held passage on the site, never around interactive controls.
- Below that: no hold. The broken bar is revealed once on a diagonal; the score line draws once.
- Scrubbed poses are functions of scroll position; scrubbed nodes are marked as seen, so switching variants never replays them as entrances. Every resting pose is the static layout; reduced motion and no JavaScript show the static layout (score line drawn, shades transparent).
- Tasting Ritual locator: the ring re-cuts on each selection and focuses from 1.7× in 560 ms.

## KAI V2.4 — One photograph, one relationship

- Each approved photograph appears once. The V2 close-ups were crops, not magnifications (Signature 0.48–0.92× its wide shot; Geometry 0.95–0.96× on desktop and 1.28–1.35× on phones; the Tasting Ritual lens 0.32–0.57× idle and 0.54–0.96× with a detail selected), so they repeated the image beside them. They are removed; this supersedes the V2 "coverage" rule below. A true detail view needs a macro photograph (new media, separate approval).
- Signature: the copy stands beneath the wrapper as a plaque. From 1024px it shares the stage's three columns (1fr · 34% · 1fr), so it sits under the package, between "The" and "signature"; below that it follows the 4:5 or 4:3 crop at full width.
- Geometry: the whole bar is the spread. From a 60rem container it runs from the screen's left edge, past the content width, to the frame's right margin, capped at one screen's height minus 6rem and at its 1672px source width; its ratio stays 1672:941. "Eight panels. One emboss." becomes the label of the copy beneath it, and "Before the break." closes the same row on the right.
- Tasting Ritual: the photograph carries the selection (ring, warm light, tag); the caption beneath names it. The prompt takes the same label-and-line shape as a selected detail ("Three details" over "Select one to trace the break."), so the reserved caption reads as one caption in every state and keeps one height (tested at 320, 390, 768 and 1440px).
- Copy: Signature ends on "a first hint of the contrast inside" instead of "offering a first glimpse of the contrast within"; Geometry drops "before the first snap breaks the stillness", which the closing line "Before the break." already says.

## KAI V2.3 — Opening title sequence from first paint

- The opening entrance is CSS keyframes in `StaticHero` and `SiteHeader`, not GSAP: "Midnight" then "Caramel" (180 ms later) rise 1 s out of a clip window that reaches past the line box; the tagline, description, CTA, wordmark and navigation settle from 70% opacity and 0.5rem over 600 ms after 350 ms. Fill mode is `backwards`, so nothing stays clipped or offset once it ends.
- Rule: an entrance on content that is on screen at first paint must start with that paint. Never hide already painted content when scripts arrive; scroll-triggered entrances below the fold stay in the GSAP runtime.
- Reduced motion: no animation. Without JavaScript the sequence plays and ends on the resting layout.

## KAI V2.2 — Full-bleed title card

- Desktop hero (from 1024px): the stage is the film frame itself, `width: min(100%, (100svh − 5.25rem) × 1.77273)`, so the whole 1248:704 frame fits the first screen and runs edge to edge wherever the height allows. The stage is an inline-size container; the title is `7.4cqw`, the tagline `max(1.25rem, 2.1cqw)` and the description `max(0.9375rem, 1.05cqw)`, so the words scale with the frame.
- Product-safe zones, mapped from the whole film (`artifacts/v22-review/filmmap/`): the product reaches every frame edge at some point, so the frame is never cropped. Words may sit only on the top-left corner the overlay darkens (top 30% of height, left 32% of width) and the solid lower band (below 88%). "Midnight" and the tagline use the corner; "Caramel" takes the right of the band, the description and CTA the left. The credits start at the band and run downward, so enlarged text extends below the film rather than over it.
- Words share the header's editorial margin (`--inset`, clamped to 3.2–6cqw of the frame). The playback control stays in the frame's top-right corner.
- Below 1024px the V2.1 stacked title rows remain; the film now runs edge to edge on tablets as on phones.

## KAI V2.1 — Film-led opening

- Desktop hero (from 1024px): the film is the stage. "Midnight" and "Caramel" overhang its edge by 0.38 of a title line, into the dark masked top-left corner and the solid lower band, never over the product. The stage width is `min(100%, 92rem, max(40rem, (100svh − reserve) × 1.77273))`, with the reserve reduced by the overhang. The in-film signature is hidden where "Caramel" takes the lower band; the masking overlay is unchanged.
- Timecodes are still editorial chapter marks beside headings only (00:12–01:00). No timecode sits in the navigation or beside the film, and none animates.
- Navigation: clean chapter names in the header and footer.

## KAI V2 — The Midnight Minute

The site is one commercial, cut from 00:00 to 01:00. Timecodes replace the roman-numeral folios: Instrument Serif tabular numerals in copper (cocoa on cream), a short rule, then a tracked uppercase descriptor (Anticipation, Geometry, The tasting ritual, Indulgence, The moment). Numerals are aria-hidden; descriptors are read.

- Coverage: every product chapter has a wide shot and a close-up of the same approved photograph. A close-up is the WebP scaled uniformly (`--zoom`) and centred on one detail (`--fx`, `--fy`) inside a square clipped window with a 1px copper border on dark grounds. Never stretched, never a new image.
- Type scale: hero words `clamp(3.75rem, 1rem + 7.4vw, 10.5rem)` (phones `min(23.5vw, 7rem)`), line-height 0.86, one word per reserved row. Chapter titles up to 9.5–13rem. Copper is the accent word in each title (Caramel, signature, break, to flow).
- Grounds: espresso for immersive chapters, one cream spread (Geometry) as the quiet passage, cocoa only for the functional footer. Cream on cocoa ≈ 8:1; #f0c8a0 timecodes on cocoa ≈ 6.5:1.
- Opening: the two words of the name bracket the film on a diagonal (top-left, bottom-right), echoing the bar's diagonally divided panels. Type never covers the film.
- Signature: the wrapper is a monument; the title flanks it in the negative space (middle column 34% of the frame).
- Tasting Ritual lens: the close-up follows the selection, 1.78× (whole break) at rest and 3× on a detail, 720ms ease; brightness 0.82 at rest, full when a detail is chosen.
- Ending: full-width final shot fading into espresso, end slate with "Crafted for the Moment.", copper-foil KAI (gradient unchanged from 3.14) and the tracked product line. Tracking is balanced with leading padding rather than negative margins so nothing overflows.
- Motion: opening words rise from their line; titles wipe up from the baseline; wide shots open like an aperture while the photo settles; close-ups cut in after; chapter marks slide in (since V2.1 the timecodes no longer count up). All once-only; reduced motion shows final states.
- Rejected: decorative slashes, scored corners or repeated diagonal patterns (KAI Score); type over the film; a second full-bleed shot for the Signature on phones (the 4:5 crop keeps the package readable).

## Phase 3.14 — The closing shot

Concept: the campaign ends like a commercial. A cream title card ("Crafted for the Moment."), the complete product as the closing shot, the product line, then a cut to the espresso end card where KAI appears in the wrapper's own copper-foil lockup.

- Final Reveal: the passe-partout and the second KAI mark are gone. The master photograph is unframed and as wide as the editorial frame, capped at 84rem (1296px wide at 1440, 1344px at 1920) so the title card and the whole shot share a 1080px screen. Below 1024px the shot runs edge to edge and crops to 1.3:1 around the centre, keeping 15–85% of the source width: wrapper, bar and caramel pieces stay whole, the almond bowl is trimmed. The identity line "KAI Chocolate — Midnight Caramel" remains the only text under the shot.
- End card (footer brand only): KAI is set with 0.12em tracking in a fixed copper-foil gradient clipped to the letters (#b06a3c → copper → #f0c8a0 → copper → #b06a3c; every stop is at least 4.6:1 on espresso). "Chocolate" sits beneath in 0.62em-tracked cream capitals spanning the width of KAI, as on the wrapper. Browsers without `background-clip: text` show solid copper. The footer copy, navigation and layout below the lockup are unchanged.
- Motion: the closing frame fades from 0.75 while the photograph eases from 1.05 (1.03 on phones) to rest inside its clipped frame over 1.6s, like a camera finishing its push; nothing outside the frame moves. The foil highlight travels once across KAI (1.6s) when the end card enters, echoing the copper lettering that "catches the light" in chapter I. Both are once-only, and reduced motion leaves the highlight at rest on the K. No other entrance changed.
- Rejected in prototype: a full-bleed letterbox (the shot repeats Liquid's full-bleed and grows to 1080px tall at 1920px), left-aligned "film title" placement (reads like the chapters before it), and an espresso closing with a dissolving photograph (strong, but it merges with the footer, the flaw that sank the Phase 3.10A KAI Score proposal).

## Phase 3.13 — Final refinement

- Signature thread: the copper hairline is the `::before` of the full-height Signature copy column and runs from the chapter edge into the folio rule. It ends 0.9rem above the folio, so cue, thread and rule read as one line.
- Tasting Ritual light: a warm `multiply` radial vignette replaces the espresso overlay. It is clear to 14% around the detail and reaches about 65% brightness at the edges, so highlights keep their colour. The ring and tag still do the locating.
- Narrow Tasting Ritual: at 40rem and below the caption is a figure caption (1.85rem folio, 1.2rem serif detail at 88% cream) under the detail names, and a full copper rule opens the notes. Its height is reserved so selection never moves the notes.

## Phase 3.12 — Flagship luxury experience

The page now reads as one campaign rather than a sequence of similar split layouts. Each element has one role:

- Opening: the tagline uses Instrument Serif behind a copper rule. "Discover the details" becomes a tracked uppercase cue with a copper line. A copper hairline at the top of Signature continues that cue, and a warm cocoa radial glow carries the film's key light into the first chapter. The film, overlay, controls and playback are untouched.
- Chapter folios: a copper rule, roman numeral and two-to-four-word descriptor precede each chapter heading (I Shadow and copper, II Light on the facets, III The tasting ritual, IV The lingering moment, V The complete bar). Cocoa replaces copper on cream because copper on cream is only 2.69:1. Folios are spans, not paragraphs, and draw in once from their rule (14/6px, .6s).
- Signature: larger heading, bottom-aligned copy, and a taller portrait wrapper that bleeds to the right edge on every width.
- The Tasting Ritual: the controls left the photograph. An index column (desktop) or full-width stacked rows (mobile and tablet) holds three native toggle buttons named for the photographed details. Each row keeps its approved sensory term and description as `dt`/`dd`. On the photograph, three small copper dots mark the details without covering the caramel. Selection fades in an espresso light that leaves the chosen detail lit, and moves a copper ring with a numbered tag. Both glide over 620ms using registered custom properties. Beneath the plate, a large `01/03` folio, uppercase copper detail name and serif detail sentence form the live caption. The selected row gains a copper rule that draws across, the other rows dim on their children (never on the GSAP-owned list item), and visited rows fill their marker. When all three are visited the "See the complete bar" link turns copper. Reduced motion removes every transition and caption animation. Without JavaScript the rows render as plain text and no controls appear.
- Liquid: the only full-bleed photograph, under a heading and paragraph row. GSAP's existing drift keeps a constant 1.05 (desktop) or 1.06 (mobile) scale so the clipped frame never exposes an edge.
- Final Reveal: a centered closing frame. Folio, then the tagline on one line at wide sizes, then the uncropped ensemble inside a fine cocoa passe-partout, then a KAI mark between two rules and the tracked product identity. The cream ground still separates it from the espresso footer. (Superseded in Phase 3.14.)

Grid and flex containers that hold long uppercase or display text use `minmax(0, 1fr)` columns, wrapping and `overflow-wrap: anywhere`, so 320px at 200% text has no horizontal overflow.

## Phase 3.11 — The Tasting Ritual

One uncropped Break photograph acts as a map of the shell, caramel ribbon and roasted almond. Keep the numbered controls beside the detail coordinates so their filled disks leave the food visible. A thin locator moves between selected details in 320ms while the photograph stays still. The selected number, corresponding tasting note and live caption all indicate the selected detail. Selecting the same number clears it. Reduced motion makes the locator instant. The complete notes and the native link to Final Reveal remain readable without JavaScript. Reserve two caption lines on narrow screens, keep all three targets at least 44 pixels, and retain the existing chapter entrances and native scroll.

## Phase 3.9B local image trial

Signature keeps the original photo frame and centers the new wrapper for a safe portrait crop on narrow screens. Geometry keeps the cream page, chamfer and editorial column alignment. Its photo frame follows the source aspect ratio at every width, adding roughly 68 pixels at 1440px compared with the prior crop. The left-edge desktop reveal still passes over scenery and mobile stays static. The copper corner treatment explored in Phase 3.9A was omitted. Perfect Break remains an interior detail and Final Reveal remains the reference for the complete product.

## Phase 3.7D — Photo entrances and page return

At 769px and above, Geometry releases an inset of up to 8% from the left edge over 500ms with power2.out. The inset is in the scenery and the existing faceted outer frame remains in place. At 768px and below the photograph is static. Perfect Break moves the entire figure by 8px over 500ms on desktop and 4px over 400ms on mobile, with the photograph at full opacity and native scale. The two photo entrances start at the viewport edge and settle immediately if already visible at initialization or jumped well into view. Existing text and tasting-note entrances retain their timing.

Back to top uses the existing header as a native fragment and focus target. Its negative tab index permits direct fragment focus, and sequential navigation continues into the header's links.

## Phase 3.7B — Luxury Editorial

Geometry and Final Reveal use existing cream for the ground and espresso for all chapter text. This pairing has a nominal WCAG contrast ratio of about 15.9:1. Cream-section type stays opaque during its existing GSAP entrances. Default mobile reading order is natural DOM order. Rem-based container thresholds let columns collapse when space or text size calls for a stack.

Geometry uses a full-width heading and a wide, offset image with one corner clipped in empty background. Wide framing trims vertical scenery while preserving the bar's left and right edges. Narrow framing contains the entire responsive image. Perfect Break puts the headline in its own row. The left-bleed photo intentionally crops at the edges to retain emphasis on the central caramel and almonds. An upright reading column contains the existing sensory sentence and three semantic note pairs. Final Reveal puts the tagline above the uncropped ensemble and uses a modest KAI signature in the left column or at the trailing edge on mobile. The food and packaging carry the closing image.

## Intent

A sophisticated, cinematic, minimalist editorial presentation. The preserved Phase 1 still campaign includes: packaging, geometric chocolate, caramel break, liquid transition, finished-product reveal. Photography supplies the drama; typography and layout carry the story without animation.

## Color tokens

- Espresso: `#160A07`, primary background.
- Cocoa: `#613621`, secondary surfaces.
- Copper: `#C67C48`, restrained emphasis and focus accents.
- Cream: `#F5E6D3`, primary reading color.

Calculated WCAG solid-color contrast: cream/espresso 15.86:1; copper/espresso 5.90:1; cream/cocoa 8.33:1; copper/cocoa 3.10:1; cream/copper 2.69:1. Do not use the latter two pairings for normal-size text. Future text over imagery needs its own checks.

## Typography strategy

Phase 1 selects **Instrument Serif** regular 400 for expressive editorial display and **Manrope** variable 400–600 for navigation/body text. The narrower serif supports two-line product headlines without crowding the photography; the sans keeps small reading/navigation text clear. Both actual WOFF2 files were tested in Chrome at desktop/mobile before integration. Georgia/Times and system sans remain graceful fallbacks, with a blocked-font regression check.

This supersedes the Phase 0 Cormorant candidate after visual comparison with the Phase 1 proposal. Instrument Serif has normal and italic styles at weight 400; only normal is needed and downloaded. Manrope's upstream variable normal face supports 200–800, and this English-language campaign requests only 400–600. It has no italic face in the inspected upstream metadata. No synthetic bold/italic is used (`font-synthesis: none`). Latin subsets and `font-display: swap` keep the font payload to 45,160 bytes. The two essential font files are preloaded; no unused styles or weights are downloaded.

- Instrument Serif license: https://raw.githubusercontent.com/google/fonts/main/ofl/instrumentserif/OFL.txt
- Instrument Serif metadata: https://raw.githubusercontent.com/google/fonts/main/ofl/instrumentserif/METADATA.pb
- Manrope license: https://raw.githubusercontent.com/google/fonts/main/ofl/manrope/OFL.txt
- Manrope metadata: https://raw.githubusercontent.com/google/fonts/main/ofl/manrope/METADATA.pb

Both actual licenses were rechecked on 2026-11-13 and state SIL Open Font License 1.1. Their complete copyright/license notices ship in `static/fonts/`; no license text is replaced with an invented summary. Exact font download URLs, byte sizes, SHA-256 and notice hashes are in font-assets.json. Font binaries live in src/lib/assets/fonts so Vite can emit one hashed, base-aware copy, avoiding duplicate static/imported copies.

Use fluid display sizing, 16px minimum body size, comfortable line height, and bounded reading measures. Reserve uppercase tracking for the existing brand wordmark, not long passages.

## Layout and interaction

Use shared responsive gutters, a bounded content width, generous spacing, semantic landmarks, one clear h1, visible keyboard focus, and comfortable touch targets. Preserve content at 320px widths and browser zoom. Avoid storefront navigation, product cards, checkout controls, decorative motion, and preloader gates.

Respect reduced-motion preferences. No animation is required or implemented in Phase 1. Native anchor navigation, visible focus, and all images/text work without JavaScript. Future GSAP work must be a client-only enhancement with cleanup and static readable fallbacks.

## Future media components

Keep CinematicVideo, CinematicOverlay, and playback controls separate. Source selection belongs in typed media configuration. Phase 2 implements those components in StaticHero's media slot while preserving independent semantic content; Phase 1 originally reserved the slot without playback.

## Implemented composition and responsive rules

- Hero: large two-line name, product description and tagline, packaging photograph, and a real chapter link. A neutral espresso text-legibility scrim affects only the still's empty left background; it is not a watermark-concealing overlay. At mobile widths the text and image are separate, without a scrim. Wide landscapes contain the image to preserve the package; portrait/tablet srcset hints account for cover scaling rather than selecting a blurry 800px source.
- Signature: text at left, offset portrait-style packaging at right; mobile image is deliberately right aligned. Crops remove empty source background, not the label or packaging.
- Geometry: wide, intact bar beneath an asymmetric heading/note row.
- Perfect break: full-width cross-section first, heading and short copy beneath. No pieces are cropped away.
- Liquid: cocoa field, landscape image left and text right; mobile places the heading before the full wave photograph.
- Final reveal: the one centered typographic pause followed by the intact ensemble image. Footer carries clear portfolio context and real anchors only.

Shared gutters scale from 20px, with chapter spacing 80–176px. Body text is 18px on desktop and 16px on mobile; utility text stays at least 16px. Display, chapter heading, lead, body and utility roles plus the separate wordmark role produce six measured sizes. The header never depends on a collapsing script menu. Footer columns and brand sizing reflow at 200% text without horizontal overflow.

## Visual review record

Direction reference: Photographs at uneven sizes, seed 1920725742. The prescribed multi-print hero, unsupported gallery frames, pale ground and shutter/pinned motion were adapted to the user's single-image full-viewport hero, five actual source photographs, approved dark palette and static-only phase. No external images were used. The geometric surface becoming caramel and then a liquid wave is the campaign device; navigation through those photographic chapters is the live interaction.

ROUND 1

Seen in one second: copper packaging and the Midnight Caramel name.

Idea: the rigid facets open into caramel and flowing chocolate before returning to the complete product.

Live thing: native navigation through the campaign chapters.

Layout words: hero=immersive / signature=offset portrait / geometry=wide study / break=full-bleed close-up / liquid=reversed split / reveal=centered ensemble / footer=identity and anchors.

Scores: design 7.8, usability 8.0, creativity 7.0, content 8.0, weighted overall 7.7 (author assessment, not an external award).

Top problems found and fixed: tablet hero source under-resolution; overly numerous small type sizes; footer overflow at 200% text. Full desktop/mobile pages, desktop/tablet/mobile fold and page sheets, and individual responsive captures were inspected. A visual inspector reports 0 failures and one name-only-title warning; the warning is manually rejected because the visible 18px description explicitly says dark chocolate with caramel and roasted almonds. The approved palette and explicitly deferred motion/video checks are documented exceptions, not hidden implementation failures.

Limitations: the two packaging source artworks differ; their continuity is a source-asset decision preserved here. Static art direction intentionally lacks the later film/motion layer. Native zoom UI and non-Chrome engines remain outside the completed browser coverage.

## Phase 2 cinematic hero

The film is a landscape composition, not a portrait crop. A full-height espresso stage contains the entire 1248:704 rectangle. Desktop places restrained editorial copy over the darker left field; tablet/mobile move the copy above the landscape film and controls below it. Extreme wide screens retain espresso side space rather than stretching. This deliberately favors product preservation over `object-fit: cover`.

The same rectangle holds the poster, native film, final still and independent CinematicOverlay. Edge treatment combines a top-left radial espresso fade and a lower espresso fade reaching full opacity in the bottom 10%; integrated KAI branding sits in the lower right. It covers the two observed source marks within the user-reported authorization while leaving central packaging, chocolate geometry and caramel visible. It does not alter either source or encoded pixels. Any replacement export must receive a fresh framing/overlay review.

The readable heading, product description and exploration link remain static HTML. Desktop copy is slightly smaller than Phase 1 so the packaging and caramel bridge remain dominant. Playback control has a 44px minimum target, visible focus, explicit Play/Pause/Replay labels, and a dark backing for contrast over changing film highlights. It occupies the upper-right stage on desktop and a reserved row below the film on tablet/mobile; it never overlaps the integrated film signature.

The 400ms readiness fade is the only new transition. Reduced motion removes video sources and transition; no essential content depends on motion or JavaScript. Poster and video reserve the same geometry, preventing a playback-triggered layout shift. The final still matches the source's last composition; no automatic looping or sound.

Visual review: real Chrome captures at 320/390/768/1024/1440/1920px, plus film sequences at 0/5/10/15/20 seconds for 390/768/1440px. Initial control/signature overlap and weak edge concealment were corrected after screenshot review. Instrument Serif/Manrope assets and OFL notices are unchanged. Physical device/browser-specific codec and playback policies remain a verification limit.

Phase 2 inspector exceptions: `gradient` is explicitly authorized by the user's cinematic-overlay requirement, not decorative styling; `palette-claude` reflects the mandated espresso/copper palette; `still-page` preserves the Phase 2 boundary against scroll animations. The title remains immediately visible static HTML; removing pointer-event passthrough from the content restored selection/hit-testing while elevating the playback control independently. Decorative KAI branding was enlarged and moved to the page gutter after the mobile edge-text finding. The full static product description remains visible beside the proper-name headline.

Final Phase 2 render assessment (author review, not an external award): design 8, usability 8, creativity 7, content 8; weighted 7.8/10. Strongest feature: the product's faceted geometry and caramel opening carry a continuous photographic campaign, with film becoming a distinct first chapter. Remaining trade-offs: tablet copy/media can extend beyond a single viewport; ten measured fluid text sizes are retained from the established editorial hierarchy; some campaign copy is conventional. The one live interaction is a controllable play-once film, supplemented by native chapter navigation. Neither measured warning indicates hidden content or overflow in the executed browser checks.

## Phase 3 motion language

The film remains the strongest visual moment. Scroll motion is a quiet second layer over the existing asymmetrical compositions, never a new layout or forced journey. Native anchors and normal document flow are unchanged. There is no pinned hero, scroll seeking, custom scroller, snapping or infinite decorative motion. Footer identity/project information stays static.

- Hero: optional .55s power2.out entrance, 4px mobile /8px desktop, opacity .85–1; .035s stagger across heading, tagline and selected header links. Skip if loaded later than1.2s or the visitor is already down-page. No playback-control animation.
- Signature: image .99–1 scale with8px/18px lift and .9–1 opacity; headline/supporting text .78–1 with shorter lift, .75s power2.out, .035s/.07s supporting stagger. Start only when entering; never hide pending content.
- Geometry: vertical image travel +3 to−3px mobile, +8 to−8px desktop, linked linearly across the section. No rotation, distortion or mobile crop expansion. Text enters once.
- Perfect break: image scale .985–1 as the section passes through view, retaining the full caramel bridge; copy enters once. No physics or crop animation.
- Liquid: image translation +6 to−6px mobile or +18 to−18px desktop, with scale .99–1. The gentle opposing vertical movement makes the existing flowing contour drift without layers, masks, blur or canvas. Copy enters once.
- Final reveal: complete ensemble scale .99–1,8px/18px lift, .9–1 opacity; tagline enters with the text pattern. End at the original static composition.

All scrubs use ease none and native ScrollTrigger progress. Desktop is min769px and mobile max768px. At live breakpoint changes, matchMedia reverts old transforms before rebuilding. A scoped WeakSet remembers already-started entrances so reverse scrolling/resizing does not restart or flash the text. No persistent global will-change is used.

Reduced motion: initial query prevents downloading the motion runtime; when enabled mid-session, matchMedia reverts all GSAP transforms/opacity and removes active effects. Changing back creates the responsive enhancement again while preserving completed entrance intent. Phase 2 independently removes its video source. Content also remains complete if the dynamic import rejects or JavaScript is disabled.

Architecture follows the official [GSAP context](<https://gsap.com/docs/v3/GSAP/gsap.context()/>) and [matchMedia](<https://gsap.com/docs/v3/GSAP/gsap.matchMedia()/>) lifecycle APIs. Import rejection and partial setup failure preserve static content; destroy cancels pending mount, detaches the preference listener and reverts context/media. Motion targets exclude film nodes.

## Phase 3.5B.1 editorial refinement

The hero uses one local headline scale: clamp(4.5rem, 6.5vw, 7rem), with .9 line height. At default text size both 1000px and 1001px now use 72px rather than 128px/72px. The established stacked-film composition remains at <=1000px; desktop keeps the title over the dark left field. Between701–1000px, wrapping flex items give the title and message equal 16rem bases. Enlarged text naturally stacks them; an initially tested fixed two-column grid was rejected because it broke title words at 768px/200% text. No global typography, font, color or film geometry change.

Each chapter now has one editorial purpose: hero identifies the ingredients; Signature describes copper lettering/espresso packaging; Geometry describes light on facets; Perfect Break names the interior; Liquid moves from sharp facets to flowing chocolate; the existing final tagline brings the brand together. Established headings remain except "Liquid indulgence" becomes "From form to flow". Navigation retains its descriptive Liquid indulgence section label. The existing hero anchor is relabeled "Discover the details" without adding a new interaction.

Perfect Break keeps the entire photograph and existing .985–1 reveal. Its image-to-copy gap decreases56→40px on desktop and32→24px on mobile. Browser comparisons show a closer relationship between the photograph and its heading without cropping the caramel bridge. No new motion, masking or retiming was justified. The final reveal and footer remain unchanged.

Before/after static screenshots use reduced motion to compare identical poster states; the live-film controls and natural ending are verified separately. Remaining source-artwork continuity differences are preserved rather than edited around. Audio is deferred pending licensing and a separately approved accessible, explicit-interaction design.

## Phase 3.5B.2 — photographic art direction

Continue the existing "Photographs at uneven sizes" direction, seed1920725742, with palette/type/media retained. The facets become a tighter study before opening into caramel; the final ensemble and tagline form one campaign closing shot. Existing copy is retained verbatim, including the final tagline and product identity. No section, decorative symbol, claim or interaction is added.

Perfect Break: the whole image remains full width and uncropped. At a container width of68rem or greater, the heading occupies only its empty upper-left field, set at clamp(3.5rem,7.5cqi,9rem) with a9ch measure. A localized radial espresso scrim fades to transparency before its boundaries, protecting cream text without covering the caramel/almond center. An initial linear fade was rejected after it exposed a rectangular edge. At narrower widths or enlarged text that no longer fits that query, the heading precedes the photograph in normal flow; the description follows below. Heading/description precede the image in DOM reading order. No heading motion was added; existing scoped entrances still target the same h2/p nodes. At1440px a conservative background sample across the entire heading rectangle measured minimum8.16:1 cream contrast; this is a sampled rendered state, not a universal overlay certification.

Geometry: a56rem container query sets the complete-width surface study left and copy right, reversing the Signature chapter. The image box is2.15:1 instead of the source's1672:941; existing58%60% focal positioning removes only background/stone above and below the bar. No horizontal crop or fabricated close-up. Narrow containers restore the whole landscape frame, with full-bleed mobile imagery and aligned captions. Source-aware tests check full horizontal coverage, the vertical product bounds, and complete-frame fallback. Object-fit supplies the static crop; the frame deliberately does not clip the existing±3/8px GSAP translation. The first overflow-hidden trial was rejected after live scrolling and a failing regression demonstrated edge clipping.

Final Reveal: wrapping flex bases20rem/30rem pair a smaller local tagline scale (clamp(3.5rem,5.2vw,6.25rem)) with the complete ensemble. The image remains at its natural ratio. Small/enlarged-text containers stack; no absolute positioning or caption overlay is used. At1440px the section becomes642.59px tall versus1286.34px previously, placing the complete closing composition in one900px viewport. At1920px it becomes811.30px versus1618.25px. Normal mobile height is similar to the previous design rather than forced into a viewport.

Signature's existing portrait package treatment and Liquid's cocoa pause were retained after browser review. Hero, player, header, footer, fonts, palette and every media byte are unchanged. No GSAP runtime or timing change was justified.

Visual review, final round (author judgement, not an external award): seen first, a controllable chocolate film; idea, facets opening into caramel before returning to the ensemble; live interaction, native chapter navigation and existing film controls. Layout words: film / offset package / shallow reverse study / titled full-bleed interior / cocoa pause / paired closing shot / identity. Design8.1, usability8.2, creativity7.2, content8.0, weighted7.94. The strongest improvement is the connected Break title and caramel; the deliberate familiar editorial grid and differing source artwork remain limits to originality/continuity. No new artwork was invented to hide that limitation.

Inspector:0 failures with approved palette and photographic-legibility gradient exceptions; reviewed warnings retain mandated cream,12 measured fluid sizes across distinct roles, and a proper-name h1 accompanied by the explicit18px chocolate description. Static style scanning separately flags the neutral radial scrim; its own documented photo-legibility exception applies. No decorative gradient is introduced. Seven inspector sheets plus affected-section/short-height/200% and full-page captures were visually reviewed. At320px/200% some long headings wrap within words under the existing global overflow policy; content remains visible and scrollable, rather than reducing the visitor's requested text size.

## Phase 3.6A — editorial and sensory experience

The existing photographic direction now has a fuller editorial argument: anticipation in the film; midnight/copper identity on the package; discovery in the facets; snap, caramel and almond texture at the break; a lingering liquid image; the complete ensemble and "Crafted for the Moment." as the conclusion. Retain every established heading, caption, navigation label, hero description, final identity and footer disclosure. No invented process, ingredient, award, certification or commercial claim.

The conceptual notes use the approved descriptions: Dark Cocoa — Deep, rich character.; Caramel — Golden sweetness.; Roasted Almond — A satisfying crunch. Dark Cocoa names the character of the established dark chocolate, not a newly claimed ingredient. "An imagined tasting profile." is visible beside the Sensory notes heading; these are fictional creative descriptors, not taste-test findings.

Perfect Break's existing caption area becomes a wrapping editorial band: primary sensory sentence beside the notes on wide screens, stacked naturally when their rem-based measures no longer fit. A native ordered list provides clear01/02/03 sequencing; its copper markers are meaningful list order, not decorative chapter indices. Definition-list terms/descriptions pair each label with its note. No cards, icons, dividers, panel colors or additional major section. Copper markers retain5.90:1 contrast on espresso; cream reading text retains15.86:1. Other established colors/fonts/media remain unchanged.

Notes header/context use16px Manrope; terms use20px Instrument Serif in compact rows or24px in wide three-column layouts; descriptions use16px Manrope. A 32rem note-container threshold controls the three-column treatment. Compact rows use wrapping6.5rem/9rem term/description bases, preserving requested text enlargement. The first fixed-column trial failed at 320/390px enlarged text and was rejected after actual screenshot review. Terms/descriptions now stack rather than overlap. No global font or image-framing change.

The new list/header remain outside existing animated paragraph targets: semantic dt/dd and an inline context span avoid unintentionally matching .break-copy p. Existing h2/primary-p entrances remain, but no new sensory animation, GSAP setup or runtime selector is introduced. Static .sensory-note hooks and stable typed keys support a separately approved Phase 3.6B enhancement later. SSR/no-JavaScript content is complete.

Observed rhythm: at 1440px the full Break section increases1052.19→1106.39px (+54.20px). At 1920px it increases1339.94→1394.14px (+54.20px). Signature, Geometry and Liquid retain their previous1440/1920px heights despite richer copy. At 390px Break increases456.16→649.72px; at 320px it increases472.78→823.13px because genuine information stacks, not because padding was inflated. Other narrow copy increases follow real line wraps. At 768px the band stacks comfortably, retaining three note columns when the note container permits it. This is a deliberate readability cost, not a claim that every section is the same height.

Future motion recommendations only: keep labels/descriptions as one list-item unit; consider a brief once-only stagger on the three .sensory-note items and a restrained header entrance, scoped in the existing context/matchMedia lifecycle. Keep all content visible before enhancement, disable movement with reduced motion, preserve completed intent through resize/reverse scrolling, and leave film playback independent. Do not implement until Phase 3.6B approval. Audio remains deferred with unresolved Suno publication rights.

Final Phase 3.6A visual review (author assessment): seen first, the same product film and accurate description; idea, a sensory journey carried by the existing imagery and now supported by product-specific language; live interaction, controllable film/native chapters. Composition remains film / package / facets / sensory break / liquid / complete ensemble / disclosure. Design8.1, usability8.2, creativity7.2, content8.4; weighted7.98. Strongest improvement is the useful sensory information without a new major section or loss of photographic emphasis. Familiar editorial composition and source-artwork continuity remain limits. Inspector0 failures/3 reviewed warnings: mandated cream,13 measured fluid sizes including notes, and a proper-name h1 whose visible18px description identifies the product. Seven final sheets were opened; no external award, taste testing or user-study result is implied.

## Phase 3.6B � chapter motion

Continue the established photographic direction (seed1920725742), typography, palette, copy and resting layouts. The change is temporal hierarchy: identity, discovery, interior, sensory detail, flow, resolution. Do not add ornaments, redraw the art direction or animate the film. GSAP remains3.15.1; no additional dependency.

The existing client action lazy-loads the scoped runtime; all new timelines are constructed inside context/matchMedia. Each visible unit has its own entry gate at top88% of viewport, with once-only intent preserved across media changes. Pending elements keep their CSS resting styles. At entry, all owned starting poses are prepared together before delayed movement; this avoids a late opacity/position jump. Above-viewport or focused units settle immediately. Completed Geometry clipping is explicitly cleared. Stop, partial setup failure and media changes revert owned styles/diagnostic attributes. No global hidden state, layout animation, pin, loop or video synchronization.

Motion specification (desktop/mobile means above768px/at most768px):

- Hero: existing .55s opening and protected film untouched; footer stays static.
- Signature: photo lifts28/14px from scale.975 and opacity.65 over.85s; title lifts14/8px over.65s; copy lifts10/6px over.6s with.1s offset. Entry gates respect stacked DOM reading order; this is not a fixed offscreen sequence.
- Geometry: retire the continuous�8/3px parallax. One.85/.65s power2.inOut mask reveals the last18/6% from the right edge, ending with clip-path cleared and no image transform. Title enters14/6px horizontally; copy8/5px vertically. Final CSS crop and complete mobile landscape remain unchanged.
- Perfect Break: strongest photo entrance,16/8px lift, scale.97/.985 and opacity.65/.8 over.95/.75s. Title lifts12/6px with.1s offset. The sensory sentence follows its own viewport entry over.6s; introduction over.55s. Each whole note, including term and description, lifts18/10px over.6/.55s with index offsets.1/.07s. Each note has its own gate so long mobile/enlarged layouts do not spend later notes offscreen. Reversing/revisiting never restarts completed notes.
- Liquid: retain existing�18/6px image drift and.99�1 scale linked to native scroll. Text keeps a soft power2.out entrance; no additional image mask, loop or background treatment.
- Final: complete image lifts20/10px from scale.985 over.9s; title14/7px over.7s and identity8/4px over.55s with short offsets. Their individual gates preserve mobile reading order and the established compact desktop composition.

Most entrances use power3.out; starting text opacity remains at least.78, not zero. Reduced-motion changes revert decoration immediately, including active masks/pending staggers. Initial reduced motion loads neither motion runtime nor video. No-JavaScript, import failure and partial initialization failure retain complete static content. Keyboard focus, native scrolling, photo aspect ratios and normal flow are independent of choreography.

Visual judgement after actual Chrome wheel scrolling, timed-frame review and seven final inspector sheets: Geometry now has a different finite discovery gesture; Break and its notes provide the clearest product sequence; Liquid supplies useful contrast without another effect; the final remains calm. Retain separate mobile entry gates instead of forcing desktop timing. No extra effect was justified for the hero, footer or Liquid image. This improves temporal emphasis, not the underlying photographic continuity: static assets cannot depict a real breaking/stretching action. No external quality award or physical-device performance certification is implied.

Inspector:0 failures/3 reviewed warnings, retaining the mandated cream,13 measured fluid sizes and the proper-name h1 with its visible18px product description. Complete verification/evidence and local performance measurements are recorded in PROJECT_STATUS.md. Audio stays deferred pending licensing and a separately approved opt-in interaction design.
