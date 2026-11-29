import { expect, test, type Page } from '@playwright/test';

// KAI V2.15 the art of indulgence. The edition's credits lead with one headline per object
// (the edition, the form, the filling) under a quiet kicker; the copper KAI is first cut in
// fine parallel lines at the bar's facet angle and fills to solid foil as it lands (never at
// rest, never under reduced motion); and the Midnight Ritual's room shade starts below its
// top edge, so the wave's cocoa continues without a line.

const HEADLINES = ['Midnight Caramel', 'Eight sculptural panels', 'Golden caramel'];

const engraving = (page: Page) =>
  page.locator('#reveal .reveal-kai').evaluate((el) => ({
    on: el.hasAttribute('data-engrave'),
    mask: getComputedStyle(el).maskImage,
  }));

const lockupAt = (page: Page, share: number) =>
  page.locator('#reveal .reveal-copy').evaluate((el, f) => {
    scrollTo(0, scrollY + el.getBoundingClientRect().top - innerHeight * f);
  }, share);

test('each credit leads with one headline set larger than its credits', async ({ page }) => {
  for (const width of [390, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('./');
    const entries = page.locator('#reveal .edition-entry');
    for (let i = 0; i < 3; i++) {
      const values = entries.nth(i).locator('dd');
      await expect(values.first()).toHaveText(HEADLINES[i]!);
      const size = (n: number) =>
        values.nth(n).evaluate((el) => parseFloat(getComputedStyle(el).fontSize));
      expect(await size(0)).toBeGreaterThan((await size(1)) * 1.3);
    }
    // The edition's name is a small kicker, not a second large title.
    const kicker = await page
      .locator('#edition-title')
      .evaluate((el) => parseFloat(getComputedStyle(el).fontSize));
    expect(kicker).toBeLessThan(14);
  }
});

// V2.20: the lockup forms by leaving the bar's emboss, so it is engraved during that flight.
const closingAt = (page: Page, share: number) =>
  page.locator('.closing').evaluate((el, f) => {
    const top = el.getBoundingClientRect().top + scrollY;
    const start = top - innerHeight * 0.7;
    const end = top + (el as HTMLElement).offsetHeight - innerHeight;
    scrollTo(0, start + f * (end - start));
  }, share);

test('the copper KAI is engraved while it forms and solid foil at rest', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('./');
  await expect(page.locator('.campaign')).toHaveAttribute('data-plate', 'hold');
  // Still on the bar: not yet the lockup, not engraved.
  await page.locator('#reveal .edition').scrollIntoViewIfNeeded();
  await expect.poll(async () => (await engraving(page)).on).toBe(false);
  // Leaving the emboss: cut in lines at the bar's facet angle.
  await closingAt(page, 0.66);
  await expect.poll(async () => (await engraving(page)).on, { timeout: 6000 }).toBe(true);
  expect((await engraving(page)).mask).toContain('repeating-linear-gradient(113deg');
  // Landed: the lines are gone and the foil is whole.
  await closingAt(page, 1);
  await expect.poll(async () => (await engraving(page)).on, { timeout: 6000 }).toBe(false);
  expect((await engraving(page)).mask).toBe('none');
});

test('phones engrave the lockup while it lifts from the plate, then leave it solid', async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('./');
  await expect(page.locator('.campaign')).toHaveAttribute('data-motion', 'ready');
  await page.locator('.engraving').evaluate((el) => {
    const r = el.getBoundingClientRect();
    scrollTo(0, r.top + scrollY + r.height / 2 - innerHeight * 0.35);
  });
  await expect.poll(async () => (await engraving(page)).on, { timeout: 6000 }).toBe(true);
  await lockupAt(page, 0.3);
  await expect.poll(async () => (await engraving(page)).on, { timeout: 6000 }).toBe(false);
  expect((await engraving(page)).mask).toBe('none');
});

test('reduced motion and the static page never engrave the lockup', async ({ browser }) => {
  for (const options of [{ reducedMotion: 'reduce' as const }, { javaScriptEnabled: false }]) {
    const context = await browser.newContext({
      viewport: { width: 1440, height: 900 },
      ...options,
    });
    const page = await context.newPage();
    await page.goto('./');
    await lockupAt(page, 0.97);
    await page.waitForTimeout(400);
    expect(await engraving(page)).toEqual({ on: false, mask: 'none' });
    await context.close();
  }
});

test('the Ritual opens on the plain cocoa the wave fades into', async ({ page }) => {
  for (const width of [390, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('./');
    const layers = await page
      .locator('#ritual')
      .evaluate((el) => getComputedStyle(el).backgroundImage);
    // The first (top) layer is cocoa fading to transparent, over the room's shade.
    expect(layers.startsWith('linear-gradient(rgb(97, 54, 33)')).toBe(true);
  }
});
