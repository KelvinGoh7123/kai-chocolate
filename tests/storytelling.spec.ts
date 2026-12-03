import { expect, test, type Page } from '@playwright/test';

// KAI V2.7 brand storytelling: two intertitles join the five timecoded chapters. The KAI
// philosophy (between Signature and Geometry) is the kinetic typography sequence: the
// statement assembles as the card rises, then, on wide screens while the card holds, the
// manifesto is lit word by word with the scroll and the wrapper's copper peaks are drawn. The
// Midnight Ritual (between Liquid and the close) sets three imagined occasions as type.

const frame = (page: Page) =>
  page.evaluate(
    () => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(() => r(null)))),
  );
// Wheel the philosophy card so its top sits at `y` px from the top of the viewport.
async function placePhilosophy(page: Page, y: number) {
  const delta = await page
    .locator('#philosophy')
    .evaluate((el, y) => Math.round(el.getBoundingClientRect().top - y), y);
  await page.mouse.wheel(0, delta);
  await page.waitForFunction(
    (y) => Math.abs(document.querySelector('#philosophy')!.getBoundingClientRect().top - y) < 3,
    y,
  );
  // Scrubs lag the scroll by at most 0.6 s.
  await page.waitForTimeout(900);
  await frame(page);
}
const litOpacities = (page: Page) =>
  page
    .locator('.ph-lit')
    .evaluateAll((words) => words.map((word) => Number(getComputedStyle(word).opacity)));
const wordOffsets = (page: Page) =>
  page
    .locator('.ph-word')
    .evaluateAll((words) =>
      words.map((word) => new DOMMatrix(getComputedStyle(word).transform).m41),
    );
const peakOffsets = (page: Page) =>
  page.locator('.ph-horizon path').evaluateAll((paths) =>
    // Strokes have pathLength 1000: report the share still to be drawn.
    paths.map((path) => (Number.parseFloat(getComputedStyle(path).strokeDashoffset) || 0) / 1000),
  );

test('the new chapters carry the brand idea, the elements and the occasions in order', async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('./');
  expect(
    await page.locator('main section').evaluateAll((sections) => sections.map((s) => s.id)),
  ).toEqual([
    'hero',
    'signature',
    'philosophy',
    'geometry',
    'break',
    'contrast',
    'liquid',
    'ritual',
    'reveal',
  ]);
  await expect(page.locator('#philosophy-title')).toHaveText('Some moments are worth keeping.');
  await expect(page.locator('.ph-manifesto')).toHaveText(
    'KAI is built on contrast. Deep cocoa and golden caramel. A clean snap, then a slow ribbon. The dark of midnight, the warmth of copper. Midnight Caramel is imagined for a single moment, and asks only that you stay with it.',
  );
  await expect(page.locator('#ritual-title')).toHaveText('Make the moment your own.');
  const occasions = page.locator('#ritual').getByRole('list');
  await expect(occasions.getByRole('heading', { level: 3 })).toHaveText([
    'After dinner',
    'A quiet interval',
    'Made for sharing',
  ]);
  await expect(page.locator('.ritual-intro')).toContainText('imagined');
  await expect(page.locator('.note-quality')).toHaveText(['Depth', 'Softness', 'Texture']);
  // V2.10: the statement opens its own chapter, The art of contrast.
  await expect(page.locator('#contrast-title')).toHaveText('Three elements. One experience.');
  await expect(page.locator('.element-word')).toHaveText(['Dark', 'Golden', 'Roasted']);
  // Intertitles are title cards, not shots: they carry no number, and the five chapters are
  // numbered 01 to 05 (V2.11; V2.10 used timecodes 00:12 to 01:00).
  await expect(
    page.locator('#philosophy [data-folio], #contrast [data-folio], #ritual [data-folio]'),
  ).toHaveCount(0);
  await expect(page.locator('[data-timecode]')).toHaveCount(0);
  await expect(page.locator('main [data-folio]')).toHaveText(['01', '02', '03', '04', '05']);
  // The philosophy has no photograph; V2.10 gives the ritual one (KAI-IMG-09). Nothing to buy.
  await expect(page.locator('#philosophy img')).toHaveCount(0);
  await expect(page.locator('#ritual img')).toHaveCount(1);
  await expect(page.locator('#philosophy, #ritual').locator('a, button, input')).toHaveCount(0);
  for (const [name, id] of [
    ['Philosophy', 'philosophy'],
    ['The ritual', 'ritual'],
  ] as const) {
    await page
      .getByRole('navigation', { name: 'Footer navigation' })
      .getByRole('link', { name, exact: true })
      .click();
    await expect(page).toHaveURL(new RegExp(`#${id}$`));
    await expect(page.locator(`#${id} h2`)).toBeInViewport();
  }
});

