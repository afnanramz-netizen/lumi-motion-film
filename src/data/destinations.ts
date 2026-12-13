export type Destination = {
  id: 'maldives' | 'santorini' | 'kyoto' | 'kohmak';
  name: string;
  place: string;
  country: string;
  region: string;
  /** file inside public/images */
  image: string;
  /** CSS object-position so the subject stays framed in tall crops */
  imagePos: string;
  priceFrom: number;
  rating: number;
  reviews: string;
  blurb: string;
};

export const DESTINATIONS: Record<Destination['id'], Destination> = {
  maldives: {
    id: 'maldives',
    name: 'Maldives',
    place: 'Baa Atoll',
    country: 'Maldives',
    region: 'INDIAN OCEAN',
    image: 'maldives.jpg',
    imagePos: '30% 50%',
    priceFrom: 1240,
    rating: 4.9,
    reviews: '2.4k',
    blurb:
      'Twenty-six coral atolls of powder sand and glass-clear lagoons. Wake above the water, dine on a private sandbank, and drift home at sunset.',
  },
  santorini: {
    id: 'santorini',
    name: 'Santorini',
    place: 'Oia',
    country: 'Greece',
    region: 'AEGEAN SEA',
    image: 'santorini.jpg',
    imagePos: '62% 50%',
    priceFrom: 780,
    rating: 4.8,
    reviews: '3.1k',
    blurb: 'Whitewashed villages on volcanic cliffs, lit gold at dusk.',
  },
  kyoto: {
    id: 'kyoto',
    name: 'Kyoto',
    place: 'Higashiyama',
    country: 'Japan',
    region: 'KANSAI',
    image: 'kyoto.jpg',
    imagePos: '50% 40%',
    priceFrom: 640,
    rating: 4.9,
    reviews: '1.9k',
    blurb: 'Temples, tea houses and quiet gardens in the old capital.',
  },
  kohmak: {
    id: 'kohmak',
    name: 'Koh Mak',
    place: 'Trat',
    country: 'Thailand',
    region: 'GULF OF THAILAND',
    image: 'beach.jpg',
    imagePos: '40% 50%',
    priceFrom: 420,
    rating: 4.7,
    reviews: '860',
    blurb: 'Slow island days beneath leaning palms.',
  },
};

export const euro = (n: number) => `€${Math.round(n).toLocaleString('en-US')}`;
