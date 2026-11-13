import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

/** Loaded only by the client action. No video nodes, scroll replacement or global defaults. */
export function mountMotion(root: HTMLElement): () => void {
  gsap.registerPlugin(ScrollTrigger);
  const seen = new WeakSet<Element>();
  let disposed = false;
  const context = gsap.context(() => {}, root);
  const media = gsap.matchMedia(root);
  const select = (selector: string) => Array.from(root.querySelectorAll<HTMLElement>(selector));
  try {
    context.add(() => {
      media.add(
        {
          desktop: '(min-width: 769px)',
          mobile: '(max-width: 768px)',
          reduce: '(prefers-reduced-motion: reduce)',
        },
        (scope) => {
          if (scope.conditions?.reduce) {
            root.dataset.motion = 'reduced';
            delete root.dataset.motionVariant;
            return;
          }
          const mobile = Boolean(scope.conditions?.mobile);
          root.dataset.motion = 'ready';
          root.dataset.motionVariant = mobile ? 'mobile' : 'desktop';
          const distance = mobile ? 8 : 18;
          const entrance = (selector: string, image = false) => {
            for (const [index, node] of select(selector).entries()) {
              if (seen.has(node) || node.getBoundingClientRect().bottom <= 0) continue;
              gsap.fromTo(
                node,
                {
                  y: image ? distance : distance * 0.65,
                  opacity: image ? 0.9 : 0.78,
                  ...(image ? { scale: 0.99 } : {}),
                },
                {
                  y: 0,
                  opacity: 1,
                  ...(image ? { scale: 1 } : {}),
                  duration: 0.75,
                  delay: index * (mobile ? 0.035 : 0.07),
                  ease: 'power2.out',
                  immediateRender: false,
                  onStart: () => {
                    seen.add(node);
                  },
                  scrollTrigger: {
                    id: 'kai-entrance',
                    trigger: node,
                    start: 'top 94%',
                    once: true,
                    toggleActions: 'play none none none',
                  },
                },
              );
            }
          };
          // Hero is already readable before this optional enhancement arrives.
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
          entrance('.signature-image', true);
          entrance('.signature-copy h2, .signature-copy p');
          entrance('.geometry-copy h2, .geometry-copy p');
          entrance('.break-copy h2, .break-copy p');
          entrance('.liquid-copy h2, .liquid-copy p');
          entrance('.reveal-copy h2, .reveal-copy p');
          entrance('.reveal-image', true);
          const scrub = (selector: string, travel: number, scale = 1) => {
            for (const node of select(selector))
              gsap.fromTo(
                node,
                { y: travel, scale },
                {
                  y: -travel,
                  scale: 1,
                  ease: 'none',
                  immediateRender: false,
                  scrollTrigger: {
                    id: 'kai-scrub',
                    trigger: node.closest('section')!,
                    start: 'top bottom',
                    end: 'bottom top',
                    scrub: true,
                    invalidateOnRefresh: true,
                  },
                },
              );
          };
          scrub('.geometry-image img', mobile ? 3 : 8);
          scrub('.break-image img', 0, 0.985);
          scrub('.liquid-image img', mobile ? 6 : 18, 0.99);
        },
      );
    });
  } catch (error) {
    media.revert();
    context.revert();
    throw error;
  }
  // Fonts reserve intrinsic image geometry; refresh only after the actual font metrics settle.
  void document.fonts.ready.then(() => {
    if (!disposed) ScrollTrigger.refresh();
  });
  return () => {
    if (disposed) return;
    disposed = true;
    media.revert();
    context.revert();
    delete root.dataset.motionVariant;
  };
}
