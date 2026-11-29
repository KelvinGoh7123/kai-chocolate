import { expect, test } from '@playwright/test';

const headings = [
  'The signature',
  'The geometry',
  'The perfect break',
  'Three elements. One experience.',
  'From form to flow',
  'Crafted for the Moment.',
];

for (const width of [320, 390, 768, 1024, 1440, 1920]) {
  test(`static campaign at ${width}px`, async ({ page, baseURL }, testInfo) => {
    await page.setViewportSize({ width, height: 900 });
    const errors: string[] = [];
    const requests: string[] = [];
    page.on('pageerror', (error) => errors.push(error.message));
    page.on('console', (message) => {
      if (message.type() === 'error') errors.push(message.text());
    });
    page.on('response', (response) => {
      if (response.status() >= 400) errors.push(`${response.status()} ${response.url()}`);
    });
    page.on('request', (request) => requests.push(request.url()));
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('./');
    await expect(page).toHaveTitle('KAI Chocolate — Midnight Caramel');
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('MidnightCaramel');
    await page.evaluate(() => document.fonts.ready);
    expect(
      await page.evaluate(
        () =>
          document.fonts.check('400 80px "Instrument Serif"') &&
          document.fonts.check('500 18px Manrope'),
      ),
    ).toBe(true);
    await page.keyboard.press('Tab');
    await expect(page.getByRole('link', { name: 'Skip to content' })).toBeFocused();
    await page.keyboard.press('Enter');
    await expect(page.getByRole('main')).toBeFocused();
    await page.getByRole('main').evaluate((el) => (el as HTMLElement).blur());
    for (const heading of headings) {
      await page.getByRole('heading', { name: heading, exact: true }).scrollIntoViewIfNeeded();
      await expect(page.getByRole('heading', { name: heading, exact: true })).toBeVisible();
    }
    // Film poster and eight photographs, each shown once as content (V2.10). The tasting lens
    // and the macro's second half for the snap (V2.11) are decorative copies (alt="") of the
    // same files, always inside aria-hidden figures. (V2.11 removed the three phone frames of
    // the contrast photograph: phones pan one frame instead.)
    const images = page.locator('main img:not([alt=""])');
    await expect(images).toHaveCount(9);
    await expect(page.locator('main [aria-hidden="true"] img:not([alt=""])')).toHaveCount(0);
    await expect(page.locator('main img[alt=""]')).toHaveCount(2);
    await expect(page.locator('main img[alt=""]:not([aria-hidden="true"] img)')).toHaveCount(0);
    if (width === 320 || width === 1920) {
      const breakImage = page.locator('#break .tasting-photo > img');
      await breakImage.scrollIntoViewIfNeeded();
      await expect
        .poll(() => breakImage.evaluate((el) => (el as HTMLImageElement).currentSrc))
        .toMatch(new RegExp(`-${width === 320 ? 480 : 1672}\\.webp$`));
    }
    for (const image of await images.all()) {
      await image.scrollIntoViewIfNeeded();
      await expect
        .poll(() =>
          image.evaluate(
            (el) => (el as HTMLImageElement).complete && (el as HTMLImageElement).naturalWidth > 0,
          ),
        )
        .toBe(true);
      expect(await image.getAttribute('alt')).toBeTruthy();
      if (!(await image.getAttribute('class'))?.includes('poster'))
        expect(await image.getAttribute('srcset')).toContain('480w');
      expect(
        await image.evaluate((el) => new URL((el as HTMLImageElement).currentSrc).pathname),
      ).toContain(new URL(baseURL!).pathname + 'media/');
    }
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth),
    ).toBe(true);
    for (const link of await page.locator('a[href^="#"]').all()) {
      const href = await link.getAttribute('href');
      expect(await page.locator(href!).count()).toBe(1);
    }
    await page
      .getByRole('navigation', { name: 'Main navigation' })
      .getByRole('link', { name: 'Geometry', exact: true })
      .click();
    await expect(page).toHaveURL(/#geometry$/);
    expect(
      await page.locator('#geometry').evaluate((el) => el.getBoundingClientRect().top),
    ).toBeGreaterThanOrEqual(0);
    await page.getByRole('link', { name: 'Back to top' }).click();
    await expect(page).toHaveURL(/#page-top$/);
    await expect.poll(() => page.evaluate(() => scrollY)).toBe(0);
    await expect(page.getByRole('banner')).toBeInViewport({ ratio: 1 });
    await page.screenshot({ path: testInfo.outputPath(`campaign-${width}.png`), fullPage: true });
    await expect(page.locator('video, audio')).toHaveCount(0);
    // The three Tasting controls and (V2.16) the sound control, off by default.
    await expect(page.getByRole('button')).toHaveCount(4);
    await expect(page.getByRole('button', { name: 'Sound', exact: true })).toHaveAttribute(
      'aria-pressed',
      'false',
    );
    await expect(page.locator('#break').getByRole('button')).toHaveCount(3);
    expect(requests.filter((url) => /\.(?:png|mp3|mp4)(?:\?|$)/i.test(url))).toEqual([]);
    expect(errors).toEqual([]);
  });
}

