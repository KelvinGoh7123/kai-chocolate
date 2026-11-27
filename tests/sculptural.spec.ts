import { expect, test, type Page } from '@playwright/test';

// KAI V2.8. The procedural 3D bar was prototyped outside the site and is not shipped (it needs
// approval and read as less real than the photograph), so the site still loads no 3D engine.
// Shipped: the philosophy manifesto is readable at every scroll position and its hold follows
// the window; the Midnight Ritual has one lamp that finds each occasion and a nightfall that
// carries the chapter into the espresso of the closing shot.

const opacity = (page: Page, selector: string) =>
  page.locator(selector).evaluate((el) => Number(getComputedStyle(el).opacity));
const rig = (page: Page) =>
  page.locator('.lamp-rig').evaluate((el) => {
    const m = new DOMMatrix(getComputedStyle(el).transform);
    return { x: m.m41, y: m.m42, scale: m.a };
  });
// Put the ritual's top at `top` px from the top of the screen and let the scrubs settle.
async function placeRitual(page: Page, top: number) {
  await page.evaluate((top) => {
    const ritual = document.querySelector('#ritual')!;
    scrollTo(0, ritual.getBoundingClientRect().top + scrollY - top);
  }, top);
  await page.mouse.wheel(0, 1);
  await page.waitForTimeout(1500);
}

test('the site ships no WebGL canvas or 3D engine', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('./');
  await expect(page.locator('.campaign')).toHaveAttribute('data-motion', 'ready');
  await expect(page.locator('canvas')).toHaveCount(0);
  const scripts = await page.evaluate(() =>
    performance.getEntriesByType('resource').map((entry) => entry.name),
  );
  expect(scripts.some((name) => /three|webgl/i.test(name))).toBe(false);
});

test('the philosophy statement is set before the card lands and every word stays readable', async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('./');
  await expect(page.locator('.campaign')).toHaveAttribute('data-philosophy', 'hold');
  await page.evaluate(() => document.fonts.ready);
  const words = page.locator('.ph-lit');
  const set = async (top: number) => {
    await page.evaluate((top) => {
      const card = document.querySelector('#philosophy')!;
      scrollTo(0, card.getBoundingClientRect().top + scrollY - top);
    }, top);
    await page.mouse.wheel(0, 1);
    await page.waitForTimeout(1000);
  };
  // A quarter of the way up the screen the statement is already in place.
  await set(Math.round(900 * 0.24));
  const offsets = await page
    .locator('.ph-word')
    .evaluateAll((list) => list.map((w) => new DOMMatrix(getComputedStyle(w).transform).m41));
  expect(offsets.every((x) => Math.abs(x) < 1)).toBe(true);
  // At every point of the hold, no word of the manifesto is below 55% (5.3:1 on espresso).
  const runway = await page.evaluate(
    () => document.querySelector<HTMLElement>('#philosophy')!.offsetHeight - innerHeight,
  );
  for (const share of [0, 0.2, 0.4, 0.6, 0.8, 1]) {
    await set(-Math.round(runway * share));
    const values = await words.evaluateAll((list) =>
      list.map((w) => Number(getComputedStyle(w).opacity)),
    );
    expect(Math.min(...values)).toBeGreaterThanOrEqual(0.549);
  }
});

test('the philosophy hold follows the window when the card stops or starts fitting', async ({
  page,
}) => {
  await page.setViewportSize({ width: 1024, height: 700 });
  await page.goto('./');
  await expect(page.locator('.campaign')).toHaveAttribute('data-philosophy', 'hold');
  await page.evaluate(() => document.fonts.ready);
  // Enlarged text makes the held card taller than the screen: a resize now drops the hold
  // (V2.7 kept it until the next media-query change).
  await page.addStyleTag({ content: 'html.kai-big { font-size: 300%; }' });
  await page.evaluate(() => document.documentElement.classList.add('kai-big'));
  await page.setViewportSize({ width: 1030, height: 700 });
  await expect(page.locator('.campaign')).not.toHaveAttribute('data-philosophy', /.*/);
  await expect(page.locator('.philosophy-stage')).not.toHaveCSS('position', 'sticky');
  await expect(page.locator('.campaign')).toHaveAttribute('data-motion', 'ready');
  // And back: the card fits again, so the hold returns.
  await page.evaluate(() => document.documentElement.classList.remove('kai-big'));
  await page.setViewportSize({ width: 1024, height: 700 });
  await expect(page.locator('.campaign')).toHaveAttribute('data-philosophy', 'hold');
  await expect(page.locator('.philosophy-stage')).toHaveCSS('position', 'sticky');
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(1024);
});

