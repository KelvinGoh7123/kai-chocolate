/*
 * KAI V2.16 — The Sound of Midnight: the live engine. V2.17: it plays whichever design
 * config.ts names (V2.17's cinematic score by default, or V2.16's exactly as it shipped)
 * through score.ts, under the same rules.
 *
 * Created only when the visitor turns sound on, inside that click or tap (so every browser,
 * Safari included, lets it start), so a visitor who never does creates and plays nothing. One
 * AudioContext, one master chain, one continuous room; story cues are one-shots with their
 * own cool-downs.
 *
 * Restraint rules, enforced here rather than at each call site:
 *   - scroll cues (philosophy, geometry, snap, liquid, engrave, resolve) play only on the way down into a moment, at most once
 *     per cool-down, never within 1.4 s of another scroll cue, and never while the page is being
 *     flung (a jump or a very fast scroll passes moments without sounding them);
 *   - a new Tasting note releases the previous one, so taps never stack;
 *   - hidden tab: the master fades and the context suspends; turning off does the same.
 */
import type { CueDetail } from './cues';
import type { SoundDesign } from './config';
import { score as compose } from './score';

const COOLDOWN: Record<string, number> = {
  philosophy: 20,
  geometry: 12,
  snap: 4,
  liquid: 9,
  engrave: 12,
  resolve: 12,
};
const SCROLL_GAP = 1.4;
// Faster than this (px/s) the reader is travelling, not reading: moments pass in silence.
const FLING = 5200;

export type Engine = {
  on(): Promise<void>;
  off(): Promise<void>;
  cue(detail: CueDetail): void;
  // 0..1, the current output level, for the control's meter.
  level(): number;
  close(): void;
};

export function createEngine(design: Exclude<SoundDesign, 'off'>): Engine {
  const Context =
    window.AudioContext ??
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  const ctx = new Context({ latencyHint: 'playback' });
  const bus = compose(ctx, design);
  let enabled = false;
  let hidden = false;
  const last: Record<string, number> = {};
  let lastScroll = -Infinity;
  let taste: { release(at: number): void } | undefined;
  const samples = new Float32Array(bus.analyser.fftSize);

  // Scroll speed, sampled cheaply from scroll events (passive) and again whenever a scroll cue
  // asks, because the motion runtime can cross a moment before the browser has dispatched the
  // scroll event that moved the page there (Phase 4A: a footer link to the reveal sounded the
  // snap it passed).
  let speed = 0;
  let lastY = scrollY;
  let lastT = performance.now();
  // When the page last jumped (a link, a key, a flick moving more than a screen and a half at
  // once). Kept apart from the speed, so the small scroll events that follow a jump (the page
  // settling at its end) cannot cut the jump's silence short.
  let jumpedAt = -Infinity;
  const track = () => {
    const now = performance.now();
    const distance = Math.abs(scrollY - lastY);
    if (!distance && now - lastT < 200) return;
    const dt = now - lastT;
    if (distance > innerHeight * 1.5) jumpedAt = now;
    speed = dt < 200 && dt > 0 ? (distance / dt) * 1000 : 0;
    lastY = scrollY;
    lastT = now;
  };
  // V2.17: after a jump the scrubbed timelines keep easing for up to a second and can cross a
  // moment late, so a jump keeps the moments it passed silent for 1.5 s, not 0.3 s.
  const travelling = () => {
    track();
    const now = performance.now();
    return now - jumpedAt < 1500 || (speed > FLING && now - lastT < 300);
  };
  addEventListener('scroll', track, { passive: true });

  const fade = (to: number, over: number) => {
    const now = ctx.currentTime;
    bus.output.gain.cancelScheduledValues(now);
    bus.output.gain.setValueAtTime(bus.output.gain.value, now);
    bus.output.gain.setTargetAtTime(to, now, over / 3);
  };

  const visibility = async () => {
    hidden = document.visibilityState === 'hidden';
    if (!enabled) return;
    if (hidden) {
      fade(0, 0.3);
      setTimeout(() => {
        if (hidden && ctx.state === 'running') void ctx.suspend();
      }, 450);
    } else {
      await ctx.resume();
      fade(1, 1.2);
    }
  };
  document.addEventListener('visibilitychange', visibility);

  return {
    async on() {
      await ctx.resume();
      const now = ctx.currentTime;
      enabled = true;
      fade(1, 0.6);
      bus.begin(now);
    },
    async off() {
      enabled = false;
      taste?.release(ctx.currentTime);
      fade(0, 0.5);
      await new Promise((r) => setTimeout(r, 600));
      if (!enabled && ctx.state === 'running') await ctx.suspend();
    },
    cue(detail) {
      if (!enabled || hidden || ctx.state !== 'running') return;
      const now = ctx.currentTime;
      const at = now + 0.01;
      if (detail.name === 'taste') {
        taste?.release(now);
        taste = undefined;
        // Back to the whole break (open false): a quieter answer in the room's key.
        taste = bus.taste(at, detail.index ?? 0, detail.open !== false);
        return;
      }
      // Scroll cues.
      if (travelling()) return;
      if (now - (last[detail.name] ?? -Infinity) < (COOLDOWN[detail.name] ?? 4)) return;
      if (now - lastScroll < SCROLL_GAP) return;
      last[detail.name] = now;
      lastScroll = now;
      if (detail.name === 'snap') bus.snap(at);
      else if (detail.name === 'philosophy') bus.philosophy?.(at);
      else if (detail.name === 'geometry') bus.geometry?.(at);
      // V2.19: the engraver's plate is cut with the same burin that surveyed the bar.
      else if (detail.name === 'engrave') bus.geometry?.(at);
      else if (detail.name === 'liquid') {
        bus.liquid(at);
        bus.warm(1, at, 3);
        bus.warm(0, at + 6.5, 4);
      } else if (detail.name === 'resolve') {
        // The bed gives way to the resolution, and comes back softly afterwards.
        bus.bed(0.3, at, 1.5);
        bus.resolve(at);
        bus.bed(1, at + 8, 5);
      }
    },
    level() {
      if (!enabled) return 0;
      bus.analyser.getFloatTimeDomainData(samples);
      let sum = 0;
      for (const v of samples) sum += v * v;
      const rms = Math.sqrt(sum / samples.length);
      // -50 dBFS .. -14 dBFS mapped to 0..1.
      const db = 20 * Math.log10(rms + 1e-9);
      return Math.max(0, Math.min(1, (db + 50) / 36));
    },
    close() {
      enabled = false;
      removeEventListener('scroll', track);
      document.removeEventListener('visibilitychange', visibility);
      void ctx.close();
    },
  };
}