test('reduced motion and no-JavaScript content', async ({ browser, baseURL }) => {
  const context = await browser.newContext({
    javaScriptEnabled: false,
    reducedMotion: 'reduce',
    viewport: { width: 320, height: 900 },
  });
  try {
    const page = await context.newPage();
    await page.goto(baseURL!);
    for (const width of [320, 512]) {
      await page.setViewportSize({ width, height: 900 });
      for (const heading of await page.locator('h1, h2').all()) await expect(heading).toBeVisible();
      expect(
        await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth),
      ).toBe(true);
    }
    // Without JavaScript the same nine content images are rendered (no tasting lens).
    await expect(page.locator('main img:not([alt=""])')).toHaveCount(9);
    await page.getByRole('link', { name: 'Liquid indulgence', exact: true }).click();
    await expect(page).toHaveURL(/#liquid$/);
    await page.getByRole('link', { name: 'Back to top' }).focus();
    await page.keyboard.press('Enter');
    await expect(page).toHaveURL(/#page-top$/);
    await expect.poll(() => page.evaluate(() => scrollY)).toBe(0);
    await expect(page.getByRole('banner')).toBeFocused();
    await page.keyboard.press('Tab');
    await expect(page.getByRole('link', { name: 'KAI Chocolate home' })).toBeFocused();
  } finally {
    await context.close();
  }
});

test('enlarged default text and 200 percent text remain readable', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('./');
  await page.evaluate(() => document.fonts.ready);
  for (const fontSize of [20, 32]) {
    await page.addStyleTag({ content: `html { font-size: ${fontSize}px; }` });
    for (const width of [320, 512, 1024]) {
      await page.setViewportSize({ width, height: 900 });
      expect(
        await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth),
      ).toBe(true);
      for (const heading of await page.locator('h1, h2').all()) await expect(heading).toBeVisible();
    }
  }
});

test('font failure preserves a readable system-font layout', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 900 });
  await page.route('**/*.woff2', (route) => route.abort());
  await page.goto('./');
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(
    true,
  );
});

test('mobile touch returns to the entire header with reduced motion', async ({
  browser,
  baseURL,
}) => {
  const context = await browser.newContext({
    viewport: { width: 390, height: 600 },
    isMobile: true,
    hasTouch: true,
    reducedMotion: 'reduce',
  });
  try {
    const page = await context.newPage();
    await page.goto(baseURL!);
    await page.getByRole('link', { name: 'Back to top' }).tap();
    await expect(page).toHaveURL(/#page-top$/);
    await expect.poll(() => page.evaluate(() => scrollY)).toBe(0);
    await expect(page.getByRole('banner')).toBeInViewport({ ratio: 1 });
  } finally {
    await context.close();
  }
});

test('desktop keyboard returns focus to the header then enters its navigation', async ({
  page,
}) => {
  await page.goto('./');
  await page.getByRole('link', { name: 'Back to top' }).focus();
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(/#page-top$/);
  await expect.poll(() => page.evaluate(() => scrollY)).toBe(0);
  await expect(page.getByRole('banner')).toBeFocused();
  await page.keyboard.press('Tab');
  await expect(page.getByRole('link', { name: 'KAI Chocolate home' })).toBeFocused();
  await page.keyboard.press('Tab');
  await expect(
    page
      .getByRole('navigation', { name: 'Main navigation' })
      .getByRole('link', { name: 'Signature' }),
  ).toBeFocused();
});
