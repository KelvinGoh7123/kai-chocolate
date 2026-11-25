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
  const clearDiagnostics = () => {
    for (const node of diagnostics) delete node.dataset.reveal;
    diagnostics.clear();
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
          clearDiagnostics();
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

          // Preserve the already-readable opening and never target the film or its controls.
          if (scrollY < 100 && performance.now() < 1200) {
            const opening = select(
              '.hero-copy h1, .hero-tagline, .site-header .wordmark, .site-header nav a',
            ).filter((node) => !seen.has(node));
            opening.forEach((node) => seen.add(node));
            if (opening.length)
              gsap.fromTo(
                opening,
                { y: mobile ? 4 : 8, opacity: 0.85 },
                { y: 0, opacity: 1, duration: 0.55, stagger: 0.035, ease: 'power2.out' },
              );
          }
          // Chapter folios draw in from their copper rule, once, ahead of each headline.
          sequence('kai-chapter-mark', '.chapter-mark', [
            {
              selector: '.chapter-mark',
              from: { x: mobile ? -6 : -14, opacity: 0.78 },
              duration: 0.6,
            },
          ]);
          sequence('kai-signature-image', '.signature-image', [
            {
              selector: '.signature-image',
              from: { y: mobile ? 14 : 28, scale: 0.975, opacity: 0.65 },
              duration: 0.85,
            },
          ]);
          sequence('kai-signature-title', '.signature-copy h2', [
            {
              selector: '.signature-copy h2',
              from: { y: mobile ? 8 : 14, opacity: 0.78 },
              duration: 0.65,
            },
          ]);
          sequence('kai-signature-copy', '.signature-copy p', [
            {
              selector: '.signature-copy p',
              from: { y: mobile ? 6 : 10, opacity: 0.78 },
              duration: 0.6,
              at: 0.1,
            },
          ]);
          sequence(
            'kai-geometry-image',
            '.geometry-image',
            mobile
              ? []
              : [
                  {
                    selector: '.geometry-image img',
                    // This margin is entirely scenery in the existing narrow and wide crops.
                    from: { clipPath: 'inset(0% 0% 0% 8%)' },
                    duration: 0.5,
                    ease: 'power2.out',
                  },
                ],
            { atViewportEdge: true },
          );
          sequence('kai-geometry-title', '#geometry-title', [
            {
              selector: '#geometry-title',
              from: { x: mobile ? 6 : 14 },
              duration: 0.7,
            },
          ]);
          sequence('kai-geometry-copy', '.geometry-copy p', [
            {
              selector: '.geometry-copy p',
              from: { y: mobile ? 5 : 8 },
              duration: 0.65,
              at: 0.1,
            },
          ]);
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
          sequence('kai-break-title', '.break-copy h2', [
            {
              selector: '.break-copy h2',
              from: { y: mobile ? 6 : 12, opacity: 0.78 },
              duration: 0.65,
              at: 0.1,
            },
          ]);
          sequence('kai-break-copy', '.break-description', [
            {
              selector: '.break-description',
              from: { y: mobile ? 8 : 14, opacity: 0.78 },
              duration: 0.6,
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
          // Preserve the wave's gentle drift rather than adding another reveal mask.
          for (const [index, selector] of ['.liquid-copy h2', '.liquid-copy p'].entries())
            sequence(`kai-flow-copy-${index}`, selector, [
              {
                selector,
                from: { y: (mobile ? 8 : 18) * 0.65, opacity: 0.78 },
                duration: 0.75,
                at: index * (mobile ? 0.035 : 0.07),
                ease: 'power2.out',
              },
            ]);
          // The closing shot settles like a camera finishing its push: the frame stays put while
          // the photograph eases back to rest inside it, so nothing outside the frame moves.
          sequence('kai-final-image', '.reveal-image', [
            {
              selector: '.reveal-image',
              from: { opacity: 0.75 },
              duration: 0.9,
            },
            {
              selector: '.reveal-image img',
              from: { scale: mobile ? 1.03 : 1.05 },
              duration: 1.6,
              ease: 'power2.out',
            },
          ]);
          sequence('kai-final-title', '#reveal-title', [
            {
              selector: '#reveal-title',
              from: { y: mobile ? 7 : 14 },
              duration: 0.7,
              at: 0.08,
            },
          ]);
          sequence('kai-final-identity', '.reveal-copy p', [
            {
              selector: '.reveal-copy p',
              from: { y: mobile ? 4 : 8 },
              duration: 0.55,
              at: 0.14,
            },
          ]);
          // The end card's copper foil catches the light once, as the wrapper's lettering does in
          // chapter I. Only the gradient's highlight moves; the lockup itself never shifts.
          for (const node of select('.footer-kai')) {
            const sweep = gsap.fromTo(
              node,
              { '--foil-x': '96%' },
              { '--foil-x': '55%', duration: 1.6, ease: 'power2.inOut', paused: true },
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
              { y: mobile ? 6 : 18, scale: mobile ? 1.06 : 1.05 },
              {
                y: mobile ? -6 : -18,
                scale: mobile ? 1.06 : 1.05,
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
          return clearDiagnostics;
        },
      );
    });
  } catch (error) {
    media.revert();
    context.revert();
    clearDiagnostics();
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
    clearDiagnostics();
    delete root.dataset.motion;
    delete root.dataset.motionVariant;
  };
}
