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
  const image = (await page.locator('#break .tasting-photo > img').boundingBox())!;
  const notes = (await page.locator('#break .sensory-notes').boundingBox())!;
  const caption = (await page.locator('#break .tasting-caption').boundingBox())!;
  expect(title.y + title.height).toBeLessThan(image.y);
  expect(image.width).toBeGreaterThan(1440 * 0.63);
  expect(image.x + image.width).toBeLessThan(notes.x);
  expect(notes.y).toBeLessThan(image.y + image.height);
  // The caption names the detail beneath the photograph; the photograph is shown once.
  expect(caption.y).toBeGreaterThanOrEqual(image.y + image.height);
  // V2.10: the interior lens (KAI-IMG-08) is a decorative, hidden layer of the inspection.
  await expect(page.locator('#break img:not([alt=""])')).toHaveCount(1);
  await expect(page.locator('#break img[alt=""]')).toHaveCount(1);
  await expect(page.locator('#break .tasting-macro')).toHaveAttribute('aria-hidden', 'true');
});

test('cream Geometry shows the whole bar large, with the copy beneath it', async ({ page }) => {
  for (const [width, height] of [
    [1024, 768],
    [1440, 900],
    [1920, 1080],
  ] as const) {
    await page.setViewportSize({ width, height });
    await page.goto('./');
    await page.evaluate(() => document.fonts.ready);
    const image = (await page.locator('.geometry-image img').boundingBox())!;
    const title = (await page.locator('#geometry h2').boundingBox())!;
    const copy = (await page.locator('.geometry-copy').boundingBox())!;
    const line = (await page.locator('.geometry-caption').boundingBox())!;
    expect(image.width / image.height).toBeCloseTo(1672 / 941, 2);
    // From the left edge of the screen, the whole bar within one screen and never upscaled.
    expect(image.x).toBeLessThanOrEqual(1);
    expect(image.width).toBeGreaterThan(width * 0.85);
    expect(image.width).toBeLessThanOrEqual(1672.5);
    expect(image.height).toBeLessThan(height);
    expect(title.y + title.height).toBeLessThan(image.y);
    expect(copy.y).toBeGreaterThan(image.y + image.height);
    expect(line.y).toBeGreaterThan(image.y + image.height);
    expect(copy.x + copy.width).toBeLessThan(line.x);
    // V2.10: the whole bar and its macro detail (KAI-IMG-07), two different photographs.
    // V2.11 adds the macro's second half for the snap: a decorative copy of the same file,
    // aria-hidden and not displayed at rest.
    await expect(page.locator('#geometry img:not([aria-hidden="true"] img)')).toHaveCount(2);
    await expect(page.locator('.geometry-detail-split')).toHaveAttribute('aria-hidden', 'true');
    await expect(page.locator('.geometry-detail-split')).toBeHidden();
  }
});

test('wide Signature sets its copy beneath the wrapper, between the words of the title', async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('./');
  await page.evaluate(() => document.fonts.ready);
  const image = (await page.locator('.signature-image img').boundingBox())!;
  const the = (await page.locator('.title-the').boundingBox())!;
  const word = (await page.locator('.title-word').boundingBox())!;
  const text = (await page.locator('.signature-text').boundingBox())!;
  expect(text.y).toBeGreaterThanOrEqual(image.y + image.height);
  // The plaque starts where the column of "The" ends and stops before "signature".
  expect(text.x).toBeGreaterThanOrEqual(the.x + the.width - 1);
  expect(text.x + text.width).toBeLessThanOrEqual(word.x + 1);
  await expect(page.locator('#signature img')).toHaveCount(1);
});

