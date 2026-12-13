// Render ONE scene to a quick 1080p/30 MP4 for debugging.
//   npm run render:scene -- explore
//   npm run render:scene -- list
import {spawnSync} from 'node:child_process';
import {mkdirSync} from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SCENES = {
  intro: 'Scene01-Intro',
  reveal: 'Scene02-ProductReveal',
  explore: 'Scene03-Explore',
  booking: 'Scene04-Booking',
  confirm: 'Scene05-Confirmation',
  final: 'Scene06-Final',
};
const key = process.argv[2];
if (!key || key === 'list' || !SCENES[key]) {
  console.log('Usage: npm run render:scene -- <scene>\nScenes: ' + Object.keys(SCENES).join(', '));
  process.exit(key && key !== 'list' ? 1 : 0);
}
mkdirSync(path.join(root, 'out/scenes'), {recursive: true});
const out = path.join(root, `out/scenes/${SCENES[key]}.mp4`);
const r = spawnSync('npx', ['remotion', 'render', 'src/index.ts', SCENES[key], out, '--concurrency=6'], {cwd: root, stdio: 'inherit'});
process.exit(r.status ?? 1);
