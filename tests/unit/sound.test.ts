import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { SOUND_DESIGN } from '../../src/lib/sound/config';

// KAI V2.17: the site plays one named sound design, every design is procedural, and V2.16's
// design stays in the code so it can be restored by changing one line.
describe('sound design', () => {
  it('names a known design', () => {
    expect(['v218', 'v217-a', 'v217-b', 'v217-c', 'v216', 'off']).toContain(SOUND_DESIGN);
  });

  it('keeps V2.16 restorable and requests no audio file', () => {
    const dir = join(process.cwd(), 'src/lib/sound');
    const files = readdirSync(dir);
    expect(files).toEqual(
      expect.arrayContaining(['voices.ts', 'cinema.ts', 'score.ts', 'engine.ts', 'config.ts']),
    );
    for (const file of files) {
      const text = readFileSync(join(dir, file), 'utf8');
      expect(text, file).not.toMatch(/\.(mp3|wav|ogg|m4a|aac|flac)['"`]/i);
      expect(text, file).not.toMatch(/fetch\(|decodeAudioData|new Audio\(/);
    }
  });
});
