import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { cue } from '../sound/cues';
import { REST, engraveMould } from '../engraving/mould';

type Pose = {
  x?: number;
  y?: number;
  scale?: number;
  opacity?: number;
  clipPath?: string;
  '--rule'?: number;
};
type Step = {
  selector: string;
  from: Pose;
  // The resting pose, when it is not the element's own identity (a shade that clears to 0).
  to?: Pose;
  duration: number;
  at?: number;
  ease?: string;
  stagger?: number;
};

/*
 * KAI V2.5 — The Midnight Minute in motion. One language, four characters:
 *   Signature  emerges from the film's darkness; the title opens around the wrapper (scrubbed).
 *   Geometry   precise and architectural: the bar opens from a ruled slit, the title is ruled in.
 *   The break  the signature sequence: Geometry holds, the light dims, a copper score line
 *              draws, then the chapter slides over it behind a diagonal copper seam and "break"
 *              lands as the seam closes. Desktop only; phones get a single diagonal cut.
 *   Liquid     slow and fluid: the scrub lags the scroll, the wave drifts and the two lines of
 *              the title travel at different rates.
 *   The moment calm: a letterbox opens, the shot settles back, the line rises word by word and
 *              the copper foil catches the light once.
 * KAI V2.7 adds two intertitles, set as type rather than shot:
 *   Philosophy the kinetic typography sequence: the statement assembles from both sides as
 *              the card rises, then (wide, tall-enough screens) the card holds while the
 *              manifesto is lit word by word and the wrapper's copper peaks are drawn.
 *   Ritual     three occasions cross the page like lines of a score, each lit in turn.
 * Every scrubbed pose is a function of scroll position only, so deep links, fast and reverse
 * scrolling always land on the same frame, and every resting pose is the static layout.
 */
// Unread manifesto words rest here while the reading light travels (cream on espresso 5.3:1).
const READ_FLOOR = 0.55;
const CINEMA = '(min-width: 1024px) and (min-height: 640px)';
// The signature sequence's held runway, in screen heights (page CSS reserves the same).
const CUT_RUNWAY = 1.1;
// V2.19: where the plate's fine lines begin to be cut (see EngravedPlate.svelte).
const PLATE_CUT = 0.38;

