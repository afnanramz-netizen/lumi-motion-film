// QC for rendered videos: container facts, black-frame scan, audio levels.
//   npm run verify                 → checks out/LUMI-Final-4K.mp4 and out/LUMI-Preview-1080p.mp4
//   node scripts/verify.mjs <file> [expectedW expectedH expectedFps expectedSeconds]
import {existsSync, statSync} from 'node:fs';
import {spawnSync} from 'node:child_process';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {findDroppedFrames} from './lib/glitch.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const BIN = path.join(process.env.HOME, '.local/bin');
const ffprobe = existsSync(path.join(BIN, 'ffprobe')) ? path.join(BIN, 'ffprobe') : 'ffprobe';
const ffmpeg = existsSync(path.join(BIN, 'ffmpeg')) ? path.join(BIN, 'ffmpeg') : 'ffmpeg';

const TARGETS = [
  ['out/LUMI-Final-4K.mp4', 3840, 2160, 60, 45],
  ['out/LUMI-Preview-1080p.mp4', 1920, 1080, 30, 45],
];

const run = (cmd, args) => spawnSync(cmd, args, {encoding: 'utf8', maxBuffer: 64 * 1024 * 1024});
const check = (label, ok, detail) => {
  console.log(`  ${ok ? '✔' : '✘'} ${label.padEnd(26)} ${detail}`);
  return ok;
};

function verify(file, w, h, fps, secs) {
  const abs = path.resolve(root, file);
  console.log(`\n${path.relative(root, abs)}`);
  if (!existsSync(abs)) return check('file exists', false, 'missing');
  let ok = check('file exists', true, `${(statSync(abs).size / 1048576).toFixed(1)} MB`);

  const probe = JSON.parse(run(ffprobe, ['-v', 'error', '-print_format', 'json', '-show_format', '-show_streams', abs]).stdout);
  const v = probe.streams.find((s) => s.codec_type === 'video');
  const a = probe.streams.find((s) => s.codec_type === 'audio');
  const [fn, fd] = v.avg_frame_rate.split('/').map(Number);
  const realFps = fn / fd;
  const dur = Number(probe.format.duration);
  ok = check('codec', v.codec_name === 'h264', `${v.codec_name} ${v.pix_fmt}`) && ok;
  ok = check('resolution', v.width === w && v.height === h, `${v.width}×${v.height}`) && ok;
  ok = check('frame rate', Math.abs(realFps - fps) < 0.01, `${realFps} fps`) && ok;
  ok = check('duration', Math.abs(dur - secs) < 0.1, `${dur.toFixed(3)} s (${v.nb_frames ?? '?'} frames)`) && ok;
  ok = check('audio track', !!a, a ? `${a.codec_name} ${a.sample_rate} Hz ${a.channels}ch` : 'none') && ok;

  const bd = run(ffmpeg, ['-hide_banner', '-nostats', '-i', abs, '-vf', 'blackdetect=d=0.05:pix_th=0.04', '-an', '-f', 'null', '-']);
  const blacks = [...(bd.stderr || '').matchAll(/black_start:([\d.]+) black_end:([\d.]+)/g)].map((m) => [Number(m[1]), Number(m[2])]);
  // black is expected only at the very start (fade-in) and end (fade-out)
  const bad = blacks.filter(([s, e]) => s > 1.0 && e < secs - 1.6);
  ok = check('no unexpected black', bad.length === 0, bad.length ? bad.map(([s, e]) => `${s.toFixed(2)}–${e.toFixed(2)}s`).join(', ') : blacks.length ? `only intro/outro fades (${blacks.map(([s, e]) => `${s.toFixed(1)}–${e.toFixed(1)}s`).join(', ')})` : 'none') && ok;

  // Frame stability: a browser tab that fails to paint a layer yields a frame that differs hugely from both neighbours.
  const glitches = findDroppedFrames(abs);
  ok = check('no dropped-layer frames', glitches.length === 0, glitches.length ? `${glitches.length} suspect frames: ${glitches.slice(0, 12).join(', ')}${glitches.length > 12 ? '…' : ''} (t≈${(glitches[0] / fps).toFixed(2)}s)` : 'none') && ok;

  if (a) {
    const vd = run(ffmpeg, ['-hide_banner', '-nostats', '-i', abs, '-vn', '-af', 'volumedetect', '-f', 'null', '-']).stderr || '';
    const mean = /mean_volume: (-?[\d.]+)/.exec(vd)?.[1];
    const max = /max_volume: (-?[\d.]+)/.exec(vd)?.[1];
    ok = check('audio levels', Number(max) < -0.5 && Number(mean) > -40, `mean ${mean} dB, peak ${max} dB`) && ok;
    const sd = run(ffmpeg, ['-hide_banner', '-nostats', '-i', abs, '-vn', '-af', 'silencedetect=n=-55dB:d=2', '-f', 'null', '-']).stderr || '';
    const silences = [...sd.matchAll(/silence_start: ([\d.]+)/g)].map((m) => Number(m[1])).filter((s) => s < secs - 2.5);
    ok = check('no mid-film silence', silences.length === 0, silences.length ? `silence at ${silences.join(', ')} s` : 'none') && ok;
  }
  return ok;
}

const args = process.argv.slice(2);
let all = true;
if (args.length) {
  const [file, w, h, fps, secs] = args;
  all = verify(file, Number(w ?? 3840), Number(h ?? 2160), Number(fps ?? 60), Number(secs ?? 45));
} else {
  for (const t of TARGETS) all = verify(...t) && all;
}
console.log(all ? '\nAll checks passed.' : '\nSome checks FAILED.');
process.exit(all ? 0 : 1);
