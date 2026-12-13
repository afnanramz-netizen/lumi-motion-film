import type {IconName} from '../components/Icon';

export type Room = {
  id: 'ocean' | 'overwater' | 'pool';
  name: string;
  price: number;
  size: string;
  note: string;
  image: string;
  imagePos: string;
};

export const AZURE = {
  name: 'The Azure Retreat',
  location: 'Baa Atoll, Maldives',
  stars: 5,
  rating: 5.0,
  reviews: '1,284',
  pricePerNight: 1480,
  blurb:
    'Thatched overwater villas, a private lagoon and a butler for every suite. Quietly the most beautiful address in the atoll.',
  /** hero carousel, in swipe order */
  images: [
    {file: 'hotel.jpg', pos: '50% 60%'},
    {file: 'hotel-suite.jpg', pos: '50% 55%'},
    {file: 'hotel-pool.jpg', pos: '50% 50%'},
  ],
  rooms: [
    {id: 'ocean', name: 'Ocean Suite', price: 1180, size: '64 m²', note: 'Lagoon view', image: 'hotel-suite.jpg', imagePos: '50% 55%'},
    {id: 'overwater', name: 'Overwater Villa', price: 1480, size: '92 m²', note: 'Private deck', image: 'maldives.jpg', imagePos: '25% 50%'},
    {id: 'pool', name: 'Beach Pool Villa', price: 1920, size: '140 m²', note: 'Pool & butler', image: 'hotel-pool.jpg', imagePos: '50% 50%'},
  ] as Room[],
  amenities: [
    {icon: 'waves', label: 'Private pool'},
    {icon: 'leaf', label: 'Spa & wellness'},
    {icon: 'utensils', label: 'Fine dining'},
    {icon: 'wifi', label: 'Free Wi-Fi'},
    {icon: 'concierge', label: 'Butler service'},
    {icon: 'plane', label: 'Seaplane transfer'},
  ] as Array<{icon: IconName; label: string}>,
};

export const CURATED = [
  {name: 'The Azure Retreat', location: 'Baa Atoll, Maldives', rating: '5.0', price: 1480, image: 'hotel.jpg', pos: '50% 60%'},
  {name: 'Caldera House', location: 'Oia, Santorini', rating: '4.9', price: 890, image: 'santorini.jpg', pos: '45% 55%'},
];

/** Booking maths shared by the screen and the README example. */
export const TAX_RATE = 0.12;
