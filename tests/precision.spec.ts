import { expect, test, type Page } from '@playwright/test';

// KAI V2.17 precision annotation. Each credit of the Midnight Caramel Edition has one continuous
// copper leader: a straight rise from its register mark and one angled run onto the detail it
// names, the same weight, colour and timing for all three. At rest only the register marks
// show; the light around a sighted object stays gentle. The leaders follow the photograph
// through resizes and scrolling, and on screens wider than the photograph the shot and its
// credits share one centred width.

// The details each leader lands on, in the photograph's own pixels (1672 x 941).
const ANCHORS = [
  [616, 548],
  [998, 488],
  [1252, 630],
];

const toEdition = (page: Page) =>
  page
    .locator('#reveal .edition')
    .evaluate((el) => scrollTo(0, scrollY + el.getBoundingClientRect().top - innerHeight * 0.62));

// Where a source pixel is on screen, from the image's own box and object-fit (cover).
const expected = (page: Page, [x, y]: number[]) =>
  page.locator('#reveal .reveal-image img').evaluate(
    (img, [x, y]) => {
      const box = img.getBoundingClientRect();
      const scale = Math.max(box.width / 1672, box.height / 941);
      return {
        x: box.left + (box.width - 1672 * scale) / 2 + x! * scale,
        y: box.top + (box.height - 941 * scale) / 2 + y! * scale,
      };
    },
    [x, y],
  );

const leader = (page: Page, index: number) =>
  page
    .locator('#reveal .edition-leaders .leader')
    .nth(index)
    .evaluate((g) => {
      const path = g.querySelector('path')!;
      const ring = g.querySelector('circle')!;
      const svg = (g as SVGGElement).ownerSVGElement!.getBoundingClientRect();
      const numbers = path
        .getAttribute('d')!
        .match(/-?[\d.]+/g)!
        .map(Number);
      const style = getComputedStyle(path);
      return {
        d: path.getAttribute('d')!,
        start: { x: svg.left + numbers[0]!, y: svg.top + numbers[1]! },
        knee: svg.top + numbers[2]!,
        end: { x: svg.left + numbers[3]!, y: svg.top + numbers[4]! },
        ring: {
          x: svg.left + Number(ring.getAttribute('cx')),
          y: svg.top + Number(ring.getAttribute('cy')),
          opacity: Number(getComputedStyle(ring).opacity),
        },
        offset: parseFloat(style.strokeDashoffset),
        stroke: style.stroke,
        width: style.strokeWidth,
        opacity: style.opacity,
        transition: style.transitionDuration,
      };
    });

test('each credit has one continuous leader onto the detail it names', async ({ page }) => {
  for (const [width, height] of [
    [1024, 640],
    [1440, 900],
    [1920, 1080],
    [2560, 1080],
    // A desktop browser window under its toolbars: wider than the photograph.
    [1920, 940],
  ]) {
    await page.setViewportSize({ width: width!, height: height! });
    await page.goto('./');
    await toEdition(page);
    await page.waitForTimeout(1400);
    const entries = page.locator('#reveal .edition-entry');
    const looks = new Set<string>();
    for (let i = 0; i < 3; i++) {
      const line = await leader(page, i);
      // One straight rise and one angled run: M x y V knee L x y, nothing else.
      expect(line.d).toMatch(/^M[\d.-]+ [\d.-]+V[\d.-]+L[\d.-]+ [\d.-]+$/);
      // It starts on its credit's register mark (the entry's edge, at its top).
      const box = (await entries.nth(i).boundingBox())!;
      expect(Math.abs(line.start.x - box.x)).toBeLessThan(1.5);
      expect(Math.abs(line.start.y - box.y)).toBeLessThan(12);
      // It ends on the ring around its detail, and the ring is on that detail.
      const target = await expected(page, ANCHORS[i]!);
      expect(
        Math.hypot(line.ring.x - target.x, line.ring.y - target.y),
        `${width}x${height} #${i} ${JSON.stringify(line.ring)} ${JSON.stringify(target)}`,
      ).toBeLessThan(2);
      expect(Math.hypot(line.end.x - line.ring.x, line.end.y - line.ring.y)).toBeCloseTo(4.5, 0);
      // The angled run is restrained: the engraving's 23 degrees off the vertical where there is
      // room for it, never more than about 30 where the credit stands close beneath its object.
      const run = Math.atan2(Math.abs(line.end.x - line.start.x), line.knee - line.end.y);
      expect((run * 180) / Math.PI, `${width}x${height} #${i} ${line.d}`).toBeLessThan(32);
      looks.add(`${line.stroke}|${line.width}|${line.opacity}`);
    }
    // The same weight, colour and opacity for every leader.
    expect(looks.size).toBe(1);
  }
});

