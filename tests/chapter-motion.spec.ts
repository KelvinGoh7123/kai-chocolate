import { readFileSync } from 'node:fs';
import { expect, test, type Locator, type Page } from '@playwright/test';
const manifest = JSON.parse(
  readFileSync(
    new URL('../.svelte-kit/output/client/.vite/manifest.json', import.meta.url),
    'utf8',
  ),
) as Record<string, { file: string }>;
const runtimeFile = manifest['src/lib/motion/runtime.ts']!.file;

// After a deep jump, headless Chrome decodes and rasterises the newly reached photographs in
// the first frames; one such frame (measured at ~150 ms) can swallow two 100 ms stagger starts
// in a single rAF sample. Wait until those photographs are decoded and frames are steady again,
// so a timing assertion measures the motion rather than the renderer catching up.
async function settleAfterJump(page: Page) {
  await page.evaluate(async () => {
    // Images with no box (V2.10 phone-only frames on wide screens) are never decoded.
    const near = Array.from(document.images).filter((img) => {
      const bounds = img.getBoundingClientRect();
      if (!bounds.width) return false;
      return bounds.bottom > -innerHeight && bounds.top < innerHeight * 2.5;
    });
    // A lazy image that has not started loading may never settle its decode(), so each waits
    // at most 2 s.
    await Promise.all(
      near.map((img) =>
        Promise.race([
          img.decode().catch(() => undefined),
          new Promise((resolve) => setTimeout(resolve, 2000)),
        ]),
      ),
    );
    await new Promise<void>((resolve) => {
      const deadline = performance.now() + 3000;
      let last = performance.now();
      let steady = 0;
      const frame = (now: number) => {
        steady = now - last < 34 ? steady + 1 : 0;
        last = now;
        if (steady >= 8 || now > deadline) resolve();
        else requestAnimationFrame(frame);
      };
      requestAnimationFrame(frame);
    });
  });
}

// Cross just inside the viewport edge and sample before a short reveal can finish.
async function enterPhoto(figure: Locator) {
  return figure.evaluate(
    (el) =>
      new Promise<{
        clip: string;
        frameClip: string;
        opacity: number;
        scale: number;
        y: number;
        aligned: boolean;
      }>((resolve, reject) => {
        const photo = el.querySelector('img')!;
        const deadline = performance.now() + 3000;
        const sample = () => {
          if (el.getAttribute('data-reveal') === 'running')
            requestAnimationFrame(() => {
              const style = getComputedStyle(photo);
              const motion = new DOMMatrix(getComputedStyle(el).transform);
              resolve({
                clip: style.clipPath,
                frameClip: getComputedStyle(el).clipPath,
                opacity: Number(style.opacity) * Number(getComputedStyle(el).opacity),
                scale: motion.a * new DOMMatrix(style.transform).a,
                y: motion.m42,
                aligned:
                  Math.abs(photo.getBoundingClientRect().top - el.getBoundingClientRect().top) < 1,
              });
              // Sample one frame later, once GSAP has rendered the running timeline.
            });
          else if (performance.now() >= deadline) {
            reject(new Error('Photo did not enter its active animation'));
          } else {
            requestAnimationFrame(sample);
          }
        };
        scrollTo(0, scrollY + el.getBoundingClientRect().top - innerHeight + 12);
        requestAnimationFrame(sample);
      }),
  );
}

// Computed style collapses equal edges, so one to four inset values may be reported.
function insetEdges(clip: string) {
  expect(clip).toMatch(/^inset\([\d.]+%( [\d.]+%){0,3}\)$/);
  const [top, right = top, bottom = top, left = right] = clip
    .slice(6, -1)
    .split(' ')
    .map(Number.parseFloat);
  return { top: top!, right: right!, bottom: bottom!, left: left! };
}

