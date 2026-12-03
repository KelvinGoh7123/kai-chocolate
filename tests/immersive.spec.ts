import { expect, test, type Page } from '@playwright/test';

// KAI V2.12 immersive interaction and cinematic finishing: the signature sequence never passes
// through an empty frame, its notes stand at their leaders' feet, the chapter index is an
// editorial folio that takes the tone beneath it, the tasting controls are one instrument for
// the keyboard and answer on the photograph, arrows travel their own way, and the lights go
// down on the last shot. Native scroll throughout.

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
  test(`the break is held, then the heading rides the pull-back: no empty frame ${width}x${height}`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height });
    await page.goto('./');
    await expect(page.locator('.campaign')).toHaveAttribute('data-cut', 'on');
    await page.evaluate(() => document.fonts.ready);
    await page.locator('#geometry-title').scrollIntoViewIfNeeded();
    // From the snap to the landing, in steps of a twentieth of a screen: at every moment either
    // the broken bar covers the screen, or the heading is up directly above the photograph,
    // with no more than the layout's own margin of empty screen above it.
    let heldFrames = 0;
    let headedFrames = 0;
    for (let k = 0; k <= 20; k++) {
      const top = height * 0.75 - (k / 20) * (height * 0.75 - 24);
      await placeBreak(page, top);
      await frame(page);
      const state = await page.evaluate(() => {
        const photo = document
          .querySelector('.break-image .tasting-photo')!
          .getBoundingClientRect();
        const title = document.querySelector('#break-title')!.getBoundingClientRect();
        const mark = document.querySelector('#break .break-mark')!.getBoundingClientRect();
        return {
          covers:
            photo.left <= 1 &&
            photo.top <= 1 &&
            photo.right >= innerWidth - 1 &&
            photo.bottom >= innerHeight - 1,
          photoTop: photo.top,
          titleBottom: title.bottom,
          markTop: mark.top,
          head: Number(getComputedStyle(document.querySelector('#break-title')!).opacity),
        };
      });
      if (state.covers) {
        heldFrames++;
        continue;
      }
      // Not covered: the heading is shown, above the photograph, and starts within the top
      // third of the screen (V2.11 left up to two thirds of the screen empty here).
      if (state.head < 0.95) {
        // Only the first moments of the pull-back, while the heading is still entering.
        expect(state.photoTop).toBeLessThan(height * 0.45);
        continue;
      }
      headedFrames++;
      expect(state.titleBottom).toBeLessThanOrEqual(state.photoTop + 0.5);
      expect(state.markTop).toBeLessThan(height / 3);
    }
    // The held shot is a real part of the passage, and so is the composed landing.
    expect(heldFrames).toBeGreaterThanOrEqual(6);
    expect(headedFrames).toBeGreaterThanOrEqual(4);
    // Landed: no lift is left on the words, and the plate is in its slot.
    await placeBreak(page, 0);
    await frame(page);
    await expect(page.locator('#break-title')).toHaveCSS('translate', '0px');
    expect(await opacity(page, '#break-title')).toBe(1);
  });
}

test('the detail notes stand at the feet of their leaders, never across them', async ({ page }) => {
  const height = 900;
  await page.setViewportSize({ width: 1440, height });
  await page.goto('./');
  await expect(page.locator('.campaign')).toHaveAttribute('data-cut', 'on');
  await page.evaluate(() => document.fonts.ready);
  await page.locator('#geometry-title').scrollIntoViewIfNeeded();
  // The detail moment of the held runway (0.625 of it; see break-sequence.spec.ts).
  const runway = height * 1.1;
  const r = runway / (runway + height - 24);
  await placeBreak(page, height + runway - 0.625 * r * (runway + height - 24));
  await frame(page);
  expect(await opacity(page, '.geometry-detail-caption')).toBe(1);
  const layout = await page.evaluate(() => {
    const feet = Array.from(document.querySelectorAll('.detail-leader')).map(
      (path) => path.getBoundingClientRect().left,
    );
    const notes = ['.detail-note-lines', '.detail-note-emboss'].map((s) => {
      const box = document.querySelector(s)!.getBoundingClientRect();
      return { left: box.left, right: box.right };
    });
    return { feet, notes };
  });
  for (const [i, note] of layout.notes.entries()) {
    const foot = layout.feet[i]!;
    expect(note.left).toBeGreaterThan(foot);
    expect(note.left - foot).toBeLessThan(40);
    expect(note.right).toBeLessThanOrEqual(1440);
  }
  // The first note ends before the second leader: no leader crosses a word.
  expect(layout.notes[0]!.right).toBeLessThan(layout.feet[1]!);
});

test('the chapter index is a folio that takes the tone beneath it and opens on focus', async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('./');
  const index = page.getByRole('navigation', { name: 'Chapters' });
  // Over the cream Geometry spread, at rest, it is set in cocoa and espresso.
  await page
    .locator('#geometry')
    .evaluate((el) => scrollTo(0, scrollY + el.getBoundingClientRect().top + 120));
  await frame(page);
  await expect(index).toHaveAttribute('data-film', 'false');
  await expect(index).toHaveAttribute('data-tone', 'light');
  const current = index.locator('[aria-current="location"]');
  await expect(current).toHaveAccessibleName('Geometry');
  await expect(current.locator('b')).toHaveCSS('color', 'rgb(22, 10, 7)');
  await expect(current.locator('b')).toHaveCSS('opacity', '1');
  // Collapsed, only the current chapter's number is set, at the edge, right of its tick.
  await expect(index.getByRole('link', { name: 'The perfect break' }).locator('b')).toHaveCSS(
    'opacity',
    '0',
  );
  const [number, tick] = await Promise.all([
    current.locator('b').boundingBox(),
    current.locator('.tick').boundingBox(),
  ]);
  expect(number!.x).toBeGreaterThan(tick!.x + tick!.width - 1);
  // Over a dark chapter it is copper and cream.
  await page.locator('#liquid').evaluate((el) => el.scrollIntoView());
  await frame(page);
  await expect(index).toHaveAttribute('data-tone', 'dark');
  // Opened by focus: every chapter is named on its panel, every number set.
  await index.getByRole('link', { name: 'Signature' }).focus();
  await expect(
    index.getByRole('link', { name: 'The Midnight Ritual' }).locator('.label'),
  ).toBeVisible();
  await expect(index.getByRole('link', { name: 'The perfect break' }).locator('b')).toHaveCSS(
    'opacity',
    '1',
  );
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(1440);
});

