// Generates the film's soundtrack and UI sound effects — 100 % original, synthesised from
// scratch in plain Node (no samples, no third-party music, no licences to worry about).
//
//   npm run audio      →  public/audio/ambient-score.wav  (45 s stereo score)
//                         public/audio/sfx-*.wav           (tap, swipe, whoosh, shimmer, confirm)
//
// The score is a slow D-major ambient piece: layered pads, a soft pulse of plucked notes that
// enters with the app demo, and a bell-lit resolution under the final logo.
// Re-running is deterministic (seeded PRNG).
import {mkdirSync, writeFileSync} from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const SR = 44100;
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const outDir = path.join(root, 'public/audio');
mkdirSync(outDir, {recursive: true});

// ---------- helpers -------------------------------------------------------------------
const mulberry = (seed) => {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
};
const TAU = Math.PI * 2;
const SEMI = {C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11};
const hz = (name) => {
  const m = /^([A-G])([#b]?)(-?\d)$/.exec(name);
  const midi = 12 * (Number(m[3]) + 1) + SEMI[m[1]] + (m[2] === '#' ? 1 : m[2] === 'b' ? -1 : 0);
  return 440 * Math.pow(2, (midi - 69) / 12);
};
const buf = (sec) => ({L: new Float32Array(Math.ceil(sec * SR)), R: new Float32Array(Math.ceil(sec * SR))});
const pan2 = (p) => [Math.cos(((p + 1) * Math.PI) / 4), Math.sin(((p + 1) * Math.PI) / 4)];
const smoothstep = (x) => (x <= 0 ? 0 : x >= 1 ? 1 : x * x * (3 - 2 * x));

/** Sustained pad note: three slightly detuned voices, 3 harmonics, slow shimmer LFO. */
function padNote(b, t0, dur, f, amp, pan, attack, release, rnd) {
  const i0 = Math.floor(t0 * SR);
  const n = Math.floor((dur + release) * SR);
  const [gl, gr] = pan2(pan);
  const dets = [-5, 0, 5].map((c) => Math.pow(2, c / 1200));
  const ph0 = dets.map(() => rnd() * TAU);
  const lfoPh = rnd() * TAU;
  const lfoHz = 0.11 + rnd() * 0.12;
  const overtone = f < 200 ? 0.5 : f < 500 ? 0.34 : 0.16;
  for (let i = 0; i < n && i0 + i < b.L.length; i++) {
    const t = i / SR;
    const a = smoothstep(t / attack) * (t < dur ? 1 : 1 - smoothstep((t - dur) / release));
    if (a <= 0) continue;
    let s = 0;
    for (let k = 0; k < 3; k++) {
      const w = TAU * f * dets[k] * t + ph0[k];
      s += Math.sin(w) + overtone * Math.sin(2 * w) + overtone * 0.35 * Math.sin(3 * w);
    }
    s *= (1 + 0.14 * Math.sin(TAU * lfoHz * t + lfoPh)) * a * amp * 0.33;
    b.L[i0 + i] += s * gl;
    b.R[i0 + i] += s * gr;
  }
}

/** Soft mallet/pluck. */
function pluck(b, t0, f, amp, pan, decay = 1.5) {
  const i0 = Math.floor(t0 * SR);
  const n = Math.floor(decay * 3.2 * SR);
  const [gl, gr] = pan2(pan);
  for (let i = 0; i < n && i0 + i < b.L.length; i++) {
    const t = i / SR;
    const env = Math.min(1, t / 0.004) * Math.exp(-t / decay);
    const w = TAU * f * t;
    const s = (Math.sin(w) + 0.42 * Math.sin(2 * w) * Math.exp(-t * 3.5) + 0.16 * Math.sin(3 * w) * Math.exp(-t * 7)) * env * amp;
    b.L[i0 + i] += s * gl;
    b.R[i0 + i] += s * gr;
  }
}

/** Glassy FM bell. */
function bell(b, t0, f, amp, pan, decay = 2.2, ratio = 3.01, index = 2.4) {
  const i0 = Math.floor(t0 * SR);
  const n = Math.floor(decay * 3.4 * SR);
  const [gl, gr] = pan2(pan);
  for (let i = 0; i < n && i0 + i < b.L.length; i++) {
    const t = i / SR;
    const env = Math.min(1, t / 0.002) * Math.exp(-t / decay);
    const mod = index * Math.exp(-t * 2.2) * Math.sin(TAU * f * ratio * t);
    const s = Math.sin(TAU * f * t + mod) * env * amp;
    b.L[i0 + i] += s * gl;
    b.R[i0 + i] += s * gr;
  }
}

/** Band-passed noise with a moving centre frequency and amplitude envelope (whooshes, risers). */
function noiseSweep(b, t0, dur, {f0, f1, q = 1, amp = 0.5, shape = (x) => Math.sin(Math.PI * x), panFrom = 0, panTo = 0}, rnd) {
  const i0 = Math.floor(t0 * SR);
  const n = Math.floor(dur * SR);
  let low = 0;
  let band = 0;
  const q1 = 1 / q;
  for (let i = 0; i < n && i0 + i < b.L.length; i++) {
    const x = i / n;
    const fc = f0 * Math.pow(f1 / f0, x);
    const f = 2 * Math.sin((Math.PI * fc) / SR);
    const noise = rnd() * 2 - 1;
    low += f * band;
    const high = noise - low - q1 * band;
    band += f * high;
    const s = band * shape(x) * amp * 0.5;
    const [gl, gr] = pan2(panFrom + (panTo - panFrom) * x);
    b.L[i0 + i] += s * gl;
    b.R[i0 + i] += s * gr;
  }
}

/** Sub-bass swell/hit. */
function sub(b, t0, f, amp, decay) {
  const i0 = Math.floor(t0 * SR);
  const n = Math.floor(decay * 3 * SR);
  for (let i = 0; i < n && i0 + i < b.L.length; i++) {
    const t = i / SR;
    const s = Math.sin(TAU * f * t * (1 + 0.25 * Math.exp(-t * 7))) * Math.min(1, t / 0.01) * Math.exp(-t / decay) * amp;
    b.L[i0 + i] += s;
    b.R[i0 + i] += s;
  }
}

/** Schroeder-style stereo hall. Returns the wet signal. */
function reverb(b, {size = 2.0, g = 0.82, damp = 0.32} = {}) {
  const combsL = [1687, 1601, 2053, 2251].map((d) => Math.round(d * size));
  const combsR = [1709, 1637, 2087, 2267].map((d) => Math.round(d * size));
  const apDelays = [556, 441, 341, 225];
  const run = (input, combs, off) => {
    const out = new Float32Array(input.length);
    for (const d0 of combs) {
      const d = d0 + off;
      const line = new Float32Array(d);
      let idx = 0;
      let lp = 0;
      for (let i = 0; i < input.length; i++) {
        const y = line[idx];
        lp = y * (1 - damp) + lp * damp;
        line[idx] = input[i] + lp * g;
        out[i] += y * 0.25;
        if (++idx >= d) idx = 0;
      }
    }
    let sig = out;
    for (const d of apDelays) {
      const line = new Float32Array(d + off);
      const len = d + off;
      let idx = 0;
      const res = new Float32Array(sig.length);
      for (let i = 0; i < sig.length; i++) {
        const y = line[idx];
        const v = sig[i] + y * 0.5;
        line[idx] = v;
        res[i] = y - v * 0.5;
        if (++idx >= len) idx = 0;
      }
      sig = res;
    }
    return sig;
  };
  return {L: run(b.L, combsL, 0), R: run(b.R, combsR, 11)};
}

function mixWet(dry, wet, wetAmt, dryAmt = 1) {
  for (let i = 0; i < dry.L.length; i++) {
    dry.L[i] = dry.L[i] * dryAmt + wet.L[i] * wetAmt;
    dry.R[i] = dry.R[i] * dryAmt + wet.R[i] * wetAmt;
  }
}

/** Gentle saturation, de-click, normalise to a target peak. */
function finish(b, peak, fade = 0.012) {
  let max = 0;
  for (let i = 0; i < b.L.length; i++) {
    b.L[i] = Math.tanh(b.L[i] * 1.1);
    b.R[i] = Math.tanh(b.R[i] * 1.1);
    max = Math.max(max, Math.abs(b.L[i]), Math.abs(b.R[i]));
  }
  const g = max > 0 ? peak / max : 1;
  const nf = Math.floor(fade * SR);
  for (let i = 0; i < b.L.length; i++) {
    const e = Math.min(1, i / nf, (b.L.length - 1 - i) / nf);
    b.L[i] *= g * e;
    b.R[i] *= g * e;
  }
  return {peak: max * g};
}

function writeWav(name, b) {
  const n = b.L.length;
  const data = Buffer.alloc(n * 4);
  for (let i = 0; i < n; i++) {
    data.writeInt16LE(Math.max(-32768, Math.min(32767, Math.round(b.L[i] * 32767))), i * 4);
    data.writeInt16LE(Math.max(-32768, Math.min(32767, Math.round(b.R[i] * 32767))), i * 4 + 2);
  }
  const h = Buffer.alloc(44);
  h.write('RIFF', 0);
  h.writeUInt32LE(36 + data.length, 4);
  h.write('WAVEfmt ', 8);
  h.writeUInt32LE(16, 16);
  h.writeUInt16LE(1, 20);
  h.writeUInt16LE(2, 22);
  h.writeUInt32LE(SR, 24);
  h.writeUInt32LE(SR * 4, 28);
  h.writeUInt16LE(4, 32);
  h.writeUInt16LE(16, 34);
  h.write('data', 36);
  h.writeUInt32LE(data.length, 40);
  writeFileSync(path.join(outDir, name), Buffer.concat([h, data]));
  console.log(`  ${name.padEnd(22)} ${(n / SR).toFixed(2)} s  ${(data.length / 1048576).toFixed(1)} MB`);
}

// ---------- the score -------------------------------------------------------------------
function score() {
  const DUR = 45;
  const b = buf(DUR);
  const rnd = mulberry(20480);

  // chord map (time, bass, pad voices, pluck pool)
  const CH = [
    {t: 0, bass: 'D2', pad: ['D3', 'A3', 'F#4', 'A4', 'C#5', 'E5'], arp: ['D4', 'F#4', 'A4', 'C#5', 'E5', 'A4']},
    {t: 8, bass: 'B1', pad: ['B2', 'F#3', 'D4', 'A4', 'C#5', 'F#5'], arp: ['B3', 'D4', 'F#4', 'A4', 'C#5', 'F#4']},
    {t: 15, bass: 'G2', pad: ['G3', 'D4', 'B4', 'F#4', 'A4', 'D5'], arp: ['G4', 'B4', 'D5', 'F#4', 'A4', 'B4']},
    {t: 22, bass: 'A1', pad: ['A2', 'E3', 'C#4', 'F#4', 'B4', 'E5'], arp: ['A3', 'C#4', 'E4', 'F#4', 'B4', 'E4']},
    {t: 29, bass: 'D2', pad: ['D3', 'F#3', 'A3', 'E4', 'C#5', 'A4'], arp: ['D4', 'F#4', 'A4', 'C#5', 'E5', 'F#4']},
    {t: 34, bass: 'E2', pad: ['E3', 'B3', 'G4', 'D5', 'F#4', 'B4'], arp: ['E4', 'G4', 'B4', 'D5', 'F#4', 'B4']},
    {t: 37, bass: 'D2', pad: ['D3', 'A3', 'F#4', 'A4', 'C#5', 'E5', 'D5'], arp: ['D5', 'F#5', 'A5', 'C#6', 'E5', 'A4']},
  ];
  const XF = 2.6; // crossfade between chords
  CH.forEach((c, ci) => {
    const t0 = ci === 0 ? 0 : c.t - XF * 0.5;
    const t1 = ci === CH.length - 1 ? DUR : CH[ci + 1].t - XF * 0.5;
    const dur = t1 - t0;
    const first = ci === 0;
    const att = first ? 3.4 : XF;
    padNote(b, t0, dur, hz(c.bass), 0.9, 0, att, XF, rnd);
    c.pad.forEach((nm, vi) => {
      const pan = (vi / (c.pad.length - 1) - 0.5) * 1.1;
      padNote(b, t0 + vi * 0.05, dur, hz(nm), 0.5, pan, att + 0.6, XF + 0.4, rnd);
    });
  });

  // atmosphere: slow noise swell into the reveal, air under the final bars
  noiseSweep(b, 0.5, 4.3, {f0: 500, f1: 5200, q: 0.7, amp: 0.34, shape: (x) => Math.pow(smoothstep(x), 1.8) * (1 - 0.15 * x), panFrom: -0.5, panTo: 0.5}, rnd);
  noiseSweep(b, 36.6, 3.6, {f0: 600, f1: 6200, q: 0.7, amp: 0.26, shape: (x) => Math.pow(smoothstep(x), 1.6), panFrom: 0.5, panTo: -0.5}, rnd);
  sub(b, 5.0, 46, 0.42, 1.1);
  sub(b, 30.95, 55, 0.34, 0.9);
  sub(b, 40.0, 49, 0.5, 1.5);

  // pulse: soft plucked arpeggio rides with the app demo
  const STEP = 0.5;
  const pattern = [0, 2, 4, 2, 3, 1, 5, 2];
  for (let t = 11.5; t < 36.9; t += STEP) {
    const k = Math.round((t - 11.5) / STEP);
    const ci = CH.reduce((acc, c, i) => (t >= c.t - 0.01 ? i : acc), 0);
    if (rnd() < 0.18) continue; // breathing room
    const swell = smoothstep((t - 11.5) / 3) * (t > 31 ? 0.65 : 1) * (1 - smoothstep((t - 35.5) / 1.4));
    const note = CH[ci].arp[pattern[k % pattern.length] % CH[ci].arp.length];
    pluck(b, t, hz(note), 0.2 * swell, ((k % 4) - 1.5) * 0.28, 1.35);
  }
  // sparkle bells at scene turns
  [[5.3, 'A5'], [12.0, 'F#5'], [20.0, 'D5'], [29.9, 'A5']].forEach(([t, nm], i) => bell(b, t, hz(nm), 0.16, i % 2 ? 0.3 : -0.3, 2.6));

  // final bars: logo bells over the resolved chord
  const finale = [[39.9, 'D5', 0.3, -0.2], [40.4, 'A5', 0.26, 0.25], [40.9, 'F#5', 0.24, -0.15], [41.5, 'D6', 0.22, 0.3], [42.4, 'A5', 0.16, -0.3], [43.2, 'F#5', 0.12, 0.2], [43.9, 'D5', 0.1, 0]];
  for (const [t, nm, a, p] of finale) bell(b, t, hz(nm), a, p, 3.0);

  const wet = reverb(b, {size: 2.1, g: 0.83, damp: 0.34});
  mixWet(b, wet, 0.55, 0.9);
  const {peak} = finish(b, 0.5, 0.05);
  // gentle tail fade so the file itself ends in silence
  const nf = Math.floor(1.6 * SR);
  for (let i = 0; i < nf; i++) {
    const g = i / nf;
    b.L[b.L.length - 1 - i] *= g;
    b.R[b.R.length - 1 - i] *= g;
  }
  writeWav('ambient-score.wav', b);
  return peak;
}

// ---------- sound effects -------------------------------------------------------------------
function sfxTap() {
  const b = buf(0.3);
  const rnd = mulberry(1);
  for (let i = 0; i < b.L.length; i++) {
    const t = i / SR;
    const s =
      Math.sin(TAU * 1650 * t) * Math.exp(-t * 40) * 0.55 +
      Math.sin(TAU * 2480 * t) * Math.exp(-t * 60) * 0.3 +
      Math.sin(TAU * 150 * t) * Math.exp(-t * 48) * 0.6 +
      (t < 0.003 ? (rnd() * 2 - 1) * 0.35 : 0);
    b.L[i] = s;
    b.R[i] = s;
  }
  finish(b, 0.8, 0.002);
  writeWav('sfx-tap.wav', b);
}

function sfxSwipe() {
  const b = buf(0.6);
  noiseSweep(b, 0.02, 0.5, {f0: 900, f1: 3400, q: 1.4, amp: 0.7, shape: (x) => Math.pow(Math.sin(Math.PI * Math.pow(x, 0.7)), 1.4), panFrom: -0.3, panTo: 0.3}, mulberry(2));
  finish(b, 0.7, 0.01);
  writeWav('sfx-swipe.wav', b);
}

function sfxWhoosh() {
  const b = buf(2.4);
  const rnd = mulberry(3);
  noiseSweep(b, 0.1, 1.6, {f0: 220, f1: 3200, q: 0.9, amp: 0.8, shape: (x) => Math.pow(Math.sin(Math.PI * Math.pow(x, 0.62)), 1.6), panFrom: -0.7, panTo: 0.7}, rnd);
  noiseSweep(b, 0.15, 1.5, {f0: 70, f1: 700, q: 1.1, amp: 0.7, shape: (x) => Math.pow(Math.sin(Math.PI * Math.pow(x, 0.7)), 1.6), panFrom: -0.4, panTo: 0.4}, rnd);
  const wet = reverb(b, {size: 1.4, g: 0.76, damp: 0.4});
  mixWet(b, wet, 0.4, 0.9);
  finish(b, 0.8, 0.01);
  writeWav('sfx-whoosh.wav', b);
}

function sfxShimmer() {
  const b = buf(3.4);
  const rnd = mulberry(4);
  const scale = ['D6', 'E6', 'F#6', 'A6', 'B6', 'D7', 'A5', 'F#5'];
  for (let i = 0; i < 16; i++) {
    const t = i * 0.085 + rnd() * 0.05;
    const nm = scale[Math.floor(rnd() * scale.length)];
    bell(b, t, hz(nm), 0.2 * (1 - i / 22), rnd() * 1.6 - 0.8, 1.1 + rnd() * 0.5, 3.5, 1.5);
  }
  padNote(b, 0, 1.1, hz('D4'), 0.35, 0, 0.4, 1.4, rnd);
  padNote(b, 0, 1.1, hz('A4'), 0.25, 0.2, 0.4, 1.4, rnd);
  const wet = reverb(b, {size: 1.8, g: 0.82, damp: 0.3});
  mixWet(b, wet, 0.55, 0.85);
  finish(b, 0.75, 0.01);
  writeWav('sfx-shimmer.wav', b);
}

function sfxConfirm() {
  const b = buf(4.2);
  const rnd = mulberry(5);
  [['D5', 0], ['F#5', 0.1], ['A5', 0.2], ['D6', 0.34]].forEach(([nm, t], i) => bell(b, t, hz(nm), 0.5 - i * 0.05, -0.3 + i * 0.2, 2.4));
  bell(b, 0.36, hz('A6'), 0.14, 0.4, 2.6, 3.5, 1.2);
  padNote(b, 0, 1.4, hz('D3'), 0.5, 0, 0.12, 2.0, rnd);
  padNote(b, 0, 1.4, hz('A3'), 0.4, -0.2, 0.12, 2.0, rnd);
  padNote(b, 0, 1.4, hz('F#4'), 0.3, 0.2, 0.12, 2.0, rnd);
  sub(b, 0, 52, 0.4, 0.6);
  for (let i = 0; i < 9; i++) bell(b, 0.5 + i * 0.07 + rnd() * 0.04, hz(['A6', 'D7', 'F#6', 'E6'][i % 4]), 0.06, rnd() * 1.4 - 0.7, 0.8, 3.5, 1.2);
  const wet = reverb(b, {size: 2.0, g: 0.83, damp: 0.3});
  mixWet(b, wet, 0.5, 0.9);
  finish(b, 0.8, 0.005);
  writeWav('sfx-confirm.wav', b);
}

console.log('Synthesising original audio →', path.relative(root, outDir));
const peak = score();
sfxTap();
sfxSwipe();
sfxWhoosh();
sfxShimmer();
sfxConfirm();
console.log(`done (score peak ${peak.toFixed(2)})`);