test('wide shots open on their own chapter geometry and clear their mask at rest', async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('./');
  await expect(page.locator('.campaign')).toHaveAttribute('data-motion', 'ready');
  await page.evaluate(() => document.fonts.ready);
  // Geometry parts like a mould along a ruled horizontal slit and is never scaled on entrance,
  // so the bar stays sharp.
  const figure = page.locator('.geometry-image');
  await expect(figure).toHaveCSS('clip-path', 'none');
  const first = await enterPhoto(figure);
  // Clipping lives on the frame, never on the photograph.
  expect(first.clip).toBe('none');
  const edges = insetEdges(first.frameClip);
  expect(edges.left).toBe(0);
  expect(edges.right).toBe(0);
  expect(edges.top).toBeCloseTo(edges.bottom, 3);
  expect(edges.top).toBeGreaterThan(0);
  expect(edges.top).toBeLessThanOrEqual(49.5);
  expect(first.scale).toBe(1);
  await expect(figure).toHaveAttribute('data-reveal', 'complete');
  await expect(figure).toHaveCSS('clip-path', 'none');
  // The closing shot is scrubbed on wide screens (V2.6): a deep letterbox that opens to the
  // full frame while the shot settles back, by scroll position, and rests 1:1 and unclipped.
  const shot = page.locator('.reveal-image');
  const photo = shot.locator('img');
  await shot.evaluate((el) =>
    scrollTo(0, scrollY + el.getBoundingClientRect().top - innerHeight * 0.8),
  );
  await page.waitForTimeout(1200);
  const letterbox = insetEdges(await shot.evaluate((el) => getComputedStyle(el).clipPath));
  expect(letterbox.left).toBe(0);
  expect(letterbox.right).toBe(0);
  expect(letterbox.top).toBeCloseTo(letterbox.bottom, 3);
  expect(letterbox.top).toBeGreaterThan(0);
  expect(letterbox.top).toBeLessThanOrEqual(22);
  const scale = await photo.evaluate((el) => new DOMMatrix(getComputedStyle(el).transform).a);
  expect(scale).toBeGreaterThan(1);
  expect(scale).toBeLessThanOrEqual(1.18);
  await shot.evaluate((el) =>
    scrollTo(0, scrollY + el.getBoundingClientRect().top + el.clientHeight / 2 - innerHeight / 2),
  );
  await expect(shot).toHaveCSS('clip-path', 'none');
  await expect
    .poll(() => photo.evaluate((el) => getComputedStyle(el).transform))
    .toMatch(/^(none|matrix\(1, 0, 0, 1, 0, 0\))$/);
});

for (const width of [390, 1440]) {
  test(`Perfect Break stays fully opaque and moves with its frame at ${width}px`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height: 600 });
    await page.goto('./');
    await expect(page.locator('.campaign')).toHaveAttribute('data-motion', 'ready');
    await page.evaluate(() => document.fonts.ready);
    const figure = page.locator('.break-image');
    const photo = figure.locator('.tasting-photo > img');
    await expect(photo).toHaveCSS('opacity', '1');
    const first = await enterPhoto(figure);
    expect(first.opacity).toBe(1);
    expect(first.scale).toBe(1);
    expect(first.aligned).toBe(true);
    expect(first.y).toBeGreaterThan(0);
    expect(first.y).toBeLessThanOrEqual(width === 390 ? 4 : 8);
    await expect(figure).toHaveAttribute('data-reveal', 'complete');
    await expect(photo).toHaveCSS('opacity', '1');
    expect(await figure.evaluate((el) => new DOMMatrix(getComputedStyle(el).transform).m42)).toBe(
      0,
    );
  });
}

test('Geometry settles at once on mobile and desktop when jumped into view', async ({ page }) => {
  for (const width of [390, 1440]) {
    await page.setViewportSize({ width, height: 600 });
    await page.goto('./');
    await expect(page.locator('.campaign')).toHaveAttribute('data-motion', 'ready');
    await page.evaluate(() => document.fonts.ready);
    const figure = page.locator('.geometry-image');
    await figure.evaluate((el) =>
      scrollTo(0, scrollY + el.getBoundingClientRect().top - innerHeight * 0.45),
    );
    await expect(figure).toHaveAttribute('data-reveal', 'complete');
    await expect(figure).toHaveCSS('clip-path', 'none');
    await expect(figure.locator('img')).toHaveCSS('clip-path', 'none');
  }
});

