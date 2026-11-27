import { expect, test } from '@playwright/test';

test('the tasting map connects the photographed details to all three notes', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('./');
  const section = page.locator('#break');
  const notes = section.getByRole('list', { name: 'Sensory notes' });
  const shell = section.getByRole('button', { name: 'Dark chocolate shell' });
  const caramel = section.getByRole('button', { name: 'Golden caramel filling' });
  await expect(shell).toHaveAttribute('aria-pressed', 'false');
  await shell.focus();
  await page.keyboard.press('Enter');
  await expect(shell).toBeFocused();
  await expect(shell).toHaveAttribute('aria-pressed', 'true');
  await expect(section.getByRole('status')).toHaveText(
    'Dark chocolate shell · A crisp wall of dark chocolate around the filling.',
  );
  await page.keyboard.press('Tab');
  await expect(caramel).toBeFocused();
  await page.keyboard.press('Space');
  await expect(shell).toHaveAttribute('aria-pressed', 'false');
  await expect(caramel).toHaveAttribute('aria-pressed', 'true');
  await expect(notes.getByRole('listitem')).toHaveCount(3);
  await expect(section.locator('.tasting-focus')).toHaveCSS('transition-duration', '0s');
  await section.getByRole('link', { name: 'See the complete bar' }).click();
  await expect(page).toHaveURL(/#reveal$/);
  await expect(page.getByRole('heading', { name: 'Crafted for the Moment.' })).toBeVisible();
});

test('a touch visitor can inspect and clear an almond detail without hover', async ({
  browser,
  baseURL,
}) => {
  const context = await browser.newContext({
    hasTouch: true,
    viewport: { width: 390, height: 844 },
    reducedMotion: 'reduce',
  });
  try {
    const page = await context.newPage();
    await page.goto(baseURL!);
    const almond = page.getByRole('button', { name: 'Roasted almond texture' });
    const status = page.locator('#break').getByRole('status');
    await almond.tap();
    await expect(almond).toHaveAttribute('aria-pressed', 'true');
    await expect(status).toHaveText(
      'Roasted almond texture · Halved almonds set into the caramel.',
    );
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(390);
    const target = (await almond.boundingBox())!;
    expect(target.width).toBeGreaterThanOrEqual(44);
    expect(target.height).toBeGreaterThanOrEqual(44);
    await almond.tap();
    await expect(almond).toHaveAttribute('aria-pressed', 'false');
    await expect(status).toHaveText('Beneath the surface · Select an element to look inside.');
  } finally {
    await context.close();
  }
});

test('the break presents three clearly fictional sensory notes', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('./');
  const notes = page.getByRole('list', { name: 'Sensory notes' });
  await expect(notes).toBeVisible();
  await expect(notes.getByRole('listitem')).toHaveCount(3);
  await expect(notes.locator('dt')).toHaveText(['Dark Cocoa', 'Caramel', 'Roasted Almond']);
  await expect(notes.locator('dd')).toHaveText([
    'Deep, rich character.',
    'Golden sweetness.',
    'A satisfying crunch.',
  ]);
  await expect(page.getByText('An imagined tasting profile.', { exact: true })).toBeVisible();
  await expect(page.locator('#break .break-description')).toHaveText(
    'A delicate snap. A ribbon of golden caramel. The crunch of roasted almonds.',
  );
  await expect(page.locator('main section')).toHaveCount(9);
  await expect(page.locator('audio')).toHaveCount(0);
  expect((await page.locator('#break').boundingBox())!.height).toBeLessThan(1253);
});

