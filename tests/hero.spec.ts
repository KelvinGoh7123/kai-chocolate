import { expect, test, type Page } from '@playwright/test';

// KAI Phase 4C — the expanded editorial opening. On desktop the frame may use the header's
// height: where the screen has no room above the whole picture (16:9 and wider) the picture
// fills the screen's height and the header floats over its top edge; where it has (16:10, 4:3)
// the header keeps that room as in Phase 4B. The picture is never cropped or pushed past the
// screen height, the words keep their Phase 4B size, and the header shares the card's margins.

// The film control exists only where the film plays (not under reduced motion), so the 16:9
// checks open with motion, wait for playback and let the CSS title sequence settle.
const open = async (page: Page, width: number, height: number, motion = false) => {
  await page.emulateMedia({ reducedMotion: motion ? 'no-preference' : 'reduce' });
  await page.setViewportSize({ width, height });
  await page.goto('./');
  await page.evaluate(() => document.fonts.ready);
  if (motion) {
    await expect(page.locator('.film')).toHaveAttribute('data-playback', 'playing');
    await page.evaluate(() =>
      Promise.all(
        document
          .getAnimations()
          .filter((a) => a instanceof CSSAnimation)
          .map((a) => a.finished),
      ),
    );
  }
};
const box = async (page: Page, selector: string) =>
  (await page.locator(selector).first().boundingBox())!;

for (const [width, height] of [
  [1920, 1080],
  [1366, 768],
  [1280, 720],
  [2560, 1440],
] as const) {
  test(`on a 16:9 screen the whole picture fills the screen's height ${width}x${height}`, async ({
    page,
  }) => {
    await open(page, width, height, true);
    const inner = await page.evaluate(() => document.documentElement.clientWidth);
    const film = await box(page, '.film-rectangle');
    // The whole picture, as tall as the screen, across its full width (within a scrollbar).
    expect(film.y).toBeCloseTo(0, 0);
    expect(Math.abs(film.height - height)).toBeLessThanOrEqual(1);
    expect(film.x).toBeGreaterThanOrEqual(0);
    expect(film.x + film.width).toBeLessThanOrEqual(inner + 0.5);
    expect(film.width).toBeGreaterThan(inner - 24);
    // The header floats over the picture's top edge, on a scrim that only takes light away.
    const header = await box(page, '.site-header');
    expect(header.y).toBe(0);
    expect(header.y + header.height).toBeGreaterThan(film.y);
    const scrim = await page
      .locator('.hero-media')
      .evaluate((el) => getComputedStyle(el, '::after').backgroundImage);
    expect(scrim).toMatch(/^linear-gradient\(rgba\(22, 10, 7, 0\.86\)/);
    // Every word clears the header and keeps the Phase 4B size (7.4% of a frame beneath it).
    const midnight = await box(page, '.title-midnight .hero-word');
    expect(midnight.y).toBeGreaterThanOrEqual(header.y + header.height - 2);
    const size = await page
      .locator('.hero-title')
      .evaluate((el) => parseFloat(getComputedStyle(el).fontSize));
    expect(size).toBeCloseTo(Math.min(film.width, (height - 84) * 1.77273) * 0.074, 0);
    // The header is the card's: the wordmark over "Midnight", the sound control's end over
    // the film control's and "Caramel"'s.
    const wordmark = await box(page, '.site-header .wordmark');
    expect(Math.abs(wordmark.x - midnight.x)).toBeLessThanOrEqual(8);
    const sound = await box(page, '.site-header .sound');
    const play = await box(page, '.playback button');
    const caramel = await box(page, '.title-caramel .hero-word');
    expect(Math.abs(sound.x + sound.width - (play.x + play.width))).toBeLessThanOrEqual(16);
    expect(Math.abs(caramel.x + caramel.width - (play.x + play.width))).toBeLessThanOrEqual(16);
    // The film control sits below the floating header and stays the target of its own point.
    expect(play.y).toBeGreaterThan(header.y + header.height - 2);
    expect(
      await page.locator('.playback button').evaluate((el) => {
        const r = el.getBoundingClientRect();
        const hit = document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2);
        return el === hit || el.contains(hit);
      }),
    ).toBe(true);
    // The opening ends at the fold; The Signature starts there.
    const signature = await box(page, '#signature');
    expect(Math.abs(signature.y - height)).toBeLessThanOrEqual(2);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(
      true,
    );
  });
}

for (const [width, height] of [
  [1440, 900],
  [1024, 768],
  [1920, 1200],
] as const) {
  test(`where there is room above the picture the header keeps it ${width}x${height}`, async ({
    page,
  }) => {
    await open(page, width, height);
    const header = await box(page, '.site-header');
    const film = await box(page, '.film-rectangle');
    // As in Phase 4B: the picture starts beneath the header, edge to edge, uncropped.
    expect(Math.abs(film.y - (header.y + header.height))).toBeLessThanOrEqual(1);
    expect(film.x).toBeGreaterThanOrEqual(0);
    expect(film.y + film.height).toBeLessThanOrEqual(height);
    const midnight = await box(page, '.title-midnight .hero-word');
    expect(midnight.y).toBeGreaterThan(film.y);
  });
}

test('on an ultrawide screen the picture stays whole and its sides feather into the night', async ({
  page,
}) => {
  await open(page, 2560, 1080);
  const film = await box(page, '.film-rectangle');
  expect(Math.abs(film.height - 1080)).toBeLessThanOrEqual(1);
  expect(Math.abs(film.width - 1080 * (1248 / 704))).toBeLessThanOrEqual(2);
  const inner = await page.evaluate(() => document.documentElement.clientWidth);
  expect(Math.abs(film.x - (inner - film.width) / 2)).toBeLessThanOrEqual(2);
  const mask = await page
    .locator('.film-rectangle')
    .evaluate((el) => getComputedStyle(el).maskImage || getComputedStyle(el).webkitMaskImage);
  expect(mask).toMatch(/^linear-gradient\(to right, rgba\(0, 0, 0, 0\) 0px/);
  // The header shares the card's margins, not the page's wider ones.
  const wordmark = await box(page, '.site-header .wordmark');
  const midnight = await box(page, '.title-midnight .hero-word');
  expect(Math.abs(wordmark.x - midnight.x)).toBeLessThanOrEqual(8);
});

test('phones and tablets keep the Phase 4B header and opening', async ({ page }) => {
  for (const [width, height] of [
    [390, 844],
    [768, 1024],
  ] as const) {
    await open(page, width, height);
    const header = page.locator('.site-header');
    await expect(header).toHaveCSS('position', 'static');
    await expect(header).toHaveCSS('background-color', 'rgb(22, 10, 7)');
    const film = await box(page, '.film-rectangle');
    const h = await header.boundingBox();
    expect(film.y).toBeGreaterThan(h!.y + h!.height);
  }
});
