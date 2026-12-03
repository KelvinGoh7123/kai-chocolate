import { expect, test, type Page } from '@playwright/test';

// KAI V2.20 The closing transformation (V2.19's engraver's plate, reworked). After the last
// shot's lights go down, the canonical bar is drawn as a copper line engraving (rim, grooves,
// ridges, the fine lines of every other facet, the facets taking the lamp, the KAI emboss)
// while the camera settles to the bar face-on, as it stood in the photograph. Then the emboss
// becomes the end card's KAI lockup: on wide, tall screens with motion the stage holds (CSS
// sticky, no controls) and the camera pushes into the emboss until it is the lockup; on phones
// the plate is drawn as it passes and the lockup lifts from it into the end card. Without
// scripts and under reduced motion the drawn plate and the end card simply stand.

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

// The closing's own progress (0: its top at 70% of the screen, 1: the end of the hold).
const through = (page: Page, share: number) =>
  page.locator('.closing').evaluate((el, f) => {
    const top = el.getBoundingClientRect().top + scrollY;
    const start = top - innerHeight * 0.7;
    const end = top + (el as HTMLElement).offsetHeight - innerHeight;
    scrollTo(0, start + f * (end - start));
  }, share);

const lockup = (page: Page) =>
  page.locator('.reveal-kai').evaluate((el) => ({
    opacity: Number(getComputedStyle(el).opacity),
    transform: getComputedStyle(el).transform,
  }));

// The scrub has caught up when two reads 300 ms apart agree.
const settle = async <T>(read: () => Promise<T>) => {
  let last = '';
  for (let i = 0; i < 30; i++) {
    const now = JSON.stringify(await read());
    if (now === last) return JSON.parse(now) as T;
    last = now;
    await new Promise((r) => setTimeout(r, 300));
  }
  return JSON.parse(last) as T;
};

test('the plate is the canonical mould and the end card follows it: KAI, then the line', async ({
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
  // A picture only: no caption of its own, nothing to operate.
  await expect(plate.locator('svg')).toHaveAttribute('aria-hidden', 'true');
  await expect(plate.locator('figcaption')).toHaveCount(0);
  await expect(page.locator('.closing').locator('a, button, input, [tabindex]')).toHaveCount(0);
  // The emboss is set as the lockup: the same face and tracking.
  const face = (el: Element) => [getComputedStyle(el).fontFamily, getComputedStyle(el).fontWeight];
  const emboss = await plate.locator('.emboss').evaluate(face);
  const mark = await page.locator('.reveal-kai').evaluate(face);
  expect(emboss).toEqual(mark);
  // The end card reads brand first, then the line that completes it.
  const order = await page
    .locator('.reveal-slate')
    .evaluate((el) => Array.from(el.children).map((child) => child.tagName));
  expect(order).toEqual(['P', 'H2']);
  await expect(page.locator('#reveal-title')).toHaveText('Crafted for the Moment.');
});

test('without scripts and under reduced motion the plate and the end card simply stand', async ({
  browser,
}) => {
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
      expect(await lockup(page)).toEqual({ opacity: 1, transform: 'none' });
      // No hold: the stage is its own height.
      expect(
        await page.locator('.closing-stage').evaluate((el) => getComputedStyle(el).position),
      ).not.toBe('sticky');
      await context.close();
    }
  }
});

