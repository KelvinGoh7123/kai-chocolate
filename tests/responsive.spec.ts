import { expect, test, type Page } from '@playwright/test';

// KAI Phase 4D — responsive art direction. A phone or small tablet turned on its side (640 to
// 1023 px wide, at most 500 px tall) opens on the Phase 4C title card instead of the portrait
// stack, so the whole film is on the first screen; its closing shows the whole photograph,
// centred; tablets set the Edition as a two-column ledger; "Midnight" keeps a soft halo.

const open = async (page: Page, width: number, height: number) => {
  const touch = Math.min(width, height) < 800;
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.setViewportSize({ width, height });
  await page.goto('./');
  await page.evaluate(() => document.fonts.ready);
  return touch;
};
const box = async (page: Page, selector: string) =>
  (await page.locator(selector).first().boundingBox())!;

for (const [width, height] of [
  [640, 360],
  [667, 375],
  [844, 390],
  [932, 430],
] as const) {
  test(`a phone on its side opens on the whole film ${width}x${height}`, async ({ page }) => {
    await open(page, width, height);
    const film = await box(page, '.film-rectangle');
    // The whole picture fills the screen's height, uncropped, inside the screen's width.
    expect(film.y).toBeCloseTo(0, 0);
    expect(Math.abs(film.height - height)).toBeLessThanOrEqual(1);
    expect(film.x).toBeGreaterThanOrEqual(0);
    expect(film.x + film.width).toBeLessThanOrEqual(width + 0.5);
    expect(Math.abs(film.width / film.height - 1248 / 704)).toBeLessThan(0.01);
    // The header floats over the film on one line, clear of "Midnight".
    const header = await box(page, '.site-header');
    await expect(page.locator('.site-header')).toHaveCSS('position', 'absolute');
    expect(header.height).toBeLessThanOrEqual(80);
    const sound = await box(page, '.site-header .sound-slot');
    const wordmark = await box(page, '.site-header .wordmark');
    expect(Math.abs(sound.y - wordmark.y)).toBeLessThanOrEqual(16);
    const midnight = await box(page, '.title-midnight .hero-word');
    expect(midnight.y).toBeGreaterThanOrEqual(header.y + header.height - 2);
    // Inside the film's darkened top-left corner (top 32%, left 32% of the frame).
    expect(midnight.y + midnight.height).toBeLessThan(film.y + film.height * 0.32);
    expect(midnight.x + midnight.width).toBeLessThan(film.x + film.width * 0.32);
    // "Caramel" stands in the film's lower band.
    const caramel = await box(page, '.title-caramel .hero-word');
    expect(caramel.y).toBeGreaterThan(film.y + film.height * 0.75);
    expect(caramel.y + caramel.height).toBeLessThanOrEqual(film.y + film.height + 4);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(
      true,
    );
  });
}

test('a phone on its side keeps its film control in the frame, below the header', async ({
  page,
}) => {
  await page.setViewportSize({ width: 844, height: 390 });
  await page.goto('./');
  await expect(page.locator('.film')).toHaveAttribute('data-playback', 'playing');
  const film = await box(page, '.film-rectangle');
  const header = await box(page, '.site-header');
  const play = await box(page, '.playback button');
  expect(play.y).toBeGreaterThan(header.y + header.height - 2);
  expect(play.x + play.width).toBeLessThanOrEqual(film.x + film.width);
  expect(play.y + play.height).toBeLessThan(film.y + film.height * 0.4);
  expect(
    await page.locator('.playback button').evaluate((el) => {
      const r = el.getBoundingClientRect();
      const hit = document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2);
      return el === hit || el.contains(hit);
    }),
  ).toBe(true);
});

test('portrait phones and the smallest landscape phone keep the portrait opening', async ({
  page,
}) => {
  for (const [width, height] of [
    [390, 844],
    [568, 320],
    [768, 1024],
  ] as const) {
    await open(page, width, height);
    await expect(page.locator('.site-header')).toHaveCSS('position', 'static');
    const header = await box(page, '.site-header');
    const film = await box(page, '.film-rectangle');
    expect(film.y).toBeGreaterThan(header.y + header.height);
  }
});

test('on a landscape screen the closing shows the whole photograph, centred', async ({ page }) => {
  for (const [width, height] of [
    [667, 375],
    [932, 430],
    [1000, 700],
  ] as const) {
    await open(page, width, height);
    const shot = await box(page, '.reveal-image');
    const inner = await page.evaluate(() => document.documentElement.clientWidth);
    expect(Math.abs(shot.width / shot.height - 1672 / 941)).toBeLessThan(0.01);
    expect(Math.abs(shot.width - Math.min(inner, height * (1672 / 941)))).toBeLessThanOrEqual(2);
    expect(Math.abs(shot.x - (inner - shot.width) / 2)).toBeLessThanOrEqual(2);
  }
  // Portrait phones keep the crop that closes in on the wrapper, bar and pieces.
  await open(page, 390, 844);
  const shot = await box(page, '.reveal-image');
  expect(shot.width / shot.height).toBeCloseTo(1.3, 1);
});

test('tablets set the Edition as a two-column ledger', async ({ page }) => {
  for (const [width, height] of [
    [768, 1024],
    [932, 430],
  ] as const) {
    await open(page, width, height);
    const head = await box(page, '.edition-head');
    const entries = await page.locator('.edition-entry').all();
    let lastY = -1;
    for (const entry of entries) {
      const r = (await entry.boundingBox())!;
      expect(r.x).toBeGreaterThan(head.x + head.width);
      expect(r.y).toBeGreaterThan(lastY);
      lastY = r.y;
    }
    expect(entries).toHaveLength(3);
    const first = (await entries[0]!.boundingBox())!;
    expect(Math.abs(first.y - head.y)).toBeLessThanOrEqual(24);
  }
  // Phones keep one column; wide screens keep each credit beneath its object.
  await open(page, 390, 844);
  const head = await box(page, '.edition-head');
  const first = await box(page, '.edition-entry');
  expect(first.y).toBeGreaterThan(head.y + head.height);
  await open(page, 1440, 900);
  const ys = await page
    .locator('.edition-entry')
    .evaluateAll((els) => els.map((el) => Math.round(el.getBoundingClientRect().y)));
  expect(new Set(ys).size).toBe(1);
});

test('"Midnight" keeps a soft halo on the title card and none on phones', async ({ page }) => {
  await open(page, 1920, 1080);
  const shadow = await page
    .locator('.title-midnight .hero-word')
    .evaluate((el) => getComputedStyle(el).textShadow);
  expect(shadow).toContain('rgba(22, 10, 7, 0.5)');
  expect(shadow).toContain('rgba(22, 10, 7, 0.35)');
  await expect(page.locator('.title-caramel .hero-word')).toHaveCSS('text-shadow', 'none');
  await open(page, 390, 844);
  await expect(page.locator('.title-midnight .hero-word')).toHaveCSS('text-shadow', 'none');
});

test('enlarged text never brings the header over "Midnight"', async ({ page }) => {
  for (const [width, height] of [
    [844, 390],
    [1024, 768],
    [1366, 768],
  ] as const) {
    await open(page, width, height);
    // The page's own text enlarged to 200%: the header wraps onto more lines.
    await page.addStyleTag({ content: 'html { font-size: 32px; }' });
    await expect
      .poll(async () => {
        const header = await box(page, '.site-header');
        const midnight = await box(page, '.title-midnight .hero-word');
        return midnight.y - (header.y + header.height);
      })
      .toBeGreaterThanOrEqual(0);
    const header = await box(page, '.site-header');
    expect(header.height).toBeGreaterThan(100);
  }
});
