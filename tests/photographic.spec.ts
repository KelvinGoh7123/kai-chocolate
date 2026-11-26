import { expect, test, type Page } from '@playwright/test';

// KAI V2.9 "From Sculpture to Sensation": inside the signature sequence a raking light surveys
// the held bar (a lamp that only takes light away and a drawn copper ray), architect's notes
// are set in the dark room with a leader to the emboss, and the ray returns as the copper edge
// of the diagonal cut. Phones and other screens get the light once, on native scroll. Every
// state is a motion state: at rest, reduced motion and no JavaScript show the V2.8 chapter.

const frame = (page: Page) =>
  page.evaluate(
    () => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(() => r(null)))),
  );
const placeBreak = (page: Page, y: number) =>
  page
    .locator('#break')
    .evaluate((el, y) => scrollTo(0, scrollY + el.getBoundingClientRect().top - y), y);
const opacity = (page: Page, selector: string) =>
  page
    .locator(selector)
    .first()
    .evaluate((el) => Number(getComputedStyle(el).opacity));

for (const [width, height] of [
  [1024, 768],
  [1440, 900],
  [1920, 1080],
] as const) {
  test(`the light surveys the held bar and returns as the edge of the cut ${width}x${height}`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height });
    await page.goto('./');
    await expect(page.locator('.campaign')).toHaveAttribute('data-cut', 'on');
    await page.evaluate(() => document.fonts.ready);
    // At rest nothing of the survey shows.
    await page.locator('#geometry-title').scrollIntoViewIfNeeded();
    await frame(page);
    for (const selector of ['.geometry-lamp', '.geometry-ray', '.geometry-annotation', '.cut-seam'])
      expect(await opacity(page, selector)).toBe(0);

    // Mid-survey: the lamp is up and the ray is crossing the bar.
    await placeBreak(page, height * 1.5);
    await frame(page);
    expect(await opacity(page, '.geometry-lamp')).toBeGreaterThan(0.9);
    expect(await opacity(page, '.geometry-ray')).toBeGreaterThan(0.9);
    const sweep = await page
      .locator('.geometry-ray')
      .evaluate((el) => parseFloat(getComputedStyle(el).getPropertyValue('--sweep')));
    expect(sweep).toBeGreaterThan(0);
    expect(sweep).toBeLessThan(100);

    // The cut: the survey has gone, the notes are set in the dark room in cream, the leader
    // is drawn to the emboss, and the copper seam lies on the cut's diagonal edge.
    await placeBreak(page, height * 1.2);
    await frame(page);
    expect(await opacity(page, '.geometry-lamp')).toBe(0);
    for (const note of ['.geometry-annotation-panels', '.geometry-annotation-emboss']) {
      expect(await opacity(page, note)).toBe(1);
      await expect(page.locator(note)).toHaveCSS('color', 'rgb(245, 230, 211)');
    }
    await expect(page.locator('.geometry-leader-line')).toHaveCSS('stroke-dashoffset', '0px');
    const notes = await page.locator('.geometry-annotation-panels').boundingBox();
    expect(notes!.x).toBeGreaterThanOrEqual(0);
    expect(await opacity(page, '.cut-seam')).toBeGreaterThan(0.5);
    const seam = await page.locator('.cut-seam-line').evaluate((line) => ({
      x1: Number(line.getAttribute('x1')),
      x2: Number(line.getAttribute('x2')),
    }));
    // Leaning like the cut: its top is to the right of its foot, and it is on screen.
    expect(seam.x1).toBeGreaterThan(seam.x2);
    expect(seam.x2).toBeLessThan(width);
    expect(seam.x1).toBeGreaterThan(0);
    await expect(page.locator('.cut-seam')).toHaveCSS('pointer-events', 'none');

    // Landed: no seam, and back above the sequence everything is at rest again.
    await placeBreak(page, 0);
    await frame(page);
    expect(await opacity(page, '.cut-seam')).toBe(0);
    await page.locator('#geometry-title').scrollIntoViewIfNeeded();
    await placeBreak(page, height * 2.4);
    await frame(page);
    for (const selector of ['.geometry-lamp', '.geometry-ray', '.geometry-annotation', '.cut-seam'])
      expect(await opacity(page, selector)).toBe(0);
  });
}

test('phones get the light once on native scroll; reduced motion never', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('./');
  await expect(page.locator('.campaign')).toHaveAttribute('data-motion', 'ready');
  await expect(page.locator('.geometry-annotations')).toBeHidden();
  await expect(page.locator('.cut-seam')).toBeHidden();
  await page.locator('.geometry-image').evaluate((el) => {
    scrollTo(0, scrollY + el.getBoundingClientRect().top - innerHeight * 0.3);
  });
  await expect.poll(() => opacity(page, '.geometry-ray')).toBeGreaterThan(0.5);
  // Done in about two seconds, leaving no inline style behind.
  await expect
    .poll(async () => (await page.locator('.geometry-lamp').getAttribute('style')) ?? '', {
      timeout: 4000,
    })
    .toBe('');
  expect(await opacity(page, '.geometry-lamp')).toBe(0);

  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('./');
  await expect(page.locator('.campaign')).toHaveAttribute('data-motion', 'reduced');
  await page.locator('.geometry-image').scrollIntoViewIfNeeded();
  await page.waitForTimeout(600);
  expect(await opacity(page, '.geometry-lamp')).toBe(0);
  expect(await opacity(page, '.geometry-ray')).toBe(0);
});

test('without JavaScript the chapter is the V2.8 layout', async ({ browser }) => {
  const context = await browser.newContext({
    javaScriptEnabled: false,
    viewport: { width: 1440, height: 900 },
  });
  const page = await context.newPage();
  await page.goto('./');
  await expect(page.locator('.geometry-annotations')).toBeHidden();
  await expect(page.locator('.cut-seam')).toBeHidden();
  expect(await opacity(page, '.geometry-lamp')).toBe(0);
  await expect(page.locator('#geometry .geometry-note')).toHaveText('Eight panels. One emboss.');
  await context.close();
});
