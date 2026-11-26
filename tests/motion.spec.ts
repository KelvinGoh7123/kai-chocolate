import { readFileSync, writeFileSync } from 'node:fs';
import { expect, test } from '@playwright/test';
const manifest = JSON.parse(
  readFileSync(
    new URL('../.svelte-kit/output/client/.vite/manifest.json', import.meta.url),
    'utf8',
  ),
) as Record<string, { file: string }>;
const runtimeFile = manifest['src/lib/motion/runtime.ts']!.file;

for (const width of [320, 390, 768, 1024, 1440, 1920]) {
  test(`native scroll storytelling ${width}px`, async ({ page }, info) => {
    await page.setViewportSize({ width, height: 900 });
    const errors: string[] = [];
    page.on('pageerror', (e) => errors.push(e.message));
    page.on('console', (m) => {
      if (m.type() === 'error') errors.push(m.text());
    });
    await page.goto('./');
    const campaign = page.locator('.campaign');
    await expect(campaign).toHaveAttribute('data-motion', 'ready');
    await expect(campaign).toHaveAttribute(
      'data-motion-variant',
      width <= 768 ? 'mobile' : 'desktop',
    );
    await expect(page.locator('.film')).toHaveAttribute('data-playback', 'playing');
    await page.getByRole('button', { name: 'Pause film' }).click();
    const pausedTime = await page
      .locator('video')
      .evaluate((el) => (el as HTMLVideoElement).currentTime);
    for (const id of ['signature', 'geometry', 'break', 'liquid', 'reveal']) {
      await page.locator(`#${id}`).scrollIntoViewIfNeeded();
      await expect(page.locator(`#${id} h2`)).toBeVisible();
      await expect
        .poll(() => page.evaluate(() => document.documentElement.scrollWidth <= innerWidth))
        .toBe(true);
    }
    await page.screenshot({ path: info.outputPath(`motion-end-${width}.png`) });
    for (const id of ['liquid', 'break', 'geometry', 'signature'])
      await page.locator(`#${id}`).scrollIntoViewIfNeeded();
    await expect
      .poll(() =>
        page
          .locator('#signature-title .title-word')
          .evaluate((el) => Number(getComputedStyle(el).opacity)),
      )
      .toBe(1);
    // Native fast jumps and reversal must not replay completed text reveals or move focus.
    await page.evaluate(() => {
      scrollTo(0, document.body.scrollHeight);
      scrollTo(0, 0);
    });
    await expect(page.locator('.film')).toHaveAttribute('data-playback', 'paused');
    expect(
      await page.locator('video').evaluate((el) => (el as HTMLVideoElement).currentTime),
    ).toBeCloseTo(pausedTime, 1);
    await page.locator('#geometry').scrollIntoViewIfNeeded();
    await expect(page.locator('.geometry-image')).toHaveAttribute('data-reveal', 'complete');
    await expect(page.locator('.geometry-image img')).toHaveCSS('clip-path', 'none');
    const geometryRest = await page
      .locator('.geometry-image img')
      .evaluate((el) => getComputedStyle(el).transform);
    // From 1024px the bar is held and slowly pushed in before the break (V2.5): its pose is a
    // function of scroll position only, so scrolling down and back returns exactly to rest.
    await page.evaluate(() => scrollBy(0, 150));
    await page.evaluate(() => new Promise((r) => requestAnimationFrame(() => r(null))));
    await page.evaluate(() => scrollBy(0, -150));
    await expect
      .poll(() =>
        page.locator('.geometry-image img').evaluate((el) => getComputedStyle(el).transform),
      )
      .toBe(geometryRest);
    await page.locator('#liquid').scrollIntoViewIfNeeded();
    const flowBefore = await page
      .locator('.liquid-image img')
      .evaluate((el) => getComputedStyle(el).transform);
    await page.evaluate(() => scrollBy(0, 150));
    await expect
      .poll(() =>
        page.locator('.liquid-image img').evaluate((el) => getComputedStyle(el).transform),
      )
      .not.toBe(flowBefore);
    await page.screenshot({ path: info.outputPath(`motion-liquid-${width}.png`) });
    await page.reload();
    await expect(campaign).toHaveAttribute('data-motion', 'ready');
    await expect(page.locator('#liquid h2')).toBeVisible();
    expect(await page.locator('.pin-spacer').count()).toBe(0);
    expect(errors).toEqual([]);
  });
}