for (const [width, height] of [
  [1024, 768],
  [1440, 900],
  [1920, 1080],
] as const) {
  test(`the philosophy statement assembles and its manifesto is read with the scroll ${width}x${height}`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height });
    await page.goto('./');
    await expect(page.locator('.campaign')).toHaveAttribute('data-motion', 'ready');
    await expect(page.locator('.campaign')).toHaveAttribute('data-philosophy', 'hold');
    await page.evaluate(() => document.fonts.ready);
    await expect(page.locator('.philosophy-stage')).toHaveCSS('position', 'sticky');
    const runway = await page.evaluate(() => {
      const section = document.querySelector<HTMLElement>('#philosophy')!;
      return section.offsetHeight - innerHeight;
    });
    // V2.11: a 50vh runway (V2.10: 110vh).
    expect(runway).toBeGreaterThan(height * 0.45);
    expect(runway).toBeLessThan(height * 0.55);

    // Rising: the words are still travelling to their places, from both sides. (V2.8 sets the
    // statement by the time the card's top is a quarter of the way up, so "rising" is sampled
    // lower than V2.7's 55%.)
    await placePhilosophy(page, Math.round(height * 0.7));
    const rising = await wordOffsets(page);
    expect(rising.slice(0, 2).every((x) => x < -4)).toBe(true);
    expect(rising.slice(2).every((x) => x > 4)).toBe(true);

    // Landed: the statement is set, the reading has not begun.
    await placePhilosophy(page, 0);
    expect((await wordOffsets(page)).every((x) => Math.abs(x) < 1)).toBe(true);
    await expect(page.locator('.ph-key')).toHaveCSS('color', 'rgb(198, 124, 72)');
    // V2.8: the manifesto is readable before the light reaches it. Unread words rest at 55%
    // (5.3:1 on espresso) instead of V2.7's 18%; the light still travels through it.
    const start = await litOpacities(page);
    expect(start.at(-1)).toBeCloseTo(0.55, 2);
    expect(start.every((value) => value >= 0.55)).toBe(true);

    // Halfway through the hold the light has reached the middle of the manifesto: words
    // before it are lit, words after it still wait, and the card has not moved.
    await placePhilosophy(page, -Math.round(runway / 2));
    const half = await litOpacities(page);
    expect(half[0]).toBe(1);
    expect(half.at(-1)).toBeCloseTo(0.55, 2);
    expect(half.every((value) => value >= 0.55)).toBe(true);
    const litCount = half.filter((value) => value > 0.9).length;
    expect(litCount).toBeGreaterThan(half.length * 0.35);
    expect(litCount).toBeLessThan(half.length * 0.85);
    const stage = await page
      .locator('.philosophy-stage')
      .evaluate((el) => el.getBoundingClientRect().top);
    expect(Math.abs(stage)).toBeLessThan(1);
    const drawing = await peakOffsets(page);
    expect(drawing[0]).toBeGreaterThan(0.01);
    expect(drawing[0]).toBeLessThan(0.99);

    // Released: every word is lit and every copper peak is drawn.
    await placePhilosophy(page, -runway);
    expect((await litOpacities(page)).every((value) => value === 1)).toBe(true);
    expect((await peakOffsets(page)).every((value) => value < 0.001)).toBe(true);

    // Reverse lands on the same frame: the reading is a function of scroll position only.
    await placePhilosophy(page, -Math.round(runway / 2));
    expect(await litOpacities(page)).toEqual(half);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
  });
}

