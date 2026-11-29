/*
 * KAI V2.17 — Cinematic Sound Mastering: every sound on the site, synthesised in the browser.
 *
 * V2.16's palette (voices.ts) lived almost entirely below 250 Hz: a low drone and felted sine
 * mallets that small speakers barely reproduce, under a dark room and no limiter. This palette
 * moves the music into the midrange where laptops and phones play it (an ensemble of detuned,
 * filtered voices, like a string section heard down a hall), gives the materials their own
 * sounds (a crisp, high snap of tempered chocolate, almond crunch, a burin on copper), and runs
 * everything through a mastering chain: tone shaping, gentle glue compression, make-up gain and
 * a peak limiter. Still no recordings, samples or downloads: oscillators, seeded noise and
 * filters on any BaseAudioContext, so it plays live and renders offline for review.
 *
 * Three directions share the code and differ in balance:
 *   A  Cinematic Atmosphere: the ensemble leads, a large, bright hall.
 *   B  Organic Material and Sensory Texture: the materials lead, a small, close room; the
 *      music is reduced to breath tones (pitched air) and the copper bell.
 *   C  Hybrid Luxury Soundscape: a lighter ensemble under the material sounds, a medium hall.
 *   D  (V2.18) C's score and balance played on organic instruments: a bowed section with body
 *      resonances and players' vibrato instead of detuned sawtooth voices, a modal copper bell
 *      whose partials beat as a struck bell's do, and a plucked string (Karplus-Strong).
 *
 * One key throughout (D, open fifths and the added ninth; D major only at the resolution).
 */

export type Direction = 'A' | 'B' | 'C' | 'D';

export type Bus = {
  ctx: BaseAudioContext;
  dry: AudioNode;
  wet: AudioNode;
  direction: Direction;
};

export type Master = Bus & { output: GainNode; analyser: AnalyserNode };

type Mix = {
  // Share of the ensemble (music) and of the material sounds.
  music: number;
  material: number;
  // Breath tones: pitched air, the organic stand-in for the ensemble.
  breath: number;
  // Return of the hall, and its size in seconds.
  hall: number;
  seconds: number;
  // Send of the cues into the hall.
  send: number;
};

