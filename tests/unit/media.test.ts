import { spawnSync } from 'node:child_process';
import { copyFileSync, mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { afterEach, describe, expect, it } from 'vitest';
import { mediaManifest } from '../../src/lib/media/manifest';

const temporaryDirectories: string[] = [];
function fixtureDirectory() {
  const directory = mkdtempSync(join(tmpdir(), 'kai-foundation-'));
  temporaryDirectories.push(directory);
  return directory;
}
afterEach(() => {
  for (const directory of temporaryDirectories.splice(0))
    rmSync(directory, { recursive: true, force: true });
});

describe('original preservation command', () => {
  function fixtureManifest(assets: readonly unknown[]) {
    const directory = fixtureDirectory();
    mkdirSync(join(directory, 'scripts'));
    mkdirSync(join(directory, 'src/lib/media'), { recursive: true });
    copyFileSync(
      fileURLToPath(new URL('../../scripts/verify-originals.mjs', import.meta.url)),
      join(directory, 'scripts/verify-originals.mjs'),
    );
    writeFileSync(
      join(directory, 'src/lib/media/manifest.ts'),
      `export const mediaManifest = ${JSON.stringify(assets)};`,
    );
    return join(directory, 'scripts/verify-originals.mjs');
  }

  it('fails explicitly for all seven missing originals instead of claiming success', () => {
    const result = spawnSync(process.execPath, [fixtureManifest(mediaManifest)], {
      encoding: 'utf8',
    });
    expect(result.status).toBe(1);
    expect(result.stderr.match(/^FAIL /gm)).toHaveLength(7);
    expect(result.stdout).not.toContain('All 7');
  });

  it('refuses a manifest that drops an audited original', () => {
    const result = spawnSync(process.execPath, [fixtureManifest(mediaManifest.slice(1))], {
      encoding: 'utf8',
    });
    expect(result.status).not.toBe(0);
    expect(result.stderr).toContain('Expected seven audited originals exactly once');
  });

  it('refuses a seven-entry manifest with a duplicated identity', () => {
    const result = spawnSync(
      process.execPath,
      [fixtureManifest([...mediaManifest.slice(1), mediaManifest[1]])],
      { encoding: 'utf8' },
    );
    expect(result.status).not.toBe(0);
    expect(result.stderr).toContain('Expected seven audited originals exactly once');
  });
});

describe('public output boundary', () => {
  const originalFilm = [
    'kai-midnight-desktop.mp4',
    'kai-midnight-mobile.mp4',
    'kai-film-poster.webp',
    'kai-film-final.webp',
  ];
  function outputFixture(extra = '') {
    const directory = fixtureDirectory();
    mkdirSync(join(directory, '_app'));
    writeFileSync(join(directory, '.nojekyll'), '');
    writeFileSync(join(directory, '_app/app.js'), 'export {};');
    // V2.23: every build must carry the original film's four delivery files, byte for byte.
    mkdirSync(join(directory, 'media/video'), { recursive: true });
    for (const name of originalFilm)
      copyFileSync(
        fileURLToPath(new URL(`../../static/media/video/${name}`, import.meta.url)),
        join(directory, 'media/video', name),
      );
    // Phase 4B: every build carries the recorded brand icons and links them.
    for (const name of brandIcons)
      copyFileSync(
        fileURLToPath(new URL(`../../static/${name}`, import.meta.url)),
        join(directory, name),
      );
    // Phase 4E: every build carries the runtime code's third-party notices.
    copyFileSync(
      fileURLToPath(new URL('../../static/THIRD-PARTY-NOTICES.txt', import.meta.url)),
      join(directory, 'THIRD-PARTY-NOTICES.txt'),
    );
    writeFileSync(
      join(directory, 'index.html'),
      `<title>KAI Chocolate — Midnight Caramel</title>${brandIcons.map((name) => `<link rel="icon" href="/${name}">`).join('')}<h1>Midnight Caramel</h1><p>Crafted for the Moment.</p><script src="./_app/app.js"></script>${extra}`,
    );
    return directory;
  }
  const brandIcons = ['favicon.svg', 'favicon.ico', 'apple-touch-icon.png'];

  it('rejects a changed brand icon and a missing one', () => {
    const changed = outputFixture();
    writeFileSync(join(changed, 'apple-touch-icon.png'), 'unrecorded icon');
    expect(inspect(changed).stderr).toContain('Unapproved or changed public media');
    const missing = outputFixture();
    rmSync(join(missing, 'favicon.ico'));
    expect(inspect(missing).stderr).toContain('Brand icon missing');
  });

  it.each([
    '<meta property="og:image" content="https://example.com/share.jpg">',
    '<meta property="og:url" content="https://example.com/">',
    '<link rel="canonical" href="https://example.com/">',
  ])('refuses a pending address or share image published early: %s', (tag) => {
    expect(inspect(outputFixture(tag)).stderr).toContain('Pending share address or image');
  });
  function inspect(directory: string) {
    const command = fileURLToPath(new URL('../../scripts/verify-static.mjs', import.meta.url));
    // Phase 5D.0: the fixtures are root builds without an address, so a SITE_URL or BASE_PATH
    // left in the shell (a release build) must not reach the verifier.
    const env = { ...process.env };
    delete env.SITE_URL;
    delete env.BASE_PATH;
    return spawnSync(process.execPath, [command, '', directory], { encoding: 'utf8', env });
  }

  it('accepts a text-only fixture with resolvable application assets', () => {
    expect(inspect(outputFixture()).status).toBe(0);
  });

  it.each(['audio/mpeg', 'video/mp4', 'image/png'])(
    'rejects inline %s bytes even without the original filename',
    (mime) => {
      const result = inspect(
        outputFixture(`<script>const privateMedia="data:${mime};base64,QUJD";</script>`),
      );
      expect(result.status).not.toBe(0);
      expect(result.stderr).toContain('Inline media');
    },
  );

  it('rejects bundled GSAP code without its upstream notices', () => {
    const directory = outputFixture();
    writeFileSync(join(directory, '_app/app.js'), 'const _gsap = {};');
    const result = inspect(directory);
    expect(result.status).not.toBe(0);
    expect(result.stderr).toContain('Missing GSAP license notices');
  });

  it('rejects a private soundtrack file even when its filename was changed', () => {
    const directory = outputFixture();
    writeFileSync(join(directory, 'renamed.mp3'), 'synthetic test fixture, not original media');
    const result = inspect(directory);
    expect(result.status).not.toBe(0);
    expect(result.stderr).toContain('Unapproved or changed public media');
  });

  it('accepts an exact approved WebP derivative and its responsive reference', () => {
    const directory = outputFixture(
      '<img alt="KAI master" src="/media/images/kai-master-480.webp" srcset="/media/images/kai-master-480.webp 480w" width="480" height="270">',
    );
    mkdirSync(join(directory, 'media/images'), { recursive: true });
    copyFileSync(
      fileURLToPath(new URL('../../static/media/images/kai-master-480.webp', import.meta.url)),
      join(directory, 'media/images/kai-master-480.webp'),
    );
    expect(inspect(directory).status).toBe(0);
  });

  it('accepts an exact approved video delivery copy, but rejects replacement bytes', () => {
    const directory = outputFixture();
    mkdirSync(join(directory, 'media/video'), { recursive: true });
    const destination = join(directory, 'media/video/kai-midnight-mobile.mp4');
    copyFileSync(
      fileURLToPath(new URL('../../static/media/video/kai-midnight-mobile.mp4', import.meta.url)),
      destination,
    );
    expect(inspect(directory).status).toBe(0);
    writeFileSync(destination, 'unapproved replacement video');
    const result = inspect(directory);
    expect(result.status).not.toBe(0);
    expect(result.stderr).toContain('Unapproved or changed public media');
  });

  it.each([
    'kai-midnight-desktop.mp4',
    'kai-midnight-mobile.mp4',
    'kai-film-poster.webp',
    'kai-film-final.webp',
  ])('rejects a build without the original film file %s', (name) => {
    const directory = outputFixture();
    rmSync(join(directory, 'media/video', name));
    const result = inspect(directory);
    expect(result.status).not.toBe(0);
    expect(result.stderr).toContain('Original commercial missing from the build');
  });

  it('rejects a build without the third-party notices', () => {
    const directory = outputFixture();
    rmSync(join(directory, 'THIRD-PARTY-NOTICES.txt'));
    const result = inspect(directory);
    expect(result.status).not.toBe(0);
    expect(result.stderr).toContain('Third-party notice missing');
  });

  it('rejects a script that still names a retired derivative', () => {
    const directory = outputFixture();
    mkdirSync(join(directory, '_app'), { recursive: true });
    writeFileSync(
      join(directory, '_app/stale.js'),
      'export const src = "/media/images/kai-whole-480.webp";',
    );
    const result = inspect(directory);
    expect(result.status).not.toBe(0);
    expect(result.stderr).toContain('Retired derivative named');
  });

  it('rejects changed bytes under an approved derivative filename', () => {
    const directory = outputFixture();
    mkdirSync(join(directory, 'media/images'), { recursive: true });
    writeFileSync(
      join(directory, 'media/images/kai-master-480.webp'),
      'corrupted derivative fixture',
    );
    const result = inspect(directory);
    expect(result.status).not.toBe(0);
    expect(result.stderr).toContain('Unapproved or changed public media');
  });

  it.each(['gif', 'm4a', 'ogg', 'mkv'])('rejects an unapproved %s file', (extension) => {
    const directory = outputFixture();
    writeFileSync(join(directory, `private.${extension}`), 'synthetic private media');
    const result = inspect(directory);
    expect(result.status).not.toBe(0);
    expect(result.stderr).toContain('Unapproved or changed public media');
  });

  it('rejects a remote image resource', () => {
    const result = inspect(
      outputFixture('<img alt="Unapproved" src="https://example.invalid/image.webp">'),
    );
    expect(result.status).not.toBe(0);
    expect(result.stderr).toContain('Nonlocal resource');
  });

  it('rejects a remote CSS font resource', () => {
    const directory = outputFixture('<link rel="stylesheet" href="./_app/app.css">');
    writeFileSync(
      join(directory, '_app/app.css'),
      '@font-face{font-family:remote;src:url(https://example.invalid/font.woff2)}',
    );
    const result = inspect(directory);
    expect(result.status).not.toBe(0);
    expect(result.stderr).toContain('Nonlocal resource');
  });

  it('requires the OFL notice when an approved font is published', () => {
    const directory = outputFixture();
    mkdirSync(join(directory, '_app/immutable/assets'), { recursive: true });
    copyFileSync(
      fileURLToPath(
        new URL('../../src/lib/assets/fonts/instrument-serif-latin-400.woff2', import.meta.url),
      ),
      join(directory, '_app/immutable/assets/instrument-serif-latin-400.test.woff2'),
    );
    const result = inspect(directory);
    expect(result.status).not.toBe(0);
    expect(result.stderr).toContain('Missing or changed OFL notice');
  });
});