test('the closing shot runs full width, then the end slate centers lockup and line', async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('./');
  await page.evaluate(() => document.fonts.ready);
  const mark = (await page.locator('#reveal .chapter-mark').boundingBox())!;
  const title = (await page.locator('#reveal h2').boundingBox())!;
  const image = (await page.locator('#reveal .reveal-image img').boundingBox())!;
  const identity = (await page.locator('#reveal .reveal-copy').boundingBox())!;
  const center = (box: { x: number; width: number }) => box.x + box.width / 2;
  expect(mark.y + mark.height).toBeLessThan(image.y);
  // V2.20: the end card reads brand first, then the line that completes it.
  expect(image.y + image.height).toBeLessThan(identity.y);
  expect(identity.y + identity.height).toBeLessThan(title.y);
  // The photograph, not a mount, carries the final frame: unframed, at full screen width.
  expect(image.x).toBeCloseTo(0, 0);
  expect(image.width).toBeCloseTo(1440, 0);
  expect(image.width / image.height).toBeCloseTo(1672 / 941, 2);
  await expect(page.locator('#reveal .reveal-image')).toHaveCSS('border-top-width', '0px');
  for (const box of [mark, title, identity]) expect(Math.abs(center(box) - 720)).toBeLessThan(4);
  // The campaign ends in the slate; the footer is a separate, quieter cocoa band.
  await expect(page.locator('.site-footer')).toHaveCSS('background-color', 'rgb(97, 54, 33)');
  await expect(page.locator('.site-footer .reveal-kai, .site-footer .footer-kai')).toHaveCount(0);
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
  const kai = page.locator('.reveal-kai');
  await expect(kai).toHaveText('KAI');
  await expect(page.locator('.reveal-line')).toHaveText('Chocolate — Midnight Caramel');
  await expect(page.locator('.reveal-copy')).toHaveText('KAI Chocolate — Midnight Caramel');
  await expect(kai).toHaveCSS('color', 'rgb(198, 124, 72)');
  const lockup = await page.evaluate(() => {
    const line = document.querySelector<HTMLElement>('.reveal-line')!;
    const k = document.querySelector('.reveal-kai')!.getBoundingClientRect();
    const c = line.getBoundingClientRect();
    return {
      below: c.top >= k.bottom - 1,
      offset: c.left + c.width / 2 - (k.left + k.width / 2),
      lines: Math.round(c.height / parseFloat(getComputedStyle(line).lineHeight)),
    };
  });
  expect(lockup.below).toBe(true);
  // Trailing tracking is trimmed by different amounts, so the centres differ by a few px.
  expect(Math.abs(lockup.offset)).toBeLessThan(10);
  expect(lockup.lines).toBe(1);
  // Reduced motion: the foil highlight rests in place and never sweeps.
  await kai.scrollIntoViewIfNeeded();
  await page.waitForTimeout(300);
  expect(await kai.evaluate((el) => getComputedStyle(el).getPropertyValue('--foil-x').trim())).toBe(
    '55%',
  );
});

