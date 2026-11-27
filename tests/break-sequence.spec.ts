import { expect, test, type Page } from '@playwright/test';

// KAI V2.6 signature sequence: on wide, tall-enough screens with motion, Geometry holds while
// the room goes dark around the bar and the frame closes on it; the broken bar then cuts in
// over it as a full-screen stage and settles into its plate as the chapter lands. Native
// scroll throughout; every frame is a function of scroll position.

const frame = (page: Page) =>
  page.evaluate(
    () => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(() => r(null)))),
  );
const breakTop = (page: Page) =>
  page.locator('#break').evaluate((el) => el.getBoundingClientRect().top);
// Scroll so the top of the break chapter sits at `y` px from the top of the viewport.
const placeBreak = (page: Page, y: number) =>
  page
    .locator('#break')
    .evaluate((el, y) => scrollTo(0, scrollY + el.getBoundingClientRect().top - y), y);
const photoRect = (page: Page) =>
  page.locator('.break-image .tasting-photo').evaluate((el) => {
    const r = el.getBoundingClientRect();
    return { x: r.x, y: r.y, width: r.width, height: r.height };
  });
const sectionAt = (page: Page, x: number, y: number) =>
  page.evaluate(
    ([x, y]) => document.elementFromPoint(x!, y!)?.closest('section')?.id,
    [Math.round(x), Math.round(y)],
  );

// V2.11: the held runway is 110vh (V2.10: 170vh). `share` is a moment of the held part of the
// passage (0 to 1); this returns where the top of the break chapter sits at that moment (scroll
// padding 24px).
const heldAt = (height: number, share: number) => {
  const runway = height * 1.1;
  const r = runway / (runway + height - 24);
  return height + runway - share * r * (runway + height - 24);
};