export function mountMotion(root: HTMLElement): () => void {
  gsap.registerPlugin(ScrollTrigger);
  const seen = new WeakSet<Element>();
  const diagnostics = new Set<HTMLElement>();
  let disposed = false;
  const context = gsap.context(() => {}, root);
  let media = gsap.matchMedia(root);
  // V2.8: whether the philosophy card fitted one screen when the current variant started.
  // A resize that changes the answer rebuilds the variant (see `refit` below), so the hold
  // follows the window instead of waiting for the next media-query change.
  let philosophyFit: boolean | undefined;
  // The card's height: its content down to the horizon and the padding beneath it. Phase 4A:
  // read from the horizon rather than scrollHeight, because the cream threshold below the
  // horizon deliberately overflows the stage (which clips it at its foot).
  const cardHeight = (stage: HTMLElement) => {
    const horizon = stage.querySelector<HTMLElement>('.ph-horizon');
    if (!horizon) return stage.scrollHeight;
    const padding = parseFloat(getComputedStyle(stage).paddingBottom) || 0;
    return horizon.getBoundingClientRect().bottom - stage.getBoundingClientRect().top + padding;
  };
  const fitsPhilosophy = () => {
    const stage = root.querySelector<HTMLElement>('.philosophy-stage');
    if (!stage) return false;
    const had = root.dataset.philosophy;
    root.dataset.philosophy = 'hold';
    const fits = cardHeight(stage) <= innerHeight + 1;
    if (had === undefined) delete root.dataset.philosophy;
    else root.dataset.philosophy = had;
    return fits;
  };
  const select = (selector: string) => Array.from(root.querySelectorAll<HTMLElement>(selector));
  const clearDiagnostics = () => {
    for (const node of diagnostics) delete node.dataset.reveal;
    diagnostics.clear();
  };
  const restore = clearDiagnostics;
  const conditions = {
    desktop: '(min-width: 769px)',
    mobile: '(max-width: 768px)',
    wide: '(min-width: 1024px)',
    // The held sequence needs room: a wide screen that is also tall enough to read it.
    cinema: CINEMA,
    // V2.14 tall phones, where the closing shot holds while its credits pass beneath it.
    tall: '(max-width: 40rem) and (max-aspect-ratio: 1 / 2)',
    // Phase 4A portrait tablets: tall enough to hold the closing (only the closing) on one
    // screen, as the cinema screens do.
    easel: '(min-width: 700px) and (min-height: 900px)',
    reduce: '(prefers-reduced-motion: reduce)',
  };
  let build: (() => void) | undefined;
  let refitTimer = 0;
  const refit = () => {
    clearTimeout(refitTimer);
    refitTimer = window.setTimeout(() => {
      if (disposed || philosophyFit === undefined || !build) return;
      if (!matchMedia(CINEMA).matches) return;
      if (fitsPhilosophy() === philosophyFit) return;
      media.revert();
      media = gsap.matchMedia(root);
      build();
      ScrollTrigger.refresh();
    }, 180);
  };
  addEventListener('resize', refit);
  try {
    build = () =>
      context.add(() => {
        media.add(conditions, (scope) => {
          restore();
          philosophyFit = undefined;
          if (scope.conditions?.reduce) {
            root.dataset.motion = 'reduced';
            delete root.dataset.motionVariant;
            return;
          }
          const mobile = Boolean(scope.conditions?.mobile);
          const wide = Boolean(scope.conditions?.wide);
          const cinema = Boolean(scope.conditions?.cinema);
          const easel = Boolean(scope.conditions?.easel);
          const tall = Boolean(scope.conditions?.tall);
          root.dataset.motion = 'ready';
          root.dataset.motionVariant = mobile ? 'mobile' : 'desktop';
          const cleanups: (() => void)[] = [];

          // Once-only entrances. Each visible unit has its own gate, so stacked or enlarged
          // content is not spent offscreen.
          const sequence = (
            id: string,
            selector: string,
            steps: Step[],
            { offset = 0, atViewportEdge = false } = {},
          ) => {
            for (const [index, trigger] of select(selector).entries()) {
              diagnostics.add(trigger);
              const section = trigger.closest('section') ?? trigger;
              const prepared = steps.map((step) => ({
                step,
                nodes: (trigger.matches(step.selector)
                  ? [trigger]
                  : Array.from(section.querySelectorAll<HTMLElement>(step.selector))
                ).filter((node) => !seen.has(node)),
              }));
              const nodes = prepared.flatMap((entry) => entry.nodes);
              const initialBounds = trigger.getBoundingClientRect();
              // A deep link or a resize may already show the photo. Never add an entrance there.
              if (
                !nodes.length ||
                initialBounds.bottom <= 0 ||
                (atViewportEdge && initialBounds.top < innerHeight)
              ) {
                nodes.forEach((node) => seen.add(node));
                trigger.dataset.reveal = 'complete';
                continue;
              }
              trigger.dataset.reveal = 'pending';
              const timeline = gsap.timeline({
                paused: true,
                defaults: { ease: 'power3.out' },
                onComplete: () => {
                  trigger.dataset.reveal = 'complete';
                },
              });
              const clipped: HTMLElement[] = [];
              for (const { step, nodes: targets } of prepared) {
                if (!targets.length) continue;
                const rest: gsap.TweenVars = {};
                if (step.from.x !== undefined) rest.x = 0;
                if (step.from.y !== undefined) rest.y = 0;
                if (step.from.scale !== undefined) rest.scale = 1;
                if (step.from.opacity !== undefined) rest.opacity = 1;
                if (step.from.clipPath !== undefined) {
                  rest.clipPath = step.from.clipPath.startsWith('polygon')
                    ? 'polygon(0% 0%, 124% 0%, 124% 100%, -24% 100%)'
                    : step.from.clipPath.startsWith('ellipse')
                      ? 'ellipse(100% 100% at 50% 50%)'
                      : 'inset(0% 0% 0% 0%)';
                  clipped.push(...targets);
                }
                Object.assign(rest, step.to);
                // Prepare on entry, not when a delayed child begins: no late jump from rest.
                timeline.set(targets, { ...step.from, immediateRender: false }, 0);
                timeline.fromTo(
                  targets,
                  step.from,
                  {
                    ...rest,
                    duration: step.duration,
                    ease: step.ease ?? 'power3.out',
                    stagger: step.stagger ?? 0,
                    immediateRender: false,
                  },
                  (step.at ?? 0) + index * offset,
                );
              }
              // A completed discovery has no residual clipping edge, including after reverse scroll.
              if (clipped.length)
                timeline.set(clipped, { clearProps: 'clipPath' }, timeline.duration());
              const activate = () => {
                if (trigger.dataset.reveal !== 'pending') return;
                nodes.forEach((node) => seen.add(node));
                const bounds = trigger.getBoundingClientRect();
                if (
                  bounds.bottom <= 0 ||
                  (atViewportEdge && bounds.top < innerHeight * 0.9) ||
                  trigger.matches(':focus-within')
                ) {
                  timeline.progress(1).pause();
                  trigger.dataset.reveal = 'complete';
                } else {
                  trigger.dataset.reveal = 'running';
                  timeline.play(0);
                }
              };
              ScrollTrigger.create({
                id: `${id}-${index}`,
                trigger,
                start: atViewportEdge ? 'top bottom' : 'top 88%',
                once: true,
                onEnter: activate,
                onEnterBack: activate,
              });
            }
          };
          const first = (selector: string) => root.querySelector<HTMLElement>(selector);
          // A scrubbed pose is presented by scroll position. Mark its nodes as seen, so a
          // later switch to the once-only variant (a resize) never replays them as entrances.
          const presented = (...selectors: string[]) => {
            for (const selector of selectors) select(selector).forEach((node) => seen.add(node));
          };

          // The philosophy card holds only where it fits one screen; decided before any trigger
          // is measured, because the hold changes the page's length.
          const philosophy = first('.philosophy');
          const philosophyStage = first('.philosophy-stage');
          let philosophyHold = false;
          if (cinema && philosophy && philosophyStage) {
            root.dataset.philosophy = 'hold';
            philosophyHold = cardHeight(philosophyStage) <= innerHeight + 1;
            philosophyFit = philosophyHold;
            if (!philosophyHold) delete root.dataset.philosophy;
            cleanups.push(() => {
              delete root.dataset.philosophy;
            });
          }

          // The opening title sequence is CSS in the hero and header (V2.3): it starts with the
          // first paint, so the name is never shown at rest, hidden at hydration and shown again.

          // V2.11: in the held signature sequence the break chapter's words come up with the
          // stage's settle (see --settle), so they are never given a second, hidden entrance.
          if (cinema)
            presented(
              '#break .chapter-mark',
              '.break-copy h2',
              '.break-description',
              '.sensory-intro',
              '.sensory-note',
            );
          // Chapter numbers are editorial marks, never a running clock: they stay still, the
          // slate slides in with its chapter and its copper rule is drawn once from the left.
          sequence('kai-chapter-mark', '.chapter-mark', [
            {
              selector: '.chapter-mark',
              from: { x: mobile ? -6 : -14, opacity: 0.78 },
              duration: 0.6,
            },
            {
              selector: '.chapter-mark > span',
              from: { '--rule': 0 },
              to: { '--rule': 1 },
              duration: 0.7,
              at: 0.15,
            },
          ]);

          // ── The opening becomes the first chapter ───────────────────────
          // The advertisement recedes and the editorial rises over it. The film's element,
          // playback and controls are never touched: only the stage that holds it moves back,
          // so the passage is the same whether the film plays, is paused, has ended, has failed
          // or is the reduced-motion still. "Midnight" and "Caramel" leave outward, the way the
          // two words of the Signature title will arrive. Position-locked: the top of the page
          // is always the resting title card, and the CSS opening is never written to.
          const hero = first('.hero');
          const signature = first('.signature');
          if (hero) {
            presented('.hero-stage', '.hero-media', '.hero-word', '.hero-top', '.hero-bottom');
            const away = (share: number) => () => Math.round(innerWidth * share);
            const depart = gsap.timeline({
              defaults: { ease: 'none' },
              scrollTrigger: {
                id: 'kai-opening-depart',
                trigger: hero,
                start: 'top top',
                end: 'bottom top',
                scrub: true,
                invalidateOnRefresh: true,
              },
            });
            // The stage falls behind the scroll, so Signature rises over it like a curtain.
            if (wide)
              depart.fromTo(
                '.hero-stage',
                { y: 0 },
                { y: () => Math.round(hero.offsetHeight * 0.45), duration: 1 },
                0,
              );
            depart
              .fromTo(
                '.hero-media',
                { scale: 1, opacity: 1 },
                {
                  scale: wide ? 0.8 : 0.9,
                  opacity: wide ? 0.25 : 0.55,
                  duration: 1,
                  ease: 'power1.in',
                },
                0,
              )
              .fromTo(
                '.title-midnight .hero-word',
                { x: 0 },
                { x: () => -away(wide ? 0.3 : 0.45)(), duration: 0.7, ease: 'power1.in' },
                0,
              )
              .fromTo(
                '.title-caramel .hero-word',
                { x: 0 },
                { x: away(wide ? 0.3 : 0.45), duration: 0.7, ease: 'power1.in' },
                0.08,
              )
              .fromTo(
                '.hero-top, .hero-bottom',
                { y: 0, opacity: 1 },
                { y: -28, opacity: 0, duration: 0.45, ease: 'power1.in' },
                0,
              );
          }

          // ── 01 Signature — dimensional, sophisticated ──────────────────────────────
          // The wrapper is first seen alone, through a window the width of the package; the
          // room around it opens as it rises, the shade lifts and the shot settles back, while
          // "The" and "signature" travel in from the edges to flank it.
          if (signature && wide) {
            presented('.signature-image', '.signature-shade', '.signature-image img');
            presented('.signature-copy h2 > span');
            const travel = () => Math.round(innerWidth * 0.12);
            const opening = gsap.timeline({
              defaults: { ease: 'none' },
              scrollTrigger: {
                id: 'kai-signature-handoff',
                trigger: signature,
                start: 'top bottom',
                end: 'top 8%',
                scrub: 0.5,
                invalidateOnRefresh: true,
              },
              // At rest the photograph has no clipping edge. The timeline, not the scroll
              // position, decides: the scrub lags, so the last frame comes after the scroll.
              onUpdate() {
                if (this.progress() === 1) gsap.set('.signature-image', { clearProps: 'clipPath' });
              },
            });
            opening
              .fromTo(
                '.signature-image',
                { clipPath: 'inset(0% 35.5% 0% 35.5%)' },
                { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.75, ease: 'power2.inOut' },
                0.2,
              )
              .fromTo('.signature-shade', { opacity: 0.9 }, { opacity: 0, duration: 0.7 }, 0)
              .fromTo(
                '.signature-image img',
                { scale: 1.16 },
                { scale: 1, duration: 1, ease: 'power2.out' },
                0,
              )
              .fromTo(
                '.signature-copy .title-the',
                { x: () => -travel() },
                { x: 0, duration: 0.7, ease: 'power3.out' },
                0.3,
              )
              .fromTo(
                '.signature-copy .title-word',
                { x: travel },
                { x: 0, duration: 0.7, ease: 'power3.out' },
                0.3,
              );
          } else if (signature) {
            // Phones and tablets: the same window opens once as the wrapper arrives.
            sequence(
              'kai-signature-image',
              '.signature-image',
              [
                {
                  selector: '.signature-image',
                  from: { clipPath: 'inset(0% 24% 0% 24%)' },
                  duration: 1.1,
                  ease: 'power3.inOut',
                },
                {
                  // The shade clears completely: the wrapper must never rest in shadow.
                  selector: '.signature-shade',
                  from: { opacity: 0.85 },
                  to: { opacity: 0 },
                  duration: 1.1,
                  ease: 'power2.out',
                },
                {
                  selector: '.signature-image img',
                  from: { scale: 1.08 },
                  duration: 1.3,
                  ease: 'power2.out',
                },
              ],
              { atViewportEdge: true },
            );
            sequence(
              'kai-signature-title',
              '.signature-copy h2 > span',
              [
                {
                  selector: '.signature-copy h2 > span',
                  from: { clipPath: 'inset(100% 0% -10% 0%)', y: 10 },
                  duration: 0.85,
                },
              ],
              { offset: 0.12 },
            );
          }
          sequence('kai-signature-copy', '.signature-text', [
            {
              selector: '.signature-text',
              from: { y: mobile ? 8 : 14, opacity: 0.78 },
              duration: 0.65,
              at: 0.1,
            },
          ]);

          // ── Intertitle: The KAI philosophy — the statement is set, then read ──────────
          // Typography is the picture here. The statement assembles as the card rises: the
          // words of "Some moments" slide in from the left and "are worth keeping." from the
          // right, each from its own distance, like type being set; "keeping." turns copper
          // last. Then, on wide screens while the card holds, the manifesto is lit word by word
          // with the scroll and the wrapper's copper peaks are drawn beneath it. Phones get
          // the same three movements on native scroll, with no hold. Everything is
          // position-locked: reverse, deep links and resizes land on the same frame.
          if (philosophy && philosophyStage) {
            presented('.ph-word', '.ph-lit', '.ph-horizon path');
            const lineOne = select('.ph-line-1 .ph-word');
            const lineTwo = select('.ph-line-2 .ph-word');
            const reach = wide ? 0.24 : 0.34;
            // V2.8: the statement is set before the card arrives (its top at a quarter of the
            // screen), so it is readable for the whole hold, not only once the card has landed.
            const assemble = gsap.timeline({
              defaults: { ease: 'none' },
              scrollTrigger: {
                id: 'kai-philosophy-set',
                trigger: philosophy,
                start: 'top 82%',
                end: philosophyHold ? 'top 25%' : 'top 30%',
                scrub: wide ? 0.6 : 0.4,
                invalidateOnRefresh: true,
              },
            });
            // Each line closes up behind its leading word: the word nearest the line's far end
            // sets off first and travels least, so words never cross one another in flight.
            lineOne.forEach((word, index) => {
              const lag = lineOne.length - 1 - index;
              assemble.fromTo(
                word,
                { x: () => -Math.round(innerWidth * reach * (1 + lag * 0.45)), opacity: 0 },
                { x: 0, opacity: 1, duration: 0.7, ease: 'power3.out' },
                lag * 0.08,
              );
            });
            lineTwo.forEach((word, index) =>
              assemble.fromTo(
                word,
                { x: () => Math.round(innerWidth * reach * (0.6 + index * 0.45)), opacity: 0 },
                { x: 0, opacity: 1, duration: 0.7, ease: 'power3.out' },
                0.18 + index * 0.08,
              ),
            );
            assemble.fromTo(
              '.ph-key',
              { color: '#f5e6d3' },
              { color: '#c67c48', duration: 0.25 },
              0.75,
            );

            // The manifesto is read with the scroll: each word comes up to full light as the one
            // before it settles, so the light moves through the sentence at reading pace. V2.8:
            // unread words rest at 55% (5.3:1 on espresso), so the whole manifesto is readable
            // at every scroll position; the light is emphasis, never a gate (V2.7 rested at 18%).
            const reading = gsap.timeline({
              defaults: { ease: 'none' },
              scrollTrigger: philosophyHold
                ? {
                    id: 'kai-philosophy-read',
                    trigger: philosophy,
                    start: 'top top',
                    end: 'bottom bottom',
                    scrub: 0.5,
                    invalidateOnRefresh: true,
                  }
                : {
                    id: 'kai-philosophy-read',
                    trigger: '.ph-manifesto',
                    start: 'top 82%',
                    end: 'bottom 42%',
                    scrub: 0.4,
                    invalidateOnRefresh: true,
                  },
            });
            const lit = select('.ph-lit');
            const span = philosophyHold ? 0.78 : 0.92;
            lit.forEach((word, index) =>
              reading.fromTo(
                word,
                { opacity: READ_FLOOR },
                { opacity: 1, duration: 0.06 },
                (index / lit.length) * (span - 0.06),
              ),
            );
            // The wrapper's peaks, drawn: the horizon first, then the peaks from the largest.
            const drawFrom = philosophyHold ? 0.3 : 0;
            select('.ph-horizon path').forEach((path, index) =>
              reading.fromTo(
                path,
                { strokeDasharray: 1000, strokeDashoffset: 1000 },
                { strokeDashoffset: 0, duration: index ? 0.32 : 0.5, ease: 'power1.inOut' },
                drawFrom + (index ? 0.18 + index * 0.06 : 0),
              ),
            );
            // Phase 4A, the cream threshold: as the reading ends, the daylight of the Geometry
            // chapter rises from the card's foot to the copper horizon, so the card hands over
            // on its own line instead of a hard edge arriving beneath it. Position-locked.
            if (philosophyHold) {
              presented('.ph-horizon');
              reading.fromTo(
                '.ph-horizon',
                { '--dawn': 0 },
                { '--dawn': 1, duration: 0.2, ease: 'power2.inOut' },
                0.8,
              );
            }
            // The card lets go: the statement drifts up a little as Geometry approaches.
            if (philosophyHold)
              reading.fromTo(
                '.ph-title',
                { y: 0 },
                { y: () => -Math.round(innerHeight * 0.04), duration: 0.16, ease: 'power1.in' },
                0.84,
              );
          }

          // ── 02 Geometry — precise, architectural ───────────────────────────────────
          // The bar opens from a ruled horizontal slit (a mould parting) on wide screens and
          // is ruled in from the left on phones. Never scaled on entrance: it stays sharp.
          sequence(
            'kai-geometry-image',
            '.geometry-image',
            [
              {
                selector: '.geometry-image',
                from: {
                  clipPath: mobile ? 'inset(0% 100% 0% 0%)' : 'inset(49.5% 0% 49.5% 0%)',
                },
                duration: mobile ? 0.9 : 1.15,
                ease: 'expo.inOut',
              },
            ],
            { atViewportEdge: true },
          );
          sequence('kai-geometry-title', '#geometry-title', [
            {
              selector: '#geometry-title',
              from: { clipPath: 'inset(-10% 100% -10% 0%)', x: mobile ? -8 : -18 },
              duration: 0.9,
              ease: 'power4.out',
            },
          ]);
          for (const [id, selector] of [
            ['geometry', '.geometry-copy p'],
            ['break', '.break-description'],
          ] as const)
            sequence(`kai-${id}-copy`, selector, [
              {
                selector,
                from: { y: mobile ? 8 : 14, opacity: 0.78 },
                duration: 0.65,
                at: 0.1,
              },
            ]);

          // ── 02 → 03 The signature sequence ──────────────────────────────────────
          const sequenceRoot = first('.break-sequence');
          const geometry = first('#geometry');
          const perfectBreak = first('#break');
          const breakFigure = first('.break-image');
          const breakPhoto = first('.break-image .tasting-photo');
          if (cinema && sequenceRoot && geometry && perfectBreak && breakFigure && breakPhoto) {
            root.dataset.cut = 'on';
            presented('.break-image', '.break-image .tasting-photo', '.geometry-caption');
            // Geometry sticks with its last row on screen; the CSS reads this offset.
            const hold = () =>
              geometry.style.setProperty(
                '--hold-top',
                `${Math.min(0, innerHeight - geometry.offsetHeight)}px`,
              );
            hold();
            const observer = new ResizeObserver(() => {
              hold();
            });
            observer.observe(geometry);
            ScrollTrigger.addEventListener('refreshInit', hold);
            // The sticky offset hides Geometry's flow position from fragment navigation: from
            // below, a #geometry link would otherwise land on the break. Send it to the chapter.
            const toGeometry = (event: MouseEvent) => {
              const link = (event.target as Element | null)?.closest?.('a[href="#geometry"]');
              if (!link || event.defaultPrevented || event.button !== 0) return;
              if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
              event.preventDefault();
              const top =
                sequenceRoot.getBoundingClientRect().top +
                scrollY -
                parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop || '0');
              if (location.hash !== '#geometry') history.pushState(null, '', '#geometry');
              scrollTo({ top, behavior: 'instant' });
            };
            document.addEventListener('click', toGeometry);
            cleanups.push(() => {
              observer.disconnect();
              ScrollTrigger.removeEventListener('refreshInit', hold);
              document.removeEventListener('click', toGeometry);
              geometry.style.removeProperty('--hold-top');
              delete breakPhoto.dataset.staging;
              for (const name of [
                '--settle-head',
                '--settle-side',
                '--settle-foot',
                '--settle-lift',
              ])
                perfectBreak.style.removeProperty(name);
              delete root.dataset.cut;
              delete root.dataset.philosophy;
              first('.cut-seam')?.style.removeProperty('opacity');
              gsap.set(
                select(
                  '.geometry-image img, .geometry-detail-frame, .geometry-detail-lens, .geometry-detail-lens img, .geometry-detail-split, .geometry-detail-caption, .geometry-copy, .detail-shade',
                ),
                { clearProps: 'all' },
              );
            });

            const padding = () =>
              parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
            // The runway is the held part of the passage; page CSS reserves the same 110vh
            // (V2.11, was 170vh: one light survey, not two, and no pause before the cut).
            const runway = () => innerHeight * CUT_RUNWAY;
            // r: the share of the sequence spent while the break is still below the screen.
            const r = runway() / (runway() + innerHeight - padding());
            // Nothing is written before the sequence is reached, so the once-only Geometry
            // entrance owns the bar's frame until then and reverts to a clean, unclipped frame.
            const cut = gsap.timeline({
              defaults: { ease: 'none', immediateRender: false },
              scrollTrigger: {
                id: 'kai-break-sequence',
                trigger: perfectBreak,
                start: () => `top ${Math.round(innerHeight + runway())}px`,
                // Lands where fragment navigation to #break leaves it, below the scroll padding.
                end: () => `top ${padding()}px`,
                scrub: true,
                invalidateOnRefresh: true,
              },
            });

            // KAI V2.11 "From sculpture to sensation", one continuous camera inside one hold:
            //   1 The survey: the cream room goes dark around the whole bar and a raking light
            //     crosses it on the facet diagonal; the architect's notes find the emboss.
            //   2 The approach: the camera moves towards the emboss and the macro photograph
            //     (KAI-IMG-07) opens around it, matched by the emboss's size and place, so the
            //     bar is never enlarged past 1.9x: the close view is a photograph.
            //   3 The detail: the macro becomes the whole screen (at most 0.96x its pixels at
            //     1440), a light runs along the engraving and two leaders name what it finds.
            //   4 The snap: a copper crack runs along a groove of the macro, the two halves part
            //     and lean away like the two pieces of a breaking bar, and the canonical break
            //     (KAI-IMG-06) is found in the gap, caramel first, settling back as it opens.
            // Photographs are only framed, cut and moved: never morphed, never doubled.
            const at = (share: number) => r * share;
            cut.fromTo(
              '.geometry-veil',
              // V2.11: the house lights go down around the bar; no curtain edge crosses the page.
              // V2.12: to the full espresso of the next chapter, so no second dark tone is
              // seen above it as it rises.
              { opacity: 0 },
              { opacity: 1, duration: at(0.1), ease: 'power2.in' },
              0,
            );
            cut.fromTo(
              '.geometry-lamp',
              { opacity: 0 },
              { opacity: 1, duration: at(0.04), ease: 'power1.out' },
              at(0.05),
            );
            cut.fromTo(
              '.geometry-ray',
              { opacity: 0 },
              { opacity: 1, duration: at(0.02) },
              at(0.07),
            );
            cut.fromTo(
              ['.geometry-lamp', '.geometry-ray'],
              { '--sweep': '-20%' },
              { '--sweep': '120%', duration: at(0.2), ease: 'power1.inOut' },
              at(0.06),
            );
            cut.to('.geometry-lamp', { opacity: 0, duration: at(0.03) }, at(0.26));
            cut.to('.geometry-ray', { opacity: 0, duration: at(0.015) }, at(0.27));
            cut.fromTo(
              '.geometry-annotation-panels',
              { opacity: 0, y: 14 },
              { opacity: 1, y: 0, duration: at(0.04), ease: 'power2.out' },
              at(0.12),
            );
            cut.fromTo(
              '.geometry-leader-dot',
              { opacity: 0, scale: 0 },
              { opacity: 1, scale: 1, duration: at(0.015), ease: 'back.out(3)' },
              at(0.15),
            );
            cut.fromTo(
              '.geometry-leader-line',
              { strokeDashoffset: 1000 },
              { strokeDashoffset: 0, duration: at(0.04), ease: 'power2.inOut' },
              at(0.16),
            );
            cut.fromTo(
              '.geometry-annotation-emboss',
              { opacity: 0, y: 14 },
              { opacity: 1, y: 0, duration: at(0.04), ease: 'power2.out' },
              at(0.19),
            );
            // The notes leave as the camera starts to move: they belonged to the whole bar.
            cut.to('.geometry-annotations', { opacity: 0, duration: at(0.03) }, at(0.28));
            cut.fromTo(
              '#geometry-title',
              { x: 0 },
              { x: () => -Math.round(innerWidth * 0.05), duration: at(0.45), ease: 'power2.in' },
              0,
            );
            cut.fromTo(
              '.geometry-caption',
              { color: '#613621' },
              { color: '#c67c48', duration: at(0.1) },
              at(0.04),
            );
            cut.fromTo(
              '.geometry-score',
              { scaleX: 0 },
              { scaleX: 1, duration: at(0.22), ease: 'power2.inOut' },
              at(0.05),
            );

            // 2 The approach. One number, z, drives both photographs; both scale about their
            // own emboss, which share a point on screen while the macro opens around it.
            const barImage = first('.geometry-image img');
            const detailFrame = first('.geometry-detail-frame');
            const lens = first('.geometry-detail-lens');
            const otherHalf = first('.geometry-detail-split');
            const EMBOSS = { x: 59.9, y: 41.7 }; // the bar's KAI in KAI-IMG-03 canonical, %
            const MACRO = { x: 67.1, y: 57.9 }; // the KAI in KAI-IMG-07, %
            const HANDOFF = 1.9; // the bar is never shown larger than this before the macro opens
            const SIZE = 109 / 415; // emboss width in the bar photograph / in the macro, px
            const approach = { z: 0 };
            const frameTheApproach = () => {
              if (!barImage || !detailFrame || !lens) return;
              const z = approach.z;
              if (z <= 0) {
                gsap.set(barImage, { clearProps: 'transform,opacity' });
                gsap.set(lens, { clearProps: 'all' });
                gsap.set(detailFrame, { clearProps: 'visibility' });
                detailFrame.style.maskImage = '';
                return;
              }
              // V2.12: while the macro is smaller than its frame its own edges are feathered,
              // so it is never seen as a card laid on the bar: focus arrives, no edge crosses.
              const feather = (on: boolean) => {
                lens.style.maskImage = on
                  ? 'linear-gradient(to right, transparent, #000 9%, #000 91%, transparent), linear-gradient(to bottom, transparent, #000 11%, #000 89%, transparent)'
                  : '';
                lens.style.maskComposite = on ? 'intersect' : '';
              };
              const split = 0.42;
              if (z < split) {
                gsap.set(barImage, {
                  scale: HANDOFF ** (z / split),
                  opacity: 1,
                  transformOrigin: `${EMBOSS.x}% ${EMBOSS.y}%`,
                });
                gsap.set(detailFrame, { visibility: 'hidden' });
                feather(false);
                return;
              }
              const q = (z - split) / (1 - split);
              const start = HANDOFF * SIZE;
              const macroScale = start * (1 / start) ** q;
              const settle = (macroScale - start) / (1 - start);
              gsap.set(barImage, {
                scale: HANDOFF * (3.2 / HANDOFF) ** q,
                opacity: q < 0.7 ? 1 : Math.max(0, 1 - (q - 0.7) / 0.3),
                transformOrigin: `${EMBOSS.x}% ${EMBOSS.y}%`,
              });
              // A soft-edged opening, like focus arriving, rather than a hard iris.
              gsap.set(detailFrame, { visibility: 'visible' });
              const reachPx = Math.hypot(detailFrame.offsetWidth, detailFrame.offsetHeight);
              const radius = (0.015 + 0.95 * q ** 1.5) * reachPx;
              detailFrame.style.maskImage =
                q >= 1
                  ? ''
                  : `radial-gradient(circle at ${EMBOSS.x}% ${EMBOSS.y}%, #000 ${radius.toFixed(1)}px, transparent ${(radius + 0.08 * reachPx).toFixed(1)}px)`;
              gsap.set(lens, {
                xPercent: (EMBOSS.x - MACRO.x) * (1 - settle),
                yPercent: (EMBOSS.y - MACRO.y) * (1 - settle),
                scale: macroScale,
                transformOrigin: `${MACRO.x}% ${MACRO.y}%`,
              });
              feather(q < 1);
              if (q >= 1) gsap.set(lens, { clearProps: 'transform' });
            };
            cut.fromTo(
              approach,
              { z: 0 },
              { z: 1, duration: at(0.22), ease: 'power1.inOut', onUpdate: frameTheApproach },
              at(0.28),
            );

            // 3 The detail fills the screen. The frame's untransformed box is read back from its
            // current transform, so the expansion is exact at any scroll speed.
            const expansion = { e: 0 };
            const frameTheExpansion = () => {
              if (!detailFrame) return;
              const e = expansion.e;
              if (e <= 0) {
                gsap.set(detailFrame, { clearProps: 'transform' });
                return;
              }
              const box = detailFrame.getBoundingClientRect();
              const x = Number(gsap.getProperty(detailFrame, 'x')) || 0;
              const y = Number(gsap.getProperty(detailFrame, 'y')) || 0;
              const scale = Number(gsap.getProperty(detailFrame, 'scale')) || 1;
              const width = box.width / scale;
              const height = box.height / scale;
              const left = box.left - x;
              const top = box.top - y;
              const cover = Math.max(innerWidth / width, innerHeight / height);
              gsap.set(detailFrame, {
                x: ((innerWidth - width * cover) / 2 - left) * e,
                y: ((innerHeight - height * cover) / 2 - top) * e,
                scale: 1 + (cover - 1) * e,
                transformOrigin: '0 0',
              });
              // V2.12: each note stands at the foot of its own leader, just past the line, so
              // a leader never crosses the words and every word names what is above it.
              const caption = first('.geometry-detail-caption');
              if (caption) {
                const shown = detailFrame.getBoundingClientRect();
                const foot = (x: number) => shown.left + (shown.width * x) / 1672;
                caption.style.setProperty('--lines-x', `${foot(330).toFixed(1)}px`);
                caption.style.setProperty('--emboss-x', `${foot(1122).toFixed(1)}px`);
              }
            };
            cut.fromTo(
              expansion,
              { e: 0 },
              { e: 1, duration: at(0.09), ease: 'power2.inOut', onUpdate: frameTheExpansion },
              at(0.5),
            );
            cut.fromTo(
              '.detail-shade',
              { opacity: 0 },
              { opacity: 1, duration: at(0.07) },
              at(0.52),
            );
            cut.fromTo(
              '.geometry-detail-lens img',
              { scale: 1 },
              { scale: 1.035, duration: at(0.22), transformOrigin: '66% 58%' },
              at(0.5),
            );
            cut.fromTo(
              '.detail-lamp',
              // V2.12: a lighter lamp; the engraving stays readable in the dark band.
              { opacity: 0 },
              { opacity: 0.55, duration: at(0.03) },
              at(0.55),
            );
            cut.fromTo('.detail-ray', { opacity: 0 }, { opacity: 1, duration: at(0.02) }, at(0.56));
            cut.fromTo(
              ['.detail-lamp', '.detail-ray'],
              { '--sweep': '-20%' },
              { '--sweep': '120%', duration: at(0.12), ease: 'power1.inOut' },
              at(0.55),
            );
            cut.to(['.detail-lamp', '.detail-ray'], { opacity: 0, duration: at(0.03) }, at(0.66));
            cut.fromTo(
              '.geometry-copy',
              { opacity: 1 },
              { opacity: 0, duration: at(0.03) },
              at(0.5),
            );
            cut.fromTo(
              '.geometry-detail-caption',
              { opacity: 0 },
              { opacity: 1, duration: at(0.04) },
              at(0.55),
            );
            cut.fromTo(
              '.detail-leaders',
              { opacity: 0 },
              { opacity: 1, duration: at(0.01) },
              at(0.57),
            );
            cut.fromTo(
              '.detail-leader',
              { strokeDashoffset: 1000 },
              { strokeDashoffset: 0, duration: at(0.04), ease: 'power2.inOut', stagger: at(0.025) },
              at(0.57),
            );
            cut.fromTo(
              '.detail-leader-dot',
              { opacity: 0 },
              { opacity: 1, duration: at(0.02), stagger: at(0.025) },
              at(0.6),
            );
            cut.to('.detail-leaders', { opacity: 0, duration: at(0.02) }, at(0.645));
            cut.to(
              ['.geometry-detail-caption', '.detail-shade'],
              { opacity: 0, duration: at(0.02) },
              at(0.645),
            );

            // 4 The snap. A line along a groove of the macro, left of the emboss so the letters
            // stay whole, at the slope of the caramel seam in the broken bar beneath it.
            const cutIn = r * 0.66;
            // The halves part through the end of the hold and into the first rise of the chapter,
            // so the parting itself is the held moment, not a still frame after it.
            const snapEnd = r + (1 - r) * 0.28;
            const snap = { c: 0 };
            const SNAP = { x: 0.4, y: 0.55, angle: 43, crack: 0.14 };
            type Point = { x: number; y: number };
            // The gap between the two parted halves, on screen, or null before the crack opens.
            let gap: Point[] | null = null;
            // What each parted half still covers on screen: the broken bar shows everywhere else.
            let pieces: Point[][] = [];
            let crack: [Point, Point] | null = null;
            // The broken bar arrives a little close and settles back as the gap opens (depth).
            let depth = 1;
            // V2.16: where the snap last was, so the crack is heard once as it opens going
            // down (only if the visitor has turned sound on; see SoundControl).
            let heard = 0;
            const frameTheSnap = () => {
              if (!detailFrame || !lens || !otherHalf) return;
              const c = snap.c;
              if (c >= SNAP.crack && heard < SNAP.crack) cue('snap');
              heard = c;
              if (c <= 0) {
                gsap.set(otherHalf, { clearProps: 'all' });
                gsap.set(lens, { clearProps: 'clipPath,x,y,rotation,scale,transformOrigin' });
                lens.style.removeProperty('--half-shade');
                gap = null;
                pieces = [];
                crack = null;
                depth = 1;
                return;
              }
              if (c >= 1) {
                // Both halves have left the screen: nothing of the macro stays behind.
                gsap.set(otherHalf, { clearProps: 'all' });
                gsap.set(lens, { clearProps: 'clipPath,x,y,rotation,scale,transformOrigin' });
                lens.style.removeProperty('--half-shade');
                gap = [];
                pieces = [];
                crack = null;
                depth = 1;
                return;
              }
              const box = detailFrame.getBoundingClientRect();
              const width = detailFrame.offsetWidth;
              const height = detailFrame.offsetHeight;
              const unit = box.width / width;
              const angle = (SNAP.angle * Math.PI) / 180;
              const u = { x: Math.cos(angle), y: Math.sin(angle) };
              const n = { x: u.y, y: -u.x };
              const P = { x: width * SNAP.x, y: height * SNAP.y };
              const far = 4 * Math.hypot(width, height);
              const toScreen = (p: Point): Point => ({
                x: box.left + p.x * unit,
                y: box.top + p.y * unit,
              });
              const along = (k: number): Point => ({
                x: P.x + u.x * far * k,
                y: P.y + u.y * far * k,
              });
              if (c < SNAP.crack) {
                // The crack runs out from the groove both ways before anything moves.
                const k = gsap.parseEase('power2.out')(c / SNAP.crack);
                crack = [toScreen(along(-k * 0.3)), toScreen(along(k * 0.3))];
                gap = [];
                depth = 1.06;
                gsap.set(otherHalf, { clearProps: 'all' });
                gsap.set(lens, { clearProps: 'clipPath,x,y,rotation,scale,transformOrigin' });
                lens.style.removeProperty('--half-shade');
                return;
              }
              crack = null;
              // The halves part steadily, leaning away from each other like two broken pieces.
              const o = gsap.parseEase('power1.inOut')((c - SNAP.crack) / (1 - SNAP.crack));
              // Far enough that both halves have left the screen when the snap is complete.
              const corners: Point[] = [
                { x: 0, y: 0 },
                { x: width, y: 0 },
                { x: width, y: height },
                { x: 0, y: height },
              ];
              const reach = Math.max(
                ...corners.map((p) => Math.abs((p.x - P.x) * n.x + (p.y - P.y) * n.y)),
              );
              // Slow at first, so the caramel is found in a narrow gap before the halves leave.
              const d = o ** 1.6 * reach * 1.1;
              // V2.12: caramel first. The half that covers the caramel (the far side of the
              // groove) leaves faster, so the gap opens over the filling before the other half
              // has moved far; both have still left the screen when the snap is complete.
              const dist = (sign: number) => d * (sign > 0 ? 1.5 : 1);
              const turn = 3.2 * o;
              const grow = 1 + 0.05 * o;
              // V2.12: one continuous pull-back, 1.06 → 1.03 here, → 1 through the held shot.
              depth = 1.06 - 0.03 * gsap.parseEase('power2.out')(o);
              const half = (sign: number) => {
                const side = (p: Point, k: number): Point => ({
                  x: p.x + n.x * far * k * sign,
                  y: p.y + n.y * far * k * sign,
                });
                const a = along(-1);
                const b = along(1);
                const poly = [a, b, side(b, 1), side(a, 1)]
                  .map((p) => `${p.x.toFixed(1)}px ${p.y.toFixed(1)}px`)
                  .join(', ');
                return {
                  clipPath: `polygon(${poly})`,
                  x: n.x * dist(sign) * sign,
                  y: n.y * dist(sign) * sign,
                  rotation: turn * sign,
                  scale: grow,
                  transformOrigin: `${P.x.toFixed(1)}px ${P.y.toFixed(1)}px`,
                };
              };
              gsap.set(otherHalf, { display: 'block', ...half(1) });
              gsap.set(lens, half(-1));
              // V2.12: each half falls into shadow as it leaves the light of the break, from its
              // far side in towards the broken edge; the edges of the photograph, which a moving
              // half would otherwise show, go dark first. Light is only taken away.
              const fall = (node: HTMLElement, sign: number) => {
                const vx = n.x * sign;
                const vy = n.y * sign;
                const theta = Math.atan2(vx, -vy);
                const L = Math.abs(width * Math.sin(theta)) + Math.abs(height * Math.cos(theta));
                const edge = (P.x - width / 2) * vx + (P.y - height / 2) * vy + L / 2;
                const from = edge + L * Math.max(0, 0.3 - 0.34 * o);
                const to = from + L * 0.24;
                const dark = (0.94 * Math.min(1, o * 1.6)).toFixed(3);
                node.style.setProperty(
                  '--half-shade',
                  `linear-gradient(${((theta * 180) / Math.PI).toFixed(2)}deg, rgb(12 6 4 / 0) ${from.toFixed(1)}px, rgb(12 6 4 / ${dark}) ${to.toFixed(1)}px)`,
                );
              };
              fall(lens, -1);
              fall(otherHalf, 1);
              // Where each half's edge now lies: scale and turn about P, then move.
              const moved = (p: Point, sign: number): Point => {
                const t = (turn * sign * Math.PI) / 180;
                const dx = (p.x - P.x) * grow;
                const dy = (p.y - P.y) * grow;
                return toScreen({
                  x: P.x + dx * Math.cos(t) - dy * Math.sin(t) + n.x * dist(sign) * sign,
                  y: P.y + dx * Math.sin(t) + dy * Math.cos(t) + n.y * dist(sign) * sign,
                });
              };
              gap = [
                moved(along(-1), -1),
                moved(along(1), -1),
                moved(along(1), 1),
                moved(along(-1), 1),
              ];
              // Each half is the photograph's box cut by the line, then moved with its half.
              const sideOf = (p: Point) => (p.x - P.x) * n.x + (p.y - P.y) * n.y;
              const cutBox = (sign: number) => {
                const out: Point[] = [];
                corners.forEach((p, i) => {
                  const q = corners[(i + 1) % 4]!;
                  const sp = sideOf(p) * sign;
                  const sq = sideOf(q) * sign;
                  if (sp >= 0) out.push(p);
                  if (sp * sq < 0) {
                    const t = sp / (sp - sq);
                    out.push({ x: p.x + (q.x - p.x) * t, y: p.y + (q.y - p.y) * t });
                  }
                });
                return out.map((p) => moved(p, sign));
              };
              pieces = [cutBox(-1), cutBox(1)];
            };
            cut.fromTo(
              snap,
              { c: 0 },
              { c: 1, duration: snapEnd - cutIn, ease: 'none', onUpdate: frameTheSnap },
              cutIn,
            );
            // Once the gap has opened past the screen, the held chapter leaves, so the settle
            // reveals only the dark room and the chapter rising into it.
            cut.fromTo(
              ['.geometry-image', '.geometry-detail-frame'],
              { opacity: 1 },
              { opacity: 0, duration: 0.005 },
              snapEnd - 0.005,
            );
            // V2.12: the broken bar is held as the whole screen, caramel at its heart, while the
            // chapter rises unseen beneath it; only when the chapter is nearly in place does the
            // camera pull back into the plate, so the words come up around a photograph that is
            // already composed and no empty, dark frame is ever passed through (V2.11 settled
            // from 0.3 to 0.9 of the rise, while the plate was still below the screen).
            const settleFrom = r + (1 - r) * 0.74;
            const settleTo = r + (1 - r) * 0.985;
            const held = gsap.parseEase('sine.inOut');
            const tilt = gsap.parseEase('power3.out');
            const settle = gsap.parseEase('power2.inOut');
            const breakMark = first('#break .break-mark');
            const sideNotes = first('#break .sensory-notes');
            const footCaption = first('#break .tasting-caption');
            const place = (progress: number) => {
              const slot = breakFigure.getBoundingClientRect();
              const width = slot.width;
              if (!width) return;
              const ratio = 941 / 1672;
              if (progress >= snapEnd)
                depth =
                  1.03 -
                  0.03 *
                    held(Math.min(1, (progress - snapEnd) / Math.max(1e-6, settleFrom - snapEnd)));
              // V2.11: the stage covers the screen, as the macro did, so the cut is matched.
              let stageW = Math.max(innerWidth, innerHeight / ratio) * depth;
              let stageH = stageW * ratio;
              const t = Math.min(1, Math.max(0, (progress - settleFrom) / (settleTo - settleFrom)));
              // V2.12: the camera tilts before it pulls back: the shot drops to the plate's line
              // first, uncovering the heading above it, then narrows into the plate, uncovering
              // the notes beside it. The two moves overlap, so it reads as one camera move.
              const s = settle(Math.min(1, Math.max(0, (t - 0.3) / 0.7)));
              const sy = tilt(Math.min(1, t / 0.5));
              const words = ['--settle-head', '--settle-side', '--settle-foot', '--settle-lift'];
              if (t === 1) {
                gsap.set(breakPhoto, { clearProps: 'transform' });
                for (const name of words) perfectBreak.style.removeProperty(name);
                return;
              }
              const x = (innerWidth - stageW) / 2 + (slot.left - (innerWidth - stageW) / 2) * s;
              const y = (innerHeight - stageH) / 2 + (slot.top - (innerHeight - stageH) / 2) * sy;
              stageW = stageW + (width - stageW) * s;
              stageH = stageW * ratio;
              gsap.set(breakPhoto, {
                x: x - slot.left,
                y: y - slot.top,
                scale: stageW / width,
                transformOrigin: '0 0',
              });
              // The chapter's words come up as the settling photograph clears them, each group
              // on its own side, so no word is ever seen beneath or across the photograph.
              const clear = (gapPx: number) => Math.min(1, Math.max(0, (gapPx - 6) / 70));
              // V2.12: the heading rides on the photograph's top edge, keeping its own distance
              // above the plate (--settle-lift), so as the shot drops it is uncovered with it,
              // as a camera tilting up finds the title over its subject: it is never beneath the
              // photograph and never waits on an empty frame (V2.11 held it until the plate was
              // almost home, over a dark screen). It comes up once wholly on screen.
              const span = breakFigure.offsetTop - (breakMark?.offsetTop ?? breakFigure.offsetTop);
              perfectBreak.style.setProperty('--settle-lift', `${(y - slot.top).toFixed(1)}px`);
              perfectBreak.style.setProperty(
                words[0]!,
                Math.min(1, Math.max(0, (y - span) / 56)).toFixed(3),
              );
              const side = sideNotes?.getBoundingClientRect().left ?? innerWidth;
              const foot = footCaption?.getBoundingClientRect().top ?? innerHeight;
              perfectBreak.style.setProperty(words[1]!, clear(side - (x + stageW)).toFixed(3));
              perfectBreak.style.setProperty(words[2]!, clear(foot - (y + stageH)).toFixed(3));
            };
            // The seam: a copper crack along the groove, then the two edges of the gap.
            const seam = first('.cut-seam');
            const near = seam
              ? Array.from(seam.querySelectorAll('.cut-seam-glow, .cut-seam-line'))
              : [];
            const farLines = seam
              ? Array.from(seam.querySelectorAll('.cut-seam-far-glow, .cut-seam-far'))
              : [];
            const line = (nodes: Element[], a: Point, b: Point) => {
              for (const node of nodes) {
                node.setAttribute('x1', a.x.toFixed(1));
                node.setAttribute('y1', a.y.toFixed(1));
                node.setAttribute('x2', b.x.toFixed(1));
                node.setAttribute('y2', b.y.toFixed(1));
              }
            };
            const drawSeam = () => {
              if (!seam) return;
              if (crack) {
                line(near, crack[0], crack[1]);
                line(farLines, crack[0], crack[1]);
                seam.style.opacity = '1';
                return;
              }
              if (!gap?.length) {
                seam.style.opacity = '0';
                return;
              }
              line(near, gap[0]!, gap[1]!);
              line(farLines, gap[3]!, gap[2]!);
              // The edges fade as the gap passes the edges of the screen.
              const open = Math.min(1, Math.max(0, (snap.c - SNAP.crack) / (1 - SNAP.crack)));
              seam.style.opacity = String(Math.max(0, 1 - open / 0.55));
            };
            const clipStage = () => {
              if (!gap) {
                gsap.set(breakPhoto, { clipPath: 'polygon(0% 0%, 0% 0%, 0% 0%, 0% 0%)' });
                return;
              }
              if (snap.c >= 1) {
                gsap.set(breakPhoto, { clearProps: 'clipPath' });
                return;
              }
              const box = breakPhoto.getBoundingClientRect();
              if (!box.width || !gap.length) {
                gsap.set(breakPhoto, { clipPath: 'polygon(0% 0%, 0% 0%, 0% 0%, 0% 0%)' });
                return;
              }
              // The whole stage, with a hole where each half still lies (even-odd).
              const w = breakPhoto.offsetWidth;
              const h = breakPhoto.offsetHeight;
              const k = w / box.width;
              const ring = (points: Point[]) =>
                'M' +
                points
                  .map(
                    (p) =>
                      `${((p.x - box.left) * k).toFixed(1)} ${((p.y - box.top) * k).toFixed(1)}`,
                  )
                  .join(' L') +
                ' Z';
              const holes = pieces
                .filter((piece) => piece.length > 2)
                .map(ring)
                .join(' ');
              breakPhoto.style.clipPath = `path(evenodd, "M0 0 H${w} V${h} H0 Z ${holes}")`;
            };
            cut.eventCallback('onUpdate', () => {
              const progress = cut.progress();
              // Before the cut the broken bar waits in its plate, below the screen, unclipped;
              // a jump back from below (navigation, a fast reverse) always lands here.
              if (progress <= cutIn) {
                gsap.set(breakPhoto, { clearProps: 'transform,clipPath' });
                for (const name of [
                  '--settle-head',
                  '--settle-side',
                  '--settle-foot',
                  '--settle-lift',
                ])
                  perfectBreak.style.removeProperty(name);
                delete breakPhoto.dataset.staging;
                if (seam) seam.style.opacity = '0';
                if (progress === 0) {
                  gsap.set('.geometry-image', { clearProps: 'clipPath' });
                  gsap.set('.geometry-veil', { clearProps: 'opacity,clipPath' });
                  gsap.set(
                    [
                      '.geometry-lamp',
                      '.geometry-ray',
                      '.geometry-annotations',
                      '.geometry-annotation',
                      '.geometry-leader-dot',
                      '.geometry-leader-line',
                      '.geometry-image img',
                      '.geometry-detail-frame',
                      '.geometry-detail-lens',
                      '.geometry-detail-lens img',
                      '.geometry-detail-split',
                      '.geometry-detail-caption',
                      '.geometry-copy',
                      '.detail-shade',
                      '.detail-lamp',
                      '.detail-ray',
                      '.detail-leaders',
                      '.detail-leader',
                      '.detail-leader-dot',
                    ],
                    { clearProps: 'all' },
                  );
                  if (detailFrame) detailFrame.style.maskImage = '';
                }
                return;
              }
              place(progress);
              clipStage();
              drawSeam();
              // At rest the photograph carries no clipping edge for the Tasting Ritual.
              if (progress === 1) gsap.set(breakPhoto, { clearProps: 'clipPath' });
              // The tasting marks belong to the plate, not to the stage.
              if (progress < 1) breakPhoto.dataset.staging = '';
              else delete breakPhoto.dataset.staging;
            });
            cut.fromTo(
              '#break-title span',
              { x: () => Math.round(innerWidth * 0.06) },
              { x: 0, duration: 1 - settleFrom, ease: 'power4.in' },
              settleFrom,
            );
          } else {
            // Everywhere else the cut is one diagonal wipe of the broken bar, once, on the same
            // facet diagonal, with the score line drawn as "Before the break." arrives.
            sequence('kai-geometry-line', '.geometry-caption', [
              {
                selector: '.geometry-caption',
                from: { x: mobile ? 12 : 24, opacity: 0.78 },
                duration: 0.7,
                at: 0.05,
              },
            ]);
            // V2.9 Phones and screens without the held sequence: the same raking light crosses
            // the bar once, on native scroll, about a second and a half, and leaves no trace.
            for (const figure of select('.geometry-image')) {
              const lamp = figure.querySelector<HTMLElement>('.geometry-lamp');
              const ray = figure.querySelector<HTMLElement>('.geometry-ray');
              if (!lamp || !ray) continue;
              const survey = gsap.timeline({
                paused: true,
                defaults: { ease: 'none' },
                onComplete: () => {
                  gsap.set([lamp, ray], { clearProps: 'all' });
                },
              });
              survey
                .fromTo(lamp, { opacity: 0 }, { opacity: 0.85, duration: 0.3 }, 0)
                .fromTo(ray, { opacity: 0 }, { opacity: 1, duration: 0.2 }, 0.15)
                .fromTo(
                  [lamp, ray],
                  { '--sweep': '-20%' },
                  { '--sweep': '120%', duration: 1.5, ease: 'power1.inOut' },
                  0.1,
                )
                .to([lamp, ray], { opacity: 0, duration: 0.35 }, 1.35);
              ScrollTrigger.create({
                id: 'kai-geometry-survey',
                trigger: figure,
                start: 'top 55%',
                once: true,
                onEnter: () => {
                  // A deep link past the bar never plays it.
                  if (figure.getBoundingClientRect().bottom > 0) survey.play(0);
                },
              });
              cleanups.push(() => {
                survey.kill();
                gsap.set([lamp, ray], { clearProps: 'all' });
              });
            }
            // V2.10 The art of detail, on native scroll: the macro opens around the emboss and
            // the camera settles back onto it; its notes follow. Once, then the static shot.
            sequence(
              'kai-geometry-detail',
              '.geometry-detail-frame',
              [
                {
                  selector: '.geometry-detail-frame',
                  from: { clipPath: 'ellipse(9% 7% at 66% 58%)' },
                  duration: mobile ? 1.1 : 1.3,
                  ease: 'power3.inOut',
                },
                {
                  selector: '.geometry-detail-lens img',
                  from: { scale: 1.14 },
                  duration: mobile ? 1.4 : 1.6,
                  ease: 'power2.out',
                },
              ],
              { atViewportEdge: true },
            );
            sequence('kai-geometry-detail-notes', '.geometry-detail-caption', [
              {
                selector: '.geometry-detail-caption > span',
                from: { y: mobile ? 8 : 14, opacity: 0.78 },
                duration: 0.65,
                stagger: 0.1,
              },
            ]);
            for (const node of select('.geometry-score')) {
              const draw = gsap.fromTo(
                node,
                { scaleX: 0 },
                { scaleX: 1, duration: 0.9, ease: 'power2.inOut', paused: true },
              );
              ScrollTrigger.create({
                id: 'kai-geometry-score',
                trigger: node,
                start: 'top 85%',
                once: true,
                onEnter: () => {
                  if (node.getBoundingClientRect().bottom > 0) draw.play(0);
                  else draw.progress(1);
                },
              });
            }
            sequence(
              'kai-break-image',
              '.break-image',
              [
                {
                  selector: '.break-image .tasting-photo',
                  from: { clipPath: 'polygon(124% 0%, 124% 0%, 124% 100%, 100% 100%)' },
                  duration: mobile ? 0.9 : 1,
                  ease: 'power3.inOut',
                },
                {
                  selector: '.break-image',
                  from: { y: mobile ? 4 : 8 },
                  duration: mobile ? 0.6 : 0.7,
                },
              ],
              { atViewportEdge: true },
            );
          }

          // ── 03 The Tasting Ritual ──────────────────────────────────────────────────
          sequence('kai-break-title', '.break-copy h2', [
            {
              selector: '.break-copy h2',
              from: { clipPath: 'inset(100% 0% -10% 0%)', y: mobile ? 10 : 22 },
              duration: 0.85,
            },
          ]);
          sequence('kai-sensory-intro', '.sensory-intro', [
            {
              selector: '.sensory-intro',
              from: { y: mobile ? 5 : 8, opacity: 0.85 },
              duration: 0.55,
              at: 0.08,
            },
          ]);
          sequence(
            'kai-sensory-note',
            '.sensory-note',
            [
              {
                selector: '.sensory-note',
                from: { y: mobile ? 10 : 18, opacity: mobile ? 0.82 : 0.78 },
                duration: mobile ? 0.55 : 0.6,
              },
            ],
            { offset: mobile ? 0.07 : 0.1 },
          );

          // ── The art of contrast — one photograph, three opposites ─────────────────────
          // Wide screens with motion: the scene holds (CSS sticky) while a camera travels
          // through it. The photograph's cover box is the camera, so each element is aimed at
          // by its own point in the photograph: the camera pushes in (never past 1.22, which
          // the 1672-pixel source carries), a lamp leaves only that element lit, and its words
          // are set on the far side of the screen. Then the camera pulls back to the whole and
          // the three words return as one row. Phones: each element opens in its own frame.
          const contrast = first('.contrast');
          const contrastCamera = first('.contrast-camera');
          if (contrast && contrastCamera && cinema) {
            root.dataset.contrast = 'hold';
            cleanups.push(() => {
              delete root.dataset.contrast;
            });
            presented(
              '.contrast-camera',
              '.contrast-lamp',
              '.contrast-head',
              '.contrast-element',
              '.contrast-harmony',
            );
            // KAI V2.11: one continuous camera move, not three slides. Points of the photograph
            // (%), and where on screen the camera puts them (%). The camera dwells a little at
            // each element and glides between them; the key light travels with it.
            const shots = [
              { fx: 21, fy: 56, sx: 36, sy: 50, scale: 1.2 },
              { fx: 56, fy: 47, sx: 50, sy: 46, scale: 1.16 },
              { fx: 83, fy: 58, sx: 64, sy: 54, scale: 1.2 },
            ];
            const clampTo = (value: number, low: number, high: number) =>
              Math.min(high, Math.max(low, value));
            // The camera's pose: a scale about the camera's top-left corner and a shift, kept so
            // the photograph always covers the screen.
            const aim = (fx: number, fy: number, sx: number, sy: number, scale: number) => {
              const w = contrastCamera.offsetWidth;
              const h = contrastCamera.offsetHeight;
              const left = (innerWidth - w) / 2;
              const top = (innerHeight - h) / 2;
              const x = (sx / 100) * innerWidth - left - (fx / 100) * w * scale;
              const y = (sy / 100) * innerHeight - top - (fy / 100) * h * scale;
              return {
                x: clampTo(x, innerWidth - left - w * scale, -left),
                y: clampTo(y, innerHeight - top - h * scale, -top),
                scale,
              };
            };
            const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
            // t runs 0 → 2 across the three elements; back mixes towards the whole (1).
            const camera = { t: 0, back: 1, light: 0 };
            const lamp = first('.contrast-lamp');
            const frameTheTrack = () => {
              const i = Math.min(1, Math.floor(camera.t));
              const f = camera.t - i;
              // A dwell at each element: the move eases out of one and into the next.
              const k = f - Math.sin(2 * Math.PI * f) / (2 * Math.PI);
              const a = shots[i]!;
              const b = shots[i + 1]!;
              const sx = lerp(a.sx, b.sx, k);
              const sy = lerp(a.sy, b.sy, k);
              const pose = aim(
                lerp(a.fx, b.fx, k),
                lerp(a.fy, b.fy, k),
                sx,
                sy,
                lerp(a.scale, b.scale, k),
              );
              const back = gsap.parseEase('power2.inOut')(camera.back);
              gsap.set(contrastCamera, {
                x: pose.x * (1 - back),
                y: pose.y * (1 - back),
                scale: lerp(pose.scale, 1, back),
                transformOrigin: '0 0',
              });
              if (lamp) {
                lamp.style.setProperty('--lx', `${sx.toFixed(2)}%`);
                lamp.style.setProperty('--ly', `${sy.toFixed(2)}%`);
                lamp.style.setProperty('--lr', `${lerp(14, 40, back).toFixed(2)}vmax`);
                lamp.style.opacity = (camera.light * (1 - back * 0.6)).toFixed(3);
              }
            };
            cleanups.push(() => {
              gsap.set(contrastCamera, { clearProps: 'all' });
              if (lamp) lamp.removeAttribute('style');
            });
            const travel = gsap.timeline({
              defaults: { ease: 'none', immediateRender: false },
              scrollTrigger: {
                id: 'kai-contrast-travel',
                trigger: contrast,
                start: 'top top',
                end: 'bottom bottom',
                scrub: 0.6,
                invalidateOnRefresh: true,
              },
              onUpdate: frameTheTrack,
            });
            // The establishing frame is the whole scene under the title; the camera pushes in
            // onto the shell as the title lifts away, travels, and pulls back to the whole.
            travel
              .to(
                '.contrast-head',
                { y: () => -Math.round(innerHeight * 0.06), opacity: 0, duration: 0.08 },
                0.05,
              )
              .fromTo(camera, { back: 1 }, { back: 0, duration: 0.15 }, 0.04)
              .fromTo(camera, { light: 0 }, { light: 0.62, duration: 0.15 }, 0.04)
              .fromTo(camera, { t: 0 }, { t: 2, duration: 0.6 }, 0.17)
              .to(camera, { back: 1, duration: 0.13 }, 0.8)
              .to(camera, { light: 0, duration: 0.12 }, 0.81);
            // The words answer the focus from the far side and slide with the camera's travel.
            // Each element's words hold while the camera is on it and hand over to the next.
            const windows = [
              [0.12, 0.3],
              [0.33, 0.6],
              [0.63, 0.8],
            ];
            select('.contrast-element').forEach((words, index) => {
              const [enter, leave] = windows[index]!;
              travel
                .fromTo(
                  words,
                  { opacity: 0, x: 36 },
                  { opacity: 1, x: 0, duration: 0.04, ease: 'power2.out' },
                  enter!,
                )
                .to(words, { opacity: 0, x: -36, duration: 0.04, ease: 'power1.in' }, leave!);
            });
            travel
              .fromTo(
                '.contrast-harmony',
                { opacity: 0, y: 24 },
                { opacity: 1, y: 0, duration: 0.07, ease: 'power2.out' },
                0.86,
              )
              .to({}, { duration: 0.04 }, 0.96);
            frameTheTrack();
          } else if (contrast) {
            sequence('kai-contrast-title', '.contrast-head h2', [
              {
                selector: '.contrast-head .ct-line',
                from: { clipPath: 'inset(100% 0% -12% 0%)', y: mobile ? 12 : 24 },
                duration: 0.9,
                stagger: 0.14,
              },
            ]);
            sequence('kai-contrast-intro', '.contrast-intro', [
              {
                selector: '.contrast-intro',
                from: { y: mobile ? 8 : 14, opacity: 0.78 },
                duration: 0.65,
                at: 0.2,
              },
            ]);
            sequence(
              'kai-contrast-words',
              '.contrast-element',
              [
                {
                  selector: '.contrast-element',
                  from: { y: mobile ? 10 : 18, opacity: 0.78 },
                  duration: 0.7,
                },
              ],
              { offset: mobile ? 0 : 0.12 },
            );
            sequence(
              'kai-contrast-shot',
              '.contrast-shot',
              [
                {
                  selector: '.contrast-shot',
                  from: { clipPath: mobile ? 'inset(0% 0% 0% 100%)' : 'inset(0% 30% 0% 30%)' },
                  duration: mobile ? 1 : 1.3,
                  ease: mobile ? 'expo.inOut' : 'power3.inOut',
                },
              ],
              { atViewportEdge: true },
            );
            // V2.11 phones: one frame of the whole scene pans from the shell to the almonds as
            // it crosses the screen (position-locked, native scroll, no hold); the ruler's mark
            // follows. At rest the frame is centred with all three elements in view.
            const ruler = first('.contrast-ruler');
            if (mobile && ruler) {
              presented('.contrast-camera');
              gsap
                .timeline({
                  defaults: { ease: 'none' },
                  scrollTrigger: {
                    id: 'kai-contrast-pan',
                    trigger: '.contrast-shot',
                    start: 'top 80%',
                    end: 'bottom 20%',
                    scrub: 0.5,
                    invalidateOnRefresh: true,
                  },
                })
                .fromTo(
                  contrastCamera,
                  { xPercent: 12.5 },
                  { xPercent: -12.5, duration: 1, ease: 'sine.inOut' },
                  0,
                )
                .fromTo(
                  ruler,
                  { '--mark': '8%' },
                  { '--mark': '92%', duration: 1, ease: 'sine.inOut' },
                  0,
                );
              cleanups.push(() => {
                gsap.set([contrastCamera, ruler], { clearProps: 'all' });
              });
            } else {
              sequence(
                'kai-contrast-camera',
                '.contrast-camera',
                [
                  {
                    selector: '.contrast-camera',
                    from: { scale: 1.08 },
                    duration: 1.6,
                    ease: 'power2.out',
                  },
                ],
                { atViewportEdge: true },
              );
            }
            sequence('kai-contrast-harmony', '.contrast-harmony', [
              {
                selector: '.contrast-harmony > span',
                from: { y: mobile ? 8 : 14, opacity: 0.7 },
                duration: 0.7,
                stagger: 0.12,
              },
            ]);
          }

          // ── 04 Liquid — fluid, atmospheric ─────────────────────────────────────────
          // Geometry is cut with straight edges; the liquid opens from a soft ellipse on the
          // crest of the wave and the camera follows the wave up and to the right. The scrub
          // lags the scroll, so the frame keeps moving a moment after the visitor stops. The
          // photograph is only framed and moved, never warped.
          const liquid = first('.liquid');
          if (liquid && wide) {
            presented('.liquid-image', '.liquid-copy h2', '.liquid-copy p');
            gsap
              .timeline({
                defaults: { ease: 'none' },
                scrollTrigger: {
                  id: 'kai-flow-open',
                  trigger: liquid,
                  start: 'top bottom',
                  end: 'top 12%',
                  scrub: 1.4,
                  invalidateOnRefresh: true,
                },
                onUpdate() {
                  if (this.progress() === 1) gsap.set('.liquid-image', { clearProps: 'clipPath' });
                },
              })
              .fromTo(
                '.liquid-image',
                { clipPath: 'ellipse(24% 18% at 64% 54%)' },
                { clipPath: 'ellipse(100% 100% at 50% 50%)', duration: 1, ease: 'sine.inOut' },
                0,
              )
              .fromTo(
                '.liquid-copy h2',
                {
                  y: () => -Math.round(innerHeight * 0.06),
                  x: () => -Math.round(innerWidth * 0.03),
                },
                { y: 0, x: 0, duration: 1, ease: 'sine.out' },
                0,
              )
              .fromTo(
                '.liquid-copy p',
                { y: () => Math.round(innerHeight * 0.1) },
                { y: 0, duration: 0.8, ease: 'sine.out' },
                0.2,
              );
          } else if (liquid) {
            sequence(
              'kai-flow-image',
              '.liquid-image',
              [
                {
                  selector: '.liquid-image',
                  from: { clipPath: 'ellipse(36% 22% at 60% 50%)' },
                  duration: 1.4,
                  ease: 'sine.inOut',
                },
              ],
              { atViewportEdge: true },
            );
            sequence('kai-flow-title', '.liquid-copy h2', [
              {
                selector: '.liquid-copy h2',
                from: { clipPath: 'inset(-10% -5% 100% -5%)', y: -6 },
                duration: 1.1,
                ease: 'sine.inOut',
              },
            ]);
            sequence('kai-flow-copy', '.liquid-copy p', [
              {
                selector: '.liquid-copy p',
                from: { y: 10, opacity: 0.78 },
                duration: 0.9,
                at: 0.45,
                ease: 'sine.out',
              },
            ]);
          }
          if (liquid) {
            const flow = gsap.timeline({
              defaults: { ease: 'none' },
              scrollTrigger: {
                id: 'kai-flow-drift',
                trigger: liquid,
                start: 'top bottom',
                end: 'bottom top',
                scrub: mobile ? 0.8 : 1.6,
                invalidateOnRefresh: true,
              },
            });
            // The scale keeps the frame filled at every point of the drift (≥ 1 + 2 × drift).
            flow.fromTo(
              '.liquid-image img',
              {
                xPercent: wide ? 3 : 0,
                yPercent: mobile ? -2.5 : -3.5,
                scale: mobile ? 1.1 : 1.14,
              },
              {
                xPercent: wide ? -3 : 0,
                yPercent: mobile ? 2.5 : 3.5,
                scale: mobile ? 1.06 : 1.1,
                ease: 'sine.inOut',
                immediateRender: false,
              },
              0,
            );
            if (wide)
              // Layered type: "to flow" drifts against the first line, like a slower current.
              flow.fromTo(
                '.liquid-copy h2 span',
                { x: () => Math.round(innerWidth * 0.06), y: () => Math.round(innerHeight * 0.03) },
                {
                  x: () => -Math.round(innerWidth * 0.02),
                  y: () => -Math.round(innerHeight * 0.01),
                  ease: 'sine.inOut',
                },
                0,
              );
          }

          // ── Intertitle: The Midnight Ritual — emotional, unhurried ────────────────────
          // The one chapter without a photograph. The heading rises line by line, the copper
          // peaks draw along the horizon, and the three occasions cross the page like lines
          // of a score: each title drifts toward its numeral (alternating sides on wide screens) and its
          // copper rule is drawn from the title's own side. Position-locked drifts only.
          const ritual = first('.ritual');
          if (ritual) {
            presented('.ritual-horizon path', '.occasion-title span', '.occasion-rule');
            sequence('kai-ritual-title', '.ritual-head h2', [
              {
                selector: '.ritual-head .rt-line',
                from: { clipPath: 'inset(100% 0% -12% 0%)', y: mobile ? 14 : 30 },
                duration: 1,
                stagger: 0.16,
              },
            ]);
            sequence('kai-ritual-intro', '.ritual-intro', [
              {
                selector: '.ritual-intro',
                from: { y: mobile ? 8 : 14, opacity: 0.78 },
                duration: 0.7,
                at: 0.3,
              },
            ]);
            const horizon = gsap.timeline({
              defaults: { ease: 'none' },
              scrollTrigger: {
                id: 'kai-ritual-horizon',
                trigger: '.ritual-horizon',
                start: 'top 96%',
                end: 'top 52%',
                scrub: 0.5,
                invalidateOnRefresh: true,
              },
            });
            select('.ritual-horizon path').forEach((path, index) =>
              horizon.fromTo(
                path,
                { strokeDasharray: 1000, strokeDashoffset: 1000 },
                { strokeDashoffset: 0, duration: index ? 0.5 : 0.8, ease: 'power1.inOut' },
                index ? 0.25 + index * 0.08 : 0,
              ),
            );
            // Each title travels toward its numeral and stops just short of it; on wide screens
            // the rows alternate sides, so the score reads left, right, left. The occasion
            // nearest the middle of the screen is lit in full, the others rest at half light,
            // so the three are met one at a time.
            // V2.10: on wide screens the occasions share one column beside the photograph, so
            // every title drifts the same way, towards its numeral.
            const drift = wide ? 0.06 : 0.08;
            select('.occasion').forEach((row, index) => {
              const direction = 1;
              const title = row.querySelector<HTMLElement>('.occasion-title span');
              if (title)
                gsap
                  .timeline({
                    defaults: { ease: 'none' },
                    scrollTrigger: {
                      id: `kai-ritual-drift-${index}`,
                      trigger: row,
                      start: 'top bottom',
                      end: 'bottom top',
                      scrub: mobile ? 0.6 : 1.2,
                      invalidateOnRefresh: true,
                    },
                  })
                  .fromTo(
                    title,
                    { x: () => Math.round(innerWidth * drift * direction) },
                    { x: () => -Math.round(innerWidth * drift * 0.2 * direction), duration: 1 },
                    0,
                  )
                  .fromTo(title, { opacity: 0.5 }, { opacity: 1, duration: 0.3 }, 0.12)
                  .fromTo(
                    title,
                    { opacity: 1 },
                    { opacity: 0.5, duration: 0.3, immediateRender: false },
                    0.62,
                  );
              const rule = row.querySelector<HTMLElement>('.occasion-rule');
              if (rule)
                gsap.fromTo(
                  rule,
                  { scaleX: 0 },
                  {
                    scaleX: 1,
                    ease: 'power2.inOut',
                    scrollTrigger: {
                      id: `kai-ritual-rule-${index}`,
                      trigger: row,
                      start: 'top 94%',
                      end: 'top 58%',
                      scrub: 0.5,
                      invalidateOnRefresh: true,
                    },
                  },
                );
            });
            // V2.8 — one lamp, three occasions. A warm pool of light finds each occasion in
            // turn beside its title: low and warm after dinner, smaller and paler for the quiet
            // interval, broad and warm across the table for sharing. Then the room falls dark
            // from below, so the ritual dissolves into the espresso of the closing shot rather
            // than ending on an edge. Transform and opacity only; position-locked; never shown
            // under reduced motion or without JavaScript (the static layout is unchanged).
            const rig = first('.lamp-rig');
            const light = first('.ritual-light');
            const night = first('.ritual-night');
            const rows = select('.occasion');
            if (rig && light && night && rows.length === 3) {
              presented('.lamp-rig', '.lamp', '.ritual-light', '.ritual-night');
              const share = wide ? [0.2, 0.24, 0.2] : [0.38, 0.62, 0.5];
              const at = (index: number) => () => {
                const row = rows[index]!.getBoundingClientRect();
                const top = ritual.getBoundingClientRect().top;
                return {
                  x: ritual.clientWidth * share[index]!,
                  y: row.top - top + row.height * 0.55,
                };
              };
              const pose = (index: number, scale: number) => ({
                x: () => at(index)().x,
                y: () => at(index)().y,
                scale,
              });
              const lamp = gsap.timeline({
                defaults: { ease: 'none', immediateRender: false },
                scrollTrigger: {
                  id: 'kai-ritual-lamp',
                  trigger: '.occasions',
                  start: 'top 78%',
                  end: 'bottom 40%',
                  scrub: mobile ? 0.6 : 1,
                  invalidateOnRefresh: true,
                },
              });
              // Each occasion holds the lamp while it is near the middle of the screen (about
              // 32%, 56% and 80% of this passage; on wide screens, where each occasion has a
              // screen of its own beside the photograph, about 16%, 44% and 71%); the lamp
              // travels between them.
              const [toSecond, toThird] = wide ? [0.26, 0.54] : [0.38, 0.62];
              lamp
                .set(rig, pose(0, 0.82), 0)
                .fromTo(light, { opacity: 0 }, { opacity: 1, duration: 0.14 }, 0)
                .to(rig, { ...pose(1, 0.62), duration: 0.16, ease: 'power2.inOut' }, toSecond)
                .to('.lamp-warm', { opacity: 0.45, duration: 0.14 }, toSecond + 0.01)
                .to('.lamp-soft', { opacity: 1, duration: 0.14 }, toSecond + 0.01)
                .to(rig, { ...pose(2, 1.3), duration: 0.16, ease: 'power2.inOut' }, toThird)
                .to('.lamp-warm', { opacity: 1, duration: 0.14 }, toThird + 0.01)
                .to('.lamp-soft', { opacity: 0.35, duration: 0.14 }, toThird + 0.01)
                .to({}, { duration: 0.1 }, 0.9);
              // V2.10 The camera on the table finds each occasion as the lamp does: the cup and
              // the plate after dinner, the hand and one piece for the quiet interval, the
              // wrapper and the plate for sharing. Framing and a modest push only.
              const table = first('.ritual-camera img');
              if (wide && table) {
                presented('.ritual-camera img');
                lamp
                  .fromTo(
                    table,
                    { objectPosition: '62% 50%', scale: 1 },
                    { objectPosition: '86% 6%', scale: 1.08, duration: 0.14, ease: 'power2.inOut' },
                    0,
                  )
                  .to(
                    table,
                    { objectPosition: '97% 72%', scale: 1.3, duration: 0.16, ease: 'power2.inOut' },
                    toSecond,
                  )
                  .to(
                    table,
                    { objectPosition: '30% 50%', scale: 1, duration: 0.16, ease: 'power2.inOut' },
                    toThird,
                  );
              }
              gsap
                .timeline({
                  defaults: { ease: 'none', immediateRender: false },
                  scrollTrigger: {
                    id: 'kai-ritual-night',
                    trigger: ritual,
                    start: 'bottom bottom',
                    end: 'bottom 70%',
                    scrub: mobile ? 0.6 : 1,
                    invalidateOnRefresh: true,
                  },
                })
                .fromTo(night, { opacity: 0 }, { opacity: 1, duration: 1 }, 0)
                .fromTo(rig, { autoAlpha: 1 }, { autoAlpha: 0.65, duration: 1 }, 0)
                .fromTo('.ritual-photo', { opacity: 1 }, { opacity: 0.6, duration: 1 }, 0);
            }
            sequence(
              'kai-ritual-photo',
              '.ritual-photo',
              [
                {
                  // The table is found by the light that falls across it from the left.
                  selector: '.ritual-photo',
                  from: { clipPath: 'ellipse(22% 16% at 18% 12%)' },
                  duration: mobile ? 1.3 : 1.5,
                  ease: 'power2.inOut',
                },
              ],
              { atViewportEdge: true },
            );
            sequence('kai-ritual-line', '.occasion-line', [
              {
                selector: '.occasion-line',
                from: { y: mobile ? 8 : 16, opacity: 0.78 },
                duration: 0.7,
                at: 0.15,
              },
            ]);
          }

          // ── 05 The moment — confident, cinematic ───────────────────────────────────
          // The last shot opens from a deep letterbox to the full frame as it is reached and
          // settles back; the line rises word by word; then the copper KAI rises into place
          // and its foil catches the light with the scroll, once, before the functional footer.
          const reveal = first('.reveal');
          const engrave = (on: boolean) => {
            for (const node of select('.reveal-kai')) node.toggleAttribute('data-engrave', on);
          };
          cleanups.push(() => {
            engrave(false);
            gsap.set('.reveal-kai', { clearProps: '--ink' });
          });
          if (reveal && wide) {
            presented('.reveal-image', '.reveal-image img', '.reveal-kai');
            gsap
              .timeline({
                defaults: { ease: 'none' },
                scrollTrigger: {
                  id: 'kai-final-open',
                  trigger: '.reveal-image',
                  start: 'top bottom',
                  end: 'center 52%',
                  scrub: 0.8,
                  invalidateOnRefresh: true,
                },
                onUpdate() {
                  if (this.progress() === 1) gsap.set('.reveal-image', { clearProps: 'clipPath' });
                },
              })
              .fromTo(
                '.reveal-image',
                { clipPath: 'inset(22% 0% 22% 0%)' },
                { clipPath: 'inset(0% 0% 0% 0%)', duration: 1, ease: 'power2.inOut' },
                0,
              )
              .fromTo(
                '.reveal-image img',
                { scale: 1.18 },
                { scale: 1, duration: 1, ease: 'power2.out' },
                0,
              );
            // V2.12 the lights go down on the last shot as it leaves for the end slate, so the
            // line and the copper KAI are read in the dark the photograph hands over to.
            gsap.fromTo(
              '.reveal-image',
              { '--dusk': 0 },
              {
                '--dusk': 1,
                ease: 'power1.in',
                immediateRender: false,
                scrollTrigger: {
                  id: 'kai-final-dusk',
                  // V2.14: the lights go down once the credits have been read beneath the
                  // shot, not while they are being read.
                  trigger: '.reveal-image',
                  start: 'bottom 52%',
                  end: 'bottom 10%',
                  scrub: 0.6,
                  invalidateOnRefresh: true,
                },
              },
            );
            cleanups.push(() => {
              gsap.set('.reveal-image', { clearProps: '--dusk' });
            });
          } else if (reveal) {
            sequence(
              'kai-final-image',
              '.reveal-image',
              [
                {
                  selector: '.reveal-image',
                  from: { clipPath: 'inset(9% 0% 9% 0%)' },
                  duration: 1.3,
                  ease: 'power2.inOut',
                },
              ],
              { atViewportEdge: true },
            );
            for (const node of select('.reveal-image img'))
              gsap.fromTo(
                node,
                { scale: 1.08 },
                {
                  scale: 1,
                  ease: 'power1.out',
                  immediateRender: false,
                  scrollTrigger: {
                    id: 'kai-final-settle',
                    trigger: node.closest('figure')!,
                    start: 'top bottom',
                    end: 'center 55%',
                    scrub: 0.8,
                    invalidateOnRefresh: true,
                  },
                },
              );
          }
          // V2.20 The closing transformation. The lights are down on the last shot; the bar is
          // drawn in copper as the canonical mould, face-on as it stood in the photograph
          // (EngravedPlate.svelte), then its KAI emboss becomes the end card's lockup: the same
          // word, in the same face and tracking, engraved to foil as it lands, and "Crafted for
          // the Moment." completes the card. Everything is position-locked to the scroll.
          //   Wide, tall screens (cinema): one screen holds (CSS sticky, no controls) while the
          //   plate is cut and the camera pushes into the emboss until it is the lockup; the
          //   plate falls away into the dark past the screen's edges.
          //   Elsewhere: the plate is drawn as it passes and the lockup lifts from the emboss
          //   into the end card beneath it while the plate dims. No hold.
          // Without this runtime (no scripts, reduced motion, a failed start) the drawn plate
          // and the end card simply stand. The burin sounds as the fine lines are cut and the
          // chord resolves as the foil fills the lockup, going down only.
          const engraving = first('.engraving');
          const stage = first('.closing-stage');
          const lockup = first('.reveal-kai');
          const holdClose = (cinema || easel) && Boolean(engraving && stage && lockup);
          if (engraving && stage && lockup) {
            const send = (value: number | null) =>
              engraving.dispatchEvent(new CustomEvent('kai:plate', { detail: value }));
            const words = select('#reveal-title .word');
            const line = first('.reveal-line');
            const title = first('#reveal-title');
            if (holdClose) root.dataset.plate = 'hold';
            // V2.23 the last frame: the footer rises over the held screen's foot by half its
            // own height, so at the page's end the end card is centred above the footer.
            const footer = document.querySelector<HTMLElement>('.site-footer');
            let tail: ResizeObserver | undefined;
            if (holdClose && footer) {
              const fit = () => {
                const value = `${Math.round(footer.offsetHeight / 2)}px`;
                if (root.style.getPropertyValue('--close-tail') === value) return false;
                root.style.setProperty('--close-tail', value);
                return true;
              };
              fit();
              tail = new ResizeObserver(() => {
                if (fit()) ScrollTrigger.refresh();
              });
              tail.observe(footer);
            }
            const clear = () => {
              engraving.style.removeProperty('transform');
              for (const name of ['--lines', '--handover', 'visibility', 'opacity'])
                engraving.style.removeProperty(name);
              lockup.style.removeProperty('transform');
              lockup.style.removeProperty('transform-origin');
              lockup.style.removeProperty('opacity');
              lockup.style.removeProperty('--ink');
            };
            cleanups.push(() => {
              delete root.dataset.plate;
              tail?.disconnect();
              root.style.removeProperty('--close-tail');
              send(null);
              clear();
              engrave(false);
              gsap.set([...words, line, title].filter(Boolean), { clearProps: 'all' });
            });
            // Where the emboss and the lockup are, in the stage's own pixels with every motion
            // transform removed, so the scroll position never matters. The emboss is read from
            // the plate's resting (face-on) geometry: there the emboss is square to the screen
            // and the lockup can cover it exactly.
            const rest = engraveMould(REST).emboss;
            const [ma = 1, mb = 0, mc = 0, md = 1, me = 0, mf = 0] = rest.matrix
              .slice(7, -1)
              .split(' ')
              .map(Number);
            type Geometry = {
              emboss: [number, number];
              home: [number, number];
              from: number;
              origin: [number, number];
              lockupBox: [number, number];
            };
            let geometry: Geometry | null = null;
            const measure = (): Geometry | null => {
              const svg = engraving.querySelector('svg');
              const text = engraving.querySelector<SVGTextElement>('.emboss');
              if (!svg || !text) return null;
              const saved = [engraving.style.transform, lockup.style.transform];
              engraving.style.transform = '';
              lockup.style.transform = '';
              const base = stage.getBoundingClientRect();
              const box = svg.getBoundingClientRect();
              const view = svg.viewBox.baseVal;
              const unit = Math.min(box.width / view.width, box.height / view.height);
              const left = box.left + (box.width - view.width * unit) / 2 - base.left;
              const top = box.top + (box.height - view.height * unit) / 2 - base.top;
              const glyphs = text.getBBox();
              const bx = glyphs.x + glyphs.width / 2;
              const by = glyphs.y + glyphs.height / 2;
              const emboss: [number, number] = [
                left + (ma * bx + mc * by + me) * unit,
                top + (mb * bx + md * by + mf) * unit,
              ];
              const frame = engraving.getBoundingClientRect();
              const word = lockup.getBoundingClientRect();
              const style = getComputedStyle(lockup);
              const pad = parseFloat(style.paddingInlineStart) || 0;
              const size = parseFloat(style.fontSize) || 1;
              // The lockup's advance (its glyphs and their tracking), as the emboss is set.
              const home: [number, number] = [
                word.left + pad + (word.width - pad) / 2 - base.left,
                word.top + word.height / 2 - base.top,
              ];
              engraving.style.transform = saved[0]!;
              lockup.style.transform = saved[1]!;
              return {
                emboss,
                home,
                from: (rest.size * ma * unit) / size,
                origin: [frame.left - base.left, frame.top - base.top],
                lockupBox: [home[0] - (word.left - base.left), home[1] - (word.top - base.top)],
              };
            };
            const span = (value: number, from: number, to: number) =>
              Math.min(1, Math.max(0, (value - from) / (to - from)));
            const inOut = gsap.parseEase('power2.inOut');
            // The lockup's flight from the emboss (0) to its place in the end card (1); with
            // `push` the plate travels with it, as a camera moving in on the emboss.
            const fly = (u: number, push: boolean) => {
              const g = (geometry ??= measure());
              if (!g) return;
              const e = inOut(u);
              const k = g.from ** (1 - e);
              const cx = g.emboss[0] + (g.home[0] - g.emboss[0]) * e;
              const cy = g.emboss[1] + (g.home[1] - g.emboss[1]) * e;
              const visible = span(u, 0, 0.05);
              engraving.style.setProperty('--handover', String(visible));
              lockup.style.opacity = String(visible);
              lockup.style.transformOrigin = `${g.lockupBox[0]}px ${g.lockupBox[1]}px`;
              lockup.style.transform =
                u >= 1
                  ? ''
                  : `translate(${(cx - g.home[0]).toFixed(2)}px, ${(cy - g.home[1]).toFixed(2)}px) scale(${k.toFixed(4)})`;
              // Engraved on the bar, foil in the end card.
              // (Starts half cut, so the word keeps the emboss's weight as it lifts off.)
              const ink = 0.5 + 0.5 * span(u, 0.45, 1);
              lockup.style.setProperty('--ink', ink.toFixed(3));
              engrave(u > 0 && u < 1);
              if (push) {
                const s = k / g.from;
                const tx = cx - g.origin[0] - s * (g.emboss[0] - g.origin[0]);
                const ty = cy - g.origin[1] - s * (g.emboss[1] - g.origin[1]);
                engraving.style.transform =
                  u <= 0
                    ? ''
                    : `translate(${tx.toFixed(2)}px, ${ty.toFixed(2)}px) scale(${s.toFixed(4)})`;
                // The plate falls into the dark as the camera passes it. Its own opacity and
                // transform, so the push is composited rather than repainted every frame (the
                // drawing is finished by now); hidden once there is nothing left to see.
                const lines = 1 - span(u, 0.25, 0.85);
                engraving.style.opacity = u > 0 ? lines.toFixed(3) : '';
                engraving.style.visibility = lines > 0 ? '' : 'hidden';
              } else {
                engraving.style.setProperty('--lines', (1 - 0.45 * span(u, 0, 0.7)).toFixed(3));
              }
            };
            ScrollTrigger.addEventListener('refreshInit', () => {
              geometry = null;
            });
            let drawn = 0;
            let foiled = 0;
            const draw = (value: number) => {
              send(value);
              if (value >= PLATE_CUT && drawn < PLATE_CUT) cue('engrave');
              drawn = value;
            };
            const land = (u: number) => {
              if (u >= 0.85 && foiled < 0.85) cue('resolve');
              foiled = u;
            };
            if (holdClose) {
              // The words of the end card wait in the dark until the lockup has landed.
              gsap.set(words, { yPercent: 40, opacity: 0, clipPath: 'inset(-10% -5% 100% -5%)' });
              if (line) gsap.set(line, { opacity: 0, y: 8 });
              const state = { t: 0 };
              gsap.to(state, {
                t: 1,
                ease: 'none',
                scrollTrigger: {
                  id: 'kai-closing',
                  trigger: '.closing',
                  // The first lines are cut as the stage rises into the dark the photograph
                  // left; it holds from the moment it reaches the top.
                  start: 'top 70%',
                  end: 'bottom bottom',
                  scrub: 0.6,
                  invalidateOnRefresh: true,
                },
                onUpdate() {
                  const t = state.t;
                  draw(span(t, 0, 0.5));
                  const u = span(t, 0.53, 0.84);
                  fly(u, true);
                  land(u);
                  if (line)
                    gsap.set(line, {
                      opacity: span(t, 0.78, 0.88),
                      y: 8 * (1 - span(t, 0.78, 0.88)),
                    });
                  words.forEach((word, i) => {
                    const w = span(t, 0.82 + i * 0.025, 0.9 + i * 0.025);
                    gsap.set(word, {
                      yPercent: 40 * (1 - w),
                      opacity: w,
                      clipPath: `inset(-10% -5% ${(100 * (1 - w)).toFixed(1)}% -5%)`,
                    });
                  });
                },
              });
              fly(0, true);
              send(0);
            } else {
              const drawing = { t: 0 };
              gsap.to(drawing, {
                t: 1,
                ease: 'none',
                scrollTrigger: {
                  id: 'kai-plate',
                  trigger: '.engraving',
                  // Cut as it rises into view, finished as it reaches the middle of the screen.
                  start: 'top 92%',
                  end: 'center 60%',
                  scrub: 0.6,
                  invalidateOnRefresh: true,
                },
                onUpdate() {
                  draw(drawing.t);
                },
              });
              const flight = { u: 0 };
              gsap.to(flight, {
                u: 1,
                ease: 'none',
                scrollTrigger: {
                  id: 'kai-lift',
                  // Only once the plate is finished does the mark leave it, landing in the end
                  // card beneath as the card reaches the screen's lower middle.
                  trigger: '.engraving',
                  start: 'center 56%',
                  // (The end card's line, not the lockup: the lockup is moved by this flight.)
                  endTrigger: '.reveal-copy',
                  end: 'top 46%',
                  scrub: 0.6,
                  invalidateOnRefresh: true,
                },
                onUpdate() {
                  fly(flight.u, false);
                  land(flight.u);
                },
              });
              send(0);
              fly(0, false);
              sequence('kai-final-title', '#reveal-title', [
                {
                  selector: '#reveal-title .word',
                  from: { clipPath: 'inset(-10% -5% 100% -5%)', y: mobile ? 12 : 26 },
                  duration: mobile ? 0.9 : 1.1,
                  ease: 'power3.out',
                  stagger: mobile ? 0.1 : 0.16,
                },
              ]);
            }
          }
          // V2.14 The Midnight Caramel Edition: the credits rise beneath the last shot, the
          // title first, then each entry under its object, left to right.
          sequence('kai-edition-head', '.edition-head', [
            {
              selector: '.edition-head > p',
              from: { y: mobile ? 8 : 14, opacity: 0.72 },
              duration: 0.8,
              stagger: 0.12,
            },
          ]);
          sequence(
            'kai-edition',
            '.edition-entry',
            [
              {
                selector: '.edition-entry',
                from: { y: mobile ? 10 : 18, opacity: 0.72 },
                duration: 0.85,
              },
            ],
            { offset: wide ? 0.14 : 0 },
          );
          // Tall phones: the shot holds at the top of the screen (CSS sticky) while the three
          // entries pass beneath it, and the camera finds each object as its entry is read:
          // the wrapper, the bar, the broken pieces, then the whole product again before the
          // line. The crop only slides within the photograph and pushes in modestly (at most
          // about 1.1x the source on a 3x phone); it starts and ends on the resting frame.
          const plate = first('.reveal-image img');
          if (tall && plate && first('.edition')) {
            presented('.reveal-image img');
            const frame = (position: string, origin: string, scale: number, at: number) =>
              ({
                objectPosition: position,
                transformOrigin: origin,
                scale,
                duration: 0.16,
                at,
              }) as const;
            const shots = [
              frame('2% 50%', '50% 42%', 1.14, 0.06),
              frame('72% 50%', '50% 48%', 1.12, 0.32),
              frame('100% 50%', '73% 70%', 1.14, 0.58),
              frame('50% 50%', '50% 50%', 1, 0.84),
            ];
            const camera = gsap.timeline({
              defaults: { ease: 'power2.inOut', immediateRender: false },
              scrollTrigger: {
                id: 'kai-edition-camera',
                trigger: '.edition',
                // Exactly the hold: from the moment the shot reaches the top of the screen
                // until the last credit has passed beneath it.
                start: () => `top ${first('.reveal-image')?.offsetHeight ?? 0}px`,
                end: () => `bottom ${first('.reveal-image')?.offsetHeight ?? 0}px`,
                scrub: 0.6,
                invalidateOnRefresh: true,
              },
            });
            camera.set(
              plate,
              { objectPosition: '50% 50%', transformOrigin: '50% 50%', scale: 1 },
              0,
            );
            for (const { at, ...pose } of shots) camera.to(plate, pose, at);
          }
          if (!holdClose)
            sequence('kai-final-identity', '.reveal-line', [
              {
                selector: '.reveal-line',
                from: { y: mobile ? 4 : 8, opacity: 0.7 },
                duration: 0.9,
                at: 0.35,
                ease: 'power2.out',
              },
            ]);
          return () => {
            for (const cleanup of cleanups.splice(0)) cleanup();
            restore();
          };
        });
      });
    build();
  } catch (error) {
    removeEventListener('resize', refit);
    clearTimeout(refitTimer);
    media.revert();
    context.revert();
    restore();
    delete root.dataset.motion;
    delete root.dataset.motionVariant;
    delete root.dataset.cut;
    delete root.dataset.philosophy;
    delete root.dataset.contrast;
    delete root.dataset.plate;
    throw error;
  }
  void document.fonts.ready.then(() => {
    if (!disposed) ScrollTrigger.refresh();
  });
  return () => {
    if (disposed) return;
    disposed = true;
    removeEventListener('resize', refit);
    clearTimeout(refitTimer);
    media.revert();
    context.revert();
    restore();
    delete root.dataset.motion;
    delete root.dataset.motionVariant;
    delete root.dataset.cut;
    delete root.dataset.philosophy;
    delete root.dataset.contrast;
    delete root.dataset.plate;
  };
}
