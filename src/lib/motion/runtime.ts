import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

type Pose = { x?: number; y?: number; scale?: number; opacity?: number; clipPath?: string };
type Step = {
  selector: string;
  from: Pose;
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
 * Every scrubbed pose is a function of scroll position only, so deep links, fast and reverse
 * scrolling always land on the same frame, and every resting pose is the static layout.
 */
export function mountMotion(root: HTMLElement): () => void {
  gsap.registerPlugin(ScrollTrigger);
  const seen = new WeakSet<Element>();
  const diagnostics = new Set<HTMLElement>();
  let disposed = false;
  const context = gsap.context(() => {}, root);
  const media = gsap.matchMedia(root);
  const select = (selector: string) => Array.from(root.querySelectorAll<HTMLElement>(selector));
  const clearDiagnostics = () => {
    for (const node of diagnostics) delete node.dataset.reveal;
    diagnostics.clear();
  };
  const restore = clearDiagnostics;
  try {
    context.add(() => {
      media.add(
        {
          desktop: '(min-width: 769px)',
          mobile: '(max-width: 768px)',
          wide: '(min-width: 1024px)',
          // The held sequence needs room: a wide screen that is also tall enough to read it.
          cinema: '(min-width: 1024px) and (min-height: 640px)',
          reduce: '(prefers-reduced-motion: reduce)',
        },
        (scope) => {
          restore();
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
                    ? 'polygon(0% 0%, 130% 0%, 100% 100%, 0% 100%)'
                    : 'inset(0% 0% 0% 0%)';
                  clipped.push(...targets);
                }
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

          // ── 00:12 Signature — the handoff from the film ───────────────────────────────
          // The film is never touched. The wrapper below it begins in the same darkness and
          // comes up as it rises, so the cut reads the same whether the film plays, is paused,
          // has ended, is unavailable or is the reduced-motion still.
          const signature = first('.signature');
          if (signature && wide) {
            // Wide: one scrubbed photographic entrance. The shot settles back, the shade lifts
            // and the two words of the title open outward to flank the wrapper. Opacity of the
            // words never changes; at rest (section near the top) every pose is the layout.
            presented('.signature-image', '.signature-shade', '.signature-image img');
            presented('.signature-copy h2 > span');
            const open = () => Math.round(innerWidth * 0.045);
            const entrance = gsap.timeline({
              defaults: { ease: 'none' },
              scrollTrigger: {
                id: 'kai-signature-handoff',
                trigger: signature,
                start: 'top bottom',
                end: 'top 20%',
                scrub: 0.6,
                invalidateOnRefresh: true,
              },
            });
            entrance
              .fromTo('.signature-shade', { opacity: 0.92 }, { opacity: 0, ease: 'power1.in' }, 0)
              .fromTo('.signature-image img', { scale: 1.12 }, { scale: 1, ease: 'power2.out' }, 0)
              .fromTo('.signature-copy .title-the', { x: open }, { x: 0, ease: 'power2.out' }, 0.15)
              .fromTo(
                '.signature-copy .title-word',
                { x: () => -open() },
                { x: 0, ease: 'power2.out' },
                0.15,
              );
          } else if (signature) {
            // Phones and tablets: the same story as a short once-only entrance.
            sequence(
              'kai-signature-image',
              '.signature-image',
              [
                {
                  selector: '.signature-shade',
                  from: { opacity: 0.85 },
                  duration: 1.1,
                  ease: 'power2.out',
                },
                {
                  selector: '.signature-image img',
                  from: { scale: 1.06 },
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

          // ── 00:24 Geometry — precise, architectural ───────────────────────────────────
          // The bar opens from a ruled horizontal slit (a mould parting) on wide screens and
          // is ruled in from the left on phones. Never scaled: the photograph stays sharp.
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
          if (cinema && sequenceRoot && geometry && perfectBreak) {
            root.dataset.cut = 'on';
            presented('.break-image', '.break-image .tasting-photo');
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
              delete root.dataset.cut;
            });

            const runway = () => innerHeight * 0.35;
            const share = () => runway() / (runway() + innerHeight);
            // Position-locked (scrub: true): Geometry's precise character carries into the cut.
            const cut = gsap.timeline({
              defaults: { ease: 'none' },
              scrollTrigger: {
                id: 'kai-break-sequence',
                trigger: perfectBreak,
                start: () => `top ${Math.round(innerHeight + runway())}px`,
                // Lands where fragment navigation to #break leaves it, below the scroll padding.
                end: () =>
                  `top ${parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0}px`,
                scrub: true,
                invalidateOnRefresh: true,
              },
            });
            const r = share();
            // Anticipation, across the whole hold: a slow dolly onto the still bar.
            cut.fromTo(
              '.geometry-image img',
              { scale: 1 },
              { scale: 1.05, duration: 1, transformOrigin: '50% 55%' },
              0,
            );
            // "Before the break.": the score line draws beneath the words, then the light dims.
            cut.fromTo(
              '.geometry-score',
              { scaleX: 0 },
              { scaleX: 1, duration: r, ease: 'power2.inOut' },
              0,
            );
            cut.fromTo(
              '.geometry-veil',
              { opacity: 0 },
              { opacity: 0.18, duration: r, ease: 'power1.in' },
              0,
            );
            cut.to('.geometry-veil', { opacity: 0.78, duration: 1 - r, ease: 'power1.in' }, r);
            // The cut: the seam is steep as it enters and closes flat as the chapter lands.
            cut.fromTo(
              '.break-cut',
              { scaleY: 1 },
              { scaleY: 0, duration: 1 - r, ease: 'power2.in' },
              r,
            );
            // Photographic depth: the broken bar rises a little slower than its chapter and
            // opens on the same diagonal as the seam.
            cut.fromTo(
              '.break-image',
              { y: () => Math.round(innerHeight * 0.12) },
              { y: 0, duration: 1 - r, ease: 'power2.out' },
              r,
            );
            cut.fromTo(
              '.break-image .tasting-photo',
              { clipPath: 'polygon(0% 34%, 100% 0%, 100% 100%, 0% 100%)' },
              {
                clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)',
                duration: 1 - r,
                ease: 'power2.out',
              },
              r,
            );
            // "break" is the word that lands with the seam: it holds back, then snaps home.
            cut.fromTo(
              '#break-title span',
              { x: () => Math.round(innerWidth * 0.06) },
              { x: 0, duration: 1 - r, ease: 'power4.in' },
              r,
            );
            const clearPhoto = () => {
              // At rest the photograph carries no clipping edge for the Tasting Ritual.
              if (cut.progress() === 1)
                gsap.set('.break-image .tasting-photo', { clearProps: 'clipPath' });
            };
            cut.eventCallback('onUpdate', clearPhoto);
            // The geometry copy and caption are already on screen when the hold begins.
            sequence('kai-geometry-line', '.geometry-caption', [
              {
                selector: '.geometry-caption',
                from: { y: 14, opacity: 0.78 },
                duration: 0.65,
                at: 0.1,
              },
            ]);
          } else {
            // Everywhere else the cut is one diagonal reveal of the broken bar, once, with the
            // score line drawn as "Before the break." arrives.
            sequence('kai-geometry-line', '.geometry-caption', [
              {
                selector: '.geometry-caption',
                from: { x: mobile ? 12 : 24, opacity: 0.78 },
                duration: 0.7,
                at: 0.05,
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
                  from: { clipPath: 'polygon(0% 0%, 0% 0%, -30% 100%, 0% 100%)' },
                  duration: mobile ? 0.8 : 0.95,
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

          // ── 00:48 Liquid — slow and fluid ─────────────────────────────────────────────
          // The scrub lags the scroll (a numeric scrub), so the wave keeps moving a moment
          // after the visitor stops, the one chapter that does.
          const liquid = first('.liquid');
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
            // A constant slight scale keeps the full-bleed frame filled while the wave drifts.
            flow.fromTo(
              '.liquid-image img',
              { yPercent: mobile ? -2.5 : -4, scale: mobile ? 1.1 : 1.12 },
              {
                yPercent: mobile ? 2.5 : 4,
                // Never below 1 + 2 × drift, so no edge of the frame is ever uncovered.
                scale: mobile ? 1.06 : 1.09,
                ease: 'sine.inOut',
                immediateRender: false,
              },
              0,
            );
            if (wide)
              // Layered type: "to flow" drifts against the first line, like a slower current.
              flow.fromTo(
                '.liquid-copy h2 span',
                { x: () => Math.round(innerWidth * 0.035) },
                { x: () => -Math.round(innerWidth * 0.015), ease: 'sine.inOut' },
                0,
              );
          }
          // The title pours in from above rather than wiping up from its baseline.
          sequence('kai-flow-title', '.liquid-copy h2', [
            {
              selector: '.liquid-copy h2',
              from: { clipPath: 'inset(-10% -5% 100% -5%)', y: mobile ? -6 : -14 },
              duration: mobile ? 1.1 : 1.5,
              ease: 'sine.inOut',
            },
          ]);
          sequence('kai-flow-copy', '.liquid-copy p', [
            {
              selector: '.liquid-copy p',
              from: { y: mobile ? 10 : 18, opacity: 0.78 },
              duration: mobile ? 0.9 : 1.2,
              at: 0.45,
              ease: 'sine.out',
            },
          ]);

          // ── 01:00 The moment — calm and deliberate ────────────────────────────────────
          // A letterbox opens on the last shot, which settles back as it is reached; then the
          // line rises word by word, the product line follows and the foil catches the light.
          sequence(
            'kai-final-image',
            '.reveal-image',
            [
              {
                selector: '.reveal-image',
                from: { clipPath: mobile ? 'inset(9% 0% 9% 0%)' : 'inset(13% 0% 13% 0%)' },
                duration: mobile ? 1.3 : 1.7,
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
                  scrub: mobile ? 0.8 : 1.2,
                  invalidateOnRefresh: true,
                },
              },
            );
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
          // The end card's copper foil catches the light once, as the wrapper's lettering does.
          // Only the gradient's highlight moves; the lockup itself never shifts.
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
          return () => {
            for (const cleanup of cleanups.splice(0)) cleanup();
            restore();
          };
        },
      );
    });
  } catch (error) {
    media.revert();
    context.revert();
    restore();
    delete root.dataset.motion;
    delete root.dataset.motionVariant;
    delete root.dataset.cut;
    throw error;
  }
  void document.fonts.ready.then(() => {
    if (!disposed) ScrollTrigger.refresh();
  });
  return () => {
    if (disposed) return;
    disposed = true;
    media.revert();
    context.revert();
    restore();
    delete root.dataset.motion;
    delete root.dataset.motionVariant;
    delete root.dataset.cut;
  };
}
