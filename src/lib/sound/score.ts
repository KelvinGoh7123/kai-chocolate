/*
 * KAI V2.17 — the score: one interface over both sound designs, so the engine's rules (cue
 * restraint, fades, suspension) are the same whichever design plays. V2.16's voices are used
 * exactly as they shipped; V2.17's come from cinema.ts in one of its three directions.
 */
import * as cinema from './cinema';
import type { SoundDesign } from './config';
import * as midnight from './voices';

export type Score = {
  output: GainNode;
  analyser: AnalyserNode;
  // Sound turned on: the bed starts (once) and the opening plays.
  begin(at: number): void;
  // The bed's level, 0 to 1, and its warmth, 0 to 1.
  bed(level: number, at: number, over: number): void;
  warm(amount: number, at: number, over: number): void;
  snap(at: number): void;
  taste(at: number, index: number, open: boolean): { release(at: number): void };
  liquid(at: number): void;
  resolve(at: number): void;
  // Moments only V2.17 scores; V2.16 stays silent there, as it shipped.
  philosophy?(at: number): void;
  geometry?(at: number): void;
};

function v216(ctx: AudioContext): Score {
  const bus = midnight.master(ctx, ctx.destination);
  const snapSound = midnight.snapBuffer(ctx);
  let room: midnight.Room | undefined;
  return {
    output: bus.output,
    analyser: bus.analyser,
    begin(at) {
      if (!room) {
        room = midnight.room(bus, at);
        room.warm(0, at, 0.1);
      }
      room.level(1, at + 0.2, 4.5);
      midnight.welcome(bus, at + 0.15);
    },
    bed: (level, at, over) => room?.level(level, at, over),
    warm: (amount, at, over) => room?.warm(amount, at, over),
    snap: (at) => void midnight.snap(bus, at, snapSound),
    taste(at, index, open) {
      const note = midnight.TASTE_NOTES[index] ?? midnight.TASTE_NOTES[0];
      if (!open)
        return midnight.mallet(bus, at, note / 2, { level: 0.035, decay: 1.6, bright: 0.7 });
      const voice = midnight.mallet(bus, at, note, { level: 0.085 });
      if (index === 2) midnight.crumbs(bus, at + 0.09);
      return voice;
    },
    liquid: (at) => midnight.pour(bus, at),
    resolve: (at) => midnight.resolve(bus, at),
  };
}

function v217(ctx: AudioContext, direction: cinema.Direction): Score {
  const bus = cinema.master(ctx, ctx.destination, direction);
  const kit = cinema.buffers(ctx);
  let bed: cinema.Bed | undefined;
  return {
    output: bus.output,
    analyser: bus.analyser,
    begin(at) {
      if (!bed) {
        bed = cinema.bed(bus, at, kit);
        bed.warm(0, at, 0.1);
      }
      bed.level(1, at + 0.6, 4);
      cinema.opening(bus, at + 0.05, kit);
    },
    bed: (level, at, over) => bed?.level(level, at, over),
    warm: (amount, at, over) => bed?.warm(amount, at, over),
    snap: (at) => cinema.snap(bus, at, kit),
    taste: (at, index, open) => cinema.taste(bus, at, index, open, kit),
    liquid: (at) => cinema.pour(bus, at, kit),
    resolve: (at) => cinema.resolve(bus, at, kit),
    philosophy: (at) => cinema.philosophy(bus, at, kit),
    geometry: (at) => cinema.geometry(bus, at, kit),
  };
}

export function score(ctx: AudioContext, design: Exclude<SoundDesign, 'off'>): Score {
  if (design === 'v216') return v216(ctx);
  if (design === 'v218') return v217(ctx, 'D');
  return v217(ctx, design === 'v217-a' ? 'A' : design === 'v217-b' ? 'B' : 'C');
}
