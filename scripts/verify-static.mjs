import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readdir, readFile, stat } from 'node:fs/promises';
import { extname, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { normalizeBasePath } from '../src/lib/config/base-path.js';
import { siteUrlFor } from '../src/lib/config/site-url.js';
import { mediaManifest, suppliedPhotographs } from '../src/lib/media/manifest.ts';
import imageDerivatives from '../src/lib/media/image-derivatives.json' with { type: 'json' };
import canonicalImageDerivatives from '../src/lib/media/canonical-image-derivatives.json' with { type: 'json' };
import suppliedImageDerivatives from '../src/lib/media/supplied-image-derivatives.json' with { type: 'json' };
import retiredImageDerivatives from '../src/lib/media/retired-image-derivatives.json' with { type: 'json' };
import videoDerivatives from '../src/lib/media/video-derivatives.json' with { type: 'json' };
import fontAssets from '../src/lib/media/font-assets.json' with { type: 'json' };
import brandIcons from '../src/lib/media/brand-icons.json' with { type: 'json' };

const root = process.argv[3]
  ? resolve(process.argv[3])
  : fileURLToPath(new URL('../build/', import.meta.url));
const base = normalizeBasePath(process.argv[2] ?? process.env.BASE_PATH);
const html = await readFile(join(root, 'index.html'), 'utf8');
const heading = html.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/)?.[1] ?? '';
assert.match(heading.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' '), /Midnight\s+Caramel/);
assert.match(html, /<title>KAI Chocolate — Midnight Caramel<\/title>/);
assert.match(html, /Crafted for the Moment\./);
assert.doesNotMatch(html, /<(?:video|audio)\b/i);
assert.equal((await stat(join(root, '.nojekyll'))).isFile(), true);

/** @type {Set<string>} */
const originalHashes = new Set(
  [...mediaManifest, ...suppliedPhotographs].map((asset) => asset.original.sha256),
);
const approvedImages = new Map(
  Object.values({ ...imageDerivatives, ...canonicalImageDerivatives, ...suppliedImageDerivatives })
    .flat()
    .concat(Object.values(videoDerivatives))
    .map((image) => [image.src.slice(1), image.sha256]),
);
let files = 0;
let referencesChecked = 0;
/** @param {string | undefined} reference @param {string} documentPath */
async function verifyReference(reference, documentPath = 'index.html', allowExternal = false) {
  if (!reference || reference.startsWith('#')) return;
  if (allowExternal && /^https?:/.test(reference)) return;
  assert(!/^(?:[a-z][a-z\d+.-]*:|\/\/)/i.test(reference), `Nonlocal resource: ${reference}`);
  const url = new URL(reference, `https://static.invalid${base}/${documentPath}`);
  assert(
    !base || url.pathname.startsWith(`${base}/`),
    `Reference escapes deployment base: ${reference}`,
  );
  const localPath = decodeURIComponent(url.pathname.slice(base.length)).replace(/^\//, '');
  const target = join(root, localPath || 'index.html');
  assert((await stat(target)).isFile(), `Missing generated asset: ${reference}`);
  referencesChecked++;
}
/** @param {string} directory */
async function inspect(directory) {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const path = join(directory, entry.name);
    if (entry.isDirectory()) await inspect(path);
    else {
      files++;
      const bytes = await readFile(path);
      const sha256 = createHash('sha256').update(bytes).digest('hex').toUpperCase();
      const publishedPath = relative(root, path).replaceAll('\\', '/');
      const approvedImage = approvedImages.get(publishedPath) === sha256;
      const approvedFont = fontAssets.find(
        (font) =>
          publishedPath.startsWith('_app/immutable/assets/') &&
          entry.name.startsWith(font.filename.replace('.woff2', '.')) &&
          entry.name.endsWith('.woff2') &&
          font.sha256 === sha256,
      );
      // Phase 4B: the browser and home-screen icons are drawn from the site's own type; each
      // is published only with its recorded bytes.
      const approvedIcon = brandIcons.some(
        (icon) => icon.path === publishedPath && icon.sha256 === sha256,
      );
      const ordinaryBuildFile =
        publishedPath === 'index.html' ||
        publishedPath === '.nojekyll' ||
        publishedPath === 'THIRD-PARTY-NOTICES.txt' ||
        /^fonts\/(?:instrumentserif|manrope)-OFL\.txt$/.test(publishedPath) ||
        /^_app\/.*\.(?:js|css|json)$/.test(publishedPath);
      assert(
        approvedImage || approvedFont || approvedIcon || ordinaryBuildFile,
        `Unapproved or changed public media: ${path}`,
      );
      if (approvedFont) {
        let notice;
        try {
          notice = await readFile(join(root, approvedFont.licenseFile));
        } catch {
          assert.fail(`Missing or changed OFL notice: ${approvedFont.licenseFile}`);
        }
        assert(
          createHash('sha256').update(notice).digest('hex').toUpperCase() ===
            approvedFont.licenseSha256,
          `Missing or changed OFL notice: ${approvedFont.licenseFile}`,
        );
      }
      assert(!originalHashes.has(sha256), `Original bytes published: ${path}`);
      assert(
        !mediaManifest.some((asset) => asset.original.filename === entry.name),
        `Original filename published: ${path}`,
      );
      if (['.html', '.css', '.js', '.json'].includes(extname(path))) {
        const content = bytes.toString('utf8');
        if (extname(path) === '.js' && /\b_gsap\b/.test(content)) {
          assert(
            ['GSAP', 'ScrollTrigger', 'Observer'].every((name) =>
              content.includes(`* ${name} 3.15.1`),
            ) &&
              content.includes('@license Copyright 2008-2026, GreenSock.') &&
              content.includes('https://gsap.com/standard-license'),
            `Missing GSAP license notices: ${publishedPath}`,
          );
        }

        assert(
          !/data:\s*(?:audio|video|image)\//i.test(content),
          `Inline media in ${relative(root, path)}`,
        );
        for (const asset of mediaManifest)
          assert(
            !content.includes(asset.original.filename),
            `Source media reference in ${relative(root, path)}`,
          );
        if (extname(path) === '.css') {
          for (const match of content.matchAll(/url\(["']?([^"')]+)["']?\)/g))
            await verifyReference(match[1], publishedPath);
        }
      }
    }
  }
}
await inspect(root);

