/*
 * KAI V2.16 — The Sound of Midnight: the live engine.
 *
 * Created only when the visitor turns sound on, inside that click or tap (so every browser,
 * Safari included, lets it start), so a visitor who never does creates and plays nothing. One
 * AudioContext, one master chain, one continuous room; story cues are one-shots with their
 * own cool-downs.
 *
 * Restraint rules, enforced here rather than at each call site:
 *   - scroll cues (snap, liquid, resolve) play only on the way down into a moment, at most once
 *     per cool-down, never within 1.4 s of another scroll cue, and never while the page is being
 *     flung (a jump or a very fast scroll passes moments without sounding them);
 *   - a new Tasting note releases the previous one, so taps never stack;
 *   - hidden tab: the master fades and the context suspends; turning off does the same.
 */
import type { CueDetail } from './cues';
import {
  TASTE_NOTES,
  crumbs,
  mallet,
  master,
  pour,
  resolve,
  room,
  snap,
  snapBuffer,
  welcome,
  type Master,
  type Room,
} from './voices';

const COOLDOWN: Record<string, number> = { snap: 4, liquid: 9, resolve: 12 };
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

export function createEngine(): Engine {
  const Context =
    window.AudioContext ??
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  const ctx = new Context({ latencyHint: 'playback' });
  const bus: Master = master(ctx, ctx.destination);
  const snapSound = snapBuffer(ctx);
  let ambience: Room | undefined;
  let enabled = false;
  let hidden = false;
  const last: Record<string, number> = {};
  let lastScroll = -Infinity;
  let taste: { release(at: number): void } | undefined;
  const samples = new Float32Array(bus.analyser.fftSize);

  // Scroll speed, sampled cheaply from scroll events (passive).
  let speed = 0;
  let lastY = scrollY;
  let lastT = performance.now();
  const track = () => {
    const now = performance.now();
    const distance = Math.abs(scrollY - lastY);
    const dt = now - lastT;
    // A jump (a link, a key, a flick) moves more than a screen and a half at once; otherwise
    // the speed between two scroll events close together.
    speed = distance > innerHeight * 1.5 ? Infinity : dt < 200 ? (distance / dt) * 1000 : 0;
    lastY = scrollY;
    lastT = now;
  };
  const travelling = () => speed > FLING && performance.now() - lastT < 300;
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
      if (!ambience) {
        ambience = room(bus, now);
        ambience.warm(0, now, 0.1);
      }
      ambience.level(1, now + 0.2, 4.5);
      enabled = true;
      fade(1, 0.6);
      welcome(bus, now + 0.15);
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
        const note = TASTE_NOTES[detail.index ?? 0] ?? TASTE_NOTES[0];
        if (detail.open === false) {
          // Back to the whole break: the same note, an octave down, barely there.
          taste = mallet(bus, at, note / 2, { level: 0.035, decay: 1.6, bright: 0.7 });
          return;
        }
        taste = mallet(bus, at, note, { level: 0.085 });
        if (detail.index === 2) crumbs(bus, at + 0.09);
        return;
      }
      // Scroll cues.
      if (travelling()) return;
      if (now - (last[detail.name] ?? -Infinity) < (COOLDOWN[detail.name] ?? 4)) return;
      if (now - lastScroll < SCROLL_GAP) return;
      last[detail.name] = now;
      lastScroll = now;
      if (detail.name === 'snap') snap(bus, at, snapSound);
      else if (detail.name === 'liquid') {
        pour(bus, at);
        ambience?.warm(1, at, 3);
        ambience?.warm(0, at + 6.5, 4);
      } else if (detail.name === 'resolve') {
        // The fifth gives way to the chord, and comes back softly afterwards.
        ambience?.level(0.3, at, 1.5);
        resolve(bus, at);
        ambience?.level(1, at + 8, 5);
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