test('the shot and its credits share one centred width on screens wider than the shot', async ({
  page,
}) => {
  for (const [width, height] of [
    [1920, 940],
    [2560, 1080],
  ]) {
    await page.setViewportSize({ width: width!, height: height! });
    await page.goto('./');
    const shot = (await page.locator('#reveal .reveal-image').boundingBox())!;
    const credits = (await page.locator('#reveal .edition').boundingBox())!;
    expect(shot.width).toBeLessThan(width! - 10);
    expect(Math.abs(shot.x + shot.width / 2 - width! / 2)).toBeLessThan(1);
    expect(Math.abs(credits.x - shot.x)).toBeLessThan(1);
    expect(Math.abs(credits.width - shot.width)).toBeLessThan(1);
    const entries = page.locator('#reveal .edition-entry');
    for (const [i, object] of [37, 56, 78].entries()) {
      const box = (await entries.nth(i).boundingBox())!;
      expect(Math.abs(((box.x - shot.x) / shot.width) * 100 - object)).toBeLessThan(1.6);
    }
  }
});

test('at rest only the register marks are drawn; sighting draws the leader', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('./');
  await toEdition(page);
  await page.waitForTimeout(1400);
  for (let i = 0; i < 3; i++) {
    const line = await leader(page, i);
    // Most of the line is hidden (pathLength 1000), the ring is not shown.
    expect(line.offset).toBeGreaterThan(500);
    expect(line.ring.opacity).toBe(0);
  }
  const sight = page.locator('#reveal .edition-sight');
  await page.locator('#reveal .edition-entry').nth(2).hover();
  await expect.poll(async () => (await leader(page, 2)).offset).toBeLessThan(1);
  await expect.poll(async () => (await leader(page, 2)).ring.opacity).toBeGreaterThan(0.99);
  // Only the sighted leader draws.
  expect((await leader(page, 0)).offset).toBeGreaterThan(500);
  // The room is dimmed gently: never more than 40% darker, and the object is in the clear.
  const veil = await sight.evaluate((el) => {
    const style = getComputedStyle(el);
    const alpha = Number(style.backgroundColor.match(/[\d.]+/g)![3]);
    return { alpha, opacity: Number(style.opacity) };
  });
  expect(veil.alpha).toBeLessThanOrEqual(0.4);
  await page.mouse.move(5, 5);
  await expect.poll(async () => (await leader(page, 2)).offset).toBeGreaterThan(500);
});

test('leaders follow the photograph while it settles and after a resize', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('./');
  // Mid-entrance: the photograph is still scaled by the scroll camera.
  await page
    .locator('#reveal .reveal-image')
    .evaluate((el) => scrollTo(0, scrollY + el.getBoundingClientRect().top - innerHeight * 0.7));
  await page.waitForTimeout(500);
  for (const step of [0, 1]) {
    await page.mouse.wheel(0, 120);
    await page.waitForTimeout(700);
    const line = await leader(page, 1);
    const target = await expected(page, ANCHORS[1]!);
    expect(Math.hypot(line.ring.x - target.x, line.ring.y - target.y), `step ${step}`).toBeLessThan(
      2.5,
    );
  }
  await page.setViewportSize({ width: 1180, height: 760 });
  await page.waitForTimeout(600);
  const line = await leader(page, 0);
  const target = await expected(page, ANCHORS[0]!);
  expect(Math.hypot(line.ring.x - target.x, line.ring.y - target.y)).toBeLessThan(2);
});

