import { expect, test, type Page } from '@playwright/test';

// KAI V2.5 signature sequence: on wide, tall-enough screens with motion, Geometry holds while
// the break chapter slides over it behind a copper seam. Native scroll throughout.

const frame = (page: Page) =>
  page.evaluate(
    () => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(() => r(null)))),
  );
const breakTop = (page: Page) =>
  page.locator('#break').evaluate((el) => el.getBoundingClientRect().top);
const seam = (page: Page) =>
  page.locator('.break-cut').evaluate((el) => new DOMMatrix(getComputedStyle(el).transform).d);
// Scroll so the top of the break chapter sits at `y` px from the top of the viewport.
const placeBreak = (page: Page, y: number) =>
  page
    .locator('#break')
    .evaluate((el, y) => scrollTo(0, scrollY + el.getBoundingClientRect().top - y), y);

for (const [width, height] of [
  [1024, 768],
  [1440, 900],
  [1920, 1080],
] as const) {
  test(`the break slides over a held Geometry on native scroll ${width}x${height}`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height });
    await page.goto('./');
    await expect(page.locator('.campaign')).toHaveAttribute('data-motion', 'ready');
    await expect(page.locator('.campaign')).toHaveAttribute('data-cut', 'on');
    await page.evaluate(() => document.fonts.ready);
    await expect(page.locator('#geometry')).toHaveCSS('position', 'sticky');
    // Held with its last row on screen: Geometry's bottom meets the viewport's bottom.
    await placeBreak(page, height + 0.2 * height);
    await frame(page);
    const held = await page
      .locator('#geometry')
      .evaluate((el) => Math.round(el.getBoundingClientRect().bottom));
    expect(Math.abs(held - height)).toBeLessThanOrEqual(1);
    await expect(page.locator('.geometry-caption')).toBeInViewport();
    // Anticipation: the score line draws and the light dims; the seam is still steep.
    const score = await page
      .locator('.geometry-score')
      .evaluate((el) => new DOMMatrix(getComputedStyle(el).transform).a);
    expect(score).toBeGreaterThan(0);
    expect(score).toBeLessThan(1);
    expect(await seam(page)).toBe(1);
    // Mid-cut: the seam is closing and the chapter covers the lower half.
    await placeBreak(page, height / 2);
    await frame(page);
    const mid = await seam(page);
    expect(mid).toBeGreaterThan(0);
    expect(mid).toBeLessThan(1);
    const covering = await page.evaluate(
      (y) => document.elementFromPoint(innerWidth / 2, y)?.closest('section')?.id,
      Math.round(height * 0.75),
    );
    expect(covering).toBe('break');
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(
      true,
    );
    // Landed: the seam is closed and every pose is the static layout.
    await placeBreak(page, 0);
    await frame(page);
    expect(await seam(page)).toBe(0);
    await expect(page.locator('#break-title span')).toHaveCSS(
      'transform',
      'matrix(1, 0, 0, 1, 0, 0)',
    );
    await expect(page.locator('.break-image')).toHaveCSS('transform', 'matrix(1, 0, 0, 1, 0, 0)');
    await expect(page.locator('.break-image .tasting-photo')).toHaveCSS('clip-path', 'none');
    // Reverse: the same scroll position gives the same frame.
    await placeBreak(page, height / 2);
    await frame(page);
    expect(await seam(page)).toBeCloseTo(mid, 3);
    await expect(page.locator('.pin-spacer')).toHaveCount(0);
  });
}