// The original cinematic commercial is the site's film (owner decision, V2.23): its four delivery
// files must be published byte for byte, and no other video or experimental commercial may ship.
for (const [role, film] of Object.entries(videoDerivatives)) {
  const bytes = await readFile(join(root, film.src.slice(1))).catch(() => undefined);
  assert(bytes, `Original commercial missing from the build: ${role} ${film.src}`);
  assert.equal(
    createHash('sha256').update(bytes).digest('hex').toUpperCase(),
    film.sha256,
    `Original commercial changed: ${role} ${film.src}`,
  );
}

// Phase 4E: the retired KAI-IMG-02, 03 and 04 derivatives (never shown since V2.4) are never
// published, nor named by the page or its scripts.
const retiredNames = Object.values(retiredImageDerivatives)
  .flat()
  .map((image) => image.src.slice(image.src.lastIndexOf('/') + 1));
for (const image of Object.values(retiredImageDerivatives).flat()) {
  const bytes = await readFile(join(root, image.src.slice(1))).catch(() => undefined);
  assert(!bytes, `Retired derivative published: ${image.src}`);
}
/** @param {string} directory */
async function refusesRetired(directory) {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const path = join(directory, entry.name);
    if (entry.isDirectory()) await refusesRetired(path);
    else if (['.html', '.js', '.css', '.json'].includes(extname(path))) {
      const content = await readFile(path, 'utf8');
      for (const name of retiredNames)
        assert(!content.includes(name), `Retired derivative named in ${relative(root, path)}`);
    }
  }
}
await refusesRetired(root);

// Phase 4E: the MIT notices of the runtime code in the bundle ship beside it
// (scripts/third-party-notices.mjs).
const notices = await readFile(join(root, 'THIRD-PARTY-NOTICES.txt'), 'utf8').catch(() => '');
for (const name of ['svelte', '@sveltejs/kit', 'devalue'])
  assert(
    notices.includes(`
${name} `),
    `Third-party notice missing: ${name}`,
  );

// Every recorded icon ships, and the page names each one.
for (const icon of brandIcons) {
  const bytes = await readFile(join(root, icon.path)).catch(() => undefined);
  assert(bytes, `Brand icon missing from the build: ${icon.path}`);
  // Prerendered links are relative (./favicon.svg); the reference loop below resolves them.
  assert(html.includes(`/${icon.path}"`), `Brand icon not linked: ${icon.path}`);
}
// Phase 4B: no share image, canonical or og:url until the owner confirms the address and an
// approved image (src/lib/config/site.ts); a placeholder would be worse than none.
// Phase 4E: the address comes only from SITE_URL at build time, so the check takes the same
// value; the share image stays refused until its rights are approved.
const siteUrl = siteUrlFor(process.env.SITE_URL, base);
assert.doesNotMatch(
  html,
  siteUrl
    ? /property="og:image"|name="twitter:image"/
    : /property="og:(?:image|url)"|rel="canonical"|name="twitter:image"/,
  'Pending share address or image published before the owner confirmed it',
);
if (siteUrl) {
  assert(
    html.includes(`rel="canonical" href="${siteUrl}"`),
    'Canonical link missing or not SITE_URL',
  );
  assert(html.includes(`property="og:url" content="${siteUrl}"`), 'og:url missing or not SITE_URL');
}

for (const tag of html.matchAll(/<([a-z]+)\b[^>]*>/gi)) {
  for (const attribute of tag[0].matchAll(/(?:href|src)="([^"]+)"/g))
    await verifyReference(
      attribute[1],
      'index.html',
      tag[1] === 'a' ||
        (siteUrl !== null && attribute[1] === siteUrl && /rel="canonical"/.test(tag[0])),
    );
}
for (const match of html.matchAll(/import\("([^"]+)"\)/g)) await verifyReference(match[1]);
for (const match of html.matchAll(/srcset="([^"]+)"/g)) {
  for (const candidate of (match[1] ?? '').split(','))
    await verifyReference(candidate.trim().split(/\s+/)[0]);
}
assert(referencesChecked > 0, 'No generated application assets were verified.');
console.log(
  `Static output verified: ${files} files, ${referencesChecked} asset references, base ${base || '/'}, only exact approved images/video/fonts and no original/private media.`,
);
