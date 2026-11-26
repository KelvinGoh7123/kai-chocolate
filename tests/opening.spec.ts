import { expect, test } from '@playwright/test';

// KAI V2.3: the opening title sequence is CSS that starts with the first paint. Scripts never
// touch the name, so it cannot be shown at rest, hidden at hydration and revealed a second time.
const opening = [
  '.title-midnight',
  '.title-caramel',
  '.hero-tagline',
  '.hero-description',
  '.explore',
];

test('the name rises once from the first paint and scripts never re-hide it', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.addInitScript((selectors) => {
    const writes: string[] = [];
    (window as unknown as { openingWrites: string[] }).openingWrites = writes;
    new MutationObserver((records) => {
      for (const record of records) {
        const el = record.target as Element;
        if (selectors.some((selector) => el.matches(selector)))
          writes.push(`${el.className}: ${el.getAttribute('style')}`);
      }
    }).observe(document, { subtree: true, attributes: true, attributeFilter: ['style'] });
  }, opening);
  await page.goto('./');
  await expect(page.locator('.campaign')).toHaveAttribute('data-motion', 'ready');
  const animations = await page.evaluate((selectors) => {
    const name = (selector: string) => getComputedStyle(document.querySelector(selector)!);
    // Svelte scopes keyframe names with a component hash prefix.
    return selectors.map((selector) => name(selector).animationName.replace(/^svelte-\w+-/, ''));
  }, opening);
  expect(animations).toEqual([
    'title-rise',
    'title-rise',
    'credit-settle',
    'credit-settle',
    'credit-settle',
  ]);
  // Once settled, nothing is left clipped or offset.
  await expect
    .poll(() =>
      page.evaluate(() =>
        [...document.querySelectorAll('.hero-title .title-line')].map((el) => {
          const style = getComputedStyle(el);
          return `${style.clipPath} ${style.transform}`;
        }),
      ),
    )
    .toEqual(['none none', 'none none']);
  await page.waitForTimeout(800);
  expect(
    await page.evaluate(() => (window as unknown as { openingWrites: string[] }).openingWrites),
  ).toEqual([]);
});

test('reduced motion opens on the resting title with no entrance', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('./');
  for (const selector of [...opening, '.site-header .wordmark'])
    expect(await page.locator(selector).evaluate((el) => getComputedStyle(el).animationName)).toBe(
      'none',
    );
});

test('without JavaScript the title sequence still completes on the resting layout', async ({
  browser,
  baseURL,
}) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto(baseURL!);
  await expect
    .poll(() =>
      page.evaluate(() =>
        [...document.querySelectorAll('.hero-title .title-line')].map(
          (el) => getComputedStyle(el).clipPath,
        ),
      ),
    )
    .toEqual(['none', 'none']);
  await expect(page.locator('.title-midnight')).toBeVisible();
  await expect(page.locator('.title-caramel')).toBeVisible();
  await context.close();
});

// KAI V2.6: scrolling away from the opening turns it into the first chapter. The stage that
// holds the film recedes and the two words leave outward, by scroll position only; the film's
// own element, playback and controls are never touched, and the CSS title lines are never
// written to.
const settle = (page: import('@playwright/test').Page) =>
  page.evaluate(
    () => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(() => r(null)))),
  );
const matrix = (page: import('@playwright/test').Page, selector: string) =>
  page.locator(selector).evaluate((el) => {
    const m = new DOMMatrix(getComputedStyle(el).transform);
    return { scale: m.a, x: m.m41, y: m.m42 };
  });

