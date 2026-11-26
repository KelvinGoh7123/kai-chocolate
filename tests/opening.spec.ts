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
