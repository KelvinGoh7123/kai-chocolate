import { expect, test } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
});

test('wide Break keeps the headline above a dominant photograph and a separate note column', async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('./');
  await page.evaluate(() => document.fonts.ready);
  const title = (await page.locator('#break h2').boundingBox())!;
  const image = (await page.locator('#break img').boundingBox())!;
  const notes = (await page.locator('#break .sensory-notes').boundingBox())!;
  expect(title.y + title.height).toBeLessThan(image.y);
  expect(image.width).toBeGreaterThan(1440 * 0.63);
  expect(image.x + image.width).toBeLessThan(notes.x);
  expect(notes.y).toBeLessThan(image.y + image.height);
});

test('cream Geometry gives the heading its own row and preserves the complete bar', async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('./');
  const image = (await page.locator('#geometry img').boundingBox())!;
  const title = (await page.locator('#geometry h2').boundingBox())!;
  const copy = (await page.locator('.geometry-copy').boundingBox())!;
  expect(image.width / image.height).toBeGreaterThan(2);
  expect(image.width).toBeGreaterThan(1440 * 0.63);
  expect(title.y + title.height).toBeLessThan(image.y);
  expect(copy.x + copy.width).toBeLessThan(image.x);
});

test('closing gives the complete ensemble greater scale than its brand signature', async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('./');
  await page.evaluate(() => document.fonts.ready);
  const title = (await page.locator('#reveal h2').boundingBox())!;
  const image = (await page.locator('#reveal img').boundingBox())!;
  const identity = (await page.locator('#reveal .reveal-copy').boundingBox())!;
  expect(title.y + title.height).toBeLessThan(image.y);
  expect(image.width).toBeGreaterThan(1440 * 0.68);
  expect(identity.x + identity.width).toBeLessThan(image.x);
  expect((await page.locator('#reveal').boundingBox())!.height).toBeLessThan(950);
});

