import { expect, test } from '@playwright/test';

for (const width of [320, 390, 768, 1024, 1440, 1920]) {
  test(`cinematic playback and composition ${width}px`, async ({ page, baseURL }, info) => {
    await page.setViewportSize({ width, height: 900 });
    const errors: string[] = [];
    page.on('pageerror', (error) => errors.push(error.message));
    page.on('console', (message) => {
      if (message.type() === 'error') errors.push(message.text());
    });
    await page.goto('./');
    const film = page.locator('.film');
    const video = page.locator('video');
    await expect(film).toHaveAttribute('data-playback', 'playing');
    expect(
      await video.evaluate((el) => {
        const v = el as HTMLVideoElement;
        return v.muted && v.playsInline && !v.controls && !v.loop && v.videoWidth > 0;
      }),
    ).toBe(true);
    expect(await video.getAttribute('src')).toContain(
      new URL(baseURL!).pathname +
        `media/video/kai-midnight-${width <= 768 ? 'mobile' : 'desktop'}.mp4`,
    );
    await page.getByRole('button', { name: 'Pause film' }).click();
    await expect(film).toHaveAttribute('data-playback', 'paused');
    expect(await video.evaluate((el) => (el as HTMLVideoElement).paused)).toBe(true);
    const rect = await page.locator('.film-rectangle').boundingBox();
    expect(rect).not.toBeNull();
    expect(Math.abs(rect!.width / rect!.height - 1248 / 704)).toBeLessThan(0.01);
    const overlay = await page.locator('.cinematic-overlay').boundingBox();
    expect(overlay).toEqual(rect);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(
      true,
    );
    await page.screenshot({ path: info.outputPath(`hero-${width}.png`) });
    await page.getByRole('button', { name: 'Play film', exact: true }).focus();
    await page.keyboard.press('Enter');
    await expect(film).toHaveAttribute('data-playback', 'playing');
    await video.evaluate((el) => {
      const v = el as HTMLVideoElement;
      v.currentTime = v.duration - 0.3;
    });
    await expect(film).toHaveAttribute('data-playback', 'ended');
    await expect(page.locator('.final-frame')).toBeVisible();
    expect(await video.evaluate((el) => (el as HTMLVideoElement).paused)).toBe(true);
    await page.screenshot({ path: info.outputPath(`final-${width}.png`) });
    await page.getByRole('button', { name: 'Replay film' }).click();
    await expect(film).toHaveAttribute('data-playback', 'playing');
    expect(errors).toEqual([]);
  });
}

test('autoplay rejection retains poster and explicit play recovers', async ({ page }) => {
  await page.addInitScript(() => {
    const play = HTMLMediaElement.prototype.play;
    let first = true;
    HTMLMediaElement.prototype.play = function () {
      if (first) {
        first = false;
        return Promise.reject(new DOMException('Autoplay policy test', 'NotAllowedError'));
      }
      return play.call(this);
    };
  });
  await page.goto('./');
  await expect(page.locator('.film')).toHaveAttribute('data-playback', 'blocked');
  await expect(page.locator('.poster')).toBeVisible();
  await page.getByRole('button', { name: 'Play film', exact: true }).click();
  await expect(page.locator('.film')).toHaveAttribute('data-playback', 'playing');
});

test('network failure keeps the static campaign usable and retry recovers', async ({ page }) => {
  await page.route('**/*.mp4', (route) => route.abort());
  await page.goto('./');
  await expect(page.locator('.film')).toHaveAttribute('data-playback', 'failed');
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  await expect(page.locator('.poster')).toBeVisible();
  await page.unroute('**/*.mp4');
  await page.getByRole('button', { name: 'Play film', exact: true }).click();
  await expect(page.locator('.film')).toHaveAttribute('data-playback', 'playing');
});

test('decoding failure returns to the poster', async ({ page }) => {
  await page.route('**/*.mp4', (route) =>
    route.fulfill({ contentType: 'video/mp4', body: 'not a decodable film' }),
  );
  await page.goto('./');
  await expect(page.locator('.film')).toHaveAttribute('data-playback', 'failed');
  await expect(page.locator('.poster')).toBeVisible();
});

test('reduced motion never attaches or requests a video, including preference changes', async ({
  page,
}) => {
  const requests: string[] = [];
  page.on('request', (req) => {
    if (/\.mp4/.test(req.url())) requests.push(req.url());
  });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('./');
  await expect(page.locator('.film')).toHaveAttribute('data-playback', 'static');
  await expect(page.locator('video')).toHaveCount(0);
  expect(requests).toEqual([]);
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await expect(page.locator('.film')).toHaveAttribute('data-playback', 'playing');
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await expect(page.locator('video')).toHaveCount(0);
});