test('in the held sequence the sensory notes have no second entrance', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('./');
  await expect(page.locator('.campaign')).toHaveAttribute('data-cut', 'on');
  await page.locator('#break').evaluate((el) => el.scrollIntoView());
  await page.waitForTimeout(400);
  for (const note of await page.locator('.sensory-note').all()) {
    await expect(note).not.toHaveAttribute('data-reveal', /pending|running/);
    await expect(note).toHaveCSS('opacity', '1');
  }
  await expect(page.locator('#break .sensory-notes')).toHaveCSS('opacity', '1');
});

test('sensory list items reveal once as paired readable units', async ({ page }) => {
  // V2.11: on cinema screens (1024x640 and up) the notes come up with the settling stage of
  // the held sequence instead (see the next test), so the stagger is read on a short screen.
  await page.setViewportSize({ width: 1440, height: 600 });
  await page.goto('./');
  await expect(page.locator('.campaign')).toHaveAttribute('data-motion', 'ready');
  await page
    .locator('.sensory-list')
    .evaluate((el) => scrollTo(0, scrollY + el.getBoundingClientRect().top - innerHeight - 80));
  await page.mouse.wheel(0, 600);
  const notes = page.locator('.sensory-note');
  await expect(notes.first()).toHaveAttribute('data-reveal', 'running');
  for (const note of await notes.all())
    await expect(note).toHaveAttribute('data-reveal', 'complete');
  await page.evaluate(() => scrollTo(0, 0));
  await page.locator('.sensory-list').scrollIntoViewIfNeeded();
  for (const note of await notes.all()) await expect(note).toHaveCSS('opacity', '1');
});

for (const width of [320, 390, 768, 1024, 1440, 1920]) {
  test(`chapter motion settles and stays completed after reversal and resize ${width}px`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height: 600 });
    await page.goto('./');
    await expect(page.locator('.campaign')).toHaveAttribute('data-motion', 'ready');
    await page.getByRole('button', { name: 'Pause film' }).click();
    // From 1024px the Signature entrance is scrubbed by scroll position (V2.5), not once-only.
    for (const selector of [
      ...(width >= 1024 ? [] : ['.signature-image']),
      '.geometry-image',
      '.break-image',
      '.sensory-intro',
      '.sensory-note',
      // From 1024px the closing shot is scrubbed too (V2.6).
      ...(width >= 1024 ? [] : ['.reveal-image']),
    ]) {
      for (const node of await page.locator(selector).all()) {
        await node.evaluate((el) =>
          scrollTo(0, scrollY + el.getBoundingClientRect().top - innerHeight * 0.45),
        );
        await expect(node).toHaveAttribute('data-reveal', 'complete');
        expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(
          true,
        );
      }
    }
    await page.evaluate(() => scrollTo(0, 0));
    await page.locator('.sensory-list').scrollIntoViewIfNeeded();
    await page.setViewportSize({ width: width <= 768 ? 1440 : 390, height: 600 });
    for (const note of await page.locator('.sensory-note').all()) {
      await expect(note).toHaveAttribute('data-reveal', 'complete');
      await expect(note).toHaveCSS('opacity', '1');
      expect(await note.evaluate((el) => new DOMMatrix(getComputedStyle(el).transform).m42)).toBe(
        0,
      );
    }
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await expect(page.locator('.campaign')).toHaveAttribute('data-motion', 'reduced');
    await expect(page.locator('[data-reveal]')).toHaveCount(0);
    await expect(page.locator('.geometry-image img')).toHaveCSS('clip-path', 'none');
    await expect(page.locator('video')).toHaveCount(0);
    await expect(page.locator('.film')).toHaveAttribute('data-playback', 'static');
    await page.emulateMedia({ reducedMotion: 'no-preference' });
    await expect(page.getByRole('button', { name: 'Play film', exact: true })).toBeVisible();
    await expect(page.locator('video')).toHaveCount(0);
  });
}