test('motion preference changes restore static content and rebuild responsive variants', async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  const runtimeRequests: string[] = [];
  page.on('request', (r) => {
    if (r.url().endsWith(runtimeFile)) runtimeRequests.push(r.url());
  });
  await page.goto('./');
  await expect(page.locator('.campaign')).toHaveAttribute('data-motion', 'reduced');
  expect(runtimeRequests).toEqual([]);
  await expect(page.locator('video')).toHaveCount(0);
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await expect(page.locator('.campaign')).toHaveAttribute('data-motion', 'ready');
  await page.locator('#signature').scrollIntoViewIfNeeded();
  await expect
    .poll(() =>
      page
        .locator('#signature-title .title-word')
        .evaluate((el) => Number(getComputedStyle(el).opacity)),
    )
    .toBe(1);
  await expect(page.locator('#signature-title .title-word')).toHaveCSS(
    'transform',
    'matrix(1, 0, 0, 1, 0, 0)',
  );
  for (const width of [390, 1440, 390, 1024]) {
    await page.setViewportSize({ width, height: 900 });
    await expect(page.locator('.campaign')).toHaveAttribute(
      'data-motion-variant',
      width <= 768 ? 'mobile' : 'desktop',
    );
    await expect
      .poll(() =>
        page
          .locator('#signature-title .title-word')
          .evaluate((el) => Number(getComputedStyle(el).opacity)),
      )
      .toBe(1);
    expect(
      await page
        .locator('#signature-title .title-word')
        .evaluate((el) => new DOMMatrix(getComputedStyle(el).transform).m42),
    ).toBe(0);
    await page.locator('#signature-title .title-word').scrollIntoViewIfNeeded();
    const lowestOpacity = await page.locator('#signature-title .title-word').evaluate(
      (el) =>
        new Promise<number>((resolve) => {
          let lowest = 1;
          let frames = 0;
          const sample = () => {
            lowest = Math.min(lowest, Number(getComputedStyle(el).opacity));
            if (++frames < 12) requestAnimationFrame(sample);
            else resolve(lowest);
          };
          requestAnimationFrame(sample);
        }),
    );
    expect(lowestOpacity).toBe(1);
  }
  await page.locator('#liquid').scrollIntoViewIfNeeded();
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await expect(page.locator('.campaign')).toHaveAttribute('data-motion', 'reduced');
  await expect
    .poll(() => page.locator('.liquid-image img').evaluate((el) => getComputedStyle(el).transform))
    .toBe('none');
  for (const el of await page.locator('h1,h2,main p').all())
    expect(await el.evaluate((el) => getComputedStyle(el).opacity)).toBe('1');
});

test('optional motion download failure preserves static navigation and video', async ({ page }) => {
  await page.route(`**/${runtimeFile}`, (r) => r.abort());
  await page.goto('./');
  await expect(page.locator('.campaign')).toHaveAttribute('data-motion', 'unavailable');
  await expect(page.locator('.film')).toHaveAttribute('data-playback', 'playing');
  await page.getByRole('button', { name: 'Pause film' }).click();
  await page.getByRole('link', { name: 'Geometry', exact: true }).first().click();
  await expect(page).toHaveURL(/#geometry$/);
  // The opening credits settle from 70% opacity in CSS during the first second (V2.3), so a
  // fast run can read them mid-sequence; what matters is that nothing stays faded.
  for (const el of await page.locator('h1,h2,main p').all())
    await expect.poll(() => el.evaluate((el) => getComputedStyle(el).opacity)).toBe('1');
});

test('real GSAP context cleanup removes styles and remains inert on resize', async ({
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
    fixture.innerHTML = document.querySelector('#geometry')!.outerHTML;
    // Clone only markup; the page's scrubbed poses are live inline styles.
    for (const node of fixture.querySelectorAll<HTMLElement>('[style]')) {
      node.style.removeProperty('transform');
      node.style.removeProperty('opacity');
      node.style.removeProperty('clip-path');
    }
    document.body.append(fixture);
    const stop = mountMotion(fixture);
    const figure = fixture.querySelector('.geometry-image')!;
    scrollTo(0, scrollY + figure.getBoundingClientRect().top - innerHeight + 12);
    const animated = await new Promise<boolean>((resolve) => {
      const photo = figure as HTMLElement;
      const deadline = performance.now() + 3000;
      const sample = () => {
        if (photo.style.clipPath) resolve(true);
        else if (performance.now() >= deadline) resolve(false);
        else requestAnimationFrame(sample);
      };
      requestAnimationFrame(sample);
    });
    stop();
    stop();
    const restored = Array.from(fixture.querySelectorAll<HTMLElement>('[style]')).every(
      (el) => !el.style.transform && !el.style.opacity && !el.style.clipPath,
    );
    window.dispatchEvent(new Event('resize'));
    await new Promise((resolve) => setTimeout(resolve, 300));
    const inert = Array.from(fixture.querySelectorAll<HTMLElement>('[style]')).every(
      (el) => !el.style.transform && !el.style.opacity && !el.style.clipPath,
    );
    fixture.id = 'cleanup-fixture';
    return { animated, restored, inert };
  }, new URL(runtimeFile, baseURL!).href);
  expect(result).toEqual({ animated: true, restored: true, inert: true });
  await page.setViewportSize({ width: 390, height: 900 });
  await page.locator('#cleanup-fixture').scrollIntoViewIfNeeded();
  await expect
    .poll(() =>
      page
        .locator('#cleanup-fixture .geometry-image img')
        .evaluate((el) => getComputedStyle(el).transform),
    )
    .toBe('none');
  await page.locator('#cleanup-fixture').evaluate((el) => el.remove());
});

