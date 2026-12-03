import { expect, test, type Page } from '@playwright/test';

// KAI V2.16 The Sound of Midnight. Every sound is synthesised in the browser (Web Audio); no
// audio file is ever requested. Sound is off by default, starts only from the visitor's own
// press of the control, is never remembered, never starts from scrolling, keeps its scroll
// cues apart and quiet during fast travel, and ends when the page is left.

// Counts audio contexts and the voices they start, without changing what they do.
const instrument = (page: Page) =>
  page.addInitScript(() => {
    const w = window as unknown as {
      __audio: { contexts: AudioContext[]; buffers: number; oscillators: number };
    };
    w.__audio = { contexts: [], buffers: 0, oscillators: 0 };
    const Native = window.AudioContext;
    window.AudioContext = class extends Native {
      constructor(options?: AudioContextOptions) {
        super(options);
        w.__audio.contexts.push(this);
      }
      createBufferSource() {
        w.__audio.buffers++;
        return super.createBufferSource();
      }
      createOscillator() {
        w.__audio.oscillators++;
        return super.createOscillator();
      }
    } as typeof AudioContext;
  });

const audio = (page: Page) =>
  page.evaluate(() => {
    const a = (
      window as unknown as {
        __audio: { contexts: AudioContext[]; buffers: number; oscillators: number };
      }
    ).__audio;
    return {
      contexts: a.contexts.length,
      state: a.contexts[0]?.state ?? 'none',
      buffers: a.buffers,
      oscillators: a.oscillators,
    };
  });

const control = (page: Page) => page.getByRole('button', { name: 'Sound', exact: true });

test('sound is off by default and nothing audible exists until the visitor asks', async ({
  page,
}) => {
  await instrument(page);
  const requests: string[] = [];
  page.on('request', (r) => {
    if (/\.(mp3|wav|ogg|m4a|aac|flac|webm)(?:$|\?)/i.test(r.url())) requests.push(r.url());
  });
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('./');
  await expect(control(page)).toHaveAttribute('aria-pressed', 'false');
  await expect(control(page)).toContainText('Off');
  // Scrolling the whole story never creates or starts anything.
  for (const id of ['break', 'liquid', 'reveal']) {
    await page.locator(`#${id}`).scrollIntoViewIfNeeded();
    await page.mouse.wheel(0, 400);
    await page.waitForTimeout(250);
  }
  expect(await audio(page)).toEqual({ contexts: 0, state: 'none', buffers: 0, oscillators: 0 });
  await expect(page.locator('audio')).toHaveCount(0);
  expect(requests).toEqual([]);
});

test('the control turns sound on and off from pointer and keyboard', async ({ page }) => {
  await instrument(page);
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('./');
  await control(page).click();
  await expect(control(page)).toHaveAttribute('aria-pressed', 'true');
  await expect(control(page)).toContainText('On');
  await expect.poll(async () => (await audio(page)).state).toBe('running');
  // The film's own control is untouched.
  await expect(page.locator('#hero video')).toHaveCount(1);
  await control(page).press('Enter');
  await expect(control(page)).toHaveAttribute('aria-pressed', 'false');
  await expect.poll(async () => (await audio(page)).state).toBe('suspended');
  await control(page).press('Space');
  await expect(control(page)).toHaveAttribute('aria-pressed', 'true');
  await expect.poll(async () => (await audio(page)).state).toBe('running');
  // One context for the whole visit, however often it is toggled.
  expect((await audio(page)).contexts).toBe(1);
});

