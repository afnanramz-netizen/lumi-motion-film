import {mixColor} from '../lib/color';
import {clamp, ease, prog, smooth} from '../lib/motion';
import {COLORS} from './brand';

/**
 * The master timeline, in SECONDS of the 45 s film. Scenes may overlap slightly for
 * transitions. To lengthen/shorten the film, edit here (and `FILM.duration`).
 */
export const FILM = {duration: 45, width: 1920, height: 1080} as const;

export const SCENES = {
  intro: {from: 0, to: 5.4},
  reveal: {from: 4.3, to: 12.0},
  explore: {from: 12.0, to: 20.0},
  booking: {from: 20.0, to: 29.0},
  confirm: {from: 29.0, to: 37.4},
  final: {from: 36.2, to: FILM.duration},
} as const;
export type SceneKey = keyof typeof SCENES;

export const inScene = (t: number, key: SceneKey, pad = 0) => t >= SCENES[key].from - pad && t < SCENES[key].to + pad;

/** Where the iris reveal opens (stage px) and when. */
export const IRIS = {start: 4.3, end: 5.4, center: [1370, 600] as [number, number]};

export type PhonePose = {
  x: number;
  y: number;
  scale: number;
  rotX: number;
  rotY: number;
  rotZ: number;
  opacity: number;
  /** 0 = black glass, 1 = screen lit */
  screenOn: number;
};

/**
 * The hero phone's camera path for scenes 02–05. One function of global time means
 * every scene boundary is seamless: scene N ends on the exact pose scene N+1 starts on.
 */
export const phonePose = (t: number): PhonePose => {
  const x = smooth(t, [[5, 480], [7.5, 405], [10, 175], [12, 0], [30.6, 0], [32.9, -400], [36.2, -400], [37.3, -400]]);
  const y = smooth(t, [[5, 160], [6.6, 62], [9, 28], [12, 0], [36.0, 0], [37.3, 70]]);
  const scale = smooth(t, [[5, 0.66], [7.5, 0.78], [10, 0.95], [12, 1.06], [20, 1.1], [29, 1.13], [30.6, 1.13], [32.9, 0.99], [36.2, 0.97], [37.3, 0.9]]);
  const rotY = smooth(t, [[5, -54], [7, -42], [9, -22], [11, -6], [12, 0], [30.6, 0], [32.9, 15], [37.3, 19]]);
  const rotX = smooth(t, [[5, 22], [7, 15], [9, 8], [11, 2.5], [12, 0], [30.6, 0], [32.9, 3], [37.3, 5]]);
  const rotZ = smooth(t, [[5, -11], [7, -8], [9, -4], [11, -1], [12, 0], [30.6, 0], [32.9, -1.6], [37.3, -2]]);

  // Gentle handheld-style "breathing" while the phone is front-on (scenes 03–05).
  const breathe = prog(t, 11.6, 13.4, ease.inOut);
  const dRotY = Math.sin(t * 0.85) * 2.4 * breathe;
  const dRotX = Math.sin(t * 0.63 + 1.1) * 0.9 * breathe;
  const dY = Math.sin(t * 0.7 + 0.4) * 5 * breathe;

  const opacity = prog(t, 5.0, 5.9, ease.out) * (1 - prog(t, 36.4, 37.2, ease.in));
  return {
    x,
    y: y + dY,
    scale,
    rotX: rotX + dRotX,
    rotY: rotY + dRotY,
    rotZ,
    opacity,
    screenOn: prog(t, 6.3, 7.0, ease.inOut),
  };
};

const BG_STOPS: Array<[number, string]> = [
  [4.3, '#F6F2EA'],
  [12, '#F3EDE1'],
  [20, '#EAE1CF'],
  [27, '#E1D5BE'],
  [29.2, '#D8CBB1'],
  [31.4, COLORS.navy],
  [37.4, COLORS.navy],
];

/** A twilight blue the stage passes through on its way to navy — a straight sand→navy mix goes muddy grey. */
const DUSK = '#5A6C82';

export const stageColor = (t: number) => {
  if (t <= BG_STOPS[0][0]) return BG_STOPS[0][1];
  for (let i = 1; i < BG_STOPS.length; i++) {
    if (t <= BG_STOPS[i][0]) {
      const [t0, c0] = BG_STOPS[i - 1];
      const [t1, c1] = BG_STOPS[i];
      const p = prog(t, t0, t1, ease.inOut);
      if (c1 === COLORS.navy && c0 !== COLORS.navy) {
        return p < 0.5 ? mixColor(c0, DUSK, p / 0.5) : mixColor(DUSK, c1, (p - 0.5) / 0.5);
      }
      return mixColor(c0, c1, p);
    }
  }
  return BG_STOPS[BG_STOPS.length - 1][1];
};

/** 0 on the light studio, 1 once the stage has gone midnight navy (scene 05+). */
export const darkness = (t: number) => clamp(prog(t, 29.2, 31.4, ease.inOut));
