import {ease, prog} from '../lib/motion';

/**
 * The scripted app demo (global seconds). Screens are pure views of this state; the
 * finger and the scrolling content read the same numbers so they can never drift apart.
 * Coordinates are in the phone's 390×844 screen space.
 */
export const D = {
  homeWake: 6.7,
  homeFlick: {t0: 9.5, t1: 11.1, to: 380},
  tapExplore: 11.85,
  exploreSlide: {t0: 12.0, t1: 12.85},
  /** local t=0 for the Explore screen */
  E0: 12.25,
  tapSearch: 13.3,
  focus: {t0: 13.35, t1: 13.9},
  typing: {t0: 13.85, t1: 14.7, text: 'Sunsets'},
  exploreFlick: {t0: 14.95, t1: 16.45, to: 560},
  tapBeaches: 16.85,
  exploreUp: {t0: 16.9, t1: 17.8},
  tapMaldives: 18.1,
  expandDest: {t0: 18.15, t1: 19.0},
  /** local t=0 for Destination */
  D0: 19.0,
  destFlick: {t0: 20.4, t1: 21.8, to: 550},
  tapHotel: 22.1,
  expandHotel: {t0: 22.15, t1: 23.05},
  /** local t=0 for Hotel */
  H0: 22.85,
  swipe1: {t0: 23.5, t1: 24.1},
  swipe2: {t0: 24.3, t1: 24.9},
  hotelFlick: {t0: 25.1, t1: 26.0, to: 330},
  tapReserve: 26.3,
  bookingSlide: {t0: 26.35, t1: 27.1},
  /** local t=0 for Booking */
  B0: 26.5,
  tapDate: 27.4,
  dates: {t0: 27.45, t1: 27.95},
  tapGuests: 28.15,
  guests: {t0: 28.2, t1: 28.5},
  tapRoom: 28.75,
  room: {t0: 28.8, t1: 29.25},
  tapConfirm: 29.7,
  spinner: {t0: 29.85, t1: 30.65},
  confirmIn: {t0: 30.6, t1: 31.3},
  /** local t=0 for Confirmation */
  C0: 30.8,
} as const;

// ---- scroll / state curves -------------------------------------------------
const momentum = (gt: number, f: {t0: number; t1: number}, to: number) => to * prog(gt, f.t0 + 0.04, f.t1, ease.out);

export const homeScroll = (gt: number) => momentum(gt, D.homeFlick, D.homeFlick.to);

export const exploreScroll = (gt: number) =>
  momentum(gt, D.exploreFlick, D.exploreFlick.to) - D.exploreFlick.to * prog(gt, D.exploreUp.t0, D.exploreUp.t1, ease.inOut);

export const destScroll = (gt: number) => momentum(gt, D.destFlick, D.destFlick.to);

export const hotelScroll = (gt: number) => momentum(gt, D.hotelFlick, D.hotelFlick.to);

/** carousel position as a float: 0 → 1 → 2 */
export const hotelCarousel = (gt: number) =>
  prog(gt, D.swipe1.t0, D.swipe1.t1, ease.out) + prog(gt, D.swipe2.t0, D.swipe2.t1, ease.out);

// ---- touch gestures --------------------------------------------------------
export type Gesture =
  | {kind: 'tap'; t: number; x: number; y: number}
  | {kind: 'flick'; t: number; x: number; y: number; dx: number; dy: number; dur: number};

export const GESTURES: Gesture[] = [
  {kind: 'flick', t: D.homeFlick.t0, x: 262, y: 640, dx: 0, dy: -300, dur: 0.5},
  {kind: 'tap', t: D.tapExplore, x: 117, y: 788},
  {kind: 'tap', t: D.tapSearch, x: 170, y: 158},
  {kind: 'flick', t: D.exploreFlick.t0, x: 262, y: 650, dx: 0, dy: -310, dur: 0.5},
  {kind: 'tap', t: D.tapBeaches, x: 38, y: 217},
  {kind: 'tap', t: D.tapMaldives, x: 195, y: 406},
  {kind: 'flick', t: D.destFlick.t0, x: 262, y: 660, dx: 0, dy: -300, dur: 0.5},
  {kind: 'tap', t: D.tapHotel, x: 195, y: 492},
  {kind: 'flick', t: D.swipe1.t0, x: 310, y: 200, dx: -190, dy: 0, dur: 0.38},
  {kind: 'flick', t: D.swipe2.t0, x: 310, y: 200, dx: -190, dy: 0, dur: 0.38},
  {kind: 'flick', t: D.hotelFlick.t0, x: 262, y: 650, dx: 0, dy: -240, dur: 0.45},
  {kind: 'tap', t: D.tapReserve, x: 258, y: 792},
  {kind: 'tap', t: D.tapDate, x: 62, y: 353},
  {kind: 'tap', t: D.tapGuests, x: 332, y: 440},
  {kind: 'tap', t: D.tapRoom, x: 283, y: 538},
  {kind: 'tap', t: D.tapConfirm, x: 195, y: 764},
];

export type FingerState = {x: number; y: number; alpha: number; press: number; ripple: number};

const gestureState = (g: Gesture, gt: number): FingerState | null => {
  if (g.kind === 'tap') {
    if (gt < g.t - 0.65 || gt > g.t + 0.7) return null;
    const appear = prog(gt, g.t - 0.6, g.t - 0.14, ease.out);
    const press = prog(gt, g.t - 0.09, g.t + 0.03, ease.out) * (1 - prog(gt, g.t + 0.03, g.t + 0.24, ease.inOut));
    const leave = prog(gt, g.t + 0.26, g.t + 0.62, ease.inOut);
    return {
      x: g.x + 40 * (1 - appear) + 10 * leave,
      y: g.y + 78 * (1 - appear) + 26 * leave,
      alpha: appear * (1 - leave),
      press,
      ripple: prog(gt, g.t, g.t + 0.5, ease.out),
    };
  }
  if (gt < g.t - 0.5 || gt > g.t + g.dur + 0.55) return null;
  const appear = prog(gt, g.t - 0.46, g.t - 0.08, ease.out);
  const move = prog(gt, g.t, g.t + g.dur, ease.out);
  const press = prog(gt, g.t - 0.08, g.t + 0.02, ease.out) * (1 - prog(gt, g.t + g.dur, g.t + g.dur + 0.18, ease.inOut));
  const leave = prog(gt, g.t + g.dur + 0.1, g.t + g.dur + 0.5, ease.inOut);
  return {
    x: g.x + g.dx * move + 30 * (1 - appear),
    y: g.y + g.dy * move + 62 * (1 - appear),
    alpha: appear * (1 - leave),
    press,
    ripple: 0,
  };
};

export const fingerAt = (gt: number): FingerState | null => {
  for (const g of GESTURES) {
    const s = gestureState(g, gt);
    if (s && s.alpha > 0.002) return s;
  }
  return null;
};

/** Seconds at which the finger lands (for button sounds) and swipes (for swish sounds). */
export const TAP_TIMES = GESTURES.filter((g) => g.kind === 'tap').map((g) => g.t);
export const SWIPE_TIMES = GESTURES.filter((g) => g.kind === 'flick').map((g) => g.t);

/** pressed amount (0–1) of the tap that lands at time `t`, for button feedback. */
export const pressAt = (gt: number, tapT: number) =>
  prog(gt, tapT - 0.09, tapT + 0.03, ease.out) * (1 - prog(gt, tapT + 0.03, tapT + 0.26, ease.inOut));
