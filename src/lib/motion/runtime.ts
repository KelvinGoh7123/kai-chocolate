import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

type Pose = { x?: number; y?: number; scale?: number; opacity?: number; clipPath?: string };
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
  const fitsPhilosophy = () => {
    const stage = root.querySelector<HTMLElement>('.philosophy-stage');
    if (!stage) return false;
    const had = root.dataset.philosophy;
    root.dataset.philosophy = 'hold';
    const fits = stage.scrollHeight <= innerHeight + 1;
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
            philosophyHold = philosophyStage.scrollHeight <= innerHeight + 1;
            philosophyFit = philosophyHold;
            if (!philosophyHold) delete root.dataset.philosophy;
            cleanups.push(() => {
              delete root.dataset.philosophy;
            });
          }

          // The opening title sequence is CSS in the hero and header (V2.3): it starts with the
          // first paint, so the name is never shown at rest, hidden at hydration and shown again.

          // Timecodes are editorial chapter marks, never a running clock: they stay still and
          // only the slate slides in with its chapter.
          sequence('kai-chapter-mark', '.chapter-mark', [
            {
              selector: '.chapter-mark',
              from: { x: mobile ? -6 : -14, opacity: 0.78 },
              duration: 0.6,
            },
          ]);

          // ── 00:00 → 00:12 The opening becomes the first chapter ───────────────────────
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

          // ── 00:12 Signature — dimensional, sophisticated ──────────────────────────────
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
            // The card lets go: the statement drifts up a little as Geometry approaches.
            if (philosophyHold)
              reading.fromTo(
                '.ph-title',
                { y: 0 },
                { y: () => -Math.round(innerHeight * 0.04), duration: 0.16, ease: 'power1.in' },
                0.84,
              );
          }

          // ── 00:24 Geometry — precise, architectural ───────────────────────────────────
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

          // ── 00:24 → 00:36 The signature sequence ──────────────────────────────────────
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
              delete root.dataset.cut;
              delete root.dataset.philosophy;
              first('.cut-seam')?.style.removeProperty('opacity');
            });

            const padding = () =>
              parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
            // The runway is the held part of the passage; page CSS reserves the same 80vh.
            const runway = () => innerHeight * 0.8;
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

            // 1–3 The intact bar, reframed. The cream room goes dark around it, the wide shot
            // closes to a portrait frame on the bar and pushes in a little, and the closing
            // line turns copper as its score line draws: architecture before the break.
            cut.fromTo(
              '.geometry-image img',
              { scale: 1 },
              { scale: 1.06, duration: r, transformOrigin: '50% 50%', ease: 'power1.inOut' },
              0,
            );
            cut.fromTo(
              '.geometry-image',
              { clipPath: 'inset(0% 0% 0% 0%)' },
              {
                clipPath: 'inset(0% 19.5% 0% 21%)',
                duration: r * 0.34,
                ease: 'power3.inOut',
              },
              r * 0.12,
            );
            // The dark does not fade through grey: it spreads outward from the bar's axis.
            cut.fromTo(
              '.geometry-veil',
              { opacity: 0.94, clipPath: 'inset(0% 50% 0% 50%)' },
              { clipPath: 'inset(0% 0% 0% 0%)', duration: r * 0.34, ease: 'power2.inOut' },
              r * 0.02,
            );
            // V2.9 The survey: in the dark room a raking light crosses the held bar on the
            // cut's diagonal. The lamp only takes light away, so what comes up in the band is
            // the photograph's own light, panel by panel; the copper ray is a drawn line. As
            // the room settles the architect's notes are set beside the bar and a leader finds
            // the emboss as the light reaches it. The ray leaves on the right, where the cut
            // will come back in.
            cut.fromTo(
              '.geometry-lamp',
              { opacity: 0 },
              { opacity: 1, duration: r * 0.08, ease: 'power1.out' },
              r * 0.14,
            );
            cut.fromTo(
              '.geometry-ray',
              { opacity: 0 },
              { opacity: 1, duration: r * 0.04 },
              r * 0.2,
            );
            cut.fromTo(
              ['.geometry-lamp', '.geometry-ray'],
              { '--sweep': '-20%' },
              { '--sweep': '120%', duration: r * 0.4, ease: 'power1.inOut' },
              r * 0.18,
            );
            cut.to('.geometry-lamp', { opacity: 0, duration: r * 0.06 }, r * 0.54);
            cut.to('.geometry-ray', { opacity: 0, duration: r * 0.03 }, r * 0.56);
            cut.fromTo(
              '.geometry-annotation-panels',
              { opacity: 0, y: 14 },
              { opacity: 1, y: 0, duration: r * 0.08, ease: 'power2.out' },
              r * 0.34,
            );
            cut.fromTo(
              '.geometry-leader-dot',
              { opacity: 0, scale: 0 },
              { opacity: 1, scale: 1, duration: r * 0.03, ease: 'back.out(3)' },
              r * 0.38,
            );
            cut.fromTo(
              '.geometry-leader-line',
              { strokeDashoffset: 1000 },
              { strokeDashoffset: 0, duration: r * 0.08, ease: 'power2.inOut' },
              r * 0.4,
            );
            cut.fromTo(
              '.geometry-annotation-emboss',
              { opacity: 0, y: 14 },
              { opacity: 1, y: 0, duration: r * 0.08, ease: 'power2.out' },
              r * 0.45,
            );
            cut.fromTo(
              '#geometry-title',
              { x: 0 },
              { x: () => -Math.round(innerWidth * 0.05), duration: r * 0.7, ease: 'power2.in' },
              0,
            );
            cut.fromTo(
              '.geometry-caption',
              { color: '#613621' },
              { color: '#c67c48', duration: r * 0.25 },
              r * 0.08,
            );
            cut.fromTo(
              '.geometry-score',
              { scaleX: 0 },
              { scaleX: 1, duration: r * 0.5, ease: 'power2.inOut' },
              r * 0.1,
            );

            // 4–5 The cut: the broken bar cuts in over the held bar as a full-screen stage,
            // on the facet diagonal, holds for a beat, then settles into its plate as the
            // chapter lands. Two photographs, one edit: nothing is morphed or split.
            cut.fromTo(
              breakPhoto,
              { clipPath: 'polygon(124% 0%, 124% 0%, 124% 100%, 100% 100%)' },
              {
                clipPath: 'polygon(0% 0%, 124% 0%, 124% 100%, -24% 100%)',
                duration: r * 0.32,
                ease: 'power2.inOut',
              },
              r * 0.6,
            );
            // Once the stage covers it, the intact bar leaves, so the settle reveals only
            // the dark room and the chapter rising into it.
            cut.fromTo(
              ['.geometry-image', '.geometry-annotations'],
              { opacity: 1 },
              { opacity: 0, duration: r * 0.06 },
              r * 0.94,
            );
            // The stage holds while the chapter starts to rise beneath it, then settles into
            // the plate and stays there for the last fifth of the rise.
            const settleFrom = r + (1 - r) * 0.22;
            const settleTo = r + (1 - r) * 0.8;
            const settle = gsap.parseEase('power3.inOut');
            const place = (progress: number) => {
              const slot = breakFigure.getBoundingClientRect();
              const width = slot.width;
              if (!width) return;
              const ratio = 941 / 1672;
              let stageW = innerWidth;
              let stageH = stageW * ratio;
              if (stageH > innerHeight) {
                stageH = innerHeight;
                stageW = stageH / ratio;
              }
              const s = settle(
                Math.min(1, Math.max(0, (progress - settleFrom) / (settleTo - settleFrom))),
              );
              if (s === 1) {
                gsap.set(breakPhoto, { clearProps: 'transform' });
                return;
              }
              const x = (innerWidth - stageW) / 2 + (slot.left - (innerWidth - stageW) / 2) * s;
              const y = (innerHeight - stageH) / 2 + (slot.top - (innerHeight - stageH) / 2) * s;
              gsap.set(breakPhoto, {
                x: x - slot.left,
                y: y - slot.top,
                scale: stageW / width + (1 - stageW / width) * s,
                transformOrigin: '0 0',
              });
            };
            const cutIn = r * 0.6;
            // V2.9 The seam: a copper line rides the diagonal edge of the cut across the screen,
            // so the ray that left the bar on the right comes back as the edge of the cut.
            const seam = first('.cut-seam');
            const seamLines = seam ? Array.from(seam.querySelectorAll('line')) : [];
            const drawSeam = () => {
              if (!seam) return;
              const edges = /polygon\(\s*(-?[\d.]+)%[^,]*,[^,]*,[^,]*,\s*(-?[\d.]+)%/.exec(
                breakPhoto.style.clipPath,
              );
              const box = breakPhoto.getBoundingClientRect();
              const top = edges ? Number(edges[1]) : 0;
              const bottom = edges ? Number(edges[2]) : 0;
              // Only while the edge is crossing the screen; it fades in and out at the sides.
              if (!edges || !box.height || top <= 0 || top >= 124) {
                seam.style.opacity = '0';
                return;
              }
              const x1 = box.left + (top / 100) * box.width;
              const x2 = box.left + (bottom / 100) * box.width;
              const slope = (x2 - x1) / box.height;
              const ax = x1 - slope * box.top;
              const bx = x1 + slope * (innerHeight - box.top);
              for (const line of seamLines) {
                line.setAttribute('x1', ax.toFixed(1));
                line.setAttribute('y1', '0');
                line.setAttribute('x2', bx.toFixed(1));
                line.setAttribute('y2', String(innerHeight));
              }
              seam.style.opacity = String(Math.min(1, top / 10, (124 - top) / 10));
            };
            cut.eventCallback('onUpdate', () => {
              const progress = cut.progress();
              // Before the cut the broken bar waits in its plate, below the screen, unclipped;
              // a jump back from below (navigation, a fast reverse) always lands here.
              if (progress <= cutIn) {
                gsap.set(breakPhoto, { clearProps: 'transform,clipPath' });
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
                    ],
                    { clearProps: 'all' },
                  );
                }
                return;
              }
              place(progress);
              drawSeam();
              // At rest the photograph carries no clipping edge for the Tasting Ritual, and
              // before the sequence the intact bar has none either.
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

          // ── 00:36 The Tasting Ritual ──────────────────────────────────────────────────
          sequence('kai-break-title', '.break-copy h2', [
            {
              selector: '.break-copy h2',
              from: { clipPath: 'inset(100% 0% -10% 0%)', y: mobile ? 10 : 22 },
              duration: 0.85,
            },
          ]);
          // "Three elements. One experience." is cut in from below, one sentence after the other.
          sequence('kai-sensory-statement', '.sensory-statement', [
            {
              selector: '.sensory-statement span',
              from: { clipPath: 'inset(100% 0% -12% 0%)', y: mobile ? 10 : 18 },
              duration: 0.8,
              stagger: 0.14,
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

          // ── 00:48 Liquid — fluid, atmospheric ─────────────────────────────────────────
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
            const drift = wide ? 0.1 : 0.08;
            select('.occasion').forEach((row, index) => {
              const direction = wide && index % 2 ? -1 : 1;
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
              const share = wide ? [0.3, 0.7, 0.5] : [0.38, 0.62, 0.5];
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
              lamp
                .set(rig, pose(0, 0.82), 0)
                // Each occasion holds the lamp while it is near the middle of the screen
                // (about 32%, 56% and 80% of this passage); the lamp travels between them.
                .fromTo(light, { opacity: 0 }, { opacity: 1, duration: 0.14 }, 0)
                .to(rig, { ...pose(1, 0.62), duration: 0.16, ease: 'power2.inOut' }, 0.38)
                .to('.lamp-warm', { opacity: 0.45, duration: 0.14 }, 0.39)
                .to('.lamp-soft', { opacity: 1, duration: 0.14 }, 0.39)
                .to(rig, { ...pose(2, 1.3), duration: 0.16, ease: 'power2.inOut' }, 0.62)
                .to('.lamp-warm', { opacity: 1, duration: 0.14 }, 0.63)
                .to('.lamp-soft', { opacity: 0.35, duration: 0.14 }, 0.63)
                .to({}, { duration: 0.1 }, 0.9);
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
                .fromTo(rig, { autoAlpha: 1 }, { autoAlpha: 0.4, duration: 1 }, 0);
            }
            sequence('kai-ritual-line', '.occasion-line', [
              {
                selector: '.occasion-line',
                from: { y: mobile ? 8 : 16, opacity: 0.78 },
                duration: 0.7,
                at: 0.15,
              },
            ]);
          }

          // ── 01:00 The moment — confident, cinematic ───────────────────────────────────
          // The last shot opens from a deep letterbox to the full frame as it is reached and
          // settles back; the line rises word by word; then the copper KAI rises into place
          // and its foil catches the light with the scroll, once, before the functional footer.
          const reveal = first('.reveal');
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
            gsap
              .timeline({
                defaults: { ease: 'none' },
                scrollTrigger: {
                  id: 'kai-final-lockup',
                  trigger: '.reveal-copy',
                  start: 'top bottom',
                  end: 'center 62%',
                  scrub: 0.6,
                  invalidateOnRefresh: true,
                },
              })
              .fromTo(
                '.reveal-kai',
                { y: () => Math.round(innerHeight * 0.08), '--foil-x': '100%' },
                { y: 0, '--foil-x': '55%', duration: 1, ease: 'power2.out' },
                0,
              );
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
            // The end card's copper foil catches the light once; the lockup never shifts.
            for (const node of select('.reveal-kai')) {
              const sweep = gsap.fromTo(
                node,
                { '--foil-x': '96%' },
                { '--foil-x': '55%', duration: 2.2, ease: 'power2.inOut', paused: true },
              );
              ScrollTrigger.create({
                id: 'kai-foil-sweep',
                trigger: node,
                start: 'top 92%',
                once: true,
                onEnter: () => sweep.play(0),
              });
            }
          }
          sequence('kai-final-title', '#reveal-title', [
            {
              selector: '#reveal-title .word',
              from: { clipPath: 'inset(-10% -5% 100% -5%)', y: mobile ? 12 : 26 },
              duration: mobile ? 0.9 : 1.1,
              ease: 'power3.out',
              stagger: mobile ? 0.1 : 0.16,
            },
          ]);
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
  };
}
