// Robust render (self-healing).
//
// Long single-process renders can, rarely, lose a frame: a browser tab momentarily paints nothing and that
// frame comes out wrong (a phone vanishes / goes black). So the film is rendered in short chunks, stitched
// losslessly, scanned for such frames, and only the chunks that contain one are re-rendered — repeated until
// the scan is clean.
//
//   npm run render:final       → out/LUMI-Final-4K.mp4      (LumiFinal, 4K/60)
//   npm run render:preview     → out/LUMI-Preview-1080p.mp4 (LumiPreview, 1080p/30)
//   node scripts/render-robust.mjs --comp=LumiFinal --fps=60 --out=out/LUMI-Final-4K.mp4 [--concurrency=2] [--chunk-seconds=5]
import {existsSync, mkdirSync, readFileSync, renameSync, rmSync, writeFileSync} from 'node:fs';
import {spawnSync} from 'node:child_process';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {FFMPEG, findDroppedFrames} from './lib/glitch.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const arg = (name, def) => process.argv.find((a) => a.startsWith(`--${name}=`))?.split('=')[1] ?? def;
const COMP = arg('comp', 'LumiFinal');
const FPS = Number(arg('fps', 60));
const CHUNK = Math.round(Number(arg('chunk-seconds', 5)) * FPS); // frames per chunk
const CONC = Number(arg('concurrency', FPS === 60 ? 4 : 6));
const MAX_PASSES = Number(arg('passes', 5));
const SECONDS = Number(/duration:\s*(\d+)/.exec(readFileSync(path.join(root, 'src/data/timeline.ts'), 'utf8'))[1]);
const TOTAL = SECONDS * FPS;
const OUT = path.join(root, arg('out', 'out/LUMI-Final-4K.mp4'));
const WORK = path.join(root, `out/.render-${COMP}`);
mkdirSync(WORK, {recursive: true});

const log = (m) => console.log(`[${new Date().toLocaleTimeString()}] ${m}`);
const run = (cmd, args) => spawnSync(cmd, args, {cwd: root, encoding: 'utf8', maxBuffer: 64 * 1024 * 1024});
const nChunks = Math.ceil(TOTAL / CHUNK);
const chunkFile = (k) => path.join(WORK, `chunk_${String(k).padStart(2, '0')}.mp4`);

function renderChunk(k) {
  const from = k * CHUNK;
  const to = Math.min(TOTAL, from + CHUNK) - 1;
  const t0 = Date.now();
  const r = run('npx', ['remotion', 'render', 'src/index.ts', COMP, chunkFile(k), `--frames=${from}-${to}`, `--concurrency=${CONC}`, '--muted', '--log=error']);
  if (r.status !== 0) throw new Error(`chunk ${k} failed:\n${r.stderr || r.stdout}`);
  log(`chunk ${k + 1}/${nChunks}  frames ${from}–${to}  (${((Date.now() - t0) / 1000).toFixed(0)} s)`);
}

function assemble() {
  const list = path.join(WORK, 'list.txt');
  writeFileSync(list, Array.from({length: nChunks}, (_, k) => `file '${chunkFile(k)}'`).join('\n'));
  const video = path.join(WORK, 'video.mp4');
  let r = run(FFMPEG, ['-y', '-loglevel', 'error', '-f', 'concat', '-safe', '0', '-i', list, '-c', 'copy', video]);
  if (r.status !== 0) throw new Error(`concat failed:\n${r.stderr}`);
  const audio = path.join(WORK, 'audio.aac');
  if (!existsSync(audio)) {
    r = run('npx', ['remotion', 'render', 'src/index.ts', COMP, audio, '--codec=aac', '--log=error']);
    if (r.status !== 0) throw new Error(`audio render failed:\n${r.stderr || r.stdout}`);
  }
  const muxed = path.join(WORK, 'master.mp4');
  r = run(FFMPEG, ['-y', '-loglevel', 'error', '-i', video, '-i', audio, '-map', '0:v', '-map', '1:a', '-c', 'copy', '-movflags', '+faststart', muxed]);
  if (r.status !== 0) throw new Error(`mux failed:\n${r.stderr}`);
  return muxed;
}

log(`${COMP}: ${TOTAL} frames @ ${FPS} fps in ${nChunks} chunks of ${CHUNK}, concurrency ${CONC}`);
const redo = new Set(Array.from({length: nChunks}, (_, k) => k));
let clean = false;
for (let pass = 1; pass <= MAX_PASSES && !clean; pass++) {
  log(`pass ${pass}: rendering ${redo.size} chunk(s)`);
  for (const k of [...redo].sort((a, b) => a - b)) renderChunk(k);
  redo.clear();
  const master = assemble();
  log('scanning for dropped frames…');
  const bad = findDroppedFrames(master);
  if (bad.length === 0) {
    clean = true;
    renameSync(master, OUT);
    log(`clean ✔  → ${path.relative(root, OUT)}`);
  } else {
    for (const f of bad) redo.add(Math.min(nChunks - 1, Math.floor(f / CHUNK)));
    log(`dropped frames at ${bad.join(', ')} → re-rendering chunk(s) ${[...redo].map((k) => k + 1).join(', ')}`);
  }
}
if (!clean) {
  console.error(`Still dropping frames after ${MAX_PASSES} passes — try --concurrency=2.`);
  process.exit(1);
}
rmSync(WORK, {recursive: true, force: true});
