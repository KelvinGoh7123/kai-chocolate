type MotionModule = { mountMotion: (root: HTMLElement) => () => void };

/** Svelte action: static SSR content first; an optional lazy client enhancement. */
export function createMotionAction(load: () => Promise<MotionModule>, query: () => MediaQueryList) {
  return (root: HTMLElement) => {
    const preference = query();
    let disposed = false;
    let pending = false;
    let revert: (() => void) | undefined;
    const start = async () => {
      if (disposed || pending || revert) return;
      if (preference.matches) {
        root.dataset.motion = 'reduced';
        return;
      }
      pending = true;
      root.dataset.motion = 'pending';
      try {
        const module = await load();
        if (!disposed) revert = module.mountMotion(root);
      } catch {
        if (!disposed) root.dataset.motion = 'unavailable';
      } finally {
        pending = false;
      }
    };
    const changed = () => {
      if (!revert) void start();
    };
    preference.addEventListener('change', changed);
    void start();
    return {
      destroy() {
        if (disposed) return;
        disposed = true;
        preference.removeEventListener('change', changed);
        revert?.();
        delete root.dataset.motion;
        delete root.dataset.motionVariant;
      },
    };
  };
}

export const cinematicMotion = createMotionAction(
  () => import('./runtime'),
  () => matchMedia('(prefers-reduced-motion: reduce)'),
);