test('wide Signature flanks the wrapper with its title and never covers the package', async ({
  page,
}) => {
  for (const width of [1024, 1440, 1920]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('./');
    await page.evaluate(() => document.fonts.ready);
    const image = (await page.locator('.signature-image img').boundingBox())!;
    const the = (await page.locator('#signature-title .title-the').boundingBox())!;
    const word = (await page.locator('#signature-title .title-word').boundingBox())!;
    // The centred wrapper spans 37–63% of the uncropped full-width source.
    expect(the.x + the.width).toBeLessThan(image.x + image.width * 0.37);
    expect(word.x).toBeGreaterThan(image.x + image.width * 0.63);
    expect(Math.abs(the.y - word.y)).toBeLessThan(2);
    expect(the.y).toBeGreaterThan(image.y);
    expect(word.y + word.height).toBeLessThan(image.y + image.height);
  }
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
      const shots = {
        signature: '.signature-image img',
        geometry: '.geometry-image img',
        break: '.tasting-photo > img',
        reveal: '.reveal-image img',
      };
      for (const id of ['signature', 'geometry', 'break', 'reveal'] as const) {
        const section = page.locator('#' + id);
        const photo = page.locator(shots[id]);
        await photo.scrollIntoViewIfNeeded();
        await expect
          .poll(() =>
            photo.evaluate((el) => {
              const img = el as HTMLImageElement;
              return img.complete && img.naturalWidth > 0;
            }),
          )
          .toBe(true);
        const image = (await photo.boundingBox())!;
        // Wide Signature sets its title in the dark negative space of the full-bleed shot, so
        // there the protected area is the centred package (37–63% of the frame) alone.
        const flanked = id === 'signature' && width >= 1024;
        const guard = flanked
          ? { ...image, x: image.x + image.width * 0.37, width: image.width * 0.26 }
          : image;
        for (const node of await section.locator('h2, p').all()) {
          await expect(node).toBeVisible();
          expect(await node.evaluate((el) => el.scrollWidth <= el.clientWidth + 1)).toBe(true);
          const boxes = flanked
            ? await node.evaluate((el) =>
                (el.matches('h2') ? Array.from(el.children) : [el]).map((part) => {
                  const r = part.getBoundingClientRect();
                  return { x: r.x, y: r.y, width: r.width, height: r.height };
                }),
              )
            : [(await node.boundingBox())!];
          for (const rect of boxes) {
            const overlapX =
              Math.min(rect.x + rect.width, guard.x + guard.width) - Math.max(rect.x, guard.x);
            const overlapY =
              Math.min(rect.y + rect.height, guard.y + guard.height) - Math.max(rect.y, guard.y);
            expect(overlapX <= 1 || overlapY <= 1).toBe(true);
          }
        }
        // Cream is the one quiet editorial spread; the closing shot ends on espresso.
        if (id === 'geometry') {
          await expect(section).toHaveCSS('background-color', 'rgb(245, 230, 211)');
          await expect(section.locator('h2')).toHaveCSS('color', 'rgb(22, 10, 7)');
        }
        if (id === 'reveal') {
          await expect(section).toHaveCSS('background-color', 'rgb(22, 10, 7)');
          await expect(section.locator('h2')).toHaveCSS('color', 'rgb(245, 230, 211)');
        }
        // Below 1024px the closing shot deliberately crops to the product (tested above).
        if (id === 'geometry' || (id === 'reveal' && width >= 1024)) {
          const ratio = await photo.evaluate((el) => {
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
      await expect(page.locator('.geometry-image img')).toHaveCSS('object-fit', 'contain');
      const retainedWrapperWidth = await page.locator('.signature-image img').evaluate((el) => {
        const img = el as HTMLImageElement;
        const scale = Math.max(img.width / img.naturalWidth, img.height / img.naturalHeight);
        return img.width / scale / img.naturalWidth;
      });
      // The centered wrapper's silhouette spans roughly 37–63% of its source.
      await expect(page.locator('.signature-image img')).toHaveCSS('object-position', '50% 50%');
      expect(retainedWrapperWidth).toBeGreaterThan(0.27);
      for (const [id, image] of [
        ['signature', 'canonical-wrapper'],
        ['geometry', 'canonical-bar'],
      ]) {
        const source = await page.locator(`.${id}-image img`).evaluate((el) => {
          const img = el as HTMLImageElement;
          return new URL(img.currentSrc).pathname;
        });
        expect(source).toMatch(
          new RegExp(`/media/images/kai-${image}-(480|800|1200|1672)\\.webp$`),
        );
        // The 4:5 phone crop shows the wrapper about 2.2 times wider than its frame.
        if (width <= 390) {
          expect(
            source.endsWith(
              id === 'signature' ? (width === 320 ? '-800.webp' : '-1200.webp') : '-480.webp',
            ),
          ).toBe(true);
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
      const breakCrop = await page.locator('#break .tasting-photo > img').evaluate((el) => {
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
  await page.locator('.geometry-image img').scrollIntoViewIfNeeded();
  await page.evaluate(() => {
    const section = document.querySelector<HTMLElement>('#geometry')!;
    const top = section.getBoundingClientRect().top + scrollY;
    scrollTo(0, top - innerHeight + (innerHeight + section.offsetHeight) * 0.25);
  });
  await expect(page.locator('.geometry-image')).toHaveAttribute('data-reveal', 'complete');
  await expect(page.locator('.geometry-image')).toHaveCSS('clip-path', 'none');
  await expect(page.locator('.geometry-image img')).toHaveCSS('clip-path', 'none');
  const clipping = await page.locator('.geometry-image img').evaluate((image) => {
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
