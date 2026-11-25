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
  expect(image.width / image.height).toBeCloseTo(1672 / 941, 2);
  expect(image.width).toBeGreaterThan(1440 * 0.63);
  expect(title.y + title.height).toBeLessThan(image.y);
  expect(copy.x + copy.width).toBeLessThan(image.x);
});

test('closing frame centers the complete ensemble between tagline and signature', async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('./');
  await page.evaluate(() => document.fonts.ready);
  const title = (await page.locator('#reveal h2').boundingBox())!;
  const image = (await page.locator('#reveal img').boundingBox())!;
  const identity = (await page.locator('#reveal .reveal-copy').boundingBox())!;
  const center = (box: { x: number; width: number }) => box.x + box.width / 2;
  expect(title.y + title.height).toBeLessThan(image.y);
  expect(image.y + image.height).toBeLessThan(identity.y);
  // The photograph, not the wordmark, carries the final frame: unframed, at full frame width.
  expect(image.width).toBeGreaterThan(1440 * 0.85);
  expect(image.width).toBeGreaterThan(identity.width * 2);
  await expect(page.locator('#reveal .reveal-image')).toHaveCSS('border-top-width', '0px');
  await expect(page.locator('#reveal .reveal-mark')).toHaveCount(0);
  for (const box of [title, image, identity]) expect(Math.abs(center(box) - 720)).toBeLessThan(2);
  // Title card and photograph share one screen; the section stays a single closing frame.
  expect(image.y + image.height - title.y).toBeLessThan(900);
  expect((await page.locator('#reveal').boundingBox())!.height).toBeLessThan(1120);
});

test('narrow closing shot runs edge to edge and keeps the whole product in its crop', async ({
  page,
}) => {
  for (const width of [320, 390, 768]) {
    await page.setViewportSize({ width, height: 844 });
    await page.goto('./');
    const image = page.locator('#reveal img');
    await image.scrollIntoViewIfNeeded();
    const box = (await image.boundingBox())!;
    expect(box.x).toBeCloseTo(0, 0);
    expect(box.width).toBeCloseTo(width, 0);
    expect(box.width / box.height).toBeCloseTo(1.3, 1);
    await expect(image).toHaveCSS('object-fit', 'cover');
    await expect(image).toHaveCSS('object-position', '50% 50%');
    // Centered 1.3:1 crop of the 16:9 master keeps 15–85% of its width: wrapper, bar and pieces.
    const kept = await image.evaluate((el) => {
      const img = el as HTMLImageElement;
      return img.width / (img.height * (img.naturalWidth / img.naturalHeight));
    });
    expect(kept).toBeGreaterThan(0.7);
  }
});

test('copper end card keeps the KAI Chocolate lockup as readable text', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('./');
  const kai = page.locator('.footer-kai');
  await expect(kai).toHaveText('KAI');
  await expect(page.locator('.footer-chocolate')).toHaveText('Chocolate');
  await expect(kai).toHaveCSS('color', 'rgb(198, 124, 72)');
  const lockup = await page.evaluate(() => {
    const k = document.querySelector('.footer-kai')!.getBoundingClientRect();
    const c = document.querySelector('.footer-chocolate')!.getBoundingClientRect();
    return { below: c.top >= k.bottom - 1, left: c.left - k.left, right: k.right - c.right };
  });
  expect(lockup.below).toBe(true);
  expect(Math.abs(lockup.left)).toBeLessThan(2);
  // Trailing tracking is trimmed by different amounts, so the right edges differ by a few px.
  expect(Math.abs(lockup.right)).toBeLessThan(10);
  // Reduced motion: the foil highlight rests in place and never sweeps.
  await kai.scrollIntoViewIfNeeded();
  await page.waitForTimeout(300);
  expect(await kai.evaluate((el) => getComputedStyle(el).getPropertyValue('--foil-x').trim())).toBe(
    '55%',
  );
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
      for (const id of ['signature', 'geometry', 'break', 'reveal']) {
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
        if (id === 'geometry' || id === 'reveal') {
          await expect(section).toHaveCSS('background-color', 'rgb(245, 230, 211)');
          await expect(section.locator('h2')).toHaveCSS('color', 'rgb(22, 10, 7)');
        }
        // Below 1024px the closing shot deliberately crops to the product (tested above).
        if (id === 'geometry' || (id === 'reveal' && width >= 1024)) {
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
      await expect(page.locator('#geometry img')).toHaveCSS('object-fit', 'contain');
      const retainedWrapperWidth = await page.locator('#signature img').evaluate((el) => {
        const img = el as HTMLImageElement;
        const scale = Math.max(img.width / img.naturalWidth, img.height / img.naturalHeight);
        return img.width / scale / img.naturalWidth;
      });
      // The centered wrapper's silhouette spans roughly 37–63% of its source.
      await expect(page.locator('#signature img')).toHaveCSS('object-position', '50% 50%');
      expect(retainedWrapperWidth).toBeGreaterThan(0.27);
      for (const [id, image] of [
        ['signature', 'canonical-wrapper'],
        ['geometry', 'canonical-bar'],
      ]) {
        const source = await page.locator(`#${id} img`).evaluate((el) => {
          const img = el as HTMLImageElement;
          return new URL(img.currentSrc).pathname;
        });
        expect(source).toMatch(
          new RegExp(`/media/images/kai-${image}-(480|800|1200|1672)\\.webp$`),
        );
        if (width <= 390) {
          expect(source.endsWith(id === 'signature' ? '-800.webp' : '-480.webp')).toBe(true);
        }
      }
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