test('scroll cues sound once, keep apart, and pass in silence during fast travel', async ({
  page,
}) => {
  await instrument(page);
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('./');
  await control(page).click();
  await expect.poll(async () => (await audio(page)).state).toBe('running');
  await page.waitForTimeout(400);
  // Phase 4A: each sequence runs inside the page, in one task, so the gaps between cues are the
  // gaps the rules are about (well under the 1.4 s scroll gap), not the time a loaded test
  // machine takes to send the next command (which reached 1.7 s and let "resolve" sound
  // legitimately).
  const counts = await page.evaluate(() => {
    const a = (window as unknown as { __audio: { buffers: number; oscillators: number } }).__audio;
    const fire = (name: string) => dispatchEvent(new CustomEvent('kai:cue', { detail: { name } }));
    const read = () => ({ buffers: a.buffers, oscillators: a.oscillators });
    const before = read();
    fire('snap');
    const once = read();
    // Repeated at once (a reverse and forward scroll), it does not play again.
    fire('snap');
    fire('snap');
    const repeated = read();
    // Another story moment straight after another stays silent too: never two at once.
    fire('resolve');
    return { before, once, repeated, after: read() };
  });
  // V2.18: the snap is one buffer, and in the organic design the room's answer (a bowed
  // section) brings its own rosin noise, so at least one source starts.
  expect(counts.once.buffers).toBeGreaterThan(counts.before.buffers);
  expect(counts.repeated).toEqual(counts.once);
  expect(counts.after).toEqual(counts.once);
  // A flung jump through the page passes moments in silence: the moment it crosses on arrival
  // is cued as soon as the page has moved, before or after the browser's scroll event.
  await page.waitForTimeout(1600);
  const jump = await page.evaluate(async () => {
    const a = (window as unknown as { __audio: { buffers: number } }).__audio;
    const fire = (name: string) => dispatchEvent(new CustomEvent('kai:cue', { detail: { name } }));
    const before = a.buffers;
    const start = performance.now();
    scrollTo(0, document.documentElement.scrollHeight);
    fire('liquid');
    const atOnce = a.buffers;
    await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
    fire('liquid');
    return { before, atOnce, after: a.buffers, elapsed: performance.now() - start };
  });
  // The second cue is still inside the jump's 1.5 s of silence.
  expect(jump.elapsed).toBeLessThan(1500);
  expect(jump.atOnce).toBe(jump.before);
  expect(jump.after).toBe(jump.before);
});

test('a link that jumps through the story passes its moments in silence', async ({ page }) => {
  // Phase 4A: the runtime crosses the macro's crack before the browser dispatches the scroll
  // event of the jump, so a footer link to the reveal used to sound the snap it passed.
  await instrument(page);
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('./');
  await expect(page.locator('.campaign')).toHaveAttribute('data-motion', 'ready');
  await control(page).click();
  await expect.poll(async () => (await audio(page)).state).toBe('running');
  await page.waitForTimeout(400);
  await page.evaluate(() => {
    const w = window as unknown as { __cued: string[] };
    w.__cued = [];
    addEventListener('kai:cue', (e) => w.__cued.push((e as CustomEvent).detail.name));
  });
  const before = await audio(page);
  await page.evaluate(() =>
    document.querySelector<HTMLElement>('footer a[href$="#reveal"]')!.click(),
  );
  // The moments it passed were cued (so the test exercises the rule), and none of them sounded.
  await expect
    .poll(() => page.evaluate(() => (window as unknown as { __cued: string[] }).__cued))
    .toContain('snap');
  await page.waitForTimeout(600);
  const after = await audio(page);
  expect(after.buffers).toBe(before.buffers);
  expect(after.oscillators).toBe(before.oscillators);
});

test('tasting notes answer a choice, and a new choice replaces the last', async ({ page }) => {
  await instrument(page);
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('./');
  const triggers = page.locator('#break button.note-trigger');
  // Off: choosing details is silent.
  await triggers.first().scrollIntoViewIfNeeded();
  await triggers.first().click();
  expect((await audio(page)).contexts).toBe(0);
  await control(page).first().click();
  await expect.poll(async () => (await audio(page)).state).toBe('running');
  await page.waitForTimeout(300);
  const before = (await audio(page)).oscillators;
  await triggers.nth(1).click();
  // V2.17: one swell (an ensemble of detuned voices) answers the choice.
  const after = (await audio(page)).oscillators;
  expect(after).toBeGreaterThan(before);
  expect(after - before).toBeLessThanOrEqual(20);
});