test('the tasting controls are one instrument: arrows, Escape and the mark that answers', async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('./#break');
  // Phase 4A: approach the control once the runtime has laid out the deep-linked page; a hover
  // sent earlier can land where the control no longer is, and the pointer never re-enters it.
  await expect(page.locator('.campaign')).toHaveAttribute('data-motion', 'ready');
  const section = page.locator('#break');
  const shell = section.getByRole('button', { name: 'Dark chocolate shell' });
  const caramel = section.getByRole('button', { name: 'Golden caramel filling' });
  const almond = section.getByRole('button', { name: 'Roasted almond texture' });
  // Approaching a control rings its detail on the photograph before anything is chosen.
  await caramel.hover();
  await expect(section.locator('.tasting-mark').nth(1)).toHaveClass(/near/);
  await expect(section.locator('.tasting-mark.near')).toHaveCount(1);
  await page.mouse.move(10, 10);
  await expect(section.locator('.tasting-mark.near')).toHaveCount(0);
  // Up and down move between the three; the list wraps.
  await shell.focus();
  await expect(section.locator('.tasting-mark').nth(0)).toHaveClass(/near/);
  await page.keyboard.press('ArrowDown');
  await expect(caramel).toBeFocused();
  await page.keyboard.press('ArrowUp');
  await page.keyboard.press('ArrowUp');
  await expect(almond).toBeFocused();
  // Enter inspects; Escape returns to the whole break, focus stays where it was.
  await page.keyboard.press('Enter');
  await expect(almond).toHaveAttribute('aria-pressed', 'true');
  await expect(section.getByRole('status')).toContainText('Roasted almond texture');
  await page.keyboard.press('Escape');
  await expect(almond).toHaveAttribute('aria-pressed', 'false');
  await expect(almond).toBeFocused();
  await expect(section.getByRole('status')).toContainText('Select an element to look inside.');
});

test('arrows travel their own way as their links are approached', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('./');
  await expect(page.locator('.campaign')).toHaveAttribute('data-motion', 'ready');
  // At the top of the page, the call to action's arrow drops a step as it is approached.
  const explore = page.getByRole('link', { name: /Discover the details/ });
  // Phase 4A: approach it once the opening credits have settled (the link rises into place for
  // up to a second after load, and longer on a loaded machine), and from the top of the page:
  // a hover that scrolls lets the Signature rise over the receding film and take the pointer.
  await page.evaluate(() =>
    Promise.all(
      document
        .getElementById('hero')!
        .getAnimations({ subtree: true })
        .map((animation) => animation.finished.catch(() => undefined)),
    ),
  );
  expect(await page.evaluate(() => scrollY)).toBe(0);
  await explore.hover();
  expect(await page.evaluate(() => scrollY)).toBe(0);
  await expect
    .poll(() => explore.locator('.kai-arrow').evaluate((el) => getComputedStyle(el).translate))
    .toMatch(/^0px \d/);
  // At the foot of the page, Back to top's arrow rises.
  const top = page.getByRole('link', { name: 'Back to top' });
  await expect(top).toHaveAccessibleName('Back to top');
  const arrow = top.locator('.kai-arrow');
  await page.locator('footer').evaluate((el) => el.scrollIntoView({ behavior: 'instant' }));
  await frame(page);
  await expect(arrow).toHaveCSS('translate', 'none');
  await top.hover();
  await expect.poll(() => arrow.evaluate((el) => getComputedStyle(el).translate)).toMatch(/^0px -/);
});

test('the lights go down on the last shot as it leaves; never at rest or reduced', async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('./');
  await expect(page.locator('.campaign')).toHaveAttribute('data-motion', 'ready');
  const dusk = () =>
    page
      .locator('.reveal-image')
      .evaluate((el) => Number(getComputedStyle(el, '::before').opacity));
  const shot = page.locator('.reveal-image');
  // Centred on the screen, the shot is fully lit.
  await shot.evaluate((el) => {
    const r = el.getBoundingClientRect();
    scrollTo(0, scrollY + r.top + r.height / 2 - innerHeight / 2);
  });
  await page.waitForTimeout(900);
  expect(await dusk()).toBeLessThan(0.05);
  // Leaving for the end slate, the room is darkening around the product.
  await shot.evaluate((el) => {
    const r = el.getBoundingClientRect();
    scrollTo(0, scrollY + r.bottom - innerHeight * 0.2);
  });
  await page.waitForTimeout(1200);
  expect(await dusk()).toBeGreaterThan(0.5);
  // Reduced motion: never.
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await expect(page.locator('.campaign')).toHaveAttribute('data-motion', 'reduced');
  await page.waitForTimeout(300);
  expect(await dusk()).toBe(0);
});
