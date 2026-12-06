import { expect, test } from '@playwright/test';

// KAI Phase 4E — release candidate. Without scripts nothing measures the header, so where
// enlarged text could wrap it over "Midnight" it stands in the page's flow; a phone on its side
// docks the sound control only while sound is on; small controls get a 44 px touch area.

test('without scripts a phone on its side keeps the header above the title card', async ({
  browser,
}) => {
  const context = await browser.newContext({
    javaScriptEnabled: false,
    viewport: { width: 844, height: 390 },
  });
  const page = await context.newPage();
  await page.goto('./');
  const header = page.locator('.site-header');
  await expect(header).toHaveCSS('position', 'static');
  const head = (await header.boundingBox())!;
  const film = (await page.locator('.film-rectangle').boundingBox())!;
  const midnight = (await page.locator('.title-midnight .hero-word').boundingBox())!;
  // The card starts below the header, still the whole picture, and "Midnight" stands in it.
  expect(film.y).toBeGreaterThanOrEqual(head.y + head.height - 1);
  expect(Math.abs(film.height - 390)).toBeLessThanOrEqual(1);
  expect(midnight.y).toBeGreaterThan(head.y + head.height);
  await expect(
    page.getByRole('navigation', { name: 'Main navigation' }).getByRole('link'),
  ).toHaveCount(3);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  await context.close();
});

test('without scripts a desktop keeps the floating header at the reader’s text size', async ({
  browser,
}) => {
  // 1920 px is wider than 64em at the default text size, so nothing can wrap the header.
  const context = await browser.newContext({
    javaScriptEnabled: false,
    viewport: { width: 1920, height: 1080 },
  });
  const page = await context.newPage();
  await page.goto('./');
  await expect(page.locator('.site-header')).toHaveCSS('position', 'absolute');
  const film = (await page.locator('.film-rectangle').boundingBox())!;
  expect(film.y).toBeCloseTo(0, 0);
  await context.close();
});

test('with scripts a phone on its side keeps the floating title card', async ({ page }) => {
  await page.setViewportSize({ width: 844, height: 390 });
  await page.goto('./');
  await expect(page.locator('.site-header')).toHaveCSS('position', 'absolute');
});

test('a phone on its side docks the sound control only while sound is on', async ({ browser }) => {
  const context = await browser.newContext({
    viewport: { width: 844, height: 390 },
    isMobile: true,
    hasTouch: true,
  });
  const page = await context.newPage();
  await page.goto('./');
  const control = page.getByRole('button', { name: 'Sound', exact: true });
  await expect(control).toHaveAttribute('data-docked', 'false');
  await page.locator('#geometry').scrollIntoViewIfNeeded();
  // Off: it waits in the header rather than over the words passing the lower left.
  await expect(page.locator('.campaign')).toHaveAttribute('data-motion', /.+/);
  await page.mouse.wheel(0, 200);
  await expect(control).toHaveAttribute('data-docked', 'false');
  await page.evaluate(() => scrollTo(0, 0));
  await control.click();
  await expect(control).toHaveAttribute('aria-pressed', 'true');
  await page.locator('#geometry').scrollIntoViewIfNeeded();
  await expect(control).toHaveAttribute('data-docked', 'true');
  await expect(control).toBeInViewport();
  await context.close();
});

test('the wordmark and, on touch screens, the chapter index offer 44 px rows', async ({
  browser,
}) => {
  const context = await browser.newContext({
    viewport: { width: 1180, height: 820 },
    hasTouch: true,
    isMobile: true,
  });
  const page = await context.newPage();
  await page.goto('./');
  const wordmark = (await page.locator('.site-header .wordmark').boundingBox())!;
  expect(wordmark.height).toBeGreaterThanOrEqual(44);
  await expect(page.locator('.chapter-index')).toHaveAttribute('data-ready', 'true');
  const heights = await page
    .locator('.chapter-index a')
    .evaluateAll((links) => links.map((a) => a.getBoundingClientRect().height));
  expect(heights.length).toBeGreaterThan(0);
  for (const height of heights) expect(height).toBeGreaterThanOrEqual(44);
  await context.close();
  // A mouse keeps the index's slim 32 px rule.
  const desk = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const deskPage = await desk.newPage();
  await deskPage.goto('./');
  await expect(deskPage.locator('.chapter-index')).toHaveAttribute('data-ready', 'true');
  const slim = await deskPage
    .locator('.chapter-index a')
    .first()
    .evaluate((a) => a.getBoundingClientRect().height);
  expect(slim).toBe(32);
  await desk.close();
});
