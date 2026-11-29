/*
 * KAI V2.16 — The Sound of Midnight: every sound on the site, synthesised in the browser.
 *
 * No recordings, samples or downloads: each voice is built from oscillators and seeded noise
 * on any BaseAudioContext, so the same code plays live and renders offline for review. The
 * palette is one key (D, with A and E: an open, unresolved fifth that resolves to D major only
 * at the end) and one room (a dark, generated reverb), so the cues belong together.
 *
 *   room       the midnight room: a low, slowly breathing open fifth and the hush of air.
 *   snap       the Perfect Break: a dry fracture, the wooden "tock" of a tempered bar and a
 *              few crumbs, over in about 60 ms.
 *   taste      a felted tone per detail of the Tasting Ritual (Depth, Softness, Texture).
 *   pour       Liquid: a slow, resonant swell of filtered air, like chocolate folding over.
 *   resolve    the KAI lockup: the fifth resolves to D major as a burin's whisper and one
 *              struck copper note catch the foil.
 */

export type Bus = {
  ctx: BaseAudioContext;
  // Dry signal, straight to the master.
  dry: AudioNode;
  // Send into the room (reverb).
  wet: AudioNode;
};

// Seeded so the same moment always sounds the same (and renders the same for review).
export function random(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const D2 = 73.42;
const A2 = 110;
const D3 = 146.83;
const E3 = 164.81;
const A3 = 220;
const D4 = 293.66;
const E4 = 329.63;
const FS4 = 369.99;
const A4 = 440;
const D6 = 1174.66;

// The room: a dark, frequency-damped tail (the highs die first, like a wooden, curtained
// room), with a short pre-delay so the dry sound stays crisp.
export function roomImpulse(ctx: BaseAudioContext, seconds = 3.4) {
  const rate = ctx.sampleRate;
  const length = Math.floor(rate * seconds);
  const buffer = ctx.createBuffer(2, length, rate);
  const pre = Math.floor(rate * 0.021);
  for (let channel = 0; channel < 2; channel++) {
    const next = random(91 + channel * 17);
    const data = buffer.getChannelData(channel);
    let low = 0;
    for (let i = pre; i < length; i++) {
      const t = (i - pre) / rate;
      // The damping closes with time: bright early reflections, a warm, dark tail.
      const k = 0.62 * Math.exp(-t * 2.2) + 0.045;
      low += k * (next() * 2 - 1 - low);
      const envelope = Math.exp(-t * 2.05) * Math.min(1, t / 0.006);
      data[i] = low * envelope;
    }
  }
  return buffer;
}

// Pink noise (Paul Kellet's filter), seeded: the air of the room and the body of the pour.
export function pinkNoise(ctx: BaseAudioContext, seconds: number, seed: number) {
  const rate = ctx.sampleRate;
  const length = Math.floor(rate * seconds);
  const buffer = ctx.createBuffer(1, length, rate);
  const data = buffer.getChannelData(0);
  const next = random(seed);
  let b0 = 0,
    b1 = 0,
    b2 = 0,
    b3 = 0,
    b4 = 0,
    b5 = 0,
    b6 = 0;
  for (let i = 0; i < length; i++) {
    const white = next() * 2 - 1;
    b0 = 0.99886 * b0 + white * 0.0555179;
    b1 = 0.99332 * b1 + white * 0.0750759;
    b2 = 0.969 * b2 + white * 0.153852;
    b3 = 0.8665 * b3 + white * 0.3104856;
    b4 = 0.55 * b4 + white * 0.5329522;
    b5 = -0.7616 * b5 - white * 0.016898;
    data[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.11;
    b6 = white * 0.115926;
  }
  // A seamless loop: cross-fade the last 200 ms into the first.
  const fade = Math.floor(rate * 0.2);
  for (let i = 0; i < fade; i++) {
    const g = i / fade;
    data[length - fade + i] = data[length - fade + i]! * (1 - g) + data[i]! * g;
  }
  return buffer;
}

const gainNode = (ctx: BaseAudioContext, value: number) => {
  const node = ctx.createGain();
  node.gain.value = value;
  return node;
};
const filter = (ctx: BaseAudioContext, type: BiquadFilterType, frequency: number, Q = 0.707) => {
  const node = ctx.createBiquadFilter();
  node.type = type;
  node.frequency.value = frequency;
  node.Q.value = Q;
  return node;
};
const send = (node: AudioNode, bus: Bus, dry: number, wet: number) => {
  if (dry > 0) node.connect(gainNode(bus.ctx, dry)).connect(bus.dry);
  if (wet > 0) node.connect(gainNode(bus.ctx, wet)).connect(bus.wet);
};

/* ── The room ───────────────────────────────────────────────────────────────────────────── */

export type Room = {
  // How open the room sounds, 0 (closed, midnight) to 1 (warm, poured).
  warm(amount: number, at: number, over: number): void;
  // 0 to 1: how much of the drone sounds; the resolution swaps the fifth for its chord.
  level(amount: number, at: number, over: number): void;
  stop(at: number): void;
};

export function room(bus: Bus, at: number): Room {
  const { ctx } = bus;
  const sources: AudioScheduledSourceNode[] = [];
  const out = gainNode(ctx, 0);
  const tone = filter(ctx, 'lowpass', 420, 0.5);
  // A whisper of saturation keeps the low fifth round rather than synthetic.
  const shaper = ctx.createWaveShaper();
  const curve = new Float32Array(1024);
  for (let i = 0; i < curve.length; i++) {
    const x = (i / (curve.length - 1)) * 2 - 1;
    curve[i] = Math.tanh(x * 1.6) / Math.tanh(1.6);
  }
  shaper.curve = curve;
  tone.connect(shaper).connect(out);
  send(out, bus, 0.55, 0.8);

  // Each partial breathes on its own slow cycle, so the fifth never sits still and never
  // repeats audibly.
  const partials: [number, number, number][] = [
    [D2, 0.5, 0.041],
    [A2, 0.3, 0.057],
    [D3, 0.13, 0.033],
    [E3, 0.045, 0.071],
    // Small speakers (phones, laptops) barely play the low fifth; its octave carries the room.
    [A3, 0.035, 0.049],
  ];
  for (const [frequency, amount, rate] of partials) {
    const voice = gainNode(ctx, amount * 0.7);
    const breath = ctx.createOscillator();
    breath.frequency.value = rate;
    const depth = gainNode(ctx, amount * 0.3);
    breath.connect(depth).connect(voice.gain);
    for (const [type, detune, share] of [
      ['sine', 0, 0.75],
      ['triangle', 4, 0.25],
    ] as const) {
      const osc = ctx.createOscillator();
      osc.type = type;
      osc.frequency.value = frequency;
      osc.detune.value = detune;
      osc.connect(gainNode(ctx, share)).connect(voice);
      sources.push(osc);
    }
    voice.connect(tone);
    sources.push(breath);
  }

  // The air: pink noise, banded low, barely there.
  const air = ctx.createBufferSource();
  air.buffer = pinkNoise(ctx, 7, 5);
  air.loop = true;
  const airBand = filter(ctx, 'bandpass', 640, 0.55);
  const airGain = gainNode(ctx, 0.05);
  air.connect(airBand).connect(airGain).connect(out);
  sources.push(air);

  for (const source of sources) source.start(at);
  return {
    warm(amount, when, over) {
      const frequency = 420 + amount * 900;
      tone.frequency.cancelScheduledValues(when);
      tone.frequency.setTargetAtTime(frequency, when, over / 3);
      airBand.frequency.cancelScheduledValues(when);
      airBand.frequency.setTargetAtTime(640 + amount * 700, when, over / 3);
    },
    level(amount, when, over) {
      out.gain.cancelScheduledValues(when);
      out.gain.setTargetAtTime(amount * 0.03, when, over / 3);
    },
    stop(when) {
      out.gain.cancelScheduledValues(when);
      out.gain.setTargetAtTime(0, when, 0.25);
      for (const source of sources) source.stop(when + 2);
    },
  };
}

/* ── The Perfect Break ──────────────────────────────────────────────────────────────────── */

// Rendered sample by sample: a fracture is a handful of microsecond events no oscillator
// graph shapes as precisely.
export function snapBuffer(ctx: BaseAudioContext, seed = 3) {
  const rate = ctx.sampleRate;
  const length = Math.floor(rate * 0.16);
  const buffer = ctx.createBuffer(2, length, rate);
  const next = random(seed);
  // The fracture: a main crack and a few smaller failures along the facet, 3-34 ms later.
  const events: { at: number; size: number; decay: number; bright: number }[] = [
    { at: 0, size: 1, decay: 0.0042, bright: 0.85 },
    { at: 0.0016, size: 0.55, decay: 0.0065, bright: 0.6 },
  ];
  for (let i = 0; i < 5; i++)
    events.push({
      at: 0.004 + next() * 0.03,
      size: 0.12 + next() * 0.3,
      decay: 0.0012 + next() * 0.0024,
      bright: 0.55 + next() * 0.4,
    });
  for (let channel = 0; channel < 2; channel++) {
    const data = buffer.getChannelData(channel);
    const noise = random(seed * 7 + channel);
    // Slight time offsets between the ears: a crack has width, not a point.
    const skew = channel ? 0.00018 : 0;
    for (const event of events) {
      const start = Math.floor((event.at + skew) * rate);
      let low = 0;
      for (let i = start; i < length; i++) {
        const t = (i - start) / rate;
        const envelope = Math.min(1, t / 0.00025) * Math.exp(-t / event.decay);
        if (envelope < 1e-4 && t > 0.001) break;
        const white = noise() * 2 - 1;
        // Brighter events keep more of the raw noise; the rest is softened.
        low += (1 - event.bright * 0.9) * (white - low);
        data[i]! += (white * event.bright + low * (1 - event.bright)) * envelope * event.size;
      }
    }
    // The bar itself: a short, damped "tock" (a tempered bar rings briefly, like hard wood),
    // and the faintest weight beneath it.
    for (let i = 0; i < length; i++) {
      const t = i / rate - skew;
      if (t < 0) continue;
      const tock = Math.sin(2 * Math.PI * 1260 * t) * Math.exp(-t / 0.0085) * 0.34;
      const knock = Math.sin(2 * Math.PI * 1890 * t) * Math.exp(-t / 0.005) * 0.12;
      const weight =
        Math.sin(2 * Math.PI * (170 - 60 * Math.min(1, t / 0.04)) * t) *
        Math.exp(-t / 0.022) *
        0.16 *
        Math.min(1, t / 0.0015);
      data[i]! += tock + knock + weight;
    }
  }
  return buffer;
}

export function snap(bus: Bus, at: number, buffer: AudioBuffer) {
  const { ctx } = bus;
  const source = ctx.createBufferSource();
  source.buffer = buffer;
  // Clean the lowest rumble and lift the "crispness" band of a clean snap.
  const low = filter(ctx, 'highpass', 120, 0.6);
  const crisp = filter(ctx, 'peaking', 3400, 0.9);
  crisp.gain.value = 3;
  const air = filter(ctx, 'highshelf', 9000);
  air.gain.value = -6;
  const level = gainNode(ctx, 0.36);
  source.connect(low).connect(crisp).connect(air).connect(level);
  send(level, bus, 1, 0.2);
  source.start(at);
  return source;
}

/* ── The Tasting Ritual ─────────────────────────────────────────────────────────────────── */

// A felted mallet on a warm bar: a soft attack, a round fundamental, a quiet octave and an
// inharmonic glint that dies first.
export function mallet(
  bus: Bus,
  at: number,
  frequency: number,
  { level = 0.1, decay = 2.2, bright = 1, wet = 0.55 } = {},
) {
  const { ctx } = bus;
  const out = gainNode(ctx, 0);
  const tone = filter(ctx, 'lowpass', 1500 * bright, 0.5);
  out.connect(tone);
  send(tone, bus, 0.8, wet);
  out.gain.setValueAtTime(0, at);
  out.gain.linearRampToValueAtTime(level, at + 0.012);
  out.gain.setTargetAtTime(0, at + 0.012, decay / 4.5);
  const partials: [number, number, number][] = [
    [1, 1, 1],
    [2, 0.2, 0.55],
    [3.98, 0.05, 0.22],
  ];
  const sources: OscillatorNode[] = [];
  for (const [ratio, amount, life] of partials) {
    const osc = ctx.createOscillator();
    osc.frequency.value = frequency * ratio;
    const g = gainNode(ctx, 0);
    g.gain.setValueAtTime(amount, at);
    g.gain.setTargetAtTime(0, at, (decay * life) / 4.5);
    osc.connect(g).connect(out);
    osc.start(at);
    osc.stop(at + decay + 0.5);
    sources.push(osc);
  }
  return {
    // A newer selection takes the stage: this one leaves quickly, never cut off with a click.
    release(when: number) {
      out.gain.cancelScheduledValues(when);
      out.gain.setTargetAtTime(0, when, 0.05);
    },
  };
}

// The almonds: three tiny, dry crunches after the Texture note.
export function crumbs(bus: Bus, at: number, seed = 11) {
  const { ctx } = bus;
  const rate = ctx.sampleRate;
  const buffer = ctx.createBuffer(1, Math.floor(rate * 0.12), rate);
  const data = buffer.getChannelData(0);
  const next = random(seed);
  for (const [time, size] of [
    [0, 1],
    [0.031, 0.6],
    [0.068, 0.42],
  ] as const) {
    const start = Math.floor(time * rate);
    for (let i = start; i < data.length; i++) {
      const t = (i - start) / rate;
      const envelope = Math.min(1, t / 0.0004) * Math.exp(-t / 0.0028);
      if (envelope < 1e-4 && t > 0.001) break;
      data[i]! += (next() * 2 - 1) * envelope * size;
    }
  }
  const source = ctx.createBufferSource();
  source.buffer = buffer;
  const band = filter(ctx, 'bandpass', 2600, 0.8);
  const level = gainNode(ctx, 0.16);
  source.connect(band).connect(level);
  send(level, bus, 1, 0.15);
  source.start(at);
}

// Depth, Softness, Texture: the open fifth climbing (D, A, E), one step for each detail.
export const TASTE_NOTES = [D3, A3, E4] as const;

/* ── Liquid ─────────────────────────────────────────────────────────────────────────────── */

export function pour(bus: Bus, at: number, seconds = 6.5) {
  const { ctx } = bus;
  const source = ctx.createBufferSource();
  source.buffer = pinkNoise(ctx, seconds + 0.5, 23);
  // A resonant low-pass that opens and closes like a fold of chocolate turning over.
  // Viscous, not windy: the sweep stays low and a second, fixed low-pass keeps the hiss out.
  const fold = filter(ctx, 'lowpass', 220, 3.6);
  fold.frequency.setValueAtTime(220, at);
  fold.frequency.exponentialRampToValueAtTime(880, at + seconds * 0.42);
  fold.frequency.exponentialRampToValueAtTime(240, at + seconds);
  const velvet = filter(ctx, 'lowpass', 1100, 0.5);
  const body = filter(ctx, 'highpass', 80, 0.6);
  const level = gainNode(ctx, 0);
  level.gain.setValueAtTime(0, at);
  level.gain.linearRampToValueAtTime(0.3, at + seconds * 0.38);
  level.gain.linearRampToValueAtTime(0.0, at + seconds);
  source.connect(body).connect(fold).connect(velvet).connect(level);
  send(level, bus, 0.5, 0.9);
  source.start(at);
  source.stop(at + seconds + 0.2);
}

/* ── The reveal ─────────────────────────────────────────────────────────────────────────── */

export function resolve(bus: Bus, at: number) {
  const { ctx } = bus;
  // The fifth resolves to D major (D3 A3 D4 F#4 A4): a slow bloom, a long, warm release.
  const chord = gainNode(ctx, 0);
  const tone = filter(ctx, 'lowpass', 700, 0.5);
  tone.frequency.setValueAtTime(700, at);
  tone.frequency.linearRampToValueAtTime(1900, at + 2.4);
  tone.frequency.setTargetAtTime(900, at + 3.2, 1.6);
  chord.connect(tone);
  send(tone, bus, 0.6, 0.85);
  chord.gain.setValueAtTime(0, at);
  chord.gain.linearRampToValueAtTime(0.12, at + 1.6);
  chord.gain.setTargetAtTime(0.08, at + 1.6, 1.2);
  chord.gain.setTargetAtTime(0, at + 4.2, 1.7);
  const notes: [number, number][] = [
    [D3, 0.34],
    [A3, 0.24],
    [D4, 0.2],
    [FS4, 0.16],
    [A4, 0.09],
  ];
  for (const [frequency, amount] of notes) {
    for (const [type, detune, share] of [
      ['sine', -3, 0.6],
      ['triangle', 3, 0.4],
    ] as const) {
      const osc = ctx.createOscillator();
      osc.type = type;
      osc.frequency.value = frequency;
      osc.detune.value = detune;
      osc.connect(gainNode(ctx, amount * share)).connect(chord);
      osc.start(at);
      osc.stop(at + 12);
    }
  }

  // The burin: a breath of very high, narrow noise as the engraved lines are read.
  const scribe = ctx.createBufferSource();
  scribe.buffer = pinkNoise(ctx, 1.4, 41);
  const scribeBand = filter(ctx, 'bandpass', 6800, 2.2);
  scribeBand.frequency.setValueAtTime(5600, at + 0.25);
  scribeBand.frequency.linearRampToValueAtTime(7800, at + 1.45);
  const scribeLevel = gainNode(ctx, 0);
  scribeLevel.gain.setValueAtTime(0, at + 0.25);
  scribeLevel.gain.linearRampToValueAtTime(0.05, at + 0.85);
  scribeLevel.gain.linearRampToValueAtTime(0, at + 1.55);
  scribe.connect(scribeBand).connect(scribeLevel);
  send(scribeLevel, bus, 0.5, 0.6);
  scribe.start(at + 0.25);

  // The foil fills: one struck copper note, D6, with the inharmonic partials of a small
  // metal bar (1, 2.76, 5.40, 8.93), each dying faster than the last.
  copper(bus, at + 1.35, D6, 0.045);
}

export function copper(bus: Bus, at: number, frequency: number, level: number) {
  const { ctx } = bus;
  const out = gainNode(ctx, level);
  send(out, bus, 0.55, 0.9);
  const partials: [number, number, number][] = [
    [1, 1, 3.6],
    [2.76, 0.42, 1.9],
    [5.4, 0.2, 0.95],
    [8.93, 0.09, 0.45],
  ];
  for (const [ratio, amount, life] of partials) {
    const osc = ctx.createOscillator();
    osc.frequency.value = frequency * ratio;
    const g = gainNode(ctx, 0);
    g.gain.setValueAtTime(0, at);
    g.gain.linearRampToValueAtTime(amount, at + 0.004);
    g.gain.setTargetAtTime(0, at + 0.004, life / 4.5);
    osc.connect(g).connect(out);
    osc.start(at);
    osc.stop(at + life + 0.5);
  }
}

// When the visitor turns sound on: one low, soft confirmation in the room's key.
export function welcome(bus: Bus, at: number) {
  mallet(bus, at, D4, { level: 0.045, decay: 3.2, bright: 0.8, wet: 0.8 });
}

/* ── The master ─────────────────────────────────────────────────────────────────────────── */

export type Master = Bus & { output: GainNode; analyser: AnalyserNode };

export function master(ctx: BaseAudioContext, destination: AudioNode): Master {
  const output = gainNode(ctx, 0);
  const glue = ctx.createDynamicsCompressor();
  glue.threshold.value = -20;
  glue.knee.value = 12;
  glue.ratio.value = 2.5;
  glue.attack.value = 0.004;
  glue.release.value = 0.22;
  // Nothing below the audible floor (it only wastes small speakers' travel).
  const floor = filter(ctx, 'highpass', 32, 0.7);
  const dry = gainNode(ctx, 1);
  const wet = ctx.createConvolver();
  wet.buffer = roomImpulse(ctx);
  const wetLevel = gainNode(ctx, 0.42);
  dry.connect(floor);
  wet.connect(wetLevel).connect(floor);
  floor.connect(glue).connect(output).connect(destination);
  const analyser = ctx.createAnalyser();
  analyser.fftSize = 512;
  output.connect(analyser);
  return { ctx, dry, wet, output, analyser };
}