test('the held sequence never traps navigation, focus or fast scrolling', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('./');
  await expect(page.locator('.campaign')).toHaveAttribute('data-cut', 'on');
  await page.getByRole('button', { name: 'Pause film' }).click();
  // Fast native jumps both ways settle on the resting frame.
  await page.mouse.wheel(0, 100000);
  await page.waitForTimeout(600);
  await page.mouse.wheel(0, -100000);
  await page.waitForTimeout(600);
  await page.getByRole('link', { name: 'The break', exact: true }).first().click();
  await expect(page).toHaveURL(/#break$/);
  await frame(page);
  expect(Math.abs(await breakTop(page))).toBeLessThanOrEqual(30);
  expect(await seam(page)).toBe(0);
  // The Tasting Ritual is never under the held chapter: its controls are hit-testable.
  const button = page.getByRole('button', { name: 'Golden caramel filling' });
  await button.scrollIntoViewIfNeeded();
  const box = (await button.boundingBox())!;
  expect(
    await page.evaluate(
      ([x, y]) => document.elementFromPoint(x!, y!)?.closest('button')?.textContent,
      [box.x + box.width / 2, box.y + box.height / 2],
    ),
  ).toContain('Golden caramel filling');
  await button.click();
  await expect(button).toHaveAttribute('aria-pressed', 'true');
  // From below the sequence, the Geometry link lands on the Geometry chapter, not the break.
  await page.locator('#reveal').scrollIntoViewIfNeeded();
  await page.getByRole('link', { name: 'Geometry', exact: true }).last().click();
  await expect(page).toHaveURL(/#geometry$/);
  await frame(page);
  await expect(page.locator('#geometry-title')).toBeInViewport();
  const title = await page.evaluate(
    () => document.elementFromPoint(innerWidth / 2, 200)?.closest('section')?.id,
  );
  expect(title).toBe('geometry');
  // Keyboard: tabbing forward from Geometry reaches the first tasting control, visible.
  await page.locator('#geometry').evaluate((el) => el.setAttribute('tabindex', '-1'));
  await page.locator('#geometry').focus();
  await page.keyboard.press('Tab');
  await expect(page.getByRole('button', { name: 'Dark chocolate shell' })).toBeFocused();
  await expect(page.getByRole('button', { name: 'Dark chocolate shell' })).toBeInViewport();
  await expect(page.locator('.film')).toHaveAttribute('data-playback', 'paused');
});

test('phones, short screens and reduced motion get no held sequence', async ({ page }) => {
  for (const [width, height] of [
    [390, 844],
    [768, 1024],
    [1440, 600],
  ] as const) {
    await page.setViewportSize({ width, height });
    await page.goto('./');
    await expect(page.locator('.campaign')).toHaveAttribute('data-motion', 'ready');
    await expect(page.locator('.campaign')).not.toHaveAttribute('data-cut', /.*/);
    await expect(page.locator('#geometry')).toHaveCSS('position', 'relative');
    await expect(page.locator('.break-cut')).toBeHidden();
  }
  // Resizing out of the sequence removes it and leaves the break at rest.
  await page.setViewportSize({ width: 1440, height: 900 });
  await expect(page.locator('.campaign')).toHaveAttribute('data-cut', 'on');
  await page.locator('#break').scrollIntoViewIfNeeded();
  await page.setViewportSize({ width: 390, height: 844 });
  await expect(page.locator('.campaign')).not.toHaveAttribute('data-cut', /.*/);
  await expect(page.locator('#break-title span')).toHaveCSS('transform', 'none');
  await expect(page.locator('.geometry-veil')).toHaveCSS('opacity', '0');
  await page.setViewportSize({ width: 1440, height: 900 });
  await expect(page.locator('.campaign')).toHaveAttribute('data-cut', 'on');
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await expect(page.locator('.campaign')).toHaveAttribute('data-motion', 'reduced');
  await expect(page.locator('.campaign')).not.toHaveAttribute('data-cut', /.*/);
  await expect(page.locator('#geometry')).toHaveCSS('position', 'relative');
  for (const selector of ['.geometry-veil', '.signature-shade'])
    await expect(page.locator(selector)).toHaveCSS('opacity', '0');
  await expect(page.locator('.geometry-score')).toHaveCSS('transform', 'none');
});
