import { createHash } from 'node:crypto';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import * as manifest from '../src/lib/media/manifest.ts';

const { mediaManifest } = manifest;
// KAI V2.10: the five supplied campaign photographs are checked the same way.
const supplied = manifest.suppliedPhotographs ?? [];

const auditedIdentities = [
  ['KAI-IMG-01', 'KAI-IMG-01 — Master Product Reference.png'],
  ['KAI-IMG-02', 'KAI-IMG-02 — Packaging Hero.png'],
  ['KAI-IMG-03', 'KAI-IMG-03 — Whole Chocolate.png'],
  ['KAI-IMG-04', 'KAI-IMG-04 — Chocolate Break.png'],
  ['KAI-IMG-05', 'KAI-IMG-05 — Liquid Chocolate Transition.png'],
  ['KAI-FILM-01', 'dreamina-2026-11-12-7449-The geometric dark chocolate bar slowly ....mp4'],
  ['KAI-AUDIO-01', 'Refined Moments.mp3'],
];
assert.deepEqual(
  mediaManifest.map((asset) => [asset.id, asset.original.filename]),
  auditedIdentities,
  'Expected seven audited originals exactly once',
);

let failures = 0;
for (const asset of [...mediaManifest, ...supplied]) {
  const path = fileURLToPath(new URL(`../${asset.original.filename}`, import.meta.url));
  try {
    const bytes = await readFile(path);
    const sha256 = createHash('sha256').update(bytes).digest('hex').toUpperCase();
    if (bytes.length !== asset.original.bytes || sha256 !== asset.original.sha256) {
      throw new Error('Size or SHA-256 differs from the read-only audit.');
    }
    console.log(`UNCHANGED ${asset.original.filename}`);
  } catch (error) {
    failures++;
    console.error(
      `FAIL ${asset.original.filename}: ${error instanceof Error ? error.message : error}`,
    );
  }
}
if (failures) process.exitCode = 1;
else {
  console.log('All 7 original asset sizes and SHA-256 hashes match the audit.');
  if (supplied.length)
    console.log(`All ${supplied.length} supplied V2.10 photograph sizes and SHA-256 hashes match.`);
}
