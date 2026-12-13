// Detects "dropped-layer" frames in a rendered video: a frame (or short run of frames) where a browser tab
// momentarily failed to paint — a phone screen or the whole phone vanishes for a moment.
//
// Signature, independent of how bright the missing thing is: the run differs from the frame BEFORE it and
// from the frame AFTER it, yet those two good frames resemble each other. With y(n) = mean luma difference
// between frames:   step-in  = y(i, i-1),  step-out = y(i+L, i+L-1),  span = y(i+L, i-1)
// a dropped run of L frames has  min(step-in, step-out)  >>  span.   Smooth motion never does (span ≥ steps).
import {existsSync} from 'node:fs';
import {spawnSync} from 'node:child_process';
import path from 'node:path';

const BIN = path.join(process.env.HOME ?? '', '.local/bin');
export const FFMPEG = existsSync(path.join(BIN, 'ffmpeg')) ? path.join(BIN, 'ffmpeg') : 'ffmpeg';

const SPAN_RATIO = 1.3; // steps must exceed the span (net change over the run) by this factor
const LOCAL_RATIO = 2.0; // ...and exceed the local typical per-frame motion by this factor
const FLOOR = 1.5; // ignore anything below this mean-luma change (encoder noise)
const MAX_RUN = 3; // longest dropped run (in frames) we look for

/** YDIF (mean |luma diff| vs previous frame in the stream) for frames n where n % k == r. */
function series(file, k, r) {
  const sel = k === 1 ? '' : `select='eq(mod(n\\,${k})\\,${r})',`;
  const res = spawnSync(FFMPEG, ['-hide_banner', '-nostats', '-i', file, '-an', '-fps_mode', 'passthrough', '-vf', `${sel}scale=480:-1,signalstats,metadata=print:key=lavfi.signalstats.YDIF`, '-f', 'null', '-'], {encoding: 'utf8', maxBuffer: 256 * 1024 * 1024});
  return [...(res.stderr || '').matchAll(/YDIF=([\d.]+)/g)].map((m) => Number(m[1]));
}

/** @returns {number[]} index of the first frame of every suspect run */
export function findDroppedFrames(file) {
  const step = series(file, 1, 0); // step[n] = diff(n, n-1)
  const N = step.length;
  const span = {}; // span[k][n] = diff(n, n-k)
  for (let k = 2; k <= MAX_RUN + 1; k++) {
    span[k] = new Array(N).fill(Infinity);
    for (let r = 0; r < k; r++) {
      const s = series(file, k, r);
      for (let j = 1; j < s.length; j++) span[k][r + j * k] = s[j];
    }
  }
  // typical per-frame motion around each frame (median is immune to the isolated spikes we are hunting)
  const local = step.map((_, i) => {
    const w = step.slice(Math.max(0, i - 6), i + 7).sort((a, b) => a - b);
    return w[Math.floor(w.length / 2)];
  });
  const found = [];
  for (let L = 1; L <= MAX_RUN; L++) {
    for (let i = 1; i + L < N; i++) {
      const lim = Math.max(FLOOR, SPAN_RATIO * span[L + 1][i + L], LOCAL_RATIO * local[i]);
      if (step[i] > lim && step[i + L] > lim) found.push(i);
    }
  }
  return [...new Set(found)].sort((a, b) => a - b);
}
