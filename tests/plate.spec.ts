import { expect, test, type Page } from '@playwright/test';

// KAI V2.19 The engraver's plate. After the last shot's lights go down, the canonical bar is
// drawn as a copper line engraving: rim, grooves, ridges, the fine lines of every other facet
// cut one by one, the facets taking the lamp, then the KAI emboss. On wide, tall screens with
// motion the plate holds (CSS sticky, no controls) while the scroll draws it; on phones it
// draws as it passes; without scripts and under reduced motion it is simply drawn.

type State = { drawn: number; total: number; partial: number; emboss: string; facets: number };

const state = (page: Page) =>
  page.locator('.engraving').evaluate((el): State => {
    const paths = Array.from(el.querySelectorAll<SVGPathElement>('.engraving-lines path'));
    const offsets = paths.map((p) => parseFloat(getComputedStyle(p).strokeDashoffset));
    return {
      drawn: offsets.filter((o) => o < 0.5).length,
      total: paths.length,
      partial: offsets.filter((o) => o > 0.5 && o < 999.5).length,
      emboss: getComputedStyle(el.querySelector('.emboss')!).clipPath,
      facets: Number(getComputedStyle(el.querySelector('.engraving-facets')!).opacity),
    };
  });

// The drawing once the scrub has caught up with the scroll (two reads 300 ms apart agree).
const settled = async (page: Page) => {
  let last = '';
  for (let i = 0; i < 30; i++) {
    const now = JSON.stringify(await state(page));
    if (now === last) return JSON.parse(now) as State;
    last = now;
    await page.waitForTimeout(300);
  }
  return JSON.parse(last) as State;
};

// Scroll so the engraving's runway is `share` of the way through (0: stage at the top).
const through = (page: Page, share: number) =>
  page.locator('.engraving').evaluate((el, f) => {
    const top = el.getBoundingClientRect().top + scrollY;
    scrollTo(0, top + f * ((el as HTMLElement).offsetHeight - innerHeight));
  }, share);

test('the plate is the canonical mould: eight panels, every other facet lined, one KAI', async ({
  page,
}) => {
  await page.goto('./');
  const plate = page.locator('.engraving');
  await expect(plate.locator('.engraving-lines .groove')).toHaveCount(8);
  await expect(plate.locator('.engraving-lines .ridge')).toHaveCount(8);
  await expect(plate.locator('.engraving-facets path')).toHaveCount(32);
  // Fifteen fine lines on the lined half of each panel.
  await expect(plate.locator('.engraving-lines .hatch')).toHaveCount(8 * 15);
  await expect(plate.locator('.emboss')).toHaveText('KAI');
  // The drawing is a picture; its caption says only what the approved set shows.
  await expect(plate.locator('svg')).toHaveAttribute('aria-hidden', 'true');
  await expect(plate.locator('figcaption')).toHaveText(
    /The plate\s*Eight sculptural panels\. One KAI emboss\.\s*Drawn in copper, line by line\./,
  );
  await expect(plate.locator('a, button, input, [tabindex]')).toHaveCount(0);
});

test('without scripts and under reduced motion the plate is simply drawn', async ({ browser }) => {
  for (const options of [{ reducedMotion: 'reduce' as const }, { javaScriptEnabled: false }]) {
    for (const width of [390, 1440]) {
      const context = await browser.newContext({ viewport: { width, height: 900 }, ...options });
      const page = await context.newPage();
      await page.goto('./');
      await page.locator('.engraving').scrollIntoViewIfNeeded();
      await page.waitForTimeout(300);
      const s = await state(page);
      expect(s.drawn).toBe(s.total);
      expect(s.facets).toBe(1);
      expect(s.emboss).toContain('inset(-20% 0%');
      // No hold: the plate is its own height.
      const held = await page
        .locator('.engraving-stage')
        .evaluate((el) => getComputedStyle(el).position);
      expect(held).not.toBe('sticky');
      await context.close();
    }
  }
});

