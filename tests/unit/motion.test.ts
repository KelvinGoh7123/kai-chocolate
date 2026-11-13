import { describe, expect, it, vi } from 'vitest';
import { createMotionAction } from '../../src/lib/motion/action';
function fixture() {
  const attributes = new Map<string, string>();
  const root = {
    dataset: {},
    setAttribute: (k: string, v: string) => attributes.set(k, v),
    removeAttribute: (k: string) => attributes.delete(k),
  } as unknown as HTMLElement;
  const query = { matches: false, addEventListener: vi.fn(), removeEventListener: vi.fn() };
  return { root, query };
}
describe('client motion lifecycle', () => {
  it('reverts a mounted runtime exactly once on destroy', async () => {
    const { root, query } = fixture();
    const revert = vi.fn();
    const action = createMotionAction(
      async () => ({ mountMotion: () => revert }),
      () => query as unknown as MediaQueryList,
    );
    const instance = action(root);
    await Promise.resolve();
    await Promise.resolve();
    instance.destroy();
    instance.destroy();
    expect(revert).toHaveBeenCalledTimes(1);
    expect(query.removeEventListener).toHaveBeenCalled();
  });
  it('never mounts a runtime that resolves after destruction', async () => {
    const { root, query } = fixture();
    const mount = vi.fn(() => vi.fn());
    let resolve!: (module: { mountMotion: typeof mount }) => void;
    const action = createMotionAction(
      () => new Promise((r) => (resolve = r)),
      () => query as unknown as MediaQueryList,
    );
    const instance = action(root);
    instance.destroy();
    resolve({ mountMotion: mount });
    await Promise.resolve();
    expect(mount).not.toHaveBeenCalled();
  });
  it('keeps reduced-motion content static without loading GSAP', async () => {
    const { root, query } = fixture();
    query.matches = true;
    const load = vi.fn();
    const instance = createMotionAction(load, () => query as unknown as MediaQueryList)(root);
    await Promise.resolve();
    expect(load).not.toHaveBeenCalled();
    expect(root.dataset.motion).toBe('reduced');
    instance.destroy();
  });
  it('deduplicates preference changes while an import is pending', async () => {
    const { root, query } = fixture();
    const mount = vi.fn(() => vi.fn());
    let resolve!: (module: { mountMotion: typeof mount }) => void;
    const load = vi.fn(() => new Promise<{ mountMotion: typeof mount }>((r) => (resolve = r)));
    const instance = createMotionAction(load, () => query as unknown as MediaQueryList)(root);
    const changed = query.addEventListener.mock.calls[0]![1] as () => void;
    query.matches = true;
    changed();
    query.matches = false;
    changed();
    expect(load).toHaveBeenCalledTimes(1);
    resolve({ mountMotion: mount });
    await Promise.resolve();
    await Promise.resolve();
    expect(mount).toHaveBeenCalledTimes(1);
    instance.destroy();
  });
  it('leaves readable fallback when the runtime import fails', async () => {
    const { root, query } = fixture();
    const instance = createMotionAction(
      () => Promise.reject(new Error('offline')),
      () => query as unknown as MediaQueryList,
    )(root);
    await Promise.resolve();
    await Promise.resolve();
    expect(root.dataset.motion).toBe('unavailable');
    instance.destroy();
  });
});
