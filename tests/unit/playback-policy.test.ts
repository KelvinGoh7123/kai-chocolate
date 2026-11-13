import { describe, expect, it } from 'vitest';
import { shouldPlay, type PlaybackPolicy } from '../../src/lib/media/playback-policy';
const ready: PlaybackPolicy = {
  reducedMotion: false,
  visible: true,
  inView: true,
  userPaused: false,
  ended: false,
  failed: false,
};
describe('cinematic playback intent', () => {
  it('allows the initial visible muted autoplay attempt', () =>
    expect(shouldPlay(ready)).toBe(true));
  for (const reason of ['reducedMotion', 'userPaused', 'ended', 'failed'] as const)
    it(`does not play when ${reason}`, () =>
      expect(shouldPlay({ ...ready, [reason]: true })).toBe(false));
  it('suspends out of view and resumes only when visible', () => {
    expect(shouldPlay({ ...ready, visible: false })).toBe(false);
    expect(shouldPlay({ ...ready, inView: false })).toBe(false);
    expect(shouldPlay(ready)).toBe(true);
  });
  it('preserves explicit pause across visibility transitions', () => {
    const paused = { ...ready, userPaused: true };
    expect(shouldPlay({ ...paused, visible: false })).toBe(false);
    expect(shouldPlay({ ...paused, visible: true })).toBe(false);
  });
});
