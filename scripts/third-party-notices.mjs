// Phase 4E: write static/THIRD-PARTY-NOTICES.txt from the installed runtime packages whose code
// ships to visitors in the minified bundle (their MIT notices are not kept by the minifier).
// GSAP's own licence notice stays in the bundle (verify:static checks it). node scripts/third-party-notices.mjs
import { readFile, readdir, writeFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const require = createRequire(join(root, 'package.json'));
const kit = dirname(require.resolve('@sveltejs/kit/package.json'));
const svelte = dirname(require.resolve('svelte/package.json'));
// pnpm places a package's own dependencies beside it in the same node_modules folder.
/** @param {string} base @param {string} name */
const from = (base, name) =>
  join(base.slice(0, base.lastIndexOf('node_modules') + 'node_modules'.length), name);
const packages = [svelte, kit, from(kit, 'devalue'), from(svelte, 'clsx'), from(svelte, 'esm-env')];

let text = `Third-party notices for KAI Chocolate — Midnight Caramel\n\nThe page's scripts include code from the packages below, each under the MIT licence.\nGSAP (GreenSock) carries its own notice inside the script; see https://gsap.com/standard-license.\nThe fonts' SIL Open Font License notices are in fonts/.\n`;
for (const dir of packages) {
  const pkg = JSON.parse(await readFile(join(dir, 'package.json'), 'utf8'));
  const licence = (await readdir(dir)).find((name) => /^licen[cs]e(\.md|\.txt)?$/i.test(name));
  if (!licence) throw new Error(`No licence file in ${pkg.name}`);
  const body = (await readFile(join(dir, licence), 'utf8')).replace(/\r\n/g, '\n').trim();
  text += `\n${'-'.repeat(72)}\n${pkg.name} ${pkg.version} (${pkg.license})\n${'-'.repeat(72)}\n\n${body}\n`;
}
await writeFile(join(root, 'static/THIRD-PARTY-NOTICES.txt'), text);
console.log(
  `static/THIRD-PARTY-NOTICES.txt: ${packages.length} packages, ${Buffer.byteLength(text)} bytes`,
);
