import { expect, test } from '@playwright/test';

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
  await expect(page.locator('main section')).toHaveCount(6);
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
