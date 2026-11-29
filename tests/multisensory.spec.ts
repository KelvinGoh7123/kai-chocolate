import { expect, test, type Page } from '@playwright/test';

// KAI V2.13 the optical inspection: the Tasting Ritual plate is a viewfinder. Approaching a
// control sights its detail on the broken bar; choosing it goes inside the piece, where the
// hairlines cross at the camera's detail and the lens pulls focus once. Nothing is drawn on the
// plate at rest, during the full-screen cut or under reduced motion's transitions.

const finder = (page: Page) => page.locator('#break .tasting-finder');
const finderAt = (page: Page) =>
  finder(page).evaluate((el) => {
    const style = getComputedStyle(el);
    return {
      x: parseFloat(style.getPropertyValue('--finder-x')),
      y: parseFloat(style.getPropertyValue('--finder-y')),
      opacity: Number(style.opacity),
    };
  });
const markAt = (page: Page, index: number) =>
  page
    .locator('#break .tasting-mark')
    .nth(index)
    .evaluate((el) => ({
      x: parseFloat((el as HTMLElement).style.getPropertyValue('--x')),
      y: parseFloat((el as HTMLElement).style.getPropertyValue('--y')),
    }));

test('the viewfinder sights a detail, then crosses at it inside the piece', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('./#break');
  const section = page.locator('#break');
  await section.locator('.break-image').scrollIntoViewIfNeeded();
  const caramel = section.getByRole('button', { name: 'Golden caramel filling' });
  const almond = section.getByRole('button', { name: 'Roasted almond texture' });
  // At rest the plate is only the photograph.
  await expect(finder(page)).toBeAttached();
  expect((await finderAt(page)).opacity).toBe(0);
  // Approached, the hairlines go to the detail's mark on the broken bar, faintly.
  await caramel.hover();
  await expect(finder(page)).toHaveClass(/sighting/);
  const sighted = await finderAt(page);
  const mark = await markAt(page, 1);
  expect(sighted.x).toBeCloseTo(mark.x, 1);
  expect(sighted.y).toBeCloseTo(mark.y, 1);
  expect(sighted.opacity).toBeGreaterThan(0);
  expect(sighted.opacity).toBeLessThan(1);
  // Chosen, the finder is fully drawn and crosses where the reticle stands inside the piece.
  await almond.click();
  await expect(finder(page)).toHaveClass(/active/);
  await expect(finder(page)).not.toHaveClass(/sighting/);
  const inside = await finderAt(page);
  const ring = await section.locator('.tasting-focus').evaluate((el) => ({
    x: parseFloat((el as HTMLElement).style.getPropertyValue('--x')),
    y: parseFloat((el as HTMLElement).style.getPropertyValue('--y')),
  }));
  expect(inside.opacity).toBe(1);
  expect(inside.x).toBeCloseTo(ring.x, 1);
  expect(inside.y).toBeCloseTo(ring.y, 1);
  // Reduced motion: no glide and no rack focus.
  await expect(finder(page)).toHaveCSS('transition-duration', '0s');
  const focusPulls = await section
    .locator('.tasting-macro img')
    .evaluate((img) => img.getAnimations().length);
  expect(focusPulls).toBe(0);
  // Escape returns to the whole break and the finder leaves the plate.
  await almond.focus();
  await page.keyboard.press('Escape');
  await expect(finder(page)).not.toHaveClass(/active/);
});

test('each new detail pulls focus once and resolves to the photograph', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('./#break');
  const section = page.locator('#break');
  await section.locator('.break-image').scrollIntoViewIfNeeded();
  const img = section.locator('.tasting-macro img');
  await section.getByRole('button', { name: 'Dark chocolate shell' }).click();
  // One focus pull is running, and it ends on the unfiltered photograph.
  // (The camera's own CSS transition runs beside it and is not counted.)
  const pull = await img.evaluate((el) =>
    el
      .getAnimations()
      .filter((a) => !(a instanceof CSSTransition))
      .map((a) => String((a.effect as KeyframeEffect).getKeyframes().at(-1)?.filter)),
  );
  expect(pull).toHaveLength(1);
  expect(pull[0]).toMatch(/blur\(0px\)/);
  await expect.poll(() => img.evaluate((el) => el.getAnimations().length)).toBe(0);
  await expect(img).toHaveCSS('filter', 'none');
});

test('the viewfinder never appears over the full-screen cut', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('./');
  await expect(page.locator('.campaign')).toHaveAttribute('data-cut', 'on');
  await page.evaluate(() => document.fonts.ready);
  await page.locator('#geometry-title').scrollIntoViewIfNeeded();
  // Walk into the held sequence until the broken bar is staged as the full screen.
  let staged = false;
  for (let step = 0; step < 60 && !staged; step++) {
    await page.mouse.wheel(0, 120);
    await page.waitForTimeout(60);
    staged = await page.locator('#break .tasting-photo[data-staging]').count().then(Boolean);
  }
  expect(staged).toBe(true);
  await expect(finder(page)).toHaveCSS('opacity', '0');
});

test('on a tall phone the plate stays in view while each detail is chosen', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 700 });
  await page.goto('./');
  const section = page.locator('#break');
  const plate = section.locator('.break-image');
  await expect(plate).toHaveCSS('position', 'sticky');
  for (const name of ['Dark chocolate shell', 'Golden caramel filling', 'Roasted almond texture']) {
    const control = section.getByRole('button', { name });
    await control.scrollIntoViewIfNeeded();
    await control.click();
    await expect(control).toHaveAttribute('aria-pressed', 'true');
    // The photograph is fully on screen and the control is not beneath it.
    const [photo, button] = await Promise.all([
      section.locator('.tasting-photo').boundingBox(),
      control.boundingBox(),
    ]);
    expect(photo!.y).toBeGreaterThanOrEqual(-1);
    expect(photo!.y + photo!.height).toBeLessThanOrEqual(700);
    const plateBox = await plate.boundingBox();
    expect(button!.y).toBeGreaterThanOrEqual(plateBox!.y + plateBox!.height - 1);
  }
});

test('short phones and wider screens keep the plate in the flow', async ({ page }) => {
  for (const [width, height] of [
    [375, 667],
    [768, 1024],
    [1440, 900],
  ] as const) {
    await page.setViewportSize({ width, height });
    await page.goto('./');
    await expect(page.locator('#break .break-image')).not.toHaveCSS('position', 'sticky');
  }
});
