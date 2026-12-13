// Copies the Latin woff2 files we use from the @fontsource packages into
// public/fonts so renders never depend on a remote font CDN.
// Both families are licensed under the SIL Open Font License 1.1.
import {copyFileSync, mkdirSync, existsSync, writeFileSync} from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const out = path.join(root, 'public/fonts');
mkdirSync(out, {recursive: true});

const wanted = [
  ['cormorant-garamond', ['300-normal', '400-normal', '500-normal', '600-normal', '300-italic', '400-italic', '500-italic']],
  ['manrope', ['300-normal', '400-normal', '500-normal', '600-normal', '700-normal', '800-normal']],
];

for (const [pkg, variants] of wanted) {
  for (const v of variants) {
    const file = `${pkg}-latin-${v}.woff2`;
    const src = path.join(root, 'node_modules/@fontsource', pkg, 'files', file);
    if (!existsSync(src)) throw new Error(`missing ${src} (run npm install)`);
    copyFileSync(src, path.join(out, file));
    console.log('copied', file);
  }
}

writeFileSync(
  path.join(out, 'LICENSE.txt'),
  'Cormorant Garamond (Christian Thalmann / Catharsis Fonts) and Manrope (Mikhail Sharanda)\n' +
    'are licensed under the SIL Open Font License 1.1: https://openfontlicense.org\n' +
    'Files are the Latin subsets distributed by Fontsource (@fontsource/*).\n',
);