// Tagged @timing: it runs after the main suite, on its own, so sibling browsers cannot starve
// the frames it samples (see playwright.config.ts).
test(
  'sensory stagger has distinct starts while terms stay paired with descriptions',
  {
    tag: '@timing',
  },
  async ({ page }) => {
    // V2.11: read on a short screen; cinema screens bring the notes up with the held stage.
    await page.setViewportSize({ width: 1440, height: 600 });
    await page.goto('./');
    await expect(page.locator('.campaign')).toHaveAttribute('data-motion', 'ready');
    await page
      .locator('.sensory-list')
      .evaluate((el) => scrollTo(0, scrollY + el.getBoundingClientRect().top - innerHeight - 80));
    await settleAfterJump(page);
    // Phase 4A: the stagger is read from the notes' own positions, sampled together in each
    // frame, rather than from the frame each was first seen moving: a 100 ms stall on a loaded
    // machine could show two notes starting in the same frame (a difference of 0 ms) although
    // they started 100 ms apart. A later note must never be ahead of an earlier one, and while
    // they travel each must visibly trail the one before it.
    const recording = page.locator('.sensory-note').evaluateAll(
      (elements) =>
        new Promise<number[][]>((resolve) => {
          const start = performance.now();
          const frames: number[][] = [];
          const sample = () => {
            frames.push(elements.map((el) => new DOMMatrix(getComputedStyle(el).transform).m42));
            if (performance.now() - start < 1400) requestAnimationFrame(sample);
            else resolve(frames);
          };
          requestAnimationFrame(sample);
        }),
    );
    await page.mouse.wheel(0, 600);
    const frames = await recording;
    const initial = Math.max(...frames.flat());
    expect(initial).toBeGreaterThan(1);
    // Every note travelled and came to rest.
    for (let index = 0; index < 3; index++)
      expect(frames.some((frame) => frame[index]! > 0.01 && frame[index]! < initial - 0.2)).toBe(
        true,
      );
    // Never out of order, and each one clearly behind the one before at some moment.
    for (const frame of frames) {
      expect(frame[0]!).toBeLessThanOrEqual(frame[1]! + 0.01);
      expect(frame[1]!).toBeLessThanOrEqual(frame[2]! + 0.01);
    }
    expect(frames.some((frame) => frame[1]! - frame[0]! > 0.5)).toBe(true);
    expect(frames.some((frame) => frame[2]! - frame[1]! > 0.5)).toBe(true);
    for (const note of await page.locator('.sensory-note').all()) {
      await expect(note).toHaveAttribute('data-reveal', 'complete');
      const pair = await note.evaluate((el) => [
        getComputedStyle(el.querySelector('dt')!).transform,
        getComputedStyle(el.querySelector('dd')!).transform,
      ]);
      expect(pair).toEqual(['none', 'none']);
    }
  },
);

test('enlarged mobile notes wait for their own viewport entry', async ({ page, baseURL }) => {
  await page.setViewportSize({ width: 320, height: 600 });
  await page.route(baseURL!, async (route) => {
    const response = await route.fetch();
    const html = await response.text();
    expect(html).toContain('<head>');
    await route.fulfill({
      response,
      body: html.replace('<head>', '<head><style>html{font-size:200%}</style>'),
    });
  });
  await page.goto('./');
  await expect(page.locator('.campaign')).toHaveAttribute('data-motion', 'ready');
  const notes = page.locator('.sensory-note');
  await notes
    .first()
    .evaluate((el) => scrollTo(0, scrollY + el.getBoundingClientRect().top - innerHeight - 80));
  await page.mouse.wheel(0, 230);
  await expect(notes.first()).toHaveAttribute('data-reveal', 'complete');
  expect((await notes.last().boundingBox())!.y).toBeGreaterThan(600);
  await expect(notes.last()).toHaveAttribute('data-reveal', 'pending');
  await expect(notes.last()).toHaveCSS('opacity', '1');
  await expect(notes.last()).toHaveCSS('transform', 'none');
  await notes.last().scrollIntoViewIfNeeded();
  await expect(notes.last()).toHaveAttribute('data-reveal', 'complete');
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
});