test('the control docks after the film; on phones only while sound is on', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('./');
  await expect(control(page)).toHaveAttribute('data-docked', 'false');
  await page.locator('#geometry').scrollIntoViewIfNeeded();
  await expect(control(page)).toHaveAttribute('data-docked', 'true');
  await expect(control(page)).toBeInViewport();
  expect(await control(page).evaluate((el) => getComputedStyle(el).position)).toBe('fixed');
  // At the end it rests on the footer's top edge, never over its links.
  await page.evaluate(() => scrollTo(0, document.documentElement.scrollHeight));
  await expect
    .poll(() =>
      page.evaluate(
        () =>
          document.querySelector('.sound')!.getBoundingClientRect().bottom <=
          document.querySelector('.site-footer')!.getBoundingClientRect().top + 1,
      ),
    )
    .toBe(true);

  await page.setViewportSize({ width: 390, height: 844 });
  await page.evaluate(() => scrollTo(0, 0));
  await expect(control(page)).toHaveAttribute('data-docked', 'false');
  await control(page).click();
  await page.locator('#contrast').scrollIntoViewIfNeeded();
  await expect(control(page)).toHaveAttribute('data-docked', 'true');
  await expect(control(page)).toBeInViewport();
  await control(page).click();
  await expect(control(page)).toHaveAttribute('aria-pressed', 'false');
  // It stays under the visitor's finger until they move on, then leaves for the header.
  await expect(control(page)).toHaveAttribute('data-docked', 'true');
  await page.mouse.wheel(0, 600);
  await expect(control(page)).toHaveAttribute('data-docked', 'false');
});

test('leaving the page closes the sound', async ({ page }) => {
  await instrument(page);
  await page.goto('./');
  await control(page).click();
  await expect.poll(async () => (await audio(page)).state).toBe('running');
  await page.evaluate(() => dispatchEvent(new PageTransitionEvent('pagehide')));
  await expect.poll(async () => (await audio(page)).state).toBe('closed');
  await expect(control(page)).toHaveAttribute('aria-pressed', 'false');
});

test('without scripts there is no sound control and the header keeps its layout', async ({
  browser,
  baseURL,
}) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto(baseURL!);
  await expect(page.locator('.sound')).toHaveCount(0);
  await expect(page.locator('.sound-slot')).toHaveCount(1);
  await context.close();
});

// KAI V2.17: two more story moments are scored, under the same rules as the others.
test('the manifesto and the geometry survey are scored only once sound is on', async ({ page }) => {
  await page.addInitScript(() => {
    const w = window as unknown as { __oscillators: number };
    w.__oscillators = 0;
    const Native = window.AudioContext;
    window.AudioContext = class extends Native {
      createOscillator() {
        w.__oscillators++;
        return super.createOscillator();
      }
    } as typeof AudioContext;
  });
  const count = () =>
    page.evaluate(() => (window as unknown as { __oscillators: number }).__oscillators);
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('./');
  const fire = (name: string) =>
    page.evaluate((n) => dispatchEvent(new CustomEvent('kai:cue', { detail: { name: n } })), name);
  await fire('philosophy');
  expect(await count()).toBe(0);
  await page.getByRole('button', { name: 'Sound', exact: true }).click();
  await page.waitForTimeout(400);
  const before = await count();
  await fire('philosophy');
  const after = await count();
  expect(after).toBeGreaterThan(before);
  // Within the scroll gap a second moment stays silent.
  await fire('geometry');
  expect(await count()).toBe(after);
  await page.waitForTimeout(2400);
  await fire('geometry');
  expect(await count()).toBeGreaterThan(after);
});