test('visibility and intersection suspension preserve user intent', async ({ page }) => {
  await page.goto('./');
  const film = page.locator('.film');
  await expect(film).toHaveAttribute('data-playback', 'playing');
  async function hidden(value: boolean) {
    await page.evaluate((value) => {
      Object.defineProperty(document, 'hidden', { configurable: true, value });
      document.dispatchEvent(new Event('visibilitychange'));
    }, value);
  }
  await hidden(true);
  await expect(film).toHaveAttribute('data-playback', 'paused');
  await hidden(false);
  await expect(film).toHaveAttribute('data-playback', 'playing');
  await page.getByRole('button', { name: 'Pause film' }).click();
  await hidden(true);
  await hidden(false);
  await expect(film).toHaveAttribute('data-playback', 'paused');
  await page.locator('#geometry').scrollIntoViewIfNeeded();
  await page.locator('#hero').scrollIntoViewIfNeeded();
  await expect(film).toHaveAttribute('data-playback', 'paused');
  await page.getByRole('button', { name: 'Play film', exact: true }).click();
  await expect(film).toHaveAttribute('data-playback', 'playing');
  await page.locator('#geometry').scrollIntoViewIfNeeded();
  await expect(film).toHaveAttribute('data-playback', 'paused');
  await page.locator('#hero').scrollIntoViewIfNeeded();
  await expect(film).toHaveAttribute('data-playback', 'playing');
});

test('no JavaScript has a complete still hero and no film requests', async ({
  browser,
  baseURL,
}) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  const requests: string[] = [];
  page.on('request', (req) => {
    if (/\.mp4|\.mp3/.test(req.url())) requests.push(req.url());
  });
  await page.goto(baseURL!);
  await expect(page.locator('.poster')).toBeVisible();
  await expect(page.locator('video, audio, button')).toHaveCount(0);
  await page.getByRole('link', { name: 'Discover the details' }).click();
  await expect(page).toHaveURL(/#signature$/);
  expect(requests).toEqual([]);
  await context.close();
});

test('unsupported codec does not attach a source', async ({ page }) => {
  await page.addInitScript(() => {
    HTMLMediaElement.prototype.canPlayType = () => '';
  });
  const requests: string[] = [];
  page.on('request', (req) => {
    if (/\.mp4/.test(req.url())) requests.push(req.url());
  });
  await page.goto('./');
  await expect(page.locator('.poster')).toBeVisible();
  await expect(page.locator('#hero').locator('video, button')).toHaveCount(0);
  expect(requests).toEqual([]);
});

test('loading timeout returns to static presentation', async ({ page }) => {
  await page.clock.install();
  await page.route('**/*.mp4', () => {});
  await page.goto('./', { waitUntil: 'domcontentloaded' });
  await expect(page.locator('.film')).toHaveAttribute('data-playback', 'loading');
  await page.clock.fastForward(16000);
  await expect(page.locator('.film')).toHaveAttribute('data-playback', 'failed');
  await expect(page.locator('.poster')).toBeVisible();
});

test('explicit pause survives motion changes and remains resumable', async ({ page }) => {
  await page.goto('./');
  await expect(page.locator('.film')).toHaveAttribute('data-playback', 'playing');
  await page.getByRole('button', { name: 'Pause film' }).click();
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await expect(page.locator('video')).toHaveCount(0);
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await expect(page.getByRole('button', { name: 'Play film', exact: true })).toBeVisible();
  await expect(page.locator('video')).toHaveCount(0);
  await page.getByRole('button', { name: 'Play film', exact: true }).click();
  await expect(page.locator('.film')).toHaveAttribute('data-playback', 'playing');
});

for (const width of [390, 768, 1440]) {
  test(`film visual sequence ${width}px`, async ({ page }, info) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('./');
    await expect(page.locator('.film')).toHaveAttribute('data-playback', 'playing');
    await page.getByRole('button', { name: 'Pause film' }).click();
    const video = page.locator('video');
    for (const seconds of [0, 5, 10, 15, 20]) {
      await video.evaluate((el, seconds) => {
        (el as HTMLVideoElement).currentTime = seconds;
      }, seconds);
      await expect
        .poll(() =>
          video.evaluate(
            (el) => !(el as HTMLVideoElement).seeking && (el as HTMLVideoElement).readyState >= 2,
          ),
        )
        .toBe(true);
      await page
        .locator('#hero')
        .screenshot({ path: info.outputPath(`sequence-${width}-${seconds}.png`) });
    }
  });
}

