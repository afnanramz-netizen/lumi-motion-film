import {Easing, interpolate, spring} from 'remotion';

/** Named easings. Everything is a pure function of time, so renders are deterministic. */
export const ease = {
  /** fast launch, long soft landing (expo-like) */
  out: Easing.bezier(0.16, 1, 0.3, 1),
  /** gentler out for large movements */
  outSoft: Easing.bezier(0.22, 1, 0.36, 1),
  /** symmetric, cinematic */
  inOut: Easing.bezier(0.65, 0, 0.35, 1),
  /** slow start, silky finish — shared-element and camera moves */
  silk: Easing.bezier(0.45, 0, 0.15, 1),
  in: Easing.bezier(0.7, 0, 0.84, 0),
  linear: (x: number) => x,
};

export const clamp = (v: number, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, v));
export const mix = (p: number, a: number, b: number) => a + (b - a) * p;

/** 0 → 1 progress of `t` across [a, b], eased and clamped. */
export const prog = (t: number, a: number, b: number, easing: (x: number) => number = ease.inOut) =>
  interpolate(t, [a, b], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing});

/** Map eased progress over [a, b] straight onto [from, to]. */
export const tween = (
  t: number,
  a: number,
  b: number,
  from: number,
  to: number,
  easing: (x: number) => number = ease.inOut,
) => mix(prog(t, a, b, easing), from, to);

/**
 * Smooth camera-style interpolation through keyframes (monotone cubic Hermite).
 * Velocity is continuous through every keyframe, and it never overshoots, so camera
 * moves glide instead of stopping at each key. The ends ease to rest.
 */
export const smooth = (t: number, stops: Array<[number, number]>): number => {
  const n = stops.length;
  if (t <= stops[0][0]) return stops[0][1];
  if (t >= stops[n - 1][0]) return stops[n - 1][1];
  const h: number[] = [];
  const d: number[] = [];
  for (let i = 0; i < n - 1; i++) {
    h[i] = stops[i + 1][0] - stops[i][0];
    d[i] = (stops[i + 1][1] - stops[i][1]) / h[i];
  }
  const m: number[] = new Array(n).fill(0);
  for (let i = 1; i < n - 1; i++) {
    if (d[i - 1] * d[i] <= 0) {
      m[i] = 0;
    } else {
      const w1 = 2 * h[i] + h[i - 1];
      const w2 = h[i] + 2 * h[i - 1];
      m[i] = (w1 + w2) / (w1 / d[i - 1] + w2 / d[i]);
    }
  }
  let i = 0;
  while (t > stops[i + 1][0]) i++;
  const x = (t - stops[i][0]) / h[i];
  const x2 = x * x;
  const x3 = x2 * x;
  return (
    (2 * x3 - 3 * x2 + 1) * stops[i][1] +
    (x3 - 2 * x2 + x) * h[i] * m[i] +
    (-2 * x3 + 3 * x2) * stops[i + 1][1] +
    (x3 - x2) * h[i] * m[i + 1]
  );
};

/** Critically-damped-ish springs: refined settle, no cartoon bounce. */
export const SOFT = {damping: 26, stiffness: 120, mass: 1} as const;
export const SNAP = {damping: 22, stiffness: 210, mass: 0.9} as const;

/** Spring that starts at `start` seconds (value 0 before, → 1 after). */
export const spr = (t: number, start: number, fps: number, config: {damping: number; stiffness: number; mass: number} = SOFT) =>
  spring({frame: Math.max(0, (t - start) * fps), fps, config});

/** Deterministic pseudo-random in [0,1) from an integer seed (never use Math.random). */
export const hash01 = (n: number) => {
  const s = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return s - Math.floor(s);
};

export const deg = (rad: number) => (rad * 180) / Math.PI;
