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
  function outputFixture(extra = '') {
    const directory = fixtureDirectory();
    mkdirSync(join(directory, '_app'));
    writeFileSync(join(directory, '.nojekyll'), '');
    writeFileSync(join(directory, '_app/app.js'), 'export {};');
    writeFileSync(
      join(directory, 'index.html'),
      `<title>KAI Chocolate — Midnight Caramel</title><h1>Midnight Caramel</h1><p>Crafted for the Moment.</p><script src="./_app/app.js"></script>${extra}`,
    );
    return directory;
  }
  function inspect(directory: string) {
    const command = fileURLToPath(new URL('../../scripts/verify-static.mjs', import.meta.url));
    return spawnSync(process.execPath, [command, '', directory], { encoding: 'utf8' });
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

  it('rejects a private soundtrack file even when its filename was changed', () => {
    const directory = outputFixture();
    writeFileSync(join(directory, 'renamed.mp3'), 'synthetic test fixture, not original media');
    const result = inspect(directory);
    expect(result.status).not.toBe(0);
    expect(result.stderr).toContain('Unapproved Phase 0 media');
  });
});
