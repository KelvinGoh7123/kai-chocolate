import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

type Pose = { x?: number; y?: number; scale?: number; opacity?: number; clipPath?: string };
type Step = { selector: string; from: Pose; duration: number; at?: number; ease?: string };

/** Optional client enhancement. The film, native scrolling and resting CSS are independent. */
export function mountMotion(root: HTMLElement): () => void {
  gsap.registerPlugin(ScrollTrigger);
  const seen = new WeakSet<Element>();
  const diagnostics = new Set<HTMLElement>();
  let disposed = false;
  const context = gsap.context(() => {}, root);
  const media = gsap.matchMedia(root);
  const select = (selector: string) => Array.from(root.querySelectorAll<HTMLElement>(selector));
  const restoreText = new Map<HTMLElement, string>();
  const clearDiagnostics = () => {
    for (const node of diagnostics) delete node.dataset.reveal;
    diagnostics.clear();
  };
  // Timecodes are text, which GSAP's revert does not own: always return them to rest.
  const restore = () => {
    clearDiagnostics();
    for (const [node, text] of restoreText) node.textContent = text;
    restoreText.clear();
  };
  try {
    context.add(() => {
      media.add(
        {
          desktop: '(min-width: 769px)',
          mobile: '(max-width: 768px)',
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
          root.dataset.motion = 'ready';
          root.dataset.motionVariant = mobile ? 'mobile' : 'desktop';

          // Timelines are created inside matchMedia, never in an unowned scroll callback.
          // Each visible unit has its own gate, so stacked/enlarged content is not spent offscreen.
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
                  rest.clipPath = 'inset(0% 0% 0% 0%)';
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

          // The opening title sequence: the two words rise out of their own line, once, while
          // the film (never targeted here) starts by itself. Nothing is hidden for long.
          if (scrollY < 100 && performance.now() < 1200) {
            const words = select('.hero-title .title-line').filter((node) => !seen.has(node));
            const credits = select(
              '.hero-slate, .hero-tagline, .hero-description, .explore, .site-header .wordmark, .site-header nav a',
            ).filter((node) => !seen.has(node));
            [...words, ...credits].forEach((node) => seen.add(node));
            if (words.length)
              gsap.fromTo(
                words,
                { clipPath: 'inset(0% 0% 100% 0%)', y: mobile ? 18 : 36 },
                {
                  clipPath: 'inset(0% 0% -20% 0%)',
                  y: 0,
                  duration: 1,
                  stagger: 0.18,
                  ease: 'power3.out',
                  clearProps: 'clipPath',
                },
              );
            if (credits.length)
              gsap.fromTo(
                credits,
                { y: mobile ? 4 : 8, opacity: 0.7 },
                { y: 0, opacity: 1, duration: 0.6, stagger: 0.04, delay: 0.35, ease: 'power2.out' },
              );
          }

          // Timecode slates tick on from the previous chapter's time, so the cut feels continuous.
          const format = (seconds: number) => {
            const whole = Math.round(seconds);
            return `${String(Math.floor(whole / 60)).padStart(2, '0')}:${String(whole % 60).padStart(2, '0')}`;
          };
          for (const node of select('[data-timecode]')) {
            const to = Number(node.dataset.timecode);
            const rest = format(to);
            restoreText.set(node, rest);
            if (node.getBoundingClientRect().top < innerHeight * 0.92) continue;
            const counter = { value: Math.max(0, to - 12) };
            const tick = gsap.to(counter, {
              value: to,
              duration: 0.9,
              ease: 'power2.out',
              paused: true,
              onUpdate: () => {
                node.textContent = format(counter.value);
              },
              onComplete: () => {
                node.textContent = rest;
              },
            });
            ScrollTrigger.create({
              trigger: node,
              start: 'top 92%',
              once: true,
              onEnter: () => tick.play(0),
            });
          }
          sequence('kai-chapter-mark', '.chapter-mark', [
            {
              selector: '.chapter-mark',
              from: { x: mobile ? -6 : -14, opacity: 0.78 },
              duration: 0.6,
            },
          ]);

          // Chapter titles wipe up from their baseline, the editorial counterpart of the opening.
          for (const [id, selector] of [
            ['signature', '.signature-copy h2 > span'],
            ['geometry', '#geometry-title'],
            ['break', '.break-copy h2'],
            ['flow', '.liquid-copy h2'],
            ['final', '#reveal-title'],
          ] as const)
            sequence(
              `kai-${id}-title`,
              selector,
              [
                {
                  selector,
                  from: { clipPath: 'inset(100% 0% -10% 0%)', y: mobile ? 10 : 22 },
                  duration: 0.85,
                },
              ],
              { offset: 0.12 },
            );
          for (const [id, selector] of [
            ['signature', '.signature-text'],
            ['geometry', '.geometry-copy p'],
            ['geometry-line', '.geometry-caption'],
            ['break', '.break-description'],
            ['flow', '.liquid-copy p'],
          ] as const)
            sequence(`kai-${id}-copy`, selector, [
              {
                selector,
                from: { y: mobile ? 8 : 14, opacity: 0.78 },
                duration: 0.65,
                at: 0.1,
              },
            ]);

          // Wide shots open like a lens aperture; the photograph settles inside its frame.
          for (const [id, selector, inset] of [
            ['signature', '.signature-image', mobile ? 4 : 6],
            ['geometry', '.geometry-image', mobile ? 3 : 5],
            ['final', '.reveal-image', mobile ? 5 : 8],
          ] as const)
            sequence(
              `kai-${id}-image`,
              selector,
              [
                {
                  selector,
                  from: { clipPath: `inset(${inset}% ${inset}% ${inset}% ${inset}%)` },
                  duration: id === 'final' ? 1.4 : 1,
                  ease: 'power3.inOut',
                },
                {
                  selector: `${selector} img`,
                  from: { scale: id === 'final' ? 1.08 : 1.05 },
                  duration: id === 'final' ? 2 : 1.4,
                  ease: 'power2.out',
                },
              ],
              { atViewportEdge: true },
            );
          // The close-ups cut in just after their wide shot, like a coverage insert.
          sequence(
            'kai-closeup',
            '.signature-closeup, .geometry-closeup',
            [
              {
                selector: '.closeup',
                from: { clipPath: 'inset(0% 0% 0% 100%)' },
                duration: 0.8,
                at: 0.15,
                ease: 'power3.inOut',
              },
            ],
            { atViewportEdge: true },
          );
          sequence(
            'kai-break-image',
            '.break-image',
            [
              {
                // Lift the full figure so the image and its frame move together.
                selector: '.break-image',
                from: { y: mobile ? 4 : 8 },
                duration: mobile ? 0.4 : 0.5,
              },
            ],
            { atViewportEdge: true },
          );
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
          sequence('kai-final-identity', '.reveal-line', [
            {
              selector: '.reveal-line',
              from: { y: mobile ? 4 : 8, opacity: 0.7 },
              duration: 0.7,
              at: 0.3,
            },
          ]);
          // The end card's copper foil catches the light once, as the wrapper's lettering does.
          // Only the gradient's highlight moves; the lockup itself never shifts.
          for (const node of select('.reveal-kai')) {
            const sweep = gsap.fromTo(
              node,
              { '--foil-x': '96%' },
              { '--foil-x': '55%', duration: 1.8, ease: 'power2.inOut', paused: true },
            );
            ScrollTrigger.create({
              id: 'kai-foil-sweep',
              trigger: node,
              start: 'top 92%',
              once: true,
              onEnter: () => sweep.play(0),
            });
          }
          for (const node of select('.liquid-image img'))
            gsap.fromTo(
              node,
              // A constant slight scale keeps the full-bleed frame filled while the wave drifts.
              { y: mobile ? -10 : -24, scale: mobile ? 1.08 : 1.06 },
              {
                y: mobile ? 10 : 24,
                scale: mobile ? 1.08 : 1.06,
                ease: 'none',
                immediateRender: false,
                scrollTrigger: {
                  id: 'kai-flow-drift',
                  trigger: node.closest('section')!,
                  start: 'top bottom',
                  end: 'bottom top',
                  scrub: true,
                  invalidateOnRefresh: true,
                },
              },
            );
          return restore;
        },
      );
    });
  } catch (error) {
    media.revert();
    context.revert();
    restore();
    delete root.dataset.motion;
    delete root.dataset.motionVariant;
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
  };
}
