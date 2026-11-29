import { expect, test, type Page } from '@playwright/test';

// KAI V2.14 the flagship ending. The last shot carries its own credits, the Midnight Caramel
// Edition: every entry stands beneath the object it describes, reads without scripts or
// motion, and holds only facts printed on the approved wrapper or seen on the bar, plus one
// line marked as imagined. Pointing at an entry dims the room around its object and climbs a
// copper hairline to it (wide screens, fine pointers); tall phones hold the shot while the
// credits pass beneath it and the camera finds each object, starting and ending on the whole.

const EDITION = [
  'Midnight Caramel',
  'KAI Chocolate',
  '70 g, as printed',
  'Eight sculptural panels',
  'One KAI emboss',
  'Dark chocolate',
  'Golden caramel',
  'Roasted almonds',
  'Depth, softness, texture*',
];

const sight = (page: Page) =>
  page.locator('#reveal .edition-sight').evaluate((el) => Number(getComputedStyle(el).opacity));

test('the edition lists only approved facts and marks the imagined line', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('./');
  const edition = page.getByRole('group', { name: 'The Midnight Caramel Edition' });
  await expect(edition).toBeVisible();
  await expect(edition.locator('dd')).toHaveText(EDITION);
  await expect(edition.locator('.edition-note')).toContainText('fictional');
  await expect(edition.locator('.edition-note')).toContainText('*Imagined');
  // No invented product facts: no percentages, prices, nutrition or certifications.
  const text = await page.locator('#reveal').innerText();
  expect(text).not.toMatch(/%|\$|€|£|kcal|calorie|organic|certified|award|origin/i);
  // The section's heading is still the closing line, after the credits.
  await expect(page.locator('#reveal h2')).toHaveText('Crafted for the Moment.');
});

test('each credit stands beneath its object on wide screens', async ({ page }) => {
  for (const width of [1024, 1440, 1920]) {
    await page.setViewportSize({ width, height: Math.round(width * 0.5625) });
    await page.goto('./');
    const image = (await page.locator('#reveal .reveal-image').boundingBox())!;
    const entries = page.locator('#reveal .edition-entry');
    const objects = [37, 56, 78];
    for (let i = 0; i < 3; i++) {
      const box = (await entries.nth(i).boundingBox())!;
      // The entry's register mark (its left edge) sits under the object's centre.
      expect(Math.abs(((box.x - image.x) / image.width) * 100 - objects[i]!)).toBeLessThan(1.6);
      // Credits sit beneath the shot, not over it.
      expect(box.y).toBeGreaterThanOrEqual(image.y + image.height - 1);
    }
  }
});

test('pointing at a credit sights its object; nothing is drawn at rest', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('./');
  const edition = page.locator('#reveal .edition');
  await edition.evaluate((el) =>
    scrollTo(0, scrollY + el.getBoundingClientRect().top - innerHeight * 0.62),
  );
  await expect(page.locator('#reveal .edition-sight')).toBeAttached();
  expect(await sight(page)).toBe(0);
  const bar = page.locator('#reveal .edition-entry[data-entry="bar"]');
  await bar.hover();
  await expect(bar).toHaveClass(/sighted/);
  await expect.poll(() => sight(page)).toBeGreaterThan(0.9);
  // V2.17: the light is the bar's own pool, mapped from the photograph into the frame (px).
  const light = await page.locator('#reveal .edition-sight').evaluate((el) => {
    const box = el.getBoundingClientRect();
    return parseFloat((el as HTMLElement).style.getPropertyValue('--sx')) / box.width;
  });
  expect(light).toBeGreaterThan(0.5);
  expect(light).toBeLessThan(0.62);
  await page.mouse.move(5, 5);
  await expect.poll(() => sight(page)).toBe(0);
});

test('touch screens never get the pointer sighting', async ({ browser }) => {
  const context = await browser.newContext({
    viewport: { width: 768, height: 1024 },
    hasTouch: true,
    isMobile: true,
  });
  const page = await context.newPage();
  await page.goto('./');
  await expect(page.locator('.campaign')).toHaveAttribute('data-motion', 'ready');
  await expect(page.locator('#reveal .edition-sight')).toHaveCount(0);
  await context.close();
});

test('phones read each credit as one line, terms kept for assistive technology', async ({
  page,
}) => {
  for (const width of [320, 390]) {
    await page.setViewportSize({ width, height: 844 });
    await page.goto('./');
    const terms = page.locator('#reveal .edition dt');
    await expect(terms).toHaveCount(9);
    expect(await terms.first().evaluate((el) => el.getBoundingClientRect().width)).toBeLessThan(2);
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );
    expect(overflow).toBe(0);
  }
});

test('tall phones hold the shot while its credits pass; the camera ends on the whole', async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('./');
  await expect(page.locator('.campaign')).toHaveAttribute('data-motion', 'ready');
  const shot = page.locator('#reveal .reveal-image');
  await expect(shot).toHaveCSS('position', 'sticky');
  const img = page.locator('#reveal .reveal-image img');
  const pose = () =>
    img.evaluate((el) => ({
      position: getComputedStyle(el).objectPosition,
      // GSAP writes the push as a transform; its first matrix term is the scale.
      scale: new DOMMatrix(getComputedStyle(el).transform).a,
    }));
  // The camera runs exactly while the shot is held: from the shot reaching the top of the
  // screen until the last credit has passed beneath it.
  const go = (fraction: number) =>
    page.locator('#reveal .edition').evaluate((el, f) => {
      const shotHeight = document.querySelector<HTMLElement>('#reveal .reveal-image')!.offsetHeight;
      const r = el.getBoundingClientRect();
      const start = scrollY + r.top - shotHeight;
      const end = scrollY + r.bottom - shotHeight;
      scrollTo(0, start + (end - start) * f);
    }, fraction);
  // Walk down so the entrances have played, then into the credits.
  await go(0);
  await page.waitForTimeout(700);
  await go(0.27);
  await page.waitForTimeout(1200);
  // Reading the wrapper's credit, the camera is on the wrapper: slid left, pushed in a little.
  const wrapper = await pose();
  expect(parseFloat(wrapper.position)).toBeLessThan(20);
  expect(Number(wrapper.scale)).toBeGreaterThan(1.05);
  expect(Number(wrapper.scale)).toBeLessThanOrEqual(1.15);
  // The shot is still at the top of the screen while the credits pass beneath it.
  expect(Math.round((await shot.boundingBox())!.y)).toBe(0);
  await go(1);
  await page.waitForTimeout(1200);
  const end = await pose();
  expect(end.position).toBe('50% 50%');
  expect(end.scale).toBeCloseTo(1, 3);
});

test('reduced motion keeps the held shot still and the credits in place', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('./');
  await expect(page.locator('.campaign')).toHaveAttribute('data-motion', 'reduced');
  await page.locator('#reveal .edition-entry').nth(1).scrollIntoViewIfNeeded();
  await page.waitForTimeout(400);
  const img = page.locator('#reveal .reveal-image img');
  await expect(img).toHaveCSS('object-position', '50% 50%');
  await expect(img).toHaveCSS('transform', 'none');
});

test('the wave runs into the cocoa of the evening, not onto a hard edge', async ({ page }) => {
  for (const width of [390, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('./');
    const scrim = await page
      .locator('.liquid-image')
      .evaluate((el) => getComputedStyle(el, '::after').backgroundImage);
    expect(scrim).toContain('rgb(97, 54, 33)');
    const ritual = await page
      .locator('#ritual')
      .evaluate((el) => getComputedStyle(el).backgroundColor);
    expect(ritual).toBe('rgb(97, 54, 33)');
  }
});