for (const width of [320, 390, 768, 1024, 1440, 1920]) {
  test(`sensory information remains readable without JavaScript ${width}px`, async ({
    browser,
    baseURL,
  }) => {
    const context = await browser.newContext({
      javaScriptEnabled: false,
      reducedMotion: 'reduce',
      viewport: { width, height: 600 },
    });
    try {
      const page = await context.newPage();
      const requests: string[] = [];
      page.on('request', (r) => {
        if (/\.(mp4|mp3)(?:$|\?)/.test(r.url())) requests.push(r.url());
      });
      await page.goto(baseURL!);
      await page.evaluate(() => document.fonts.ready);
      await expect(page.locator('#break').getByRole('button')).toHaveCount(0);
      await expect(page.getByRole('link', { name: 'See the complete bar' })).toBeVisible();
      for (const scale of [1, 2]) {
        await page.evaluate((scale) => {
          document.documentElement.style.fontSize = `${scale * 100}%`;
        }, scale);
        const notes = page.getByRole('list', { name: 'Sensory notes' });
        await notes.scrollIntoViewIfNeeded();
        await expect(notes.getByRole('listitem')).toHaveCount(3);
        expect(await notes.evaluate((el) => el.tagName)).toBe('OL');
        for (const node of await page
          .locator('#break h3, #break dt, #break dd, #break .sensory-intro span')
          .all()) {
          await expect(node).toBeVisible();
          expect(await node.evaluate((el) => el.scrollWidth <= el.clientWidth + 1)).toBe(true);
        }
        for (const item of await notes.getByRole('listitem').all()) {
          const term = (await item.locator('dt').boundingBox())!;
          const description = (await item.locator('dd').boundingBox())!;
          const overlapX =
            Math.min(term.x + term.width, description.x + description.width) -
            Math.max(term.x, description.x);
          const overlapY =
            Math.min(term.y + term.height, description.y + description.height) -
            Math.max(term.y, description.y);
          expect(overlapX <= 1 || overlapY <= 1).toBe(true);
        }
        const photo = (await page.locator('#break img').boundingBox())!;
        const list = (await notes.boundingBox())!;
        expect(list.y >= photo.y + photo.height || list.x >= photo.x + photo.width).toBe(true);
        expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(
          true,
        );
      }
      expect(requests).toEqual([]);
    } finally {
      await context.close();
    }
  });
}

test('sensory notes restore static presentation through motion preference changes', async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('./');
  await expect(page.locator('.campaign')).toHaveAttribute('data-motion', 'reduced');
  await page.locator('.sensory-notes').scrollIntoViewIfNeeded();
  for (const node of await page
    .locator('.sensory-notes, .sensory-note, .sensory-note dt, .sensory-note dd')
    .all()) {
    expect(
      await node.evaluate((el) => ({
        opacity: getComputedStyle(el).opacity,
        transform: getComputedStyle(el).transform,
      })),
    ).toEqual({ opacity: '1', transform: 'none' });
  }
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await expect(page.locator('.campaign')).toHaveAttribute('data-motion', 'ready');
  for (const note of await page.locator('.sensory-note').all()) {
    await note.scrollIntoViewIfNeeded();
    await expect(note).toHaveAttribute('data-reveal', 'complete');
  }
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await expect(page.locator('.campaign')).toHaveAttribute('data-motion', 'reduced');
  for (const note of await page.locator('.sensory-note').all()) {
    await expect(note).toHaveCSS('opacity', '1');
    await expect(note).toHaveCSS('transform', 'none');
  }
  await expect(page.getByRole('list', { name: 'Sensory notes' })).toBeVisible();
});

test('the tasting caption keeps one height from the prompt through every detail', async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  for (const width of [320, 390, 768, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('./');
    await page.evaluate(() => document.fonts.ready);
    const section = page.locator('#break');
    const caption = section.locator('.tasting-caption');
    await expect(section.getByRole('status')).toHaveText(
      'Beneath the surface · Select an element to look inside.',
    );
    const heights = [(await caption.boundingBox())!.height];
    for (const name of [
      'Dark chocolate shell',
      'Golden caramel filling',
      'Roasted almond texture',
    ]) {
      await section.getByRole('button', { name }).click();
      heights.push((await caption.boundingBox())!.height);
    }
    for (const height of heights) expect(Math.abs(height - heights[0]!)).toBeLessThan(1);
  }
});
