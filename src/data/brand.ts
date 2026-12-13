/** LUMI brand tokens. Change colours / copy here and every scene follows. */
export const COLORS = {
  ivory: '#F6F2EA',
  navy: '#101D2B',
  gold: '#C6A875',
  sand: '#DED2BD',
  charcoal: '#222222',
  white: '#FFFFFF',
  // derived tones used for depth and states
  navyDeep: '#0A121C',
  navySoft: '#1B2D42',
  goldLight: '#E6D5AE',
  goldDeep: '#A88650',
} as const;

export const FONT = {
  serif: "'Cormorant Garamond', 'Times New Roman', serif",
  sans: "'Manrope', 'Helvetica Neue', Arial, sans-serif",
} as const;

export const GOLD_GRADIENT = 'linear-gradient(135deg, #E6D5AE 0%, #C6A875 46%, #AE8C56 100%)';

export const BRAND = {
  name: 'LUMI',
  tagline: 'THE ART OF GETTING AWAY.',
  closing: 'A NEW WAY TO EXPERIENCE TRAVEL.',
  bookingRef: 'LUMI-2048',
  disclaimer: 'LUMI is a fictional concept product. Photography: Wikimedia Commons contributors (see CREDITS.md).',
} as const;