test('record optional-motion startup observations without treating them as a benchmark', async ({
  browser,
  baseURL,
}, info) => {
  const observations = [];
  for (const blocked of [false, true]) {
    const context = await browser.newContext();
    const page = await context.newPage();
    if (blocked) await page.route(`**/${runtimeFile}`, (r) => r.abort());
    await page.goto(baseURL!);
    await expect(page.locator('.film')).toHaveAttribute('data-playback', 'playing');
    observations.push({
      motionBlocked: blocked,
      ...(await page.evaluate(() => ({
        videoPlayingObservedMs: performance.now(),
        scripts: performance
          .getEntriesByType('resource')
          .filter((r) => r.name.endsWith('.js'))
          .map((r) => ({ url: r.name, bytes: (r as PerformanceResourceTiming).encodedBodySize })),
      }))),
    });
    const scrolling = await page.evaluate(async () => {
      let shift = 0;
      const observer = new PerformanceObserver((list) => {
        for (const entry of list.getEntries()) {
          const item = entry as PerformanceEntry & { value: number; hadRecentInput: boolean };
          if (!item.hadRecentInput) shift += item.value;
        }
      });
      observer.observe({ type: 'layout-shift', buffered: true });
      const intervals: number[] = [];
      let last = performance.now();
      const distance = document.documentElement.scrollHeight - innerHeight;
      for (let step = 0; step < 90; step++) {
        scrollTo(0, distance * (step <= 45 ? step / 45 : (90 - step) / 45));
        await new Promise((resolve) => requestAnimationFrame(resolve));
        const now = performance.now();
        intervals.push(now - last);
        last = now;
      }
      observer.disconnect();
      intervals.sort((a, b) => a - b);
      return {
        clsObserved: shift,
        frameMedianMs: intervals[45],
        frame95Ms: intervals[85],
        maxFrameMs: intervals[89],
      };
    });
    Object.assign(observations[observations.length - 1]!, { scrolling });
    await context.close();
  }
  writeFileSync(
    info.outputPath('startup-observations.json'),
    JSON.stringify(observations, null, 2),
  );
  await info.attach('startup-observations', {
    body: JSON.stringify(observations, null, 2),
    contentType: 'application/json',
  });
});

for (const width of [390, 768, 1440]) {
  test(`scroll composition sequence ${width}px`, async ({ page }, info) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('./');
    await expect(page.locator('.campaign')).toHaveAttribute('data-motion', 'ready');
    for (const section of ['geometry', 'liquid'])
      for (const progress of [0.25, 0.5, 0.75]) {
        await page.locator(`#${section}`).evaluate((el, progress) => {
          const box = el.getBoundingClientRect();
          scrollTo(0, scrollY + box.top - innerHeight + progress * (box.height + innerHeight));
        }, progress);
        await page.evaluate(
          () =>
            new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve))),
        );
        await page.screenshot({
          path: info.outputPath(`scroll-${section}-${width}-${progress}.png`),
        });
        expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(
          true,
        );
      }
  });
}