test('one lamp finds each occasion in turn, then the room falls dark into the close', async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('./');
  await expect(page.locator('.campaign')).toHaveAttribute('data-motion', 'ready');
  await page.evaluate(() => document.fonts.ready);
  // Before the occasions arrive the room has no lamp.
  await placeRitual(page, 900);
  expect(await opacity(page, '.ritual-light')).toBe(0);
  const rows = page.locator('.occasion');
  const width = await page.locator('#ritual').evaluate((el) => el.clientWidth);
  const visit = async (index: number) => {
    // Place the occasion just above the middle of the screen.
    const top = await rows.nth(index).evaluate((row) => {
      const ritual = document.querySelector('#ritual')!.getBoundingClientRect().top;
      return row.getBoundingClientRect().top - ritual;
    });
    await placeRitual(page, Math.round(900 * 0.42 - top));
    return rig(page);
  };
  const first = await visit(0);
  expect(await opacity(page, '.ritual-light')).toBe(1);
  expect(first.x).toBeLessThan(width * 0.42);
  const second = await visit(1);
  // V2.10: the occasions share the type column beside the photograph; the lamp stays in it.
  expect(second.x).toBeLessThan(width * 0.42);
  expect(second.scale).toBeLessThan(first.scale);
  // The quiet interval is lit by the paler, smaller lamp.
  expect(await opacity(page, '.lamp-soft')).toBeGreaterThan(await opacity(page, '.lamp-warm'));
  const third = await visit(2);
  expect(third.x).toBeLessThan(width * 0.42);
  expect(third.scale).toBeGreaterThan(first.scale);
  // The lamp travels down the page with the occasions it finds.
  expect(second.y).toBeGreaterThan(first.y);
  expect(third.y).toBeGreaterThan(second.y);
  // Nightfall: by the time the chapter's foot is 70% down the screen, its lower part is
  // espresso, so the close begins without an edge.
  const foot = await page
    .locator('#ritual')
    .evaluate((el) => (el as HTMLElement).offsetHeight - Math.round(innerHeight * 0.68));
  await placeRitual(page, -foot);
  expect(await opacity(page, '.ritual-night')).toBe(1);
  await expect(page.locator('.ritual-light')).toHaveCSS('pointer-events', 'none');
  await expect(page.locator('.ritual-night')).toHaveCSS('pointer-events', 'none');
  // Reverse lands on the same frame.
  const again = await visit(1);
  expect(Math.abs(again.x - second.x)).toBeLessThan(2);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(1440);
});

test('phones get the lamp on native scroll; reduced motion and no JavaScript get none', async ({
  page,
  browser,
  baseURL,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('./');
  await expect(page.locator('.campaign')).toHaveAttribute('data-motion', 'ready');
  const top = await page
    .locator('.occasion')
    .nth(1)
    .evaluate((row) => {
      const ritual = document.querySelector('#ritual')!.getBoundingClientRect().top;
      return row.getBoundingClientRect().top - ritual;
    });
  await placeRitual(page, Math.round(844 * 0.42 - top));
  expect(await opacity(page, '.ritual-light')).toBe(1);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(390);

  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('./');
  await expect(page.locator('.campaign')).toHaveAttribute('data-motion', 'reduced');
  await placeRitual(page, -400);
  expect(await opacity(page, '.ritual-light')).toBe(0);
  expect(await opacity(page, '.ritual-night')).toBe(0);
  // Photographs carry their focal point as an inline style; nothing else may.
  await expect(page.locator('#ritual [style]:not(img)')).toHaveCount(0);

  const context = await browser.newContext({
    javaScriptEnabled: false,
    viewport: { width: 1440, height: 900 },
  });
  try {
    const plain = await context.newPage();
    await plain.goto(baseURL!);
    expect(await opacity(plain, '.ritual-light')).toBe(0);
    expect(await opacity(plain, '.ritual-night')).toBe(0);
    await expect(plain.locator('.occasion-title')).toHaveCount(3);
  } finally {
    await context.close();
  }
});
