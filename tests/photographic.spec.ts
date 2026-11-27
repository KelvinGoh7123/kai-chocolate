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

// V2.10: the held runway is 170vh. `share` is a moment of the held part of the passage (0 to 1);
// this returns where the top of the break chapter sits at that moment (scroll padding 24px).
const heldAt = (height: number, share: number) => {
  const runway = height * 1.7;
  const r = runway / (runway + height - 24);
  return height + runway - share * r * (runway + height - 24);
};
const scaleOf = (page: Page, selector: string) =>
  page.locator(selector).evaluate((el) => new DOMMatrix(getComputedStyle(el).transform).a);

for (const [width, height] of [
  [1024, 768],
  [1440, 900],
  [1920, 1080],
] as const) {
  test(`the light surveys the bar, the camera moves into the macro, then the cut ${width}x${height}`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height });
    await page.goto('./');
    await expect(page.locator('.campaign')).toHaveAttribute('data-cut', 'on');
    await page.evaluate(() => document.fonts.ready);
    // At rest nothing of the survey or the detail shows over the bar.
    await page.locator('#geometry-title').scrollIntoViewIfNeeded();
    await frame(page);
    for (const selector of ['.geometry-lamp', '.geometry-ray', '.geometry-annotation', '.cut-seam'])
      expect(await opacity(page, selector)).toBe(0);
    await expect(page.locator('.geometry-detail-frame')).toHaveCSS('visibility', 'hidden');

    // 1 Mid-survey: the lamp is up and the ray is crossing the whole bar.
    await placeBreak(page, heldAt(height, 0.19));
    await frame(page);
    expect(await opacity(page, '.geometry-lamp')).toBeGreaterThan(0.9);
    expect(await opacity(page, '.geometry-ray')).toBeGreaterThan(0.9);
    const sweep = await page
      .locator('.geometry-ray')
      .evaluate((el) => parseFloat(getComputedStyle(el).getPropertyValue('--sweep')));
    expect(sweep).toBeGreaterThan(0);
    expect(sweep).toBeLessThan(100);

    // The notes are set in the dark room in cream, the leader drawn to the emboss.
    await placeBreak(page, heldAt(height, 0.29));
    await frame(page);
    for (const note of ['.geometry-annotation-panels', '.geometry-annotation-emboss']) {
      expect(await opacity(page, note)).toBe(1);
      await expect(page.locator(note)).toHaveCSS('color', 'rgb(245, 230, 211)');
    }
    await expect(page.locator('.geometry-leader-line')).toHaveCSS('stroke-dashoffset', '0px');
    const notes = await page.locator('.geometry-annotation-panels').boundingBox();
    expect(notes!.x).toBeGreaterThanOrEqual(0);

    // 2 The approach: the camera moves towards the emboss; the bar is never shown at more
    // than 1.9x before the macro opens, and the notes have left.
    await placeBreak(page, heldAt(height, 0.4));
    await frame(page);
    const approach = await scaleOf(page, '.geometry-image img');
    expect(approach).toBeGreaterThan(1);
    expect(approach).toBeLessThan(1.9);
    expect(await opacity(page, '.geometry-annotations')).toBe(0);
    await expect(page.locator('.geometry-detail-frame')).toHaveCSS('visibility', 'hidden');
    // The handoff: the macro photograph opens around the emboss, still smaller than its frame.
    await placeBreak(page, heldAt(height, 0.52));
    await frame(page);
    await expect(page.locator('.geometry-detail-frame')).toHaveCSS('visibility', 'visible');
    await expect(page.locator('.geometry-detail-frame')).toHaveCSS('mask-image', /radial-gradient/);
    const lens = await scaleOf(page, '.geometry-detail-lens');
    expect(lens).toBeGreaterThan(0.45);
    expect(lens).toBeLessThan(1);

    // 3 The detail: the macro fills the frame at its own size, the bar has gone, the notes
    // replace the copy and the leaders are drawn.
    await placeBreak(page, heldAt(height, 0.76));
    await frame(page);
    await expect(page.locator('.geometry-detail-lens')).toHaveCSS('transform', 'none');
    await expect(page.locator('.geometry-detail-frame')).toHaveCSS('mask-image', 'none');
    expect(await opacity(page, '.geometry-image img')).toBe(0);
    expect(await opacity(page, '.geometry-detail-caption')).toBe(1);
    expect(await opacity(page, '.geometry-copy')).toBe(0);
    await expect(page.locator('.detail-leader').first()).toHaveCSS('stroke-dashoffset', '0px');
    await expect(page.locator('.geometry-detail-caption')).toBeInViewport();

    // 4 The cut: the copper seam lies on the cut's diagonal edge and the broken bar arrives
    // dark but for the seam of caramel.
    await placeBreak(page, heldAt(height, 0.92));
    await frame(page);
    expect(await opacity(page, '.cut-seam')).toBeGreaterThan(0.5);
    expect(await opacity(page, '.break-lamp')).toBe(1);
    const seam = await page.locator('.cut-seam-line').evaluate((line) => ({
      x1: Number(line.getAttribute('x1')),
      x2: Number(line.getAttribute('x2')),
    }));
    expect(seam.x1).toBeGreaterThan(seam.x2);
    expect(seam.x2).toBeLessThan(width);
    expect(seam.x1).toBeGreaterThan(0);
    await expect(page.locator('.cut-seam')).toHaveCSS('pointer-events', 'none');

    // Landed: no seam and no lamp over the caramel; back above, everything is at rest again.
    await placeBreak(page, 0);
    await frame(page);
    expect(await opacity(page, '.cut-seam')).toBe(0);
    expect(await opacity(page, '.break-lamp')).toBe(0);
    await page.locator('#geometry-title').scrollIntoViewIfNeeded();
    await placeBreak(page, height * 2.9);
    await frame(page);
    for (const selector of ['.geometry-lamp', '.geometry-ray', '.geometry-annotation', '.cut-seam'])
      expect(await opacity(page, selector)).toBe(0);
    await expect(page.locator('.geometry-image img')).toHaveCSS('transform', 'none');
    expect(await opacity(page, '.geometry-detail-caption')).toBe(0);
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

test('without JavaScript the chapter is the resting layout, with the macro as its second shot', async ({
  browser,
}) => {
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
  await expect(page.locator('.geometry-detail-frame')).toBeVisible();
  await expect(page.locator('.geometry-detail-caption')).toContainText('The art of detail');
  await context.close();
});