test('completed film preserves Replay label through motion changes', async ({ page }) => {
  await page.goto('./');
  await expect(page.locator('.film')).toHaveAttribute('data-playback', 'playing');
  await page.locator('video').evaluate((el) => {
    const v = el as HTMLVideoElement;
    v.currentTime = v.duration - 0.2;
  });
  await expect(page.locator('.film')).toHaveAttribute('data-playback', 'ended');
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await expect(page.locator('video')).toHaveCount(0);
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await expect(page.getByRole('button', { name: 'Replay film' })).toBeVisible();
  await page.getByRole('button', { name: 'Replay film' }).click();
  await expect(page.locator('.film')).toHaveAttribute('data-playback', 'playing');
});

test('plays the complete film once and holds its final still', async ({ page }) => {
  test.setTimeout(35000);
  await page.goto('./');
  await expect(page.locator('.film')).toHaveAttribute('data-playback', 'playing');
  await expect(page.locator('.film')).toHaveAttribute('data-playback', 'ended', { timeout: 25000 });
  expect(
    await page.locator('video').evaluate((el) => {
      const v = el as HTMLVideoElement;
      return v.paused && v.ended && !v.loop && v.currentTime >= 20;
    }),
  ).toBe(true);
  await expect(page.locator('.final-frame')).toBeVisible();
});

// KAI V2.21: on phones the frame is too small to share a corner with the product, so the
// control stands outside the picture, clear of the title, and keeps its spoken name.
for (const width of [320, 390, 700, 1024]) {
  test(`film control leaves the picture clear at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 844 });
    await page.goto('./');
    await expect(page.locator('.film')).toHaveAttribute('data-playback', 'playing');
    const button = page.getByRole('button', { name: 'Pause film' });
    await expect(button).toBeVisible();
    const control = (await button.boundingBox())!;
    const film = (await page.locator('.film-rectangle').boundingBox())!;
    const word = (await page.locator('.title-midnight .hero-word').boundingBox())!;
    const overlap = (a: typeof film, b: typeof film) =>
      Math.max(0, Math.min(a.x + a.width, b.x + b.width) - Math.max(a.x, b.x)) *
      Math.max(0, Math.min(a.y + a.height, b.y + b.height) - Math.max(a.y, b.y));
    expect(control.width).toBeGreaterThanOrEqual(44);
    expect(control.height).toBeGreaterThanOrEqual(44);
    expect(control.x + control.width).toBeLessThanOrEqual(width);
    if (width <= 700) {
      expect(overlap(control, film)).toBe(0);
      expect(overlap(control, word)).toBe(0);
    } else {
      expect(overlap(control, film)).toBeGreaterThan(0);
      await expect(button).toContainText('Pause film');
    }
    await button.click();
    await expect(page.locator('.film')).toHaveAttribute('data-playback', 'paused');
    await expect(page.getByRole('button', { name: 'Play film', exact: true })).toBeVisible();
  });
}

// KAI V2.22: on phones the ring is a permanently visible copper outline that reads against the
// page as a control (WCAG 1.4.11, at least 3:1), in every playback state.
test('phone film control keeps a visible copper outline', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('./');
  const film = page.locator('.film');
  await expect(film).toHaveAttribute('data-playback', 'playing');
  const ring = page.locator('.playback button');
  const measure = () =>
    ring.evaluate((el) => {
      const parse = (c: string) => (c.match(/[\d.]+/g) ?? []).map(Number);
      const lum = ([r = 0, g = 0, b = 0]: number[]) => {
        const f = (v: number) => {
          const s = v / 255;
          return s <= 0.04045 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
        };
        return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
      };
      const style = getComputedStyle(el);
      let ground: number[] = [0, 0, 0, 0];
      for (let n: Element | null = el.parentElement; n; n = n.parentElement) {
        const c = parse(getComputedStyle(n).backgroundColor);
        if (c.length >= 3 && (c.length === 3 || (c[3] ?? 0) > 0.9)) {
          ground = c;
          break;
        }
      }
      const border = parse(style.borderTopColor);
      const hi = Math.max(lum(border), lum(ground));
      const lo = Math.min(lum(border), lum(ground));
      return {
        width: parseFloat(style.borderTopWidth),
        styleName: style.borderTopStyle,
        alpha: border.length === 4 ? border[3] : 1,
        opacity: parseFloat(style.opacity),
        contrast: (hi + 0.05) / (lo + 0.05),
      };
    });
  for (const state of ['playing', 'paused']) {
    if (state === 'paused') await ring.click();
    await expect(film).toHaveAttribute('data-playback', state);
    const m = await measure();
    expect(m.styleName).toBe('solid');
    expect(m.width).toBeGreaterThanOrEqual(1); // 1.5px in CSS; Chrome snaps it to whole device pixels
    expect(m.alpha).toBe(1);
    expect(m.opacity).toBe(1);
    expect(m.contrast).toBeGreaterThanOrEqual(3);
  }
});
