import { expect, test } from '@playwright/test';

test('hero headline and height remain controlled across the audited breakpoint', async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.setViewportSize({ width: 1000, height: 900 });
  await page.goto('./');
  await page.evaluate(() => document.fonts.ready);
  const measure = () =>
    page.locator('h1').evaluate((el) => ({
      font: parseFloat(getComputedStyle(el).fontSize),
      leading: parseFloat(getComputedStyle(el).lineHeight),
      hero: document.querySelector('#hero')!.getBoundingClientRect().height,
    }));
  const before = await measure();
  expect(before.font).toBeGreaterThan(60);
  await page.setViewportSize({ width: 1001, height: 900 });
  const after = await measure();
  expect(Math.abs(before.font - after.font)).toBeLessThan(1);
  expect(Math.abs(before.leading - after.leading)).toBeLessThan(1);
  expect(Math.abs(before.hero - after.hero)).toBeLessThan(160);
});

for (const width of [320, 390, 768, 1000, 1001, 1024, 1440, 1920]) {
  test(`hero composition and unobstructed controls ${width}px`, async ({ page }, info) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('./');
    await expect(page.locator('.film')).toHaveAttribute('data-playback', 'playing');
    await page.getByRole('button', { name: 'Pause film' }).click();
    for (const height of [600, 1000]) {
      await page.setViewportSize({ width, height });
      const button = page.getByRole('button', { name: 'Play film', exact: true });
      await button.scrollIntoViewIfNeeded();
      expect(
        await button.evaluate((el) => {
          const r = el.getBoundingClientRect();
          const target = document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2);
          return target === el || el.contains(target);
        }),
      ).toBe(true);
      const rect = await page.locator('.film-rectangle').boundingBox();
      expect(Math.abs(rect!.width / rect!.height - 1248 / 704)).toBeLessThan(0.01);
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(
        true,
      );
      expect(await page.locator('h1').evaluate((el) => el.scrollWidth <= el.clientWidth + 1)).toBe(
        true,
      );
      await page.locator('#hero').scrollIntoViewIfNeeded();
      await page.screenshot({ path: info.outputPath(`refined-hero-${width}-${height}.png`) });
    }
    await page.getByRole('button', { name: 'Play film', exact: true }).click();
    await expect(page.locator('.film')).toHaveAttribute('data-playback', 'playing');
  });
}

for (const width of [768, 1000]) {
  test(`tablet hero accommodates enlarged text ${width}px`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.setViewportSize({ width, height: 900 });
    await page.goto('./');
    await page.evaluate(() => document.fonts.ready);
    await page.addStyleTag({ content: 'html { font-size: 200% !important; }' });
    // Each word of the title owns one reserved row above or below the film: one line each.
    for (const line of await page.locator('h1 .title-line').all()) {
      const word = await line.evaluate((el) => ({
        height: el.getBoundingClientRect().height,
        leading: parseFloat(getComputedStyle(el).lineHeight),
      }));
      expect(word.height).toBeLessThan(word.leading * 1.3);
    }
    const film = (await page.locator('.film-rectangle').boundingBox())!;
    const [midnight, caramel] = await page.locator('h1 .title-line').all();
    const top = (await midnight!.boundingBox())!;
    const bottom = (await caramel!.boundingBox())!;
    // Baselines sit on the film's edges; the words never cover the frame's interior.
    expect(top.y + top.height * 0.75).toBeLessThan(film.y);
    expect(bottom.y + bottom.height * 0.25).toBeGreaterThan(film.y + film.height);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(
      true,
    );
  });
}

// KAI V2.1: on desktop the film is the stage; the words rest on its masked edges only.
for (const [width, height, minWidth] of [
  [1280, 720, 800],
  [1440, 900, 1100],
  [1920, 1080, 1380],
] as const) {
  test(`desktop film leads the opening ${width}x${height}`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.setViewportSize({ width, height });
    await page.goto('./');
    await page.evaluate(() => document.fonts.ready);
    const film = (await page.locator('.film-rectangle').boundingBox())!;
    expect(film.width).toBeGreaterThanOrEqual(minWidth);
    expect(film.width).toBeLessThanOrEqual(width * 0.92);
    const midnight = (await page.locator('.title-midnight').boundingBox())!;
    const caramel = (await page.locator('.title-caramel').boundingBox())!;
    // Each word overhangs the frame by less than the masked top corner and lower band.
    expect(midnight.y + midnight.height - film.y).toBeLessThan(film.height * 0.11);
    expect(midnight.x + midnight.width).toBeLessThan(film.x + film.width * 0.4);
    expect(film.y + film.height - caramel.y).toBeLessThan(film.height * 0.1);
    expect(caramel.x).toBeGreaterThan(film.x + film.width * 0.55);
    // The whole opening, its call to action included, fits the first screen.
    const cta = (await page.getByRole('link', { name: /Discover the details/ }).boundingBox())!;
    expect(cta.y + cta.height).toBeLessThanOrEqual(height);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(
      true,
    );
  });
}

test('chapter navigation uses clean names and timecodes stay still', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('./');
  for (const name of ['Main navigation', 'Footer navigation'])
    expect(await page.getByRole('navigation', { name }).textContent()).not.toMatch(/\d\d:\d\d/);
  await expect(page.locator('#hero')).not.toContainText(/\d\d:\d\d/);
  const mark = page.locator('#signature [data-timecode]');
  await mark.scrollIntoViewIfNeeded();
  const seen = new Set<string>();
  for (let i = 0; i < 8; i++) {
    seen.add((await mark.textContent())!);
    await page.waitForTimeout(100);
  }
  expect([...seen]).toEqual(['00:12']);
});
