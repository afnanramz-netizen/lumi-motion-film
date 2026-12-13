// In-app photos are drawn at ≤ ~1000 px wide even in the 4K render, so the phone screens use
// right-sized 2000 px copies (public/images/ui/). Decoding full 3840 px originals for every tiny
// card made 4K renders glitch (a browser tab would intermittently fail to paint the phone screen).
// The cinematic intro keeps using the full-resolution original.
//   npm run ui-images
import {existsSync, mkdirSync, readdirSync} from 'node:fs';
import {spawnSync} from 'node:child_process';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const src = path.join(root, 'public/images');
const dst = path.join(src, 'ui');
const MAX = 2000;
const SKIP = new Set(['maldives-sunset.jpg']); // full-frame, used at full res by the intro

mkdirSync(dst, {recursive: true});
for (const f of readdirSync(src)) {
  if (!/\.jpe?g$/i.test(f) || SKIP.has(f)) continue;
  const r = spawnSync('sips', ['-Z', String(MAX), '--setProperty', 'format', 'jpeg', '--setProperty', 'formatOptions', '88', path.join(src, f), '--out', path.join(dst, f)], {encoding: 'utf8'});
  if (r.status !== 0 || !existsSync(path.join(dst, f))) {
    console.error(`failed: ${f}\n${r.stderr}`);
    process.exit(1);
  }
  console.log(`ui/${f}`);
}
