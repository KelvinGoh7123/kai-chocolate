import { expect, test } from '@playwright/test';

test('serves a responsive, keyboard-accessible shell without private media', async ({
  page,
}, testInfo) => {
  const errors: string[] = [];
  const requests: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  page.on('request', (request) => requests.push(request.url()));
  page.on('response', (response) => {
    if (response.status() >= 400) errors.push(`${response.status()} ${response.url()}`);
  });
  await page.goto('./');
  await expect(page).toHaveTitle('KAI Chocolate — Midnight Caramel');
  await expect(page.getByRole('heading', { name: 'Midnight Caramel', level: 1 })).toBeVisible();
  await expect(page.getByText('Crafted for the Moment.', { exact: true })).toBeVisible();
  expect(
    await page
      .getByRole('link', { name: 'KAI Chocolate home' })
      .evaluate((link) => (link as HTMLAnchorElement).href),
  ).toBe(page.url());
  await page.keyboard.press('Tab');
  await expect(page.getByRole('link', { name: 'Skip to content' })).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page.getByRole('main')).toBeFocused();
  await page.getByRole('main').evaluate((element) => (element as HTMLElement).blur());
  for (const width of [320, 390, 768, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth),
    ).toBe(true);
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    if (width === 390 || width === 1440)
      await page.screenshot({ path: testInfo.outputPath(`shell-${width}.png`), fullPage: true });
  }
  await page.setViewportSize({ width: 320, height: 900 });
  await page.addStyleTag({ content: 'html { font-size: 20px; }' });
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(
    true,
  );
  expect(
    await page.locator('h1').evaluate((element) => getComputedStyle(element).fontFamily),
  ).toContain('Georgia');
  await expect(page.locator('video, audio')).toHaveCount(0);
  expect(requests.filter((url) => /\.(?:png|mp3|mp4|woff2?)(?:\?|$)/i.test(url))).toEqual([]);
  expect(errors).toEqual([]);
});

test('remains readable without JavaScript and with reduced motion', async ({
  browser,
  baseURL,
}) => {
  const context = await browser.newContext({
    javaScriptEnabled: false,
    reducedMotion: 'reduce',
    viewport: { width: 390, height: 844 },
  });
  try {
    const page = await context.newPage();
    await page.goto(baseURL!);
    await expect(page.getByRole('heading', { name: 'Midnight Caramel' })).toBeVisible();
    await expect(page.getByText('Crafted for the Moment.', { exact: true })).toBeVisible();
    await expect(page.locator('video, audio')).toHaveCount(0);
  } finally {
    await context.close();
  }
});
