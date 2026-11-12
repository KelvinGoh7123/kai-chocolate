import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readdir, readFile, stat } from 'node:fs/promises';
import { extname, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { normalizeBasePath } from '../src/lib/config/base-path.js';
import { mediaManifest } from '../src/lib/media/manifest.ts';

const root = process.argv[3]
  ? resolve(process.argv[3])
  : fileURLToPath(new URL('../build/', import.meta.url));
const base = normalizeBasePath(process.argv[2] ?? process.env.BASE_PATH);
const html = await readFile(join(root, 'index.html'), 'utf8');
assert.match(html, /<h1[^>]*>Midnight Caramel<\/h1>/);
assert.match(html, /<title>KAI Chocolate — Midnight Caramel<\/title>/);
assert.match(html, /Crafted for the Moment\./);
assert.doesNotMatch(html, /<(?:video|audio)\b/i);
assert.equal((await stat(join(root, '.nojekyll'))).isFile(), true);

/** @type {Set<string>} */
const originalHashes = new Set(mediaManifest.map((asset) => asset.original.sha256));
let files = 0;
/** @param {string} directory */
async function inspect(directory) {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const path = join(directory, entry.name);
    if (entry.isDirectory()) await inspect(path);
    else {
      files++;
      assert(
        !/\.(?:png|jpe?g|webp|avif|mp4|mp3|webm|woff2?|mov)$/i.test(entry.name),
        `Unapproved Phase 0 media: ${path}`,
      );
      const bytes = await readFile(path);
      assert(
        !originalHashes.has(createHash('sha256').update(bytes).digest('hex').toUpperCase()),
        `Original bytes published: ${path}`,
      );
      assert(
        !mediaManifest.some((asset) => asset.original.filename === entry.name),
        `Original filename published: ${path}`,
      );
      if (['.html', '.css', '.js', '.json'].includes(extname(path))) {
        const content = bytes.toString('utf8');
        assert(
          !/data:\s*(?:audio|video|image)\//i.test(content),
          `Inline media in ${relative(root, path)}`,
        );
        for (const asset of mediaManifest)
          assert(
            !content.includes(asset.original.filename),
            `Source media reference in ${relative(root, path)}`,
          );
      }
    }
  }
}
await inspect(root);

const references = [...html.matchAll(/(?:href|src)="([^"]+)"|import\("([^"]+)"\)/g)];
let appAssets = 0;
for (const match of references) {
  const reference = match[1] ?? match[2];
  if (!reference || reference.startsWith('#') || /^(?:https?:|data:)/.test(reference)) continue;
  const url = new URL(reference, `https://static.invalid${base}/`);
  assert(
    !base || url.pathname.startsWith(`${base}/`),
    `Reference escapes deployment base: ${reference}`,
  );
  const localPath = decodeURIComponent(url.pathname.slice(base.length)).replace(/^\//, '');
  if (localPath.includes('_app/')) {
    assert((await stat(join(root, localPath))).isFile(), `Missing generated asset: ${reference}`);
    appAssets++;
  }
}
assert(appAssets > 0, 'No generated application assets were verified.');
console.log(
  `Static output verified: ${files} files, ${appAssets} asset references, base ${base || '/'}, no original/private media.`,
);
