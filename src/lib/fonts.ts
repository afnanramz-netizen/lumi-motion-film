import {continueRender, delayRender, staticFile} from 'remotion';

type Face = {family: string; file: string; weight: number; style?: 'normal' | 'italic'};

// Local woff2 files in public/fonts (copied by `npm run fonts`).
const FACES: Face[] = [
  {family: 'Cormorant Garamond', file: 'cormorant-garamond-latin-300-normal.woff2', weight: 300},
  {family: 'Cormorant Garamond', file: 'cormorant-garamond-latin-400-normal.woff2', weight: 400},
  {family: 'Cormorant Garamond', file: 'cormorant-garamond-latin-500-normal.woff2', weight: 500},
  {family: 'Cormorant Garamond', file: 'cormorant-garamond-latin-600-normal.woff2', weight: 600},
  {family: 'Cormorant Garamond', file: 'cormorant-garamond-latin-300-italic.woff2', weight: 300, style: 'italic'},
  {family: 'Cormorant Garamond', file: 'cormorant-garamond-latin-400-italic.woff2', weight: 400, style: 'italic'},
  {family: 'Cormorant Garamond', file: 'cormorant-garamond-latin-500-italic.woff2', weight: 500, style: 'italic'},
  {family: 'Manrope', file: 'manrope-latin-300-normal.woff2', weight: 300},
  {family: 'Manrope', file: 'manrope-latin-400-normal.woff2', weight: 400},
  {family: 'Manrope', file: 'manrope-latin-500-normal.woff2', weight: 500},
  {family: 'Manrope', file: 'manrope-latin-600-normal.woff2', weight: 600},
  {family: 'Manrope', file: 'manrope-latin-700-normal.woff2', weight: 700},
  {family: 'Manrope', file: 'manrope-latin-800-normal.woff2', weight: 800},
];

let started = false;

/** Loads every font before the first frame is captured (frame-accurate typography). */
export const loadLumiFonts = () => {
  if (started || typeof document === 'undefined') return;
  started = true;
  const handle = delayRender('Loading LUMI fonts', {timeoutInMilliseconds: 60000});
  Promise.all(
    FACES.map(async (f) => {
      const face = new FontFace(f.family, `url(${staticFile(`fonts/${f.file}`)}) format('woff2')`, {
        weight: String(f.weight),
        style: f.style ?? 'normal',
      });
      await face.load();
      document.fonts.add(face);
    }),
  )
    .catch((err) => console.error('Font load failed', err))
    .finally(() => continueRender(handle));
};

loadLumiFonts();