test('wide screens hold the plate while the scroll cuts it, line by line', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('./');
  await expect(page.locator('.campaign')).toHaveAttribute('data-plate', 'hold');
  const stage = page.locator('.engraving-stage');
  expect(await stage.evaluate((el) => getComputedStyle(el).position)).toBe('sticky');
  // Before: waiting undrawn below the credits.
  await page.locator('#reveal .edition').scrollIntoViewIfNeeded();
  await expect.poll(async () => (await state(page)).drawn).toBe(0);
  // Part way: some lines cut, some being cut, some still waiting, and the stage on screen.
  await through(page, 0.45);
  await expect.poll(async () => (await state(page)).partial, { timeout: 4000 }).toBeGreaterThan(0);
  const mid = await settled(page);
  expect(mid.drawn).toBeGreaterThan(0);
  expect(mid.drawn).toBeLessThan(mid.total);
  const box = await stage.boundingBox();
  expect(Math.abs(box!.y)).toBeLessThan(2);
  // The end of the runway: every line drawn, the facets lit, KAI cut in full.
  await through(page, 1);
  await expect.poll(async () => (await state(page)).drawn, { timeout: 4000 }).toBe(mid.total);
  const end = await state(page);
  expect(end.facets).toBe(1);
  expect(end.emboss).toContain('inset(-20% 0%');
  // Back up: the drawing follows the scroll both ways.
  await through(page, 0.05);
  await expect
    .poll(async () => (await state(page)).drawn, { timeout: 6000 })
    .toBeLessThan(mid.drawn);
});

test('the camera turns a few degrees while the plate is drawn and rests where it began', async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('./');
  const rim = () => page.locator('.engraving-lines .contour').first().getAttribute('d');
  await expect(page.locator('.campaign')).toHaveAttribute('data-plate', 'hold');
  await through(page, 0.3);
  await expect.poll(async () => (await state(page)).partial, { timeout: 4000 }).toBeGreaterThan(0);
  const turning = await rim();
  await through(page, 1);
  await expect.poll(async () => (await state(page)).facets, { timeout: 4000 }).toBe(1);
  await page.waitForTimeout(800);
  const rest = await rim();
  expect(turning).not.toBe(rest);
  // The resting pose is the same drawing the static page prints.
  const context = await page.context().browser()!.newContext({ javaScriptEnabled: false });
  const still = await context.newPage();
  await still.goto(page.url());
  expect(await still.locator('.engraving-lines .contour').first().getAttribute('d')).toBe(rest);
  await context.close();
});

test('phones draw the plate as it passes, with no hold', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('./');
  await expect(page.locator('.campaign')).toHaveAttribute('data-motion', 'ready');
  await expect(page.locator('.campaign')).not.toHaveAttribute('data-plate', /.*/);
  expect(
    await page.locator('.engraving-stage').evaluate((el) => getComputedStyle(el).position),
  ).not.toBe('sticky');
  await page.locator('#reveal .edition').scrollIntoViewIfNeeded();
  await expect.poll(async () => (await state(page)).drawn).toBe(0);
  await page.locator('.reveal-copy').evaluate((el) => el.scrollIntoView({ block: 'center' }));
  await expect.poll(async () => (await state(page)).drawn, { timeout: 4000 }).toBeGreaterThan(0);
  // The plate never pushes the page sideways.
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
  );
  expect(overflow).toBe(0);
});

test('the burin sounds as the plate is cut only once sound is on', async ({ page }) => {
  await page.addInitScript(() => {
    const w = window as unknown as { __cues: string[]; __oscillators: number };
    w.__cues = [];
    w.__oscillators = 0;
    addEventListener('kai:cue', (e) =>
      w.__cues.push((e as CustomEvent<{ name: string }>).detail.name),
    );
    const Native = window.AudioContext;
    window.AudioContext = class extends Native {
      createOscillator() {
        w.__oscillators++;
        return super.createOscillator();
      }
    } as typeof AudioContext;
  });
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('./');
  await expect(page.locator('.campaign')).toHaveAttribute('data-plate', 'hold');
  // Sound off: the moment is announced, but nothing is made or played.
  await through(page, 0);
  await page.waitForTimeout(300);
  for (const share of [0.15, 0.3, 0.45, 0.6]) {
    await through(page, share);
    await page.waitForTimeout(350);
  }
  const silent = await page.evaluate(() => ({
    cues: (window as unknown as { __cues: string[] }).__cues,
    made: (window as unknown as { __oscillators: number }).__oscillators,
  }));
  expect(silent.cues).toContain('engrave');
  expect(silent.made).toBe(0);
  // Sound on: the same cue plays the burin.
  await page.getByRole('button', { name: 'Sound', exact: true }).click();
  await page.waitForTimeout(2000);
  const before = await page.evaluate(
    () => (window as unknown as { __oscillators: number }).__oscillators,
  );
  await page.evaluate(() =>
    dispatchEvent(new CustomEvent('kai:cue', { detail: { name: 'engrave' } })),
  );
  const after = await page.evaluate(
    () => (window as unknown as { __oscillators: number }).__oscillators,
  );
  expect(after).toBeGreaterThan(before);
});