const MIX: Record<Direction, Mix> = {
  A: { music: 1, material: 0.55, breath: 0.25, hall: 0.62, seconds: 4.8, send: 0.75 },
  B: { music: 0.12, material: 1, breath: 1, hall: 0.34, seconds: 2.2, send: 0.4 },
  C: { music: 0.72, material: 0.88, breath: 0.55, hall: 0.48, seconds: 3.6, send: 0.6 },
  D: { music: 0.72, material: 0.88, breath: 0.6, hall: 0.46, seconds: 3.4, send: 0.6 },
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
const D3 = 146.83;
const G3 = 196;
const A3 = 220;
const D4 = 293.66;
const E4 = 329.63;
const FS4 = 369.99;
const A4 = 440;
const D5 = 587.33;
const E5 = 659.26;
const A5 = 880;
const E6 = 1318.51;
const A6 = 1760;

const gainNode = (ctx: BaseAudioContext, value: number) => {
  const node = ctx.createGain();
  node.gain.value = value;
  return node;
};
const filter = (
  ctx: BaseAudioContext,
  type: BiquadFilterType,
  frequency: number,
  Q = 0.707,
  gain = 0,
) => {
  const node = ctx.createBiquadFilter();
  node.type = type;
  node.frequency.value = frequency;
  node.Q.value = Q;
  node.gain.value = gain;
  return node;
};
const panner = (ctx: BaseAudioContext, pan: number) => {
  const node = ctx.createStereoPanner();
  node.pan.value = pan;
  return node;
};
const send = (node: AudioNode, bus: Bus, dry: number, wet: number) => {
  if (dry > 0) node.connect(gainNode(bus.ctx, dry)).connect(bus.dry);
  if (wet > 0) node.connect(gainNode(bus.ctx, wet)).connect(bus.wet);
};
// An envelope that never clicks: from silence to a level and back, on exponential targets.
const swell = (
  param: AudioParam,
  at: number,
  peak: number,
  attack: number,
  hold: number,
  release: number,
) => {
  param.setValueAtTime(0, at);
  param.setTargetAtTime(peak, at, attack / 3);
  param.setTargetAtTime(0, at + attack + hold, release / 4);
};

/* ── Buffers ────────────────────────────────────────────────────────────────────────────── */

// White or pink noise, seeded, with a seamless loop.
export function noise(ctx: BaseAudioContext, seconds: number, seed: number, pink = true) {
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
    if (!pink) {
      data[i] = white * 0.5;
      continue;
    }
    b0 = 0.99886 * b0 + white * 0.0555179;
    b1 = 0.99332 * b1 + white * 0.0750759;
    b2 = 0.969 * b2 + white * 0.153852;
    b3 = 0.8665 * b3 + white * 0.3104856;
    b4 = 0.55 * b4 + white * 0.5329522;
    b5 = -0.7616 * b5 - white * 0.016898;
    data[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.11;
    b6 = white * 0.115926;
  }
  const fade = Math.floor(rate * 0.2);
  for (let i = 0; i < fade; i++) {
    const g = i / fade;
    data[length - fade + i] = data[length - fade + i]! * (1 - g) + data[i]! * g;
  }
  return buffer;
}

// The hall: early reflections, a short pre-delay and a three-band tail in which the highs die
// first but still exist (V2.16's room kept almost nothing above 1 kHz, so every cue was dull).
export function hallImpulse(ctx: BaseAudioContext, seconds: number) {
  const rate = ctx.sampleRate;
  const length = Math.floor(rate * seconds);
  const buffer = ctx.createBuffer(2, length, rate);
  const pre = Math.floor(rate * 0.024);
  // Decay times (to -60 dB) of the low, mid and high bands, as shares of the hall's size.
  const t60 = [seconds * 0.78, seconds * 0.62, seconds * 0.34];
  for (let channel = 0; channel < 2; channel++) {
    const next = random(301 + channel * 29);
    const data = buffer.getChannelData(channel);
    let low = 0;
    let lowMid = 0;
    for (let i = pre; i < length; i++) {
      const t = (i - pre) / rate;
      const white = next() * 2 - 1;
      // Split by two one-pole filters (about 450 Hz and 4 kHz).
      low += 0.058 * (white - low);
      lowMid += 0.41 * (white - lowMid);
      const bands = [low, lowMid - low, white - lowMid];
      let sample = 0;
      for (let b = 0; b < 3; b++) sample += bands[b]! * Math.exp((-6.91 * t) / t60[b]!);
      data[i] = sample * Math.min(1, t / 0.008);
    }
    // A few early reflections, different in each ear.
    const taps = random(77 + channel);
    for (let k = 0; k < 7; k++) {
      const at = pre + Math.floor((0.004 + taps() * 0.07) * rate);
      if (at < length) data[at]! += (taps() > 0.5 ? 1 : -1) * (0.5 - k * 0.05);
    }
  }
  // Unit energy, so the hall's size never changes its level.
  let energy = 0;
  for (let c = 0; c < 2; c++) for (const v of buffer.getChannelData(c)) energy += v * v;
  const scale = 1 / Math.sqrt(energy / 2);
  for (let c = 0; c < 2; c++) {
    const data = buffer.getChannelData(c);
    for (let i = 0; i < data.length; i++) data[i]! *= scale;
  }
  return buffer;
}

// The Perfect Break. A tempered bar snaps high and short: a sharp double fracture that rings
// the bar's small, stiff plates for a few milliseconds (modes from 2 to 10 kHz, which is where
// a "crisp" snap lives), then a few crumbs. No low wooden "tock" (V2.16's 1.26 kHz knock and
// its 170 Hz weight read as wood), only a faint body for weight.
export function snapBuffer(ctx: BaseAudioContext, seed = 7) {
  const rate = ctx.sampleRate;
  const length = Math.floor(rate * 0.3);
  const buffer = ctx.createBuffer(2, length, rate);
  const modes: [number, number, number][] = [
    [2280, 0.009, 0.42],
    [3390, 0.0072, 0.58],
    [4650, 0.0056, 0.5],
    [5920, 0.0042, 0.38],
    [7640, 0.003, 0.24],
    [9800, 0.0021, 0.12],
  ];
  const fractures: [number, number][] = [
    [0, 1],
    [0.0034, 0.55],
    [0.0079, 0.28],
  ];
  for (let channel = 0; channel < 2; channel++) {
    const data = buffer.getChannelData(channel);
    const next = random(seed * 13 + channel);
    // A crack has width: the ears hear it a fraction of a millisecond apart.
    const skew = channel ? 0.00014 : 0;
    for (const [time, size] of fractures) {
      const start = Math.floor((time + skew) * rate);
      let last = 0;
      for (let i = start; i < length; i++) {
        const t = (i - start) / rate;
        if (t > 0.03) break;
        const white = next() * 2 - 1;
        // Differentiated noise: the fracture itself is all edge, no rumble.
        const edge = white - 0.7 * last;
        last = white;
        data[i]! += edge * Math.min(1, t / 0.00008) * Math.exp(-t / 0.0015) * size * 0.9;
      }
      for (const [frequency, decay, amount] of modes) {
        const phase = next() * Math.PI * 2;
        const f = frequency * (0.97 + next() * 0.06);
        for (let i = start; i < length; i++) {
          const t = (i - start) / rate;
          const envelope = Math.exp(-t / decay);
          if (envelope < 1e-4) break;
          data[i]! +=
            Math.sin(2 * Math.PI * f * t + phase) *
            envelope *
            Math.min(1, t / 0.0001) *
            amount *
            size *
            0.55;
        }
      }
    }
    // Crumbs: small, dry ticks spreading out over 120 ms, each its own size in each ear.
    const crumbs = random(seed * 31);
    const spread = random(seed * 57 + channel);
    for (let k = 0; k < 8; k++) {
      const time = 0.011 + Math.pow(crumbs(), 1.6) * 0.11 + skew;
      const size = (0.26 - k * 0.025) * (0.6 + spread() * 0.8);
      const ring = 3200 + crumbs() * 4200;
      const start = Math.floor(time * rate);
      let last = 0;
      for (let i = start; i < length; i++) {
        const t = (i - start) / rate;
        if (t > 0.008) break;
        const white = next() * 2 - 1;
        const edge = white - 0.8 * last;
        last = white;
        data[i]! +=
          (edge * Math.exp(-t / 0.0005) +
            Math.sin(2 * Math.PI * ring * t) * Math.exp(-t / 0.0014)) *
          size *
          0.5;
      }
    }
    // A faint body, low-mid, gone in 15 ms: weight without a knock.
    for (let i = 0; i < length; i++) {
      const t = i / rate - skew;
      if (t < 0 || t > 0.04) continue;
      data[i]! +=
        Math.sin(2 * Math.PI * 420 * t) * Math.exp(-t / 0.005) * Math.min(1, t / 0.0006) * 0.1;
    }
  }
  let peak = 0;
  for (let c = 0; c < 2; c++)
    for (const v of buffer.getChannelData(c)) peak = Math.max(peak, Math.abs(v));
  for (let c = 0; c < 2; c++) {
    const data = buffer.getChannelData(c);
    for (let i = 0; i < data.length; i++) data[i]! *= 0.9 / peak;
  }
  return buffer;
}

// Grains: a sparse run of tiny clicks with a density envelope. Almond crunch when they are
// low and dense; a burin on copper when they are high and fine; foil when they are scattered.
export function grainBuffer(
  ctx: BaseAudioContext,
  seconds: number,
  seed: number,
  { rate: perSecond = 60, decay = 0.0009, shape = (t: number) => Math.sin(Math.PI * t) } = {},
) {
  const sr = ctx.sampleRate;
  const length = Math.floor(sr * seconds);
  const buffer = ctx.createBuffer(2, length, sr);
  for (let channel = 0; channel < 2; channel++) {
    const data = buffer.getChannelData(channel);
    const next = random(seed * 19 + channel);
    let time = next() * 0.01;
    while (time < seconds) {
      const u = time / seconds;
      const size = shape(u) * (0.35 + next() * 0.65);
      const start = Math.floor(time * sr);
      let last = 0;
      for (let i = start; i < length; i++) {
        const t = (i - start) / sr;
        if (t > decay * 8) break;
        const white = next() * 2 - 1;
        data[i]! += (white - 0.75 * last) * Math.exp(-t / decay) * size;
        last = white;
      }
      // Poisson spacing, denser where the shape is high.
      time += (-Math.log(1 - next() * 0.999) / perSecond) * (1.4 - shape(u) * 0.8);
    }
  }
  return buffer;
}

type Buffers = {
  snap: AudioBuffer;
  air: AudioBuffer;
  crunch: AudioBuffer;
  burin: AudioBuffer;
  foil: AudioBuffer;
  flow: AudioBuffer;
};

// Built once per context (when sound is turned on, or for an offline render).
export function buffers(ctx: BaseAudioContext): Buffers {
  return {
    snap: snapBuffer(ctx),
    air: noise(ctx, 6, 5),
    crunch: grainBuffer(ctx, 0.5, 11, {
      rate: 70,
      decay: 0.0011,
      shape: (t) => Math.exp(-t * 3.2) * Math.min(1, t * 30),
    }),
    burin: grainBuffer(ctx, 1.8, 41, { rate: 220, decay: 0.00035 }),
    foil: grainBuffer(ctx, 1.1, 53, {
      rate: 90,
      decay: 0.0006,
      shape: (t) => Math.pow(Math.sin(Math.PI * t), 0.6),
    }),
    flow: noise(ctx, 8, 23),
  };
}

/* ── Instruments ────────────────────────────────────────────────────────────────────────── */

type Voice = {
  out: GainNode;
  tone: BiquadFilterNode;
  stop(when: number, release?: number): void;
};

// The ensemble: five detuned sawtooth voices per note spread across the stereo field, through
// a moving low-pass, like a muted string section down a hall. Its harmonics carry the music
// into the 300 Hz to 3 kHz range that laptops and phones reproduce.
function ensemble(
  bus: Bus,
  notes: readonly number[],
  at: number,
  { cutoff = 1600, motion = 0.16, soft = 0.3 } = {},
): Voice {
  if (bus.direction === 'D') return bowed(bus, notes, at, { cutoff, motion });
  const { ctx } = bus;
  const out = gainNode(ctx, 0);
  const tone = filter(ctx, 'lowpass', cutoff, 0.55);
  const clean = filter(ctx, 'highpass', 110, 0.5);
  tone.connect(clean).connect(out);
  const sources: AudioScheduledSourceNode[] = [];
  const breath = ctx.createOscillator();
  breath.frequency.value = 0.07;
  breath.connect(gainNode(ctx, cutoff * motion)).connect(tone.frequency);
  sources.push(breath);
  const detunes = [-13, -6, 0, 6, 12];
  const pans = [-0.7, -0.3, 0, 0.35, 0.7];
  const scale = 1 / Math.sqrt(notes.length * detunes.length);
  notes.forEach((frequency, n) => {
    detunes.forEach((detune, v) => {
      const osc = ctx.createOscillator();
      osc.type = v === 2 ? 'triangle' : 'sawtooth';
      osc.frequency.value = frequency;
      osc.detune.value = detune + (n % 2 ? 2 : -2);
      osc
        .connect(gainNode(ctx, scale * (v === 2 ? 1 + soft : 1 - soft * 0.5) * 0.5))
        .connect(panner(ctx, pans[v]!))
        .connect(tone);
      sources.push(osc);
    });
  });
  for (const source of sources) source.start(at);
  return {
    out,
    tone,
    stop(when, release = 1.5) {
      out.gain.cancelScheduledValues(when);
      out.gain.setTargetAtTime(0, when, release / 4);
      for (const source of sources) source.stop(when + release * 1.6);
    },
  };
}

// A breath tone: pink noise through narrow band-passes on a note's harmonics. Pitched air, like
// a bowed or blown body: organic where the ensemble is orchestral.
function breathTone(
  bus: Bus,
  frequency: number,
  at: number,
  buffer: AudioBuffer,
  { harmonics = 4, Q = 38, tilt = 0.6 } = {},
): Voice {
  const { ctx } = bus;
  const source = ctx.createBufferSource();
  source.buffer = buffer;
  source.loop = true;
  source.loopStart = (frequency % 1.7) + 0.5;
  const out = gainNode(ctx, 0);
  const tone = filter(ctx, 'lowpass', 4000, 0.5);
  for (let h = 1; h <= harmonics; h++) {
    const band = filter(ctx, 'bandpass', frequency * h, Q);
    // Narrow bands pass little energy: make up for it, less for the upper harmonics.
    source
      .connect(band)
      .connect(gainNode(ctx, (Q / 6) * Math.pow(tilt, h - 1)))
      .connect(tone);
  }
  tone.connect(out);
  source.start(at, (frequency * 0.013) % 5);
  return {
    out,
    tone,
    stop(when, release = 1.5) {
      out.gain.cancelScheduledValues(when);
      out.gain.setTargetAtTime(0, when, release / 4);
      source.stop(when + release * 1.6);
    },
  };
}

// Copper: a small struck bell, tuned (its partials are harmonic but for a slightly stretched
// fifth), so it rings as a note rather than a clang.
function bell(bus: Bus, at: number, frequency: number, level: number, wet = 1) {
  if (bus.direction === 'D') return modalBell(bus, at, frequency, level, wet);
  const { ctx } = bus;
  const out = gainNode(ctx, level);
  const tone = filter(ctx, 'lowpass', 9000, 0.5);
  out.connect(tone);
  send(tone, bus, 0.7, wet * MIX[bus.direction].send * 1.3);
  const partials: [number, number, number][] = [
    [0.5, 0.18, 4.5],
    [1, 1, 3.8],
    [2, 0.4, 2.4],
    [3.01, 0.22, 1.4],
    [4.16, 0.12, 0.8],
    [5.43, 0.07, 0.45],
  ];
  for (const [ratio, amount, life] of partials) {
    const osc = ctx.createOscillator();
    osc.frequency.value = frequency * ratio;
    const g = gainNode(ctx, 0);
    g.gain.setValueAtTime(0, at);
    g.gain.linearRampToValueAtTime(amount, at + 0.003);
    g.gain.setTargetAtTime(0, at + 0.003, life / 4.5);
    osc.connect(g).connect(out);
    osc.start(at);
    osc.stop(at + life + 0.6);
  }
}

// A soft plucked note (a harp heard close): a round attack and harmonics that fade first.
function pluck(bus: Bus, at: number, frequency: number, level: number) {
  if (bus.direction === 'D') return plucked(bus, at, frequency, level);
  const { ctx } = bus;
  const out = gainNode(ctx, 0);
  out.gain.setValueAtTime(0, at);
  out.gain.linearRampToValueAtTime(level, at + 0.006);
  out.gain.setTargetAtTime(0, at + 0.006, 0.42);
  const tone = filter(ctx, 'lowpass', frequency * 6, 0.5);
  tone.frequency.setValueAtTime(frequency * 6, at);
  tone.frequency.setTargetAtTime(frequency * 1.8, at, 0.25);
  out.connect(tone);
  send(tone, bus, 0.75, MIX[bus.direction].send);
  for (const [ratio, amount] of [
    [1, 1],
    [2, 0.35],
    [3, 0.12],
  ] as const) {
    const osc = ctx.createOscillator();
    osc.type = ratio === 1 ? 'triangle' : 'sine';
    osc.frequency.value = frequency * ratio;
    osc.connect(gainNode(ctx, amount)).connect(out);
    osc.start(at);
    osc.stop(at + 2.4);
  }
}

/* ── V2.18 organic instruments (direction D) ───────────────────────────────────────────── */

// What made the ensemble sound electronic was not its pitch or level but its construction:
// five sawtooth copies of one note, detuned by fixed amounts, through one filter. Every
// harmonic had the same static weight, and the voices beat against each other at a constant
// rate (the "supersaw"). A real section differs in three ways that are cheap to model:
//   - a bowed string's spectrum is shaped by its bow position (a notch near every seventh
//     harmonic) and then by the instrument's body, whose resonances are narrow and irregular;
//   - each player's vibrato moves those harmonics across the body resonances, so every
//     harmonic swells and fades on its own (this is most of what makes a string sound alive);
//   - the vibrato starts late, varies by player, and the pitch drifts a few cents; the bow adds
//     a little rosin noise.

const cache = new WeakMap<BaseAudioContext, Map<string, PeriodicWave | AudioBuffer>>();
function cached<T extends PeriodicWave | AudioBuffer>(
  ctx: BaseAudioContext,
  key: string,
  make: () => T,
): T {
  let store = cache.get(ctx);
  if (!store) cache.set(ctx, (store = new Map()));
  let value = store.get(key) as T | undefined;
  if (!value) store.set(key, (value = make()));
  return value;
}

// A bowed string (Helmholtz motion, bowed about a seventh of the way from the bridge).
function bowedWave(ctx: BaseAudioContext) {
  return cached(ctx, 'bowed', () => {
    const count = 48;
    const real = new Float32Array(count + 1);
    const imag = new Float32Array(count + 1);
    const next = random(911);
    for (let h = 1; h <= count; h++) {
      const amount =
        ((0.3 + 0.7 * Math.abs(Math.sin((h * Math.PI) / 7.3))) / h) * Math.exp(-h / 30);
      const phase = next() * Math.PI * 2;
      real[h] = amount * Math.cos(phase);
      imag[h] = amount * Math.sin(phase);
    }
    return ctx.createPeriodicWave(real, imag);
  });
}

// The body: a few narrow, irregular resonances and dips (the air and wood modes of a cello or
// viola, the bridge's presence near 2.5 kHz). Vibrato sweeps each harmonic across them.
function body(ctx: BaseAudioContext, input: AudioNode) {
  const modes: [number, number, number][] = [
    [282, 4, 4],
    [455, 5, -3],
    [610, 6, 3],
    [1030, 5, 3.5],
    [1520, 4, -4],
    [2450, 1.6, 4],
    [3350, 3, -3],
  ];
  let node: AudioNode = input;
  for (const [frequency, Q, gain] of modes)
    node = node.connect(filter(ctx, 'peaking', frequency, Q, gain));
  return node;
}

// A section of three players per note in place of the ensemble. Same interface, so every cue
// keeps its score, swells and filter moves; only the instrument changes.
function bowed(
  bus: Bus,
  notes: readonly number[],
  at: number,
  { cutoff = 1600, motion = 0.16 } = {},
): Voice {
  const { ctx } = bus;
  const out = gainNode(ctx, 0);
  const input = gainNode(ctx, 1);
  const tone = filter(ctx, 'lowpass', cutoff * 1.15, 0.5);
  const clean = filter(ctx, 'highpass', 110, 0.5);
  body(ctx, input).connect(tone).connect(clean).connect(out);
  const sources: AudioScheduledSourceNode[] = [];
  const breath = ctx.createOscillator();
  breath.frequency.value = 0.07;
  breath.connect(gainNode(ctx, cutoff * motion)).connect(tone.frequency);
  sources.push(breath);
  // The whole section drifts a little together (an ensemble breathes as one).
  const drift = ctx.createOscillator();
  drift.frequency.value = 0.17;
  sources.push(drift);
  const wave = bowedWave(ctx);
  const next = random(Math.round(notes[0]! * 7 + notes.length * 131 + at * 10));
  const scale = 0.38 / Math.sqrt(notes.length * 3);
  notes.forEach((frequency, n) => {
    for (let p = 0; p < 3; p++) {
      const osc = ctx.createOscillator();
      osc.setPeriodicWave(wave);
      osc.frequency.value = frequency;
      osc.detune.value = [-5, 0, 6][p]! + (next() - 0.5) * 6;
      // Vibrato: each player's own rate and width, starting after the note is established.
      const vibrato = ctx.createOscillator();
      vibrato.frequency.value = 4.7 + next() * 1.1;
      const width = gainNode(ctx, 0);
      width.gain.setValueAtTime(0, at);
      width.gain.setTargetAtTime(8 + next() * 7, at + 0.35 + next() * 0.4, 0.35);
      vibrato.connect(width).connect(osc.detune);
      drift.connect(gainNode(ctx, (next() - 0.5) * 8)).connect(osc.detune);
      const pan = Math.max(-0.8, Math.min(0.8, [-0.5, 0.05, 0.55][p]! + (n % 2 ? 0.12 : -0.12)));
      osc.connect(gainNode(ctx, scale)).connect(panner(ctx, pan)).connect(input);
      sources.push(osc, vibrato);
    }
  });
  // Rosin: the bow's own hiss, high and very quiet, only while the section plays.
  const rosin = ctx.createBufferSource();
  rosin.buffer = cached(ctx, 'rosin', () => noise(ctx, 3, 97));
  rosin.loop = true;
  rosin
    .connect(filter(ctx, 'bandpass', 3000, 0.9))
    .connect(gainNode(ctx, 0.05 * Math.sqrt(notes.length)))
    .connect(out);
  sources.push(rosin);
  for (const source of sources) source.start(at);
  return {
    out,
    tone,
    stop(when, release = 1.5) {
      out.gain.cancelScheduledValues(when);
      out.gain.setTargetAtTime(0, when, release / 4);
      for (const source of sources) source.stop(when + release * 1.6);
    },
  };
}

// Copper, struck: a small tuned bell modelled by its modes. Each mode is a pair of slightly
// different frequencies (a real bell is never perfectly round), so it beats slowly as it
// rings; the higher modes die first; the strike itself is a short, bright tap.
function modalBell(bus: Bus, at: number, frequency: number, level: number, wet = 1) {
  const { ctx } = bus;
  const out = gainNode(ctx, level);
  const tone = filter(ctx, 'lowpass', 10000, 0.5);
  out.connect(tone);
  send(tone, bus, 0.7, wet * MIX[bus.direction].send * 1.3);
  const next = random(Math.round(frequency * 3 + at * 100));
  const modes: [number, number, number][] = [
    [0.5, 0.1, 5],
    [1, 1, 4.4],
    [2.98, 0.4, 2.3],
    [4.21, 0.13, 1.3],
    [5.42, 0.15, 1],
    [6.83, 0.06, 0.6],
    [8.27, 0.04, 0.4],
  ];
  for (const [ratio, amount, life] of modes) {
    const f = frequency * ratio;
    if (f > 11000) continue;
    const beat = 0.6 + next() * 1.8;
    for (const [side, share] of [
      [-1, 0.56],
      [1, 0.44],
    ] as const) {
      const osc = ctx.createOscillator();
      osc.frequency.value = f + (side * beat) / 2;
      const g = gainNode(ctx, 0);
      g.gain.setValueAtTime(0, at);
      g.gain.linearRampToValueAtTime(amount * share, at + 0.0015 + 0.002 / ratio);
      g.gain.setTargetAtTime(0, at + 0.004, life / 4.5);
      osc.connect(g).connect(out);
      osc.start(at);
      osc.stop(at + life + 0.6);
    }
  }
  const strike = ctx.createBufferSource();
  strike.buffer = cached(ctx, 'rosin', () => noise(ctx, 3, 97));
  const tap = gainNode(ctx, 0);
  tap.gain.setValueAtTime(0, at);
  tap.gain.linearRampToValueAtTime(0.5, at + 0.0008);
  tap.gain.setTargetAtTime(0, at + 0.0008, 0.0025);
  strike
    .connect(filter(ctx, 'bandpass', Math.min(frequency * 3, 7000), 1.1))
    .connect(tap)
    .connect(out);
  strike.start(at, next() * 2);
  strike.stop(at + 0.05);
}

// A plucked string (Karplus-Strong): a soft burst of noise circulating in a delay line one
// period long, losing its highs a little on every pass, exactly as a string does.
function pluckBuffer(ctx: BaseAudioContext, frequency: number) {
  return cached(ctx, `pluck-${frequency}`, () => {
    const rate = ctx.sampleRate;
    const length = Math.floor(rate * 2.6);
    const buffer = ctx.createBuffer(2, length, rate);
    const period = rate / frequency - 0.5;
    for (let channel = 0; channel < 2; channel++) {
      const y = buffer.getChannelData(channel);
      const next = random(503 + channel * 17);
      // The finger: a soft (low-passed) burst, plucked a fifth of the way along the string.
      const burst = Math.ceil(period);
      const excite = new Float32Array(burst);
      let soft = 0;
      for (let i = 0; i < burst; i++) {
        soft += 0.45 * (next() * 2 - 1 - soft);
        excite[i] = soft;
      }
      const pick = Math.round(period / 5);
      const read = (n: number) => {
        if (n < 0) return 0;
        const i = Math.floor(n);
        const f = n - i;
        return y[i]! * (1 - f) + (y[i + 1] ?? 0) * f;
      };
      for (let n = 0; n < length; n++) {
        const e = n < burst ? excite[n]! - (n >= pick ? excite[n - pick]! : 0) : 0;
        const a = read(n - period);
        const b = read(n - period - 1);
        y[n] = e + 0.9965 * 0.5 * (a + b);
      }
    }
    let peak = 0;
    for (let c = 0; c < 2; c++)
      for (const v of buffer.getChannelData(c)) peak = Math.max(peak, Math.abs(v));
    for (let c = 0; c < 2; c++) {
      const data = buffer.getChannelData(c);
      for (let i = 0; i < data.length; i++) data[i]! *= 0.9 / peak;
    }
    return buffer;
  });
}

function plucked(bus: Bus, at: number, frequency: number, level: number) {
  const { ctx } = bus;
  const source = ctx.createBufferSource();
  source.buffer = pluckBuffer(ctx, frequency);
  const out = gainNode(ctx, level * 2.8);
  const tone = filter(ctx, 'lowpass', frequency * 9, 0.5);
  source.connect(tone).connect(out);
  send(out, bus, 0.75, MIX[bus.direction].send);
  source.start(at);
}

// Plays a grain buffer through a band, at a level, into the mix.
function grains(
  bus: Bus,
  at: number,
  buffer: AudioBuffer,
  {
    band = 3500,
    Q = 0.9,
    level = 0.2,
    wet = 0.3,
    from,
    to,
  }: {
    band?: number;
    Q?: number;
    level?: number;
    wet?: number;
    from?: number;
    to?: number;
  } = {},
) {
  const { ctx } = bus;
  const source = ctx.createBufferSource();
  source.buffer = buffer;
  const shape = filter(ctx, 'bandpass', from ?? band, Q);
  if (from && to) {
    shape.frequency.setValueAtTime(from, at);
    shape.frequency.exponentialRampToValueAtTime(to, at + buffer.duration);
  }
  const out = gainNode(ctx, level);
  source.connect(shape).connect(out);
  send(out, bus, 1, wet * MIX[bus.direction].send);
  source.start(at);
}

/* ── The bed ────────────────────────────────────────────────────────────────────────────── */

export type Bed = {
  // How open the room sounds, 0 (closed, midnight) to 1 (warm, poured).
  warm(amount: number, at: number, over: number): void;
  // 0 to 1: how much of the bed sounds.
  level(amount: number, at: number, over: number): void;
  stop(at: number): void;
};

// The room the story is heard in: the open fifth and ninth (D A E) as a quiet ensemble or
// breath, with a thread of air. Deliberately low in the mix: the cues are the story.
export function bed(bus: Bus, at: number, kit: Buffers): Bed {
  const { ctx, direction } = bus;
  const mix = MIX[direction];
  const out = gainNode(ctx, 0);
  const voices: [Voice, number][] = [];
  if (mix.music > 0.3) {
    const strings = ensemble(bus, [D3, A3, E4], at, { cutoff: 1500, motion: 0.22 });
    strings.out.gain.value = mix.music * 0.5;
    strings.out.connect(out);
    voices.push([strings, 1500]);
  }
  if (mix.breath > 0.3) {
    for (const [frequency, amount] of [
      [D3, 0.55],
      [A3, 0.4],
    ] as const) {
      const voice = breathTone(bus, frequency, at, kit.air, { harmonics: 5, Q: 30 });
      voice.out.gain.value = amount * mix.breath * 0.9;
      voice.tone.frequency.value = 1400;
      voice.out.connect(out);
      voices.push([voice, 1400]);
    }
  }
  // A whisper of the low octave for weight on headphones; small speakers lose nothing by it.
  const root = ctx.createOscillator();
  root.frequency.value = D2;
  const rootLevel = gainNode(ctx, 0.05);
  root.connect(rootLevel).connect(out);
  root.start(at);
  // Air: the hush of a quiet room, high enough to be heard on a phone.
  const air = ctx.createBufferSource();
  air.buffer = kit.air;
  air.loop = true;
  const airBand = filter(ctx, 'bandpass', 3800, 0.6);
  air.connect(airBand).connect(gainNode(ctx, 0.04)).connect(out);
  air.start(at);
  send(out, bus, 0.6, mix.send);
  return {
    warm(amount, when, over) {
      for (const [voice, base] of voices) {
        voice.tone.frequency.cancelScheduledValues(when);
        voice.tone.frequency.setTargetAtTime(base + amount * 900, when, over / 3);
      }
      airBand.frequency.cancelScheduledValues(when);
      airBand.frequency.setTargetAtTime(3800 - amount * 1600, when, over / 3);
    },
    level(amount, when, over) {
      out.gain.cancelScheduledValues(when);
      out.gain.setTargetAtTime(amount * 0.16, when, over / 3);
    },
    stop(when) {
      out.gain.cancelScheduledValues(when);
      out.gain.setTargetAtTime(0, when, 0.25);
      for (const [voice] of voices) voice.stop(when + 1, 0.4);
      root.stop(when + 2);
      air.stop(when + 2);
    },
  };
}

/* ── The cues ───────────────────────────────────────────────────────────────────────────── */

// Turning sound on: the room opens. A slow ensemble swell from dark to warm with a rising
// breath of air (A, C); in B, the foil of the wrapper and a breath.
export function opening(bus: Bus, at: number, kit: Buffers) {
  const mix = MIX[bus.direction];
  if (mix.music > 0.3) {
    const strings = ensemble(bus, [D3, A3, E4, A4], at, { cutoff: 500, motion: 0.1, soft: 0.4 });
    strings.tone.frequency.setValueAtTime(500, at);
    strings.tone.frequency.linearRampToValueAtTime(3400, at + 2.6);
    strings.tone.frequency.setTargetAtTime(1800, at + 3, 1.2);
    swell(strings.out.gain, at, 0.62 * mix.music, 2.2, 0.8, 3.2);
    send(strings.out, bus, 0.6, mix.send);
    strings.stop(at + 8, 0.5);
  }
  if (mix.breath > 0.5) {
    const voice = breathTone(bus, A3, at, kit.air, { harmonics: 6, Q: 26, tilt: 0.75 });
    swell(voice.out.gain, at, 0.7 * mix.breath, 1.6, 0.6, 2.6);
    send(voice.out, bus, 0.6, mix.send);
    voice.stop(at + 7, 0.5);
  }
  if (bus.direction !== 'A')
    grains(bus, at + 0.15, kit.foil, { band: 5200, Q: 0.7, level: 0.16 * mix.material, wet: 0.4 });
  // The air rises with it.
  const { ctx } = bus;
  const air = ctx.createBufferSource();
  air.buffer = kit.air;
  const band = filter(ctx, 'bandpass', 1500, 1.2);
  band.frequency.setValueAtTime(1500, at);
  band.frequency.exponentialRampToValueAtTime(7000, at + 2.4);
  const level = gainNode(ctx, 0);
  swell(level.gain, at, 0.09, 1.8, 0.3, 1.4);
  air.connect(band).connect(level);
  send(level, bus, 0.5, mix.send);
  air.start(at);
  air.stop(at + 6);
}

// The KAI philosophy: a high, quiet line above the room while the manifesto is read.
export function philosophy(bus: Bus, at: number, kit: Buffers) {
  const mix = MIX[bus.direction];
  if (mix.music > 0.3) {
    const strings = ensemble(bus, [A4, D5], at, { cutoff: 4200, motion: 0.06, soft: 0.6 });
    swell(strings.out.gain, at, 0.3 * mix.music, 2.6, 1.4, 3.4);
    send(strings.out, bus, 0.45, mix.send * 1.2);
    strings.stop(at + 9, 0.5);
  } else {
    const voice = breathTone(bus, D4, at, kit.air, { harmonics: 4, Q: 44, tilt: 0.7 });
    swell(voice.out.gain, at, 0.6 * mix.breath, 2.4, 1.2, 3);
    send(voice.out, bus, 0.5, mix.send);
    voice.stop(at + 8, 0.5);
  }
}

// Geometry: the copper ray surveys the engraved surface. A burin's fine scrape travelling up
// the band, and three small copper glints.
export function geometry(bus: Bus, at: number, kit: Buffers) {
  const mix = MIX[bus.direction];
  grains(bus, at, kit.burin, {
    from: 4200,
    to: 7600,
    Q: 2.2,
    level: 0.5 * mix.material,
    wet: 0.5,
  });
  const glints = bus.direction === 'B' ? 0.016 : 0.026;
  [E6, A6, E6 * 1.5].forEach((frequency, i) =>
    bell(bus, at + 0.35 + i * 0.52, frequency, glints, 1.2),
  );
}

// The Perfect Break: the snap, on the frame the macro cracks. Close and crisp, with the hall
// answering it (the hall is what makes it cinematic rather than loud).
export function snap(bus: Bus, at: number, kit: Buffers) {
  const { ctx } = bus;
  const mix = MIX[bus.direction];
  const source = ctx.createBufferSource();
  source.buffer = kit.snap;
  const clean = filter(ctx, 'highpass', 320, 0.6);
  const presence = filter(ctx, 'peaking', 4200, 0.9, 2);
  // Above 10 kHz a synthetic fracture is only fizz, and it makes intersample peaks.
  const top = filter(ctx, 'lowpass', 10000, 0.6);
  // About 18 dB over the bed at its peak: crisp, never startling.
  const level = gainNode(ctx, bus.direction === 'A' ? 0.7 : 0.78);
  source.connect(clean).connect(presence).connect(top).connect(level);
  send(level, bus, 1, mix.send * (bus.direction === 'A' ? 0.7 : 0.4));
  source.start(at);
  // A low breath of the room after the break, so the moment lands without an impact.
  if (mix.music > 0.3) {
    const strings = ensemble(bus, [D3, A3], at + 0.02, { cutoff: 700, motion: 0.05 });
    swell(strings.out.gain, at + 0.02, 0.22 * mix.music, 0.5, 0.2, 2.6);
    send(strings.out, bus, 0.3, mix.send);
    strings.stop(at + 5, 0.4);
  }
}

// The Tasting Ritual: three identities, each a swell rather than a strike.
//   Depth (dark chocolate shell): low and bowed, the fifth in the cello register.
//   Softness (golden caramel): high, slow and gliding, the major sixth over the room.
//   Texture (roasted almonds): a crunch, then a single soft plucked note.
export function taste(bus: Bus, at: number, index: number, open: boolean, kit: Buffers) {
  const mix = MIX[bus.direction];
  const voices: Voice[] = [];
  const add = (voice: Voice, level: number, attack: number, hold: number, release: number) => {
    swell(voice.out.gain, at, level * 0.8, attack, hold, release);
    send(voice.out, bus, 0.7, mix.send);
    voices.push(voice);
  };
  if (!open) {
    // Back to the whole break: the room's fifth, barely there.
    if (mix.music > 0.3)
      add(ensemble(bus, [D3, A3], at, { cutoff: 600 }), 0.16 * mix.music, 0.4, 0.2, 1.6);
    else add(breathTone(bus, D3, at, kit.air, { harmonics: 3 }), 0.5 * mix.breath, 0.4, 0.2, 1.6);
  } else if (index === 0) {
    if (mix.music > 0.3)
      add(
        ensemble(bus, [D3, A3, D4], at, { cutoff: 1700, motion: 0.05 }),
        0.42 * mix.music,
        0.35,
        0.5,
        2.2,
      );
    add(
      breathTone(bus, D3, at, kit.air, { harmonics: 6, Q: 34, tilt: 0.7 }),
      0.75 * mix.breath,
      0.3,
      0.5,
      2,
    );
  } else if (index === 1) {
    if (mix.music > 0.3) {
      const strings = ensemble(bus, [FS4, A4, D5], at, { cutoff: 2000, motion: 0.05, soft: 0.6 });
      // The caramel's slow stretch: the voices slide up into tune.
      strings.tone.frequency.setValueAtTime(1600, at);
      strings.tone.frequency.linearRampToValueAtTime(3800, at + 0.9);
      add(strings, 0.36 * mix.music, 0.6, 0.6, 2.4);
    }
    const voice = breathTone(bus, A3, at, kit.air, { harmonics: 6, Q: 30, tilt: 0.8 });
    voice.tone.frequency.setValueAtTime(1200, at);
    voice.tone.frequency.linearRampToValueAtTime(4200, at + 1);
    add(voice, 0.7 * mix.breath, 0.55, 0.5, 2.2);
  } else {
    grains(bus, at, kit.crunch, { band: 3000, Q: 0.8, level: 0.75 * mix.material, wet: 0.25 });
    if (mix.music > 0.3) pluck(bus, at + 0.16, E5, 0.11 * mix.music);
    else
      add(
        breathTone(bus, E4, at + 0.1, kit.air, { harmonics: 4, Q: 50 }),
        0.55 * mix.breath,
        0.2,
        0.2,
        1.4,
      );
  }
  return {
    // A newer selection takes the stage: this one leaves quickly, never with a click.
    release(when: number) {
      for (const voice of voices) voice.stop(when, 0.35);
    },
  };
}

// Liquid: a warm, slow pour. Filtered noise through three moving bands (the chocolate
// folding over), under a warm subdominant swell (G D A) that leaves the resolution for the end.
export function pour(bus: Bus, at: number, kit: Buffers, seconds = 6.5) {
  const { ctx } = bus;
  const mix = MIX[bus.direction];
  const source = ctx.createBufferSource();
  source.buffer = kit.flow;
  const body = gainNode(ctx, 0);
  const smooth = filter(ctx, 'lowpass', 3200, 0.5);
  const sweeps: [number, number, number, number][] = [
    [260, 520, 300, 1],
    [620, 1150, 640, 0.7],
    [1500, 2500, 1400, 0.4],
  ];
  for (const [a, b, c, amount] of sweeps) {
    const band = filter(ctx, 'bandpass', a, 3.2);
    band.frequency.setValueAtTime(a, at);
    band.frequency.exponentialRampToValueAtTime(b, at + seconds * 0.45);
    band.frequency.exponentialRampToValueAtTime(c, at + seconds);
    source
      .connect(band)
      .connect(gainNode(ctx, amount * 1.6))
      .connect(smooth);
  }
  smooth.connect(body);
  body.gain.setValueAtTime(0, at);
  body.gain.linearRampToValueAtTime(0.3 * (0.4 + mix.material * 0.6), at + seconds * 0.4);
  body.gain.linearRampToValueAtTime(0, at + seconds);
  send(body, bus, 0.55, mix.send * 1.1);
  source.start(at);
  source.stop(at + seconds + 0.2);
  if (mix.music > 0.3) {
    const strings = ensemble(bus, [G3, D4, A4], at, { cutoff: 900, motion: 0.12, soft: 0.4 });
    strings.tone.frequency.setValueAtTime(800, at);
    strings.tone.frequency.linearRampToValueAtTime(2800, at + seconds * 0.45);
    strings.tone.frequency.linearRampToValueAtTime(1300, at + seconds);
    swell(strings.out.gain, at, 0.4 * mix.music, seconds * 0.4, seconds * 0.1, seconds * 0.5);
    send(strings.out, bus, 0.5, mix.send);
    strings.stop(at + seconds + 3, 0.5);
  } else {
    const voice = breathTone(bus, G3, at, kit.air, { harmonics: 5, Q: 28 });
    swell(voice.out.gain, at, 0.6 * mix.breath, seconds * 0.4, seconds * 0.1, seconds * 0.5);
    send(voice.out, bus, 0.5, mix.send);
    voice.stop(at + seconds + 3, 0.5);
  }
}

// The reveal, on the frame the foil fills the engraved KAI: the copper bell is struck, the
// D major chord with its added ninth blooms beneath it, and the burin's last stroke fades.
export function resolve(bus: Bus, at: number, kit: Buffers) {
  const mix = MIX[bus.direction];
  bell(bus, at, D5, 0.1 * (0.7 + mix.material * 0.3));
  bell(bus, at + 0.004, A5, 0.028);
  grains(bus, at - 0.02, kit.burin, {
    from: 7600,
    to: 5400,
    Q: 2.4,
    level: 0.22 * mix.material,
    wet: 0.6,
  });
  if (mix.music > 0.3) {
    const chord = ensemble(bus, [D3, A3, D4, FS4, A4, E5], at, {
      cutoff: 900,
      motion: 0.08,
      soft: 0.4,
    });
    chord.tone.frequency.setValueAtTime(1200, at);
    chord.tone.frequency.linearRampToValueAtTime(4000, at + 1.8);
    chord.tone.frequency.setTargetAtTime(2000, at + 3, 1.8);
    swell(chord.out.gain, at, 0.58 * mix.music, 0.9, 2.2, 5.5);
    send(chord.out, bus, 0.6, mix.send * 1.1);
    chord.stop(at + 12, 0.6);
  } else {
    for (const [frequency, amount] of [
      [D3, 0.5],
      [FS4, 0.35],
      [A4, 0.3],
    ] as const) {
      const voice = breathTone(bus, frequency, at, kit.air, { harmonics: 4, Q: 40 });
      swell(voice.out.gain, at, amount * mix.breath, 0.8, 1.8, 4.5);
      send(voice.out, bus, 0.6, mix.send);
      voice.stop(at + 10, 0.6);
    }
  }
}

/* ── The master ─────────────────────────────────────────────────────────────────────────── */

// Gain staging and mastering, in order: the hall return; a high-pass under the audible floor;
// a gentle shelf down below 160 Hz (V2.16 had two thirds of its energy there); presence at
// 2.5 kHz and a little air at 9 kHz for small speakers; slow glue compression; make-up gain;
// and a fast peak limiter that keeps true peaks under about -1.5 dBTP so no cue can startle.
export function master(
  ctx: BaseAudioContext,
  destination: AudioNode,
  direction: Direction,
): Master {
  const mix = MIX[direction];
  const output = gainNode(ctx, 0);
  const dry = gainNode(ctx, 1);
  const wet = ctx.createConvolver();
  wet.normalize = false;
  wet.buffer = hallImpulse(ctx, mix.seconds);
  const wetLevel = gainNode(ctx, mix.hall * 0.5);
  const floor = filter(ctx, 'highpass', 38, 0.7);
  const low = filter(ctx, 'lowshelf', 180, 0.707, -4);
  // A little out of the boxy 350 Hz region, a little presence for small speakers.
  const box = filter(ctx, 'peaking', 350, 0.9, -2);
  const presence = filter(ctx, 'peaking', 2800, 0.7, 3);
  const air = filter(ctx, 'highshelf', 8000, 0.707, 2.5);
  // Nothing near the Nyquist frequency reaches the limiter (it would pass as intersample peaks).
  const top = filter(ctx, 'lowpass', 16000, 0.6);
  const glue = ctx.createDynamicsCompressor();
  glue.threshold.value = -26;
  glue.knee.value = 10;
  glue.ratio.value = 2;
  glue.attack.value = 0.02;
  glue.release.value = 0.3;
  // Chrome's compressors add their own make-up gain (about 8 dB here, 3 dB in the limiter),
  // so this stage sets the level down to the target rather than up.
  const makeup = gainNode(ctx, 0.86);
  const limiter = ctx.createDynamicsCompressor();
  limiter.threshold.value = -5;
  limiter.knee.value = 0;
  limiter.ratio.value = 20;
  limiter.attack.value = 0.001;
  limiter.release.value = 0.09;
  const ceiling = gainNode(ctx, 0.8);
  dry.connect(floor);
  wet.connect(wetLevel).connect(floor);
  floor
    .connect(low)
    .connect(box)
    .connect(presence)
    .connect(air)
    .connect(top)
    .connect(glue)
    .connect(makeup);
  makeup.connect(limiter).connect(ceiling).connect(output).connect(destination);
  const analyser = ctx.createAnalyser();
  analyser.fftSize = 512;
  output.connect(analyser);
  return { ctx, dry, wet, output, analyser, direction };
}