test('reduced motion draws leaders without animation; phones have none', async ({ browser }) => {
  const still = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    reducedMotion: 'reduce',
  });
  const page = await still.newPage();
  await page.goto('./');
  await toEdition(page);
  await expect(page.locator('#reveal .edition-leaders .leader')).toHaveCount(3);
  expect((await leader(page, 1)).transition).toBe('0s');
  await still.close();
  const phone = await browser.newContext({
    viewport: { width: 390, height: 844 },
    hasTouch: true,
    isMobile: true,
  });
  const mobile = await phone.newPage();
  await mobile.goto('./');
  await expect(mobile.locator('.campaign')).toHaveAttribute('data-motion', 'ready');
  await expect(mobile.locator('#reveal .edition-leaders')).toHaveCount(0);
  await phone.close();
});

test('without scripts the register marks remain under each credit', async ({
  browser,
  baseURL,
}) => {
  const context = await browser.newContext({
    javaScriptEnabled: false,
    viewport: { width: 1440, height: 900 },
  });
  const page = await context.newPage();
  await page.goto(baseURL!);
  await expect(page.locator('#reveal .edition-leaders')).toHaveCount(0);
  const mark = await page
    .locator('#reveal .edition-entry')
    .first()
    .evaluate((el) => {
      const style = getComputedStyle(el, '::before');
      return { height: parseFloat(style.height), visibility: style.visibility };
    });
  expect(mark.height).toBeGreaterThan(30);
  expect(mark.visibility).toBe('visible');
  await context.close();
});

// KAI V2.18: the sighted credit answers its leader. Its headline takes the leader's copper, the
// other credits step back a little, and every receding text stays above 4.5:1 on the room.
test('the sighted credit takes the copper and the others stay readable', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('./');
  await toEdition(page);
  await page.waitForTimeout(1400);
  const entries = page.locator('#reveal .edition-entry');
  const headline = (i: number) =>
    entries
      .nth(i)
      .locator('.fact:first-child dd')
      .evaluate((el) => getComputedStyle(el).color);
  const opacity = (i: number) =>
    entries
      .nth(i)
      .locator('dl')
      .evaluate((el) => Number(getComputedStyle(el).opacity));
  expect(await headline(1)).toBe('rgb(245, 230, 211)');
  await entries.nth(1).hover();
  await page.waitForTimeout(700);
  expect(await headline(1)).toBe('rgb(198, 124, 72)');
  expect(await opacity(1)).toBe(1);
  for (const i of [0, 2]) {
    expect(await opacity(i)).toBeCloseTo(0.8, 2);
    expect(await headline(i)).toBe('rgb(245, 230, 211)');
    // The quietest text of a receding credit (its terms) against the espresso room.
    const ratio = await entries.nth(i).evaluate((el) => {
      const parse = (c: string) => c.match(/[\d.]+/g)!.map(Number);
      const lin = (v: number) => {
        const s = v / 255;
        return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
      };
      const lum = ([r, g, b]: number[]) => 0.2126 * lin(r!) + 0.7152 * lin(g!) + 0.0722 * lin(b!);
      let node: Element | null = el;
      let bg = 'rgba(0, 0, 0, 0)';
      while (node && parse(bg)[3] === 0) {
        bg = getComputedStyle(node).backgroundColor;
        node = node.parentElement;
      }
      const back = parse(bg);
      const dt = el.querySelector('dt')!;
      const [r, g, b, a = 1] = parse(getComputedStyle(dt).color);
      const alpha = a * Number(getComputedStyle(el.querySelector('dl')!).opacity);
      const mixed = [r!, g!, b!].map((v, k) => v * alpha + back[k]! * (1 - alpha));
      const [l1, l2] = [lum(mixed), lum(back)].sort((x, y) => y - x);
      return (l1! + 0.05) / (l2! + 0.05);
    });
    expect(ratio).toBeGreaterThanOrEqual(4.5);
  }
  await page.mouse.move(5, 5);
  await page.waitForTimeout(700);
  expect(await opacity(0)).toBe(1);
  expect(await headline(1)).toBe('rgb(245, 230, 211)');
});
