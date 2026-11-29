import { expect, test } from '@playwright/test';

// KAI V2.11 cinematic mastering: a discreet chapter index, chapter numbers instead of
// timecodes, the directional link line, the directional tasting caption, one panning frame of
// the three elements on phones and a shorter campaign. Native scroll throughout.

const frame = (page: import('@playwright/test').Page) =>
  page.evaluate(
    () => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(() => r(null)))),
  );

test('the chapter index waits during the film, then follows the chapters', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('./');
  const index = page.getByRole('navigation', { name: 'Chapters' });
  await expect(index).toHaveAttribute('data-ready', 'true');
  // While the film is on screen the index is beyond the edge and never a target.
  await expect(index).toHaveAttribute('data-film', 'true');
  await expect(index).toHaveCSS('opacity', '0');
  await expect(index).toHaveCSS('pointer-events', 'none');
  const links = index.getByRole('link');
  await expect(links).toHaveCount(8);
  // The chapters carry their numbers; the names are read aloud, the numbers are not.
  await expect(index.locator('b')).toHaveText(['01', '02', '03', '04', '05']);
  await expect(links.nth(3)).toHaveAccessibleName('The perfect break');
  await expect(links.first()).toHaveAttribute('href', '#signature');

  // Down the page it is shown and names the chapter being read.
  await page.locator('#contrast').evaluate((el) => el.scrollIntoView());
  await frame(page);
  await expect(index).toHaveAttribute('data-film', 'false');
  await expect(index).toHaveCSS('opacity', '1');
  await expect(index.locator('[aria-current="location"]')).toHaveAccessibleName(
    'The art of contrast',
  );
  // Plain fragment navigation: the reveal link lands on the reveal.
  await index.getByRole('link', { name: 'The reveal' }).click();
  await expect(page).toHaveURL(/#reveal$/);
  await expect(page.locator('#reveal .chapter-mark')).toBeInViewport();
  await expect(index.locator('[aria-current="location"]')).toHaveAccessibleName('The reveal');
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(1440);
});

test('the chapter index is reached by keyboard even during the film', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('./');
  const index = page.getByRole('navigation', { name: 'Chapters' });
  await expect(index).toHaveAttribute('data-film', 'true');
  await index.getByRole('link', { name: 'Geometry' }).focus();
  await expect(index).toHaveCSS('opacity', '1');
  // The focused link shows its name and the visible focus ring.
  const label = index.getByRole('link', { name: 'Geometry' }).locator('.label');
  expect((await label.boundingBox())!.width).toBeGreaterThan(20);
  await expect(index.getByRole('link', { name: 'Geometry' })).toHaveCSS('outline-style', 'solid');
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(/#geometry$/);
});

test('phones, short screens and no JavaScript have no chapter index', async ({ browser }) => {
  for (const viewport of [
    { width: 390, height: 844 },
    { width: 768, height: 1024 },
    { width: 1440, height: 600 },
  ]) {
    const context = await browser.newContext({ viewport });
    const page = await context.newPage();
    await page.goto('./');
    await expect(page.locator('.campaign')).toHaveAttribute('data-motion', 'ready');
    await expect(page.getByRole('navigation', { name: 'Chapters' })).toBeHidden();
    await context.close();
  }
  const context = await browser.newContext({
    javaScriptEnabled: false,
    viewport: { width: 1440, height: 900 },
  });
  const page = await context.newPage();
  await page.goto('./');
  await expect(page.locator('.chapter-index')).toBeHidden();
  // The header and footer navigation still lead everywhere.
  await expect(page.getByRole('navigation', { name: 'Footer navigation' })).toBeVisible();
  await context.close();
});

test('links draw a copper line in from the left as they are approached', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('./');
  const link = page.getByRole('navigation', { name: 'Main navigation' }).getByRole('link', {
    name: 'Geometry',
  });
  await expect(link).toHaveCSS('background-size', '0% 1px');
  await link.hover();
  await expect(link).toHaveCSS('background-size', '100% 1px');
  await expect(link).toHaveCSS('background-position-x', '0%');
  await page.mouse.move(0, 600);
  await expect(link).toHaveCSS('background-size', '0% 1px');
  await expect(link).toHaveCSS('background-position-x', '100%');
});

test('the tasting caption follows the direction of the inspection', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('./#break');
  const caption = page.locator('#break .tasting-caption');
  const section = page.locator('#break');
  await section.getByRole('button', { name: 'Roasted almond texture' }).click();
  await expect(caption).toHaveAttribute('data-direction', 'next');
  await expect(section.locator('.tasting-ring')).toHaveCount(1);
  await section.getByRole('button', { name: 'Dark chocolate shell' }).click();
  await expect(caption).toHaveAttribute('data-direction', 'prev');
  await expect(section.locator('.tasting-name')).toHaveCSS('animation-name', /caption-rule-back$/);
  // The announcement and the fictional qualification are unchanged.
  await expect(section.getByRole('status')).toContainText('Dark chocolate shell');
});

test('phones see the three elements in one frame that pans across them', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('./');
  await expect(page.locator('.campaign')).toHaveAttribute('data-motion', 'ready');
  // One photograph, not three repeated frames.
  await expect(page.locator('#contrast img')).toHaveCount(1);
  const shot = page.locator('.contrast-shot');
  await shot.evaluate((el) => scrollTo(0, scrollY + el.getBoundingClientRect().top - 500));
  await page.waitForTimeout(700);
  const early = await page
    .locator('.contrast-camera')
    .evaluate((el) => new DOMMatrix(getComputedStyle(el).transform).m41);
  await shot.evaluate((el) => scrollTo(0, scrollY + el.getBoundingClientRect().top - 60));
  await page.waitForTimeout(700);
  const late = await page
    .locator('.contrast-camera')
    .evaluate((el) => new DOMMatrix(getComputedStyle(el).transform).m41);
  expect(late).toBeLessThan(early - 20);
  // The ruler names all three; each element keeps its real heading beneath.
  await expect(page.locator('.contrast-ruler')).toContainText('Dark');
  await expect(page.locator('.contrast-ruler')).toContainText('Golden');
  await expect(page.locator('.contrast-ruler')).toContainText('Roasted');
  await expect(page.locator('#contrast h3')).toHaveCount(3);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(390);
});

test('the campaign is about a fifth shorter on a desktop screen', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('./');
  await expect(page.locator('.campaign')).toHaveAttribute('data-cut', 'on');
  await page.evaluate(() => document.fonts.ready);
  const height = await page.evaluate(() => document.documentElement.scrollHeight);
  // V2.19 added one deliberate held moment, the engraver's plate; V2.20 folds the end card into
  // it (one screen and an 80vh runway hold the plate, its transformation and the end card); the
  // rest of the film keeps the V2.11 length.
  const plate = await page.locator('.closing').evaluate((el) => (el as HTMLElement).offsetHeight);
  expect(plate).toBeLessThanOrEqual(900 * 1.8 + 1);
  // V2.10 measured 16,144px at 1440x900.
  expect(height - plate).toBeLessThan(16144 * 0.85);
  expect(height - plate).toBeGreaterThan(16144 * 0.7);
});