for (const [width, height] of [
  [1024, 768],
  [1440, 900],
  [1920, 1080],
] as const) {
  test(`the broken bar cuts in as a full-screen stage over a held Geometry ${width}x${height}`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height });
    await page.goto('./');
    await expect(page.locator('.campaign')).toHaveAttribute('data-motion', 'ready');
    await expect(page.locator('.campaign')).toHaveAttribute('data-cut', 'on');
    await page.evaluate(() => document.fonts.ready);
    await expect(page.locator('#geometry')).toHaveCSS('position', 'sticky');
    // Before the sequence the bar is at rest, unframed.
    await page.locator('#geometry-title').scrollIntoViewIfNeeded();
    await frame(page);
    await expect(page.locator('.geometry-image')).toHaveCSS('clip-path', 'none');

    // The cut is under way (V2.10: after the survey and the camera's move into the macro):
    // Geometry is held with its last row on screen, the room is dark around the macro and the
    // closing line is copper over a drawn score line.
    await placeBreak(page, heldAt(height, 0.92));
    await frame(page);
    const held = await page
      .locator('#geometry')
      .evaluate((el) => Math.round(el.getBoundingClientRect().bottom));
    expect(Math.abs(held - height)).toBeLessThanOrEqual(1);
    await expect(page.locator('.geometry-detail-frame')).toHaveCSS('visibility', 'visible');
    expect(
      await page.locator('.geometry-veil').evaluate((el) => Number(getComputedStyle(el).opacity)),
    ).toBeGreaterThan(0.9);
    await expect(page.locator('.geometry-caption')).toHaveCSS('color', 'rgb(198, 124, 72)');
    await expect(page.locator('.geometry-caption')).toBeInViewport();
    expect(
      await page
        .locator('.geometry-score')
        .evaluate((el) => new DOMMatrix(getComputedStyle(el).transform).a),
    ).toBe(1);
    // The cut is under way: the broken bar has entered as a full-width stage, seen only in the
    // gap where the macro has parted (V2.11; V2.10 used a diagonal wipe). The stage is never
    // a pointer target.
    const cutting = await photoRect(page);
    expect(cutting.width).toBeGreaterThan(width * 0.95);
    expect(
      await page
        .locator('.break-image .tasting-photo')
        .evaluate((el) => getComputedStyle(el).clipPath),
    ).toMatch(/^path\("?evenodd/);
    await expect(page.locator('.break-image .tasting-photo')).toHaveCSS('pointer-events', 'none');
    expect(await sectionAt(page, width * 0.05, height * 0.3)).toBe('geometry');

    // The climax: the broken bar fills the screen, centred, while its chapter is still rising
    // beneath it and the halves of the macro are leaving the screen (V2.11: the parting runs
    // into the first rise of the chapter). The intact bar has left.
    await placeBreak(page, height * 0.9);
    await frame(page);
    const stage = await photoRect(page);
    const viewport = await page.evaluate(() => [innerWidth, innerHeight]);
    expect(stage.width).toBeGreaterThan(viewport[0]! * 0.95);
    expect(Math.abs(stage.y + stage.height / 2 - viewport[1]! / 2)).toBeLessThanOrEqual(2);
    await expect(page.locator('.break-image .tasting-photo')).toHaveCSS(
      'clip-path',
      /^path\("?evenodd/,
    );
    // The intact bar has left: its frame now holds only the parting halves of the macro.
    await expect(page.locator('.geometry-image img').first()).toHaveCSS('opacity', '0');
    // The chapter's words wait while the stage covers them: none is seen beneath it.
    expect(
      await page.locator('#break-title').evaluate((el) => Number(getComputedStyle(el).opacity)),
    ).toBe(0);
    await expect(page.locator('.tasting-photo')).toHaveAttribute('data-staging', '');
    await expect(page.locator('.tasting-mark').first()).toHaveCSS('opacity', '0');

    // Settling: between the stage and the plate. V2.12: the broken bar is held as the whole
    // screen through most of the rise and pulls back into its plate only as the chapter
    // lands (V2.11 measured this at half a screen; it is now a moment of the last quarter).
    await placeBreak(page, height * 0.12);
    await frame(page);
    const settling = await photoRect(page);
    expect(settling.width).toBeLessThan(stage.width - 20);
    await expect(page.locator('.geometry-detail-frame')).toHaveCSS('opacity', '0');
    // The settling photograph never lies over the chapter's heading while it is shown.
    const heading = await page.locator('#break-title').boundingBox();
    const headingShown = await page
      .locator('#break-title')
      .evaluate((el) => Number(getComputedStyle(el).opacity));
    if (headingShown > 0.05)
      expect(settling.y).toBeGreaterThanOrEqual(heading!.y + heading!.height);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(
      true,
    );

    // Landed: every pose is the static layout and the photograph has no clipping edge.
    await placeBreak(page, 0);
    await frame(page);
    await expect(page.locator('.break-image .tasting-photo')).toHaveCSS('transform', 'none');
    await expect(page.locator('.break-image .tasting-photo')).toHaveCSS('clip-path', 'none');
    await expect(page.locator('.tasting-photo')).not.toHaveAttribute('data-staging', /.*/);
    await expect(page.locator('#break-title span')).toHaveCSS(
      'transform',
      'matrix(1, 0, 0, 1, 0, 0)',
    );
    const plate = await photoRect(page);
    const slot = await page.locator('.break-image').evaluate((el) => el.getBoundingClientRect().x);
    expect(Math.abs(plate.x - slot)).toBeLessThanOrEqual(0.5);

    // Reverse: the same scroll position gives the same frame.
    await placeBreak(page, height * 0.9);
    await frame(page);
    const again = await photoRect(page);
    expect(again.width).toBeCloseTo(stage.width, 0);
    expect(again.y).toBeCloseTo(stage.y, 0);
    // And back above the sequence, the bar is at rest again.
    await page.locator('#geometry-title').scrollIntoViewIfNeeded();
    await placeBreak(page, height * 2.9);
    await frame(page);
    await expect(page.locator('.geometry-image')).toHaveCSS('clip-path', 'none');
    await expect(page.locator('.geometry-image img')).toHaveCSS('transform', 'none');
    await expect(page.locator('.geometry-detail-frame')).toHaveCSS('visibility', 'hidden');
    await expect(page.locator('.geometry-image')).toHaveCSS('opacity', '1');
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
  await expect(page.locator('.break-image .tasting-photo')).toHaveCSS('transform', 'none');
  await expect(page.locator('.tasting-photo')).not.toHaveAttribute('data-staging', /.*/);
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
  // From below the sequence, the Geometry link lands on the Geometry chapter, at rest.
  await page.locator('#reveal').scrollIntoViewIfNeeded();
  await page.getByRole('link', { name: 'Geometry', exact: true }).last().click();
  await expect(page).toHaveURL(/#geometry$/);
  await frame(page);
  await expect(page.locator('#geometry-title')).toBeInViewport();
  const title = await page.evaluate(
    () => document.elementFromPoint(innerWidth / 2, 200)?.closest('section')?.id,
  );
  expect(title).toBe('geometry');
  await expect(page.locator('.geometry-image')).toHaveCSS('opacity', '1');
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
    await expect(page.locator('[data-staging]')).toHaveCount(0);
  }
  // Resizing out of the sequence removes it and leaves the break at rest.
  await page.setViewportSize({ width: 1440, height: 900 });
  await expect(page.locator('.campaign')).toHaveAttribute('data-cut', 'on');
  await placeBreak(page, 450);
  await frame(page);
  await page.setViewportSize({ width: 390, height: 844 });
  await expect(page.locator('.campaign')).not.toHaveAttribute('data-cut', /.*/);
  await expect(page.locator('#break-title span')).toHaveCSS('transform', 'none');
  await expect(page.locator('.break-image .tasting-photo')).toHaveCSS('transform', 'none');
  await expect(page.locator('.break-image .tasting-photo')).toHaveCSS('clip-path', 'none');
  await expect(page.locator('[data-staging]')).toHaveCount(0);
  await expect(page.locator('.geometry-veil')).toHaveCSS('opacity', '0');
  await expect(page.locator('.geometry-image')).toHaveCSS('opacity', '1');
  await page.setViewportSize({ width: 1440, height: 900 });
  await expect(page.locator('.campaign')).toHaveAttribute('data-cut', 'on');
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await expect(page.locator('.campaign')).toHaveAttribute('data-motion', 'reduced');
  await expect(page.locator('.campaign')).not.toHaveAttribute('data-cut', /.*/);
  await expect(page.locator('#geometry')).toHaveCSS('position', 'relative');
  for (const selector of ['.geometry-veil', '.signature-shade'])
    await expect(page.locator(selector)).toHaveCSS('opacity', '0');
  await expect(page.locator('.geometry-score')).toHaveCSS('transform', 'none');
  await expect(page.locator('.geometry-caption')).toHaveCSS('color', 'rgb(97, 54, 33)');
});