test('a hidden tab falls silent, ignores cues, and resumes when shown', async ({ page }) => {
  // Phase 4A: the hidden-tab rule, which was implemented but not tested.
  await instrument(page);
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('./');
  await control(page).click();
  await expect.poll(async () => (await audio(page)).state).toBe('running');
  const setHidden = (hidden: boolean) =>
    page.evaluate((h) => {
      Object.defineProperty(document, 'visibilityState', {
        configurable: true,
        get: () => (h ? 'hidden' : 'visible'),
      });
      document.dispatchEvent(new Event('visibilitychange'));
    }, hidden);
  await setHidden(true);
  await expect.poll(async () => (await audio(page)).state).toBe('suspended');
  const before = await audio(page);
  await page.evaluate(() =>
    dispatchEvent(new CustomEvent('kai:cue', { detail: { name: 'liquid' } })),
  );
  expect((await audio(page)).buffers).toBe(before.buffers);
  await setHidden(false);
  await expect.poll(async () => (await audio(page)).state).toBe('running');
  // Still on, from the visitor's point of view; one context for the whole visit.
  await expect(control(page)).toHaveAttribute('aria-pressed', 'true');
  expect((await audio(page)).contexts).toBe(1);
});

test('the chapter index jumps through the story in silence', async ({ page }) => {
  // Phase 4B: the chapter index is the other way to travel; like a footer link it passes the
  // moments it crosses without sounding them.
  await instrument(page);
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('./');
  await expect(page.locator('.campaign')).toHaveAttribute('data-motion', 'ready');
  await control(page).click();
  await expect.poll(async () => (await audio(page)).state).toBe('running');
  await page.waitForTimeout(400);
  await page.evaluate(() => {
    const w = window as unknown as { __cued: string[] };
    w.__cued = [];
    addEventListener('kai:cue', (e) => w.__cued.push((e as CustomEvent).detail.name));
  });
  const before = await audio(page);
  await page.evaluate(() =>
    document.querySelector<HTMLElement>('.chapter-index a[href$="#reveal"]')!.click(),
  );
  await expect
    .poll(() => page.evaluate(() => (window as unknown as { __cued: string[] }).__cued))
    .toContain('snap');
  await page.waitForTimeout(600);
  const after = await audio(page);
  expect(after.buffers).toBe(before.buffers);
  expect(after.oscillators).toBe(before.oscillators);
  // And back up to the first chapter: going up never sounds a moment either.
  await page.evaluate(() =>
    document.querySelector<HTMLElement>('.chapter-index a[href$="#signature"]')!.click(),
  );
  await page.waitForTimeout(600);
  expect((await audio(page)).buffers).toBe(before.buffers);
  await expect(control(page)).toHaveAttribute('aria-pressed', 'true');
});

test('coming back from the back-forward cache starts silent, and sound can return', async ({
  page,
}) => {
  // Phase 4B: leaving closes the context; a page restored from the back-forward cache shows the
  // control off and, when pressed, makes a new context that runs. (Playwright's Chrome does not
  // keep pages in the back-forward cache, so the two transition events are dispatched.)
  await instrument(page);
  await page.goto('./');
  await control(page).click();
  await expect.poll(async () => (await audio(page)).state).toBe('running');
  await page.evaluate(() => {
    dispatchEvent(new PageTransitionEvent('pagehide', { persisted: true }));
    dispatchEvent(new PageTransitionEvent('pageshow', { persisted: true }));
  });
  await expect(control(page)).toHaveAttribute('aria-pressed', 'false');
  await expect(control(page)).toContainText('Off');
  expect((await audio(page)).state).toBe('closed');
  await control(page).click();
  await expect(control(page)).toHaveAttribute('aria-pressed', 'true');
  await expect
    .poll(() =>
      page.evaluate(() =>
        (window as unknown as { __audio: { contexts: AudioContext[] } }).__audio.contexts.map(
          (c) => c.state,
        ),
      ),
    )
    .toEqual(['closed', 'running']);
});