test('wide screens hold the stage while the plate is cut and the emboss becomes the lockup', async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('./');
  await expect(page.locator('.campaign')).toHaveAttribute('data-plate', 'hold');
  const stage = page.locator('.closing-stage');
  expect(await stage.evaluate((el) => getComputedStyle(el).position)).toBe('sticky');
  // Before: undrawn below the credits, the end card's words waiting in the dark.
  await page.locator('#reveal .edition').scrollIntoViewIfNeeded();
  await expect.poll(async () => (await state(page)).drawn).toBe(0);
  expect((await lockup(page)).opacity).toBe(0);
  // Part way through the drawing: some lines cut, some being cut, the stage held.
  await through(page, 0.3);
  await expect.poll(async () => (await state(page)).partial, { timeout: 4000 }).toBeGreaterThan(0);
  const mid = await settle(() => state(page));
  expect(mid.drawn).toBeGreaterThan(0);
  expect(mid.drawn).toBeLessThan(mid.total);
  // The handover: the lockup appears exactly over the cut emboss, at the emboss's size.
  await through(page, 0.535);
  await settle(() => lockup(page));
  const handover = await page.evaluate(() => {
    const text = document.querySelector<SVGTextElement>('.emboss')!.getBoundingClientRect();
    const range = document.createRange();
    range.selectNodeContents(document.querySelector('.reveal-kai')!);
    const word = range.getBoundingClientRect();
    return {
      dx: text.left + text.width / 2 - (word.left + word.width / 2),
      dy: text.top + text.height / 2 - (word.top + word.height / 2),
      ratio: word.height / text.height,
    };
  });
  expect(Math.abs(handover.dx)).toBeLessThan(4);
  expect(Math.abs(handover.dy)).toBeLessThan(4);
  expect(handover.ratio).toBeGreaterThan(0.8);
  expect(handover.ratio).toBeLessThan(1.25);
  // The end of the hold: the lockup at rest in foil, the camera far past the plate, which has
  // fallen into the dark, and the line complete beneath.
  await through(page, 1);
  await expect.poll(async () => (await lockup(page)).transform, { timeout: 6000 }).toBe('none');
  expect((await lockup(page)).opacity).toBe(1);
  const camera = await page.locator('.engraving').evaluate((el) => ({
    scale: new DOMMatrix(getComputedStyle(el).transform).a,
    opacity: Number(getComputedStyle(el).opacity),
    visibility: getComputedStyle(el).visibility,
  }));
  expect(camera.scale).toBeGreaterThan(3);
  expect(camera.opacity).toBe(0);
  expect(camera.visibility).toBe('hidden');
  await expect
    .poll(() =>
      page
        .locator('#reveal-title .word')
        .evaluateAll((words) => words.map((w) => Number(getComputedStyle(w).opacity))),
    )
    .toEqual([1, 1, 1, 1]);
  await expect(page.locator('.reveal-kai')).not.toHaveAttribute('data-engrave');
  // The push never widens the page.
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    ),
  ).toBe(0);
  // Back up: the lockup returns to the bar and the drawing follows the scroll both ways.
  await through(page, 0.2);
  await expect.poll(async () => (await lockup(page)).opacity, { timeout: 6000 }).toBe(0);
  await expect
    .poll(async () => (await state(page)).drawn, { timeout: 6000 })
    .toBeLessThan(mid.total);
});

// V2.23 the last frame. When the hold ends the page ends: at the bottom of the page the end card
// rests whole and centred in the dark above the footer (V2.22 carried it up against, or past,
// the top of the screen, cutting the KAI lockup at 1440 × 900 and 1280 × 720).
for (const [width, height] of [
  [1440, 900],
  [1280, 720],
  [1920, 1080],
  // Phase 4A: portrait tablets hold the closing too (V2.23 ended them 210 px and 277 px below
  // the centre, the plate cut by the top of the screen).
  [768, 1024],
  [820, 1180],
] as const) {
  test(`at ${width} × ${height} the page ends on the end card, centred above the footer`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height });
    await page.goto('./');
    await expect(page.locator('.campaign')).toHaveAttribute('data-plate', 'hold');
    await through(page, 0.9);
    await page.evaluate(() => scrollTo(0, document.documentElement.scrollHeight));
    await expect.poll(async () => (await lockup(page)).transform, { timeout: 6000 }).toBe('none');
    await expect
      .poll(() =>
        page
          .locator('#reveal-title .word')
          .evaluateAll((words) => words.map((w) => Number(getComputedStyle(w).opacity))),
      )
      .toEqual([1, 1, 1, 1]);
    const frame = await page.evaluate(() => {
      const kai = document.querySelector('.reveal-kai')!.getBoundingClientRect();
      const title = document.querySelector('#reveal-title')!.getBoundingClientRect();
      const footer = document.querySelector('.site-footer')!.getBoundingClientRect();
      return {
        atEnd: Math.abs(scrollY + innerHeight - document.documentElement.scrollHeight) < 2,
        top: kai.top,
        bottom: title.bottom,
        footer: footer.top,
        height: innerHeight,
      };
    });
    expect(frame.atEnd).toBe(true);
    // The footer is on screen and the whole card is above it, clear of the screen's top.
    expect(frame.footer).toBeLessThan(frame.height);
    expect(frame.top).toBeGreaterThan(frame.height * 0.08);
    expect(frame.bottom).toBeLessThan(frame.footer - frame.height * 0.08);
    // Centred in the space above the footer.
    expect(Math.abs((frame.top + frame.bottom) / 2 - frame.footer / 2)).toBeLessThan(8);
    // The footer passes over the held screen's foot: every footer link is on top and reachable.
    const covered = await page.locator('.site-footer a').evaluateAll(
      (links) =>
        links.filter((link) => {
          const r = link.getBoundingClientRect();
          const hit = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2);
          return !hit || !link.contains(hit);
        }).length,
    );
    expect(covered).toBe(0);
  });
}

