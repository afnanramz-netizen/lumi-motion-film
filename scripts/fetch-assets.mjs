// Downloads the photography listed in scripts/assets.manifest.json from Wikimedia
// Commons, resizes each to at most 3840px wide (4K-ready) into public/images/, and
// writes CREDITS.md using the licence data Commons reports for each file.
//
//   node scripts/fetch-assets.mjs            # fetch anything missing
//   node scripts/fetch-assets.mjs --force    # re-download everything
import {existsSync, mkdirSync, readFileSync, writeFileSync, statSync} from 'node:fs';
import {spawnSync} from 'node:child_process';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const force = process.argv.includes('--force');
const manifest = JSON.parse(readFileSync(path.join(root, 'scripts/assets.manifest.json'), 'utf8'));
const rawDir = path.join(root, 'scripts/.raw');
const outDir = path.join(root, 'public/images');
mkdirSync(rawDir, {recursive: true});
mkdirSync(outDir, {recursive: true});

const UA = {'User-Agent': 'LumiFilmBuild/1.0 (asset fetch script)'};
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const strip = (s = '') => s.replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();

async function getJson(url) {
  for (let a = 0; a < 6; a++) {
    const res = await fetch(url, {headers: UA});
    const text = await res.text();
    try {
      return JSON.parse(text);
    } catch {
      await sleep(6000 * (a + 1));
    }
  }
  throw new Error('Commons API kept rate-limiting');
}

const titles = manifest.map((m) => `File:${m.title}`).join('|');
const info = await getJson(
  'https://commons.wikimedia.org/w/api.php?' +
    new URLSearchParams({
      action: 'query',
      format: 'json',
      prop: 'imageinfo',
      iiprop: 'url|size|mime|extmetadata',
      titles,
    }),
);
const byTitle = new Map(Object.values(info.query.pages).map((p) => [p.title.replace(/^File:/, ''), p]));
// The API normalises titles; build a lenient lookup.
const norm = (s) => s.replace(/_/g, ' ').toLowerCase();
const lookup = (t) => [...byTitle.entries()].find(([k]) => norm(k) === norm(t))?.[1];

const credits = [];
for (const item of manifest) {
  const page = lookup(item.title);
  const ii = page?.imageinfo?.[0];
  if (!ii) {
    console.error(`MISSING on Commons: ${item.title}`);
    process.exitCode = 1;
    continue;
  }
  const meta = ii.extmetadata ?? {};
  const license = meta.LicenseShortName?.value ?? 'unknown';
  if (!/^(CC0|Public domain|CC BY [\d.]+)$/i.test(license)) {
    console.error(`Licence not permitted for ${item.file}: ${license}`);
    process.exitCode = 1;
    continue;
  }
  const dest = path.join(outDir, item.file);
  const raw = path.join(rawDir, item.file);
  if (force || !existsSync(dest)) {
    let ok = false;
    for (let a = 0; a < 6 && !ok; a++) {
      const res = await fetch(ii.url, {headers: UA});
      if (res.ok) {
        writeFileSync(raw, Buffer.from(await res.arrayBuffer()));
        ok = true;
      } else {
        await sleep(5000 * (a + 1));
      }
    }
    if (!ok) throw new Error(`download failed: ${item.file}`);
    const r = spawnSync('sips', ['-Z', '3840', '-s', 'format', 'jpeg', '-s', 'formatOptions', '90', raw, '--out', dest], {encoding: 'utf8'});
    if (r.status !== 0) throw new Error(`sips failed for ${item.file}: ${r.stderr}`);
    await sleep(1500);
  }
  const dims = spawnSync('sips', ['-g', 'pixelWidth', '-g', 'pixelHeight', dest], {encoding: 'utf8'}).stdout;
  const w = /pixelWidth: (\d+)/.exec(dims)?.[1];
  const h = /pixelHeight: (\d+)/.exec(dims)?.[1];
  console.log(`${item.file.padEnd(20)} ${w}x${h}  ${(statSync(dest).size / 1e6).toFixed(1)} MB  ${license}`);
  credits.push({
    file: item.file,
    use: item.use,
    title: item.title,
    artist: strip(meta.Artist?.value) || 'unknown',
    license,
    licenseUrl: meta.LicenseUrl?.value ?? '',
    page: ii.descriptionurl,
  });
}

const md = [
  '# Photography credits',
  '',
  'All photographs are from [Wikimedia Commons](https://commons.wikimedia.org) under CC0 / public-domain-style or',
  'CC BY licences, which allow reuse (including commercial) provided attribution is given where required.',
  'Images were resized to at most 3840 px wide; no other edits. Regenerate with `npm run assets`.',
  '',
  '| Local file | Used for | Photographer / author | Licence | Source |',
  '|---|---|---|---|---|',
  ...credits.map(
    (c) =>
      `| \`public/images/${c.file}\` | ${c.use} | ${c.artist} | ${c.licenseUrl ? `[${c.license}](${c.licenseUrl})` : c.license} | [${c.title}](${c.page}) |`,
  ),
  '',
  'LUMI is a fictional concept product. The photographs depict real places and are not endorsements.',
  '',
].join('\n');
writeFileSync(path.join(root, 'CREDITS.md'), md);
console.log('wrote CREDITS.md');