test('partial initialization failure restores content and removes pending state', async ({
  page,
  baseURL,
}) => {
  await page.goto('./');
  await expect(page.locator('.campaign')).toHaveAttribute('data-motion', 'ready');
  const result = await page.evaluate(async (url) => {
    const { mountMotion } = (await import(url)) as {
      mountMotion: (root: HTMLElement) => () => void;
    };
    const fixture = document.createElement('div');
    fixture.innerHTML =
      document.querySelector('#signature')!.outerHTML +
      document.querySelector('#geometry')!.outerHTML;
    for (const node of fixture.querySelectorAll('[data-reveal]'))
      node.removeAttribute('data-reveal');
    // Clone only markup; the page's scrubbed poses are live inline styles.
    for (const node of fixture.querySelectorAll<HTMLElement>('[style]')) {
      node.style.removeProperty('transform');
      node.style.removeProperty('opacity');
      node.style.removeProperty('clip-path');
    }
    document.body.append(fixture);
    const query = fixture.querySelectorAll.bind(fixture);
    fixture.querySelectorAll = ((selector: string) => {
      if (selector === '.geometry-image') throw new Error('simulated setup failure');
      return query(selector);
    }) as typeof fixture.querySelectorAll;
    let failed = false;
    try {
      mountMotion(fixture);
    } catch {
      failed = true;
    }
    const restored = Array.from(fixture.querySelectorAll<HTMLElement>('[style]')).every(
      (el) => !el.style.transform && !el.style.opacity && !el.style.clipPath,
    );
    const pending = fixture.querySelectorAll('[data-reveal]').length;
    fixture.remove();
    return { failed, restored, pending };
  }, new URL(runtimeFile, baseURL!).href);
  expect(result).toEqual({ failed: true, restored: true, pending: 0 });
});

test('fast scrolling and repeated chapter navigation leave no partial reveals', async ({
  page,
}) => {
  await page.goto('./');
  await expect(page.locator('.campaign')).toHaveAttribute('data-motion', 'ready');
  await page.getByRole('button', { name: 'Pause film' }).click();
  await page.mouse.wheel(0, 100000);
  await page.waitForTimeout(1200);
  await page.mouse.wheel(0, -100000);
  await page.getByRole('link', { name: 'Geometry', exact: true }).first().click();
  await expect(page.locator('.geometry-image')).toHaveAttribute('data-reveal', 'complete');
  await expect(page.locator('.geometry-image img')).toHaveCSS('clip-path', 'none');
  await page.getByRole('link', { name: 'Back to top' }).click();
  await page.getByRole('link', { name: 'The break', exact: true }).first().click();
  for (const note of await page.locator('.sensory-note').all()) {
    await note.scrollIntoViewIfNeeded();
    await expect(note).toHaveAttribute('data-reveal', 'complete');
    await expect(note).toHaveCSS('opacity', '1');
  }
  await expect(page.locator('.pin-spacer')).toHaveCount(0);
  await expect(page.locator('.film')).toHaveAttribute('data-playback', 'paused');
});

test('repeated real mounts clean up masks, styles and callbacks after destroy', async ({
  page,
  baseURL,
}) => {
  await page.goto('./');
  await expect(page.locator('.campaign')).toHaveAttribute('data-motion', 'ready');
  const result = await page.evaluate(async (url) => {
    const { mountMotion } = (await import(url)) as {
      mountMotion: (root: HTMLElement) => () => void;
    };
    const results: boolean[] = [];
    for (let cycle = 0; cycle < 4; cycle++) {
      const fixture = document.createElement('div');
      fixture.innerHTML =
        document.querySelector('#geometry')!.outerHTML +
        document.querySelector('#break')!.outerHTML;
      // Clone only markup; the fixture must not inherit active inline animation state.
      for (const node of fixture.querySelectorAll<HTMLElement>('[style]')) {
        node.style.removeProperty('transform');
        node.style.removeProperty('opacity');
        node.style.removeProperty('clip-path');
      }
      document.body.append(fixture);
      const stop = mountMotion(fixture);
      fixture.scrollIntoView();
      await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
      stop();
      stop();
      let writes = 0;
      const observer = new MutationObserver((entries) => {
        writes += entries.length;
      });
      observer.observe(fixture, {
        subtree: true,
        attributes: true,
        attributeFilter: ['style', 'data-reveal'],
      });
      window.dispatchEvent(new Event('resize'));
      scrollBy(0, -120);
      await new Promise((r) => setTimeout(r, 300));
      const clean = Array.from(fixture.querySelectorAll<HTMLElement>('[style]')).every(
        (el) => !el.style.transform && !el.style.opacity && !el.style.clipPath,
      );
      results.push(
        clean &&
          writes === 0 &&
          fixture.querySelectorAll('[data-reveal]').length === 0 &&
          !fixture.dataset.motion,
      );
      observer.disconnect();
      fixture.remove();
    }
    return results;
  }, new URL(runtimeFile, baseURL!).href);
  expect(result).toEqual([true, true, true, true]);
});