test('the philosophy hold never runs on phones, short screens or under reduced motion', async ({
  page,
}) => {
  for (const [width, height] of [
    [390, 844],
    [768, 1024],
    [1366, 600],
  ] as const) {
    await page.setViewportSize({ width, height });
    await page.goto('./');
    await expect(page.locator('.campaign')).toHaveAttribute('data-motion', 'ready');
    await expect(page.locator('.campaign')).not.toHaveAttribute('data-philosophy', /.*/);
    await expect(page.locator('.philosophy-stage')).not.toHaveCSS('position', 'sticky');
    // Phones read the manifesto by native scroll: lit as the paragraph passes, no hold.
    const manifesto = page.locator('.ph-manifesto');
    await manifesto.evaluate((el) =>
      scrollTo(0, scrollY + el.getBoundingClientRect().bottom - innerHeight * 0.3),
    );
    await expect
      .poll(async () => (await litOpacities(page)).every((value) => value === 1))
      .toBe(true);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
  }
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('./');
  await expect(page.locator('.campaign')).toHaveAttribute('data-motion', 'reduced');
  await expect(page.locator('.campaign')).not.toHaveAttribute('data-philosophy', /.*/);
  expect((await litOpacities(page)).every((value) => value === 1)).toBe(true);
  expect((await wordOffsets(page)).every((value) => value === 0)).toBe(true);
  await expect(page.locator('.ph-horizon path').first()).toHaveCSS('stroke-dasharray', 'none');
  await expect(page.locator('#philosophy [style]:not(img), #ritual [style]:not(img)')).toHaveCount(
    0,
  );
});

test('the occasions drift toward their numerals and never reach them', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('./');
  await expect(page.locator('.campaign')).toHaveAttribute('data-motion', 'ready');
  await page.evaluate(() => document.fonts.ready);
  const rows = page.locator('.occasion');
  const top = await page
    .locator('#ritual')
    .evaluate((el) => el.getBoundingClientRect().top + scrollY - innerHeight);
  const end = await page
    .locator('#reveal')
    .evaluate((el) => el.getBoundingClientRect().top + scrollY);
  const seen = new Set<number>();
  for (let y = top; y <= end; y += 180) {
    await page.evaluate((y) => scrollTo(0, y), y);
    await page.waitForTimeout(80);
    for (let index = 0; index < 3; index++) {
      const row = rows.nth(index);
      const [title, numeral, x] = await Promise.all([
        row.locator('.occasion-title span').boundingBox(),
        row.locator('.occasion-numeral').boundingBox(),
        row
          .locator('.occasion-title span')
          .evaluate((el) => new DOMMatrix(getComputedStyle(el).transform).m41),
      ]);
      if (Math.abs(x) > 2) seen.add(index);
      // V2.10: one column beside the photograph, the numeral always leads on the left.
      expect(title!.x).toBeGreaterThan(numeral!.x + numeral!.width + 8);
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(1440);
  }
  expect([...seen].sort()).toEqual([0, 1, 2]);
});

test('selecting an element names its quality while the announcement stays unchanged', async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('./');
  const section = page.locator('#break');
  const caramel = section.getByRole('button', { name: 'Golden caramel filling' });
  await caramel.scrollIntoViewIfNeeded();
  const caption = section.locator('.tasting-caption');
  const before = (await caption.boundingBox())!.height;
  await caramel.click();
  await expect(section.locator('.tasting-quality')).toHaveText('Softness');
  await expect(section.locator('.tasting-quality')).toHaveAttribute('aria-hidden', 'true');
  await expect(section.getByRole('status')).toHaveText(
    'Golden caramel filling · Glossy caramel gives way around the almonds.',
  );
  // The caption's height is reserved: selecting a detail never moves the notes beneath it.
  expect((await caption.boundingBox())!.height).toBe(before);
  await caramel.click();
  await expect(section.locator('.tasting-quality')).toBeHidden();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(390);
});