for (const width of [320, 390, 768, 1024, 1440, 1920]) {
  for (const textScale of [1, 2]) {
    test(`static art direction ${width}px at ${textScale * 100}% text`, async ({
      browser,
      baseURL,
    }) => {
      const context = await browser.newContext({
        javaScriptEnabled: false,
        reducedMotion: 'reduce',
        viewport: { width, height: 600 },
      });
      const page = await context.newPage();
      const requests: string[] = [];
      page.on('request', (r) => {
        if (/\.(mp4|mp3)(?:$|\?)/.test(r.url())) requests.push(r.url());
      });
      await page.goto(baseURL!);
      await page.evaluate(() => document.fonts.ready);
      await page.evaluate((scale) => {
        document.documentElement.style.fontSize = `${scale * 100}%`;
      }, textScale);
      for (const id of ['geometry', 'break', 'reveal']) {
        const section = page.locator('#' + id);
        await section.locator('img').scrollIntoViewIfNeeded();
        await expect
          .poll(() =>
            section.locator('img').evaluate((el) => {
              const img = el as HTMLImageElement;
              return img.complete && img.naturalWidth > 0;
            }),
          )
          .toBe(true);
        const image = (await section.locator('img').boundingBox())!;
        for (const selector of ['h2', 'p']) {
          const node = section.locator(selector);
          await expect(node).toBeVisible();
          expect(await node.evaluate((el) => el.scrollWidth <= el.clientWidth + 1)).toBe(true);
          const rect = (await node.boundingBox())!;
          const overlapX =
            Math.min(rect.x + rect.width, image.x + image.width) - Math.max(rect.x, image.x);
          const overlapY =
            Math.min(rect.y + rect.height, image.y + image.height) - Math.max(rect.y, image.y);
          expect(overlapX <= 1 || overlapY <= 1).toBe(true);
        }
        if (id !== 'break') {
          await expect(section).toHaveCSS('background-color', 'rgb(245, 230, 211)');
          await expect(section.locator('h2')).toHaveCSS('color', 'rgb(22, 10, 7)');
        }
        if (id === 'reveal') {
          const ratio = await section.locator('img').evaluate((el) => {
            const img = el as HTMLImageElement;
            const rect = img.getBoundingClientRect();
            return rect.width / rect.height - img.naturalWidth / img.naturalHeight;
          });
          expect(Math.abs(ratio)).toBeLessThan(0.01);
        }
        expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(
          true,
        );
      }
      // The desktop geometry window removes scenery, keeping the full width and the bar's vertical bounds.
      const window = await page.locator('#geometry img').evaluate((el) => {
        const img = el as HTMLImageElement;
        const rect = img.getBoundingClientRect();
        const style = getComputedStyle(img);
        if (style.objectFit === 'contain') return { leftToRight: 1, top: 0, bottom: 1 };
        const scale = Math.max(rect.width / img.naturalWidth, rect.height / img.naturalHeight);
        const position = parseFloat(getComputedStyle(img).objectPosition.split(' ')[1]!) / 100;
        const top = ((img.naturalHeight * scale - rect.height) * position) / scale;
        return {
          leftToRight: rect.width / scale / img.naturalWidth,
          top: top / img.naturalHeight,
          bottom: (top + rect.height / scale) / img.naturalHeight,
        };
      });
      expect(window.leftToRight).toBeGreaterThan(0.999);
      const studyActive = await page.locator('#geometry').evaluate((el) => {
        const rem = parseFloat(getComputedStyle(document.documentElement).fontSize);
        return el.getBoundingClientRect().width >= 60 * rem;
      });
      if (!studyActive) {
        expect(window.top).toBeCloseTo(0, 2);
        expect(window.bottom).toBeCloseTo(1, 2);
      }
      expect(window.top).toBeLessThan(0.3);
      expect(window.bottom).toBeGreaterThan(0.9);
      // At the narrowest enlarged layout, keep the chapter's key word intact.
      if (width === 320 && textScale === 2) {
        const wordLines = await page.locator('#geometry-title').evaluate((heading) => {
          const text = heading.firstChild!;
          const word = 'geometry';
          const start = text.textContent!.indexOf(word);
          const range = document.createRange();
          range.setStart(text, start);
          range.setEnd(text, start + word.length);
          return range.getClientRects().length;
        });
        expect(wordLines).toBe(1);
      }
      const breakCrop = await page.locator('#break img').evaluate((el) => {
        const img = el as HTMLImageElement;
        const scale = Math.max(img.width / img.naturalWidth, img.height / img.naturalHeight);
        const retained = img.width / scale / img.naturalWidth;
        const focalX = parseFloat(getComputedStyle(img).objectPosition) / 100;
        return [(1 - retained) * focalX, (1 - retained) * focalX + retained];
      });
      expect(breakCrop[0]).toBeLessThan(0.14);
      expect(breakCrop[1]).toBeGreaterThan(0.86);
      expect(requests).toEqual([]);
      await context.close();
    });
  }
}

test('geometry discovery settles without clipping the photograph at its frame edges', async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('./');
  await expect(page.locator('.campaign')).toHaveAttribute('data-motion', 'ready');
  await page.locator('#geometry img').scrollIntoViewIfNeeded();
  await page.evaluate(() => {
    const section = document.querySelector<HTMLElement>('#geometry')!;
    const top = section.getBoundingClientRect().top + scrollY;
    scrollTo(0, top - innerHeight + (innerHeight + section.offsetHeight) * 0.25);
  });
  await expect(page.locator('.geometry-image')).toHaveAttribute('data-reveal', 'complete');
  await expect(page.locator('#geometry img')).toHaveCSS('clip-path', 'none');
  const clipping = await page.locator('#geometry img').evaluate((image) => {
    const rect = image.getBoundingClientRect();
    const clipped: string[] = [];
    for (
      let parent = image.parentElement;
      parent && parent.id !== 'geometry';
      parent = parent.parentElement
    ) {
      const style = getComputedStyle(parent);
      const frame = parent.getBoundingClientRect();
      if (
        style.overflowY !== 'visible' &&
        (rect.top < frame.top - 0.5 || rect.bottom > frame.bottom + 0.5)
      )
        clipped.push(parent.className);
    }
    return clipped;
  });
  expect(clipping).toEqual([]);
});