test('the camera settles from a raking view to the bar face-on, the pose the static page prints', async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('./');
  const rim = () => page.locator('.engraving-lines .contour').first().getAttribute('d');
  await expect(page.locator('.campaign')).toHaveAttribute('data-plate', 'hold');
  await through(page, 0.2);
  await expect.poll(async () => (await state(page)).partial, { timeout: 4000 }).toBeGreaterThan(0);
  const turning = await rim();
  await through(page, 0.52);
  await expect.poll(async () => (await state(page)).facets, { timeout: 4000 }).toBe(1);
  await page.waitForTimeout(800);
  const rest = await rim();
  expect(turning).not.toBe(rest);
  const context = await page.context().browser()!.newContext({ javaScriptEnabled: false });
  const still = await context.newPage();
  await still.goto(page.url());
  expect(await still.locator('.engraving-lines .contour').first().getAttribute('d')).toBe(rest);
  await context.close();
});

test('phones draw the plate as it passes and the lockup lifts from it, with no hold', async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('./');
  await expect(page.locator('.campaign')).toHaveAttribute('data-motion', 'ready');
  await expect(page.locator('.campaign')).not.toHaveAttribute('data-plate', /.*/);
  expect(
    await page.locator('.closing-stage').evaluate((el) => getComputedStyle(el).position),
  ).not.toBe('sticky');
  await page.locator('#reveal .edition').scrollIntoViewIfNeeded();
  await expect.poll(async () => (await state(page)).drawn).toBe(0);
  // The plate centred: drawn, and the mark still on it.
  await page.locator('.engraving').evaluate((el) => {
    const r = el.getBoundingClientRect();
    scrollTo(0, r.top + scrollY + r.height / 2 - innerHeight * 0.6);
  });
  await expect.poll(async () => (await state(page)).drawn, { timeout: 4000 }).toBeGreaterThan(0);
  // Further: the lockup is in flight from the emboss, then rests in the end card.
  await page.locator('.engraving').evaluate((el) => {
    const r = el.getBoundingClientRect();
    scrollTo(0, r.top + scrollY + r.height / 2 - innerHeight * 0.4);
  });
  await expect.poll(async () => (await lockup(page)).transform, { timeout: 4000 }).not.toBe('none');
  await page.locator('.reveal-copy').evaluate((el) => el.scrollIntoView({ block: 'start' }));
  await expect.poll(async () => (await lockup(page)).transform, { timeout: 4000 }).toBe('none');
  expect((await lockup(page)).opacity).toBe(1);
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    ),
  ).toBe(0);
});

test('the burin and the closing chord are announced going down, and play only once sound is on', async ({
  page,
}) => {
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
  await through(page, 0);
  await page.waitForTimeout(300);
  for (const share of [0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1]) {
    await through(page, share);
    await page.waitForTimeout(350);
  }
  const silent = await page.evaluate(() => ({
    cues: (window as unknown as { __cues: string[] }).__cues,
    made: (window as unknown as { __oscillators: number }).__oscillators,
  }));
  expect(silent.cues).toContain('engrave');
  expect(silent.cues).toContain('resolve');
  expect(silent.cues.indexOf('engrave')).toBeLessThan(silent.cues.lastIndexOf('resolve'));
  expect(silent.made).toBe(0);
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
