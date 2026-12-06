import { expect, test, type Page } from '@playwright/test';

// KAI Phase 4B — release readiness: what the page tells browsers and link previews, and two
// legibility defects found by measuring text against the photographs beneath it.

const wheelTo = async (page: Page, y: number) => {
  for (let at = 0; at < y; at += 225) await page.mouse.wheel(0, Math.min(225, y - at));
  await expect.poll(() => page.evaluate(() => Math.round(scrollY))).toBeGreaterThan(y - 300);
};

test('the page names its icons and holds back the address and share image', async ({
  page,
  request,
}) => {
  await page.goto('./');
  const icons = await page
    .locator('link[rel="icon"], link[rel="apple-touch-icon"]')
    .evaluateAll((links) => links.map((l) => (l as HTMLLinkElement).href));
  expect(icons).toHaveLength(3);
  for (const href of icons) expect((await request.get(href)).status()).toBe(200);
  const touch = await request.get(icons.find((h) => h.endsWith('apple-touch-icon.png'))!);
  expect(touch.headers()['content-type']).toContain('image/png');
  // The share image is pending its rights: never published. Phase 5D.0: the address is published
  // exactly when the build was given SITE_URL (the GitHub Pages workflow always gives it), and
  // then canonical and og:url must both be that address.
  await expect(page.locator('meta[property="og:image"], meta[name="twitter:image"]')).toHaveCount(
    0,
  );
  const siteUrl = process.env.SITE_URL;
  if (siteUrl) {
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', siteUrl);
    await expect(page.locator('meta[property="og:url"]')).toHaveAttribute('content', siteUrl);
  } else {
    await expect(page.locator('link[rel="canonical"]')).toHaveCount(0);
    await expect(page.locator('meta[property="og:url"]')).toHaveCount(0);
  }
  await expect(page.locator('meta[name="twitter:card"]')).toHaveAttribute('content', 'summary');
  await expect(page.locator('meta[property="og:description"]')).toHaveAttribute(
    'content',
    /fictional/,
  );
});

test('the docked sound control takes light ink over a photograph in a cream chapter', async ({
  page,
}) => {
  // Phase 4B: over the Geometry bar (a dark photograph filling a cream chapter) the control
  // read the cream section behind the photograph and set dark ink on the dark picture (about
  // 1:1). A photograph is a dark ground.
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('./');
  await expect(page.locator('.campaign')).toHaveAttribute('data-motion', 'ready');
  await wheelTo(page, 3600);
  const sound = page.getByRole('button', { name: 'Sound', exact: true });
  await expect(sound).toHaveAttribute('data-docked', 'true');
  // The case under test: what lies beneath the docked control is a photograph.
  await expect
    .poll(() =>
      sound.evaluate((b) => {
        const r = b.getBoundingClientRect();
        const hit = document
          .elementsFromPoint(r.left + r.width / 2, r.top + r.height / 2)
          .find((n) => !b.contains(n));
        return hit?.tagName;
      }),
    )
    .toBe('IMG');
  await expect(sound).toHaveAttribute('data-tone', 'dark');
  await expect(sound.locator('.label')).toHaveCSS('color', 'rgb(245, 230, 211)');
});

test('the art of contrast mark stays legible on its photograph’s copper glow', async ({ page }) => {
  // Phase 4B: held on wide screens the copper mark stood on the photograph's copper glow and
  // measured about 2.4:1 (median); it takes the headline's cream and halo there.
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('./');
  await expect(page.locator('.campaign')).toHaveAttribute('data-contrast', 'hold');
  const mark = page.locator('#contrast .contrast-mark');
  await mark.scrollIntoViewIfNeeded();
  await expect(mark).toHaveCSS('color', 'rgb(245, 230, 211)');
  await expect(mark).toHaveCSS('text-shadow', /rgba\(10, 5, 3, 0\.9\)/);
  // Elsewhere (phones: the mark is set on espresso above the picture) it keeps its copper.
  await page.setViewportSize({ width: 390, height: 844 });
  await expect(page.locator('.campaign')).not.toHaveAttribute('data-contrast', 'hold');
  await expect(mark).toHaveCSS('color', 'rgb(198, 124, 72)');
});

test('in forced colours the docked sound control stands on its own plate', async ({ browser }) => {
  // Phase 4B: Windows High Contrast removes the halo that keeps the docked words apart from the
  // text passing beneath them.
  const context = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    forcedColors: 'active',
  });
  const page = await context.newPage();
  await page.goto('./');
  await expect(page.locator('.campaign')).toHaveAttribute('data-motion', 'ready');
  await page.locator('#geometry').scrollIntoViewIfNeeded();
  const sound = page.getByRole('button', { name: 'Sound', exact: true });
  await expect(sound).toHaveAttribute('data-docked', 'true');
  const plate = await sound.evaluate((b) => getComputedStyle(b).backgroundColor);
  expect(plate).not.toBe('rgba(0, 0, 0, 0)');
  await expect(sound).toHaveCSS('border-top-style', 'solid');
  await context.close();
});