for (const [width, height] of [
  [1440, 900],
  [390, 844],
] as const) {
  test(`the opening recedes into Signature on native scroll ${width}x${height}`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height });
    await page.goto('./');
    await expect(page.locator('.campaign')).toHaveAttribute('data-motion', 'ready');
    await expect(page.locator('.film')).toHaveAttribute('data-playback', 'playing');
    const lines = () =>
      page.evaluate(() =>
        [...document.querySelectorAll('.hero-title .title-line')].map((el) =>
          el.getAttribute('style'),
        ),
      );
    // Halfway out of the hero: the film's stage has receded and the words are leaving.
    await page.evaluate(() =>
      scrollTo(0, document.querySelector<HTMLElement>('.hero')!.offsetHeight * 0.5),
    );
    await settle(page);
    const media = await matrix(page, '.hero-media');
    expect(media.scale).toBeLessThan(1);
    expect(media.scale).toBeGreaterThanOrEqual(width >= 1024 ? 0.8 : 0.9);
    expect((await matrix(page, '.title-midnight .hero-word')).x).toBeLessThan(-10);
    expect((await matrix(page, '.title-caramel .hero-word')).x).toBeGreaterThan(10);
    if (width >= 1024) expect((await matrix(page, '.hero-stage')).y).toBeGreaterThan(0);
    // Playback is untouched by scrolling, and nothing leaves the page sideways.
    await expect(page.locator('.film')).toHaveAttribute('data-playback', 'playing');
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(
      true,
    );
    // Back at the top: the title card is exactly the resting layout.
    await page.evaluate(() => scrollTo(0, 0));
    await settle(page);
    for (const selector of ['.hero-media', '.title-midnight .hero-word', '.hero-stage']) {
      const pose = await matrix(page, selector);
      expect([pose.scale, pose.x, pose.y]).toEqual([1, 0, 0]);
    }
    expect(await lines()).toEqual([null, null]);
    // The controls still work after the round trip.
    await page.getByRole('button', { name: 'Pause film' }).click();
    await expect(page.locator('.film')).toHaveAttribute('data-playback', 'paused');
  });
}

test('the Signature wrapper opens from a window on wide screens and rests unclipped', async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('./');
  await expect(page.locator('.campaign')).toHaveAttribute('data-motion', 'ready');
  const placeSignature = (y: number) =>
    page
      .locator('#signature')
      .evaluate((el, y) => scrollTo(0, scrollY + el.getBoundingClientRect().top - y), y);
  await placeSignature(900 * 0.55);
  await page.waitForTimeout(900);
  const clip = await page
    .locator('.signature-image')
    .evaluate((el) => getComputedStyle(el).clipPath);
  // Computed style collapses equal edges, so one to four inset values may be reported.
  const [top, right = top, bottom = top, left = right] = clip
    .replace(/^inset\(|\)$/g, '')
    .split(' ')
    .map(Number.parseFloat);
  expect(top).toBe(0);
  expect(right).toBeGreaterThan(0);
  expect(right).toBeLessThanOrEqual(35.5);
  expect(left).toBeCloseTo(right!, 3);
  expect(bottom).toBe(0);
  // At rest the window has opened completely, the shade is gone and the words flank it.
  await placeSignature(0);
  await expect(page.locator('.signature-image')).toHaveCSS('clip-path', 'none');
  await expect(page.locator('.signature-shade')).toHaveCSS('opacity', '0');
  await expect(page.locator('#signature-title .title-word')).toHaveCSS(
    'transform',
    'matrix(1, 0, 0, 1, 0, 0)',
  );
});

for (const width of [390, 768]) {
  test(`the Signature wrapper is never left in shadow on phones and tablets ${width}px`, async ({
    page,
  }) => {
    // V2.5 left the shade at full opacity after the phone entrance, hiding the wrapper.
    await page.setViewportSize({ width, height: 844 });
    await page.goto('./');
    await expect(page.locator('.campaign')).toHaveAttribute('data-motion', 'ready');
    await page
      .locator('.signature-image')
      .evaluate((el) => scrollTo(0, scrollY + el.getBoundingClientRect().top - innerHeight + 40));
    await page.mouse.wheel(0, 300);
    await expect(page.locator('.signature-image')).toHaveAttribute('data-reveal', 'complete');
    await expect(page.locator('.signature-shade')).toHaveCSS('opacity', '0');
    await expect(page.locator('.signature-image')).toHaveCSS('clip-path', 'none');
  });
}