for (const width of [320, 390, 768, 1024, 1366, 1920]) {
  test(`the intertitles fit without overflow and read without JavaScript ${width}px`, async ({
    browser,
    baseURL,
  }) => {
    const context = await browser.newContext({
      javaScriptEnabled: false,
      viewport: { width, height: 800 },
    });
    try {
      const page = await context.newPage();
      await page.goto(baseURL!);
      await page.evaluate(() => document.fonts.ready);
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
      for (const selector of ['#philosophy-title', '.ph-manifesto', '#ritual-title']) {
        await expect(page.locator(selector)).toBeVisible();
        await expect(page.locator(selector)).toHaveCSS('opacity', '1');
      }
      for (const heading of await page.locator('.occasion-title').all()) {
        const fits = await heading.evaluate((el) => {
          const words = el.querySelector('span')!.getBoundingClientRect();
          return words.left >= 0 && words.right <= innerWidth;
        });
        expect(fits).toBe(true);
      }
    } finally {
      await context.close();
    }
  });
}

// Phase 4A, the cream threshold: below the copper horizon the philosophy card's foot is the
// Geometry chapter's cream, so the two chapters meet on the copper line. In the held card the
// cream rises to the horizon as the reading ends; everywhere else it simply stands.
test('the cream rises to the copper horizon as the philosophy hands over to Geometry', async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('./');
  await expect(page.locator('.campaign')).toHaveAttribute('data-philosophy', 'hold');
  await page.evaluate(() => document.fonts.ready);
  const beneath = () =>
    page.evaluate(() => {
      const horizon = document.querySelector('.ph-horizon')!.getBoundingClientRect();
      const hit = document.elementFromPoint(innerWidth / 3, horizon.bottom + 6);
      return {
        cream: Boolean(hit?.closest('.ph-horizon')),
        dawn: Number(
          getComputedStyle(document.querySelector('.ph-horizon')!).getPropertyValue('--dawn') || 1,
        ),
      };
    });
  const runway = await page.evaluate(
    () => document.querySelector('#philosophy')!.getBoundingClientRect().height - innerHeight,
  );
  // Held, reading: the night is unbroken beneath the horizon.
  await placePhilosophy(page, -runway * 0.4);
  expect(await beneath()).toEqual({ cream: false, dawn: 0 });
  // Released: the cream stands on the horizon and runs on into Geometry without a gap.
  await placePhilosophy(page, -runway);
  expect(await beneath()).toEqual({ cream: true, dawn: 1 });
  const seam = await page.evaluate(() => {
    const stage = document.querySelector('.philosophy-stage')!.getBoundingClientRect();
    const geometry = document.querySelector('#geometry')!.getBoundingClientRect();
    return Math.abs(stage.bottom - geometry.top);
  });
  expect(seam).toBeLessThan(1);
  // The docked sound control, which the cream rose beneath after the scroll stopped, takes its
  // dark tone (V2.23 kept its light ink on the cream until the next scroll).
  await expect(page.getByRole('button', { name: 'Sound', exact: true })).toHaveAttribute(
    'data-tone',
    'light',
  );
  // Reverse lands on the same frame.
  await placePhilosophy(page, -runway * 0.4);
  expect(await beneath()).toEqual({ cream: false, dawn: 0 });
});

test('the cream threshold stands on phones, under reduced motion and without scripts', async ({
  browser,
  baseURL,
}) => {
  for (const options of [
    { viewport: { width: 390, height: 844 } },
    { viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' as const },
    { viewport: { width: 1440, height: 900 }, javaScriptEnabled: false },
  ]) {
    const context = await browser.newContext({ ...options, baseURL: baseURL! });
    const page = await context.newPage();
    await page.goto('./');
    const stands = await page.locator('.ph-horizon').evaluate((el) => {
      el.scrollIntoView({ block: 'center' });
      const r = el.getBoundingClientRect();
      const after = getComputedStyle(el, '::after');
      const hit = document.elementFromPoint(innerWidth / 3, r.bottom + 6);
      return {
        colour: after.backgroundColor,
        clip: after.clipPath,
        hit: Boolean(hit?.closest('.ph-horizon')),
      };
    });
    expect(stands.colour).toBe('rgb(245, 230, 211)');
    expect(stands.hit).toBe(true);
    await context.close();
  }
});