test('stagger prepares delayed notes together before their movement begins', async ({ page }) => {
  // V2.11: on cinema screens (1024x640 and up) the notes come up with the settling stage of
  // the held sequence instead (see the next test), so the stagger is read on a short screen.
  await page.setViewportSize({ width: 1440, height: 600 });
  await page.goto('./');
  await expect(page.locator('.campaign')).toHaveAttribute('data-motion', 'ready');
  await page
    .locator('.sensory-list')
    .evaluate((el) => scrollTo(0, scrollY + el.getBoundingClientRect().top - innerHeight - 80));
  const sample = page.locator('.sensory-note').evaluateAll(
    (nodes) =>
      new Promise<number[]>((resolve) => {
        const read = () => {
          if (nodes.every((node) => (node as HTMLElement).dataset.reveal === 'running'))
            resolve(nodes.map((node) => Number(getComputedStyle(node).opacity)));
          else requestAnimationFrame(read);
        };
        requestAnimationFrame(read);
      }),
  );
  await page.mouse.wheel(0, 600);
  const opacity = await sample;
  expect(opacity.every((value) => value >= 0.75 && value < 1)).toBe(true);
});

for (const change of ['resize', 'reduce'] as const) {
  test(`active Geometry mask restores immediately on ${change}`, async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('./');
    await expect(page.locator('.campaign')).toHaveAttribute('data-motion', 'ready');
    await page.evaluate(() => document.fonts.ready);
    const first = await enterPhoto(page.locator('.geometry-image'));
    expect(first.frameClip).not.toBe('none');
    if (change === 'resize') await page.setViewportSize({ width: 390, height: 600 });
    else await page.emulateMedia({ reducedMotion: 'reduce' });
    await expect(page.locator('.geometry-image')).toHaveCSS('clip-path', 'none');
    await expect(page.locator('.geometry-image img')).toHaveCSS('clip-path', 'none');
    if (change === 'resize')
      await expect(page.locator('.geometry-image')).toHaveAttribute('data-reveal', 'complete');
    else await expect(page.locator('[data-reveal]')).toHaveCount(0);
  });
}

test('a pending sensory stagger reverts on reduced motion and never replays', async ({ page }) => {
  // V2.11: on cinema screens (1024x640 and up) the notes come up with the settling stage of
  // the held sequence instead (see the next test), so the stagger is read on a short screen.
  await page.setViewportSize({ width: 1440, height: 600 });
  await page.goto('./');
  await expect(page.locator('.campaign')).toHaveAttribute('data-motion', 'ready');
  await page
    .locator('.sensory-list')
    .evaluate((el) => scrollTo(0, scrollY + el.getBoundingClientRect().top - innerHeight - 80));
  await page.mouse.wheel(0, 600);
  await expect(page.locator('.sensory-note').first()).toHaveAttribute('data-reveal', 'running');
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await expect(page.locator('.campaign')).toHaveAttribute('data-motion', 'reduced');
  for (const note of await page.locator('.sensory-note').all()) {
    await expect(note).toHaveCSS('opacity', '1');
    await expect(note).toHaveCSS('transform', 'none');
  }
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await expect(page.locator('.campaign')).toHaveAttribute('data-motion', 'ready');
  for (const note of await page.locator('.sensory-note').all())
    await expect(note).toHaveAttribute('data-reveal', 'complete');
});
