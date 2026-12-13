// Render still frames at given times (seconds) — bundles once, then renders each.
//   node scripts/stills.mjs <outDir> <t1,t2,...> [--comp=LumiPreview] [--scale=1] [--jpeg]
// Example: node scripts/stills.mjs /tmp/qa 2.5,8,16
import path from 'node:path';
import {existsSync, mkdirSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import {bundle} from '@remotion/bundler';
import {renderStill, selectComposition} from '@remotion/renderer';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2);
const flag = (name, def) => args.find((a) => a.startsWith(`--${name}=`))?.split('=')[1] ?? def;
const [outDir, timesArg] = args.filter((a) => !a.startsWith('--'));
if (!outDir || !timesArg) {
  console.error('usage: node scripts/stills.mjs <outDir> <t1,t2,...> [--comp=LumiPreview] [--scale=1]');
  process.exit(1);
}
const comp = flag('comp', 'LumiPreview');
const jpeg = args.includes('--jpeg');
mkdirSync(outDir, {recursive: true});

const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const gl = flag('gl', null);
const browser = {
  ...(existsSync(CHROME) ? {browserExecutable: CHROME, chromeMode: 'chrome-for-testing'} : {}),
  ...(gl ? {chromiumOptions: {gl}} : {}),
};

const serveUrl = await bundle({entryPoint: path.join(root, 'src/index.ts'), publicDir: path.join(root, 'public')});
const inputProps = {audio: false};
const composition = await selectComposition({serveUrl, id: comp, inputProps, ...browser});

for (const tStr of timesArg.split(',')) {
  const t = Number(tStr);
  const frame = Math.min(composition.durationInFrames - 1, Math.round(t * composition.fps));
  const out = path.join(outDir, `${comp}_${String(t).replace('.', 'p')}s${gl ? '_' + gl : ''}.${jpeg ? 'jpg' : 'png'}`);
  const t0 = Date.now();
  await renderStill({
    composition,
    serveUrl,
    output: out,
    frame,
    inputProps,
    imageFormat: jpeg ? 'jpeg' : 'png',
    scale: Number(flag('scale', '1')),
    ...browser,
  });
  console.log(`t=${t}s frame=${frame} -> ${out}  (${((Date.now() - t0) / 1000).toFixed(1)}s)`);
}
