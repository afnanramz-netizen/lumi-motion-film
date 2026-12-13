import React from 'react';

/** Hand-set 24px line icons (stroke based so colour/weight are fully themeable). */
const PATHS = {
  search: (
    <>
      <circle cx="11" cy="11" r="6.8" />
      <path d="M20 20l-4.2-4.2" />
    </>
  ),
  home: <path d="M4 11.2L12 4l8 7.2V19a1.2 1.2 0 0 1-1.2 1.2h-4V14h-5.6v6.2h-4A1.2 1.2 0 0 1 4 19z" />,
  compass: (
    <>
      <circle cx="12" cy="12" r="8.6" />
      <path d="M15.6 8.4l-2.1 5.1-5.1 2.1 2.1-5.1z" />
    </>
  ),
  heart: <path d="M12 19.6s-7.2-4.4-7.2-9.9A4.1 4.1 0 0 1 12 7.2a4.1 4.1 0 0 1 7.2 2.5c0 5.5-7.2 9.9-7.2 9.9z" />,
  calendar: (
    <>
      <rect x="4" y="5.5" width="16" height="14.5" rx="2.4" />
      <path d="M4 10.2h16M8.2 3.4v4M15.8 3.4v4" />
    </>
  ),
  user: (
    <>
      <circle cx="12" cy="8.2" r="3.9" />
      <path d="M4.6 20.2c.6-3.6 3.7-5.6 7.4-5.6s6.8 2 7.4 5.6" />
    </>
  ),
  bell: <path d="M6.2 16.4V11a5.8 5.8 0 0 1 11.6 0v5.4l1.6 1.8H4.6zM10 20.6h4" />,
  sliders: (
    <>
      <path d="M4 7.5h9M18 7.5h2M4 16.5h2M11 16.5h9" />
      <circle cx="15.5" cy="7.5" r="2.2" />
      <circle cx="8.5" cy="16.5" r="2.2" />
    </>
  ),
  arrowRight: <path d="M5 12h14M13.2 6.2L19 12l-5.8 5.8" />,
  arrowLeft: <path d="M19 12H5M10.8 6.2L5 12l5.8 5.8" />,
  share: <path d="M12 15V3.5M7.4 8l4.6-4.6L16.6 8M5.5 13.2v5.3a1.8 1.8 0 0 0 1.8 1.8h9.4a1.8 1.8 0 0 0 1.8-1.8v-5.3" />,
  pin: (
    <>
      <path d="M12 21s6.8-5.9 6.8-11.1a6.8 6.8 0 0 0-13.6 0C5.2 15.1 12 21 12 21z" />
      <circle cx="12" cy="9.8" r="2.4" />
    </>
  ),
  star: <path d="M12 3.2l2.6 5.5 6 .8-4.4 4.2 1.1 6L12 16.7 6.7 19.7l1.1-6L3.4 9.5l6-.8z" />,
  bed: (
    <>
      <path d="M3.4 18.6V8.4M3.4 14.6h17.2v4M20.6 14.6v-2.7a3.1 3.1 0 0 0-3.1-3.1H11v5.8" />
      <circle cx="7.1" cy="11.5" r="1.9" />
    </>
  ),
  wifi: (
    <>
      <path d="M2.6 9.2a14.4 14.4 0 0 1 18.8 0M5.6 12.5a10 10 0 0 1 12.8 0M8.7 15.7a5.6 5.6 0 0 1 6.6 0" />
      <circle cx="12" cy="19" r=".9" />
    </>
  ),
  waves: <path d="M2.8 9.2c1.6 0 1.6-1.4 3.2-1.4s1.6 1.4 3.2 1.4 1.6-1.4 3.2-1.4 1.6 1.4 3.2 1.4 1.6-1.4 3.2-1.4M2.8 14c1.6 0 1.6-1.4 3.2-1.4S7.6 14 9.2 14s1.6-1.4 3.2-1.4 1.6 1.4 3.2 1.4 1.6-1.4 3.2-1.4M2.8 18.8c1.6 0 1.6-1.4 3.2-1.4s1.6 1.4 3.2 1.4 1.6-1.4 3.2-1.4 1.6 1.4 3.2 1.4 1.6-1.4 3.2-1.4" />,
  leaf: <path d="M5.2 19.2C4.6 10.4 10 5 19.6 4.6c.2 9.6-5 15-13.4 14.6zM5.2 19.2c2.8-5.2 6-8.2 10.6-10.4" />,
  utensils: <path d="M7.2 3.4v7.4M4.4 3.4v4.4a2.8 2.8 0 0 0 5.6 0V3.4M7.2 10.8v9.8M17.4 20.6V3.4c-2.4 1.6-3.6 4.4-3.6 7.6h3.6" />,
  concierge: <path d="M3.4 17.4h17.2M5.6 17.4a6.4 6.4 0 0 1 12.8 0M12 8.2v2.8M9.6 8.2h4.8M2.8 20.4h18.4" />,
  plane: <path d="M17.8 19.2L16 11l3.5-3.5c1.5-1.5 2-3.5 1.5-4.5-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z" />,
  check: <path d="M5.2 12.8l4.4 4.4L19 7.4" />,
  plus: <path d="M12 5v14M5 12h14" />,
  minus: <path d="M5 12h14" />,
  sun: (
    <>
      <circle cx="12" cy="12" r="3.8" />
      <path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6l1.4 1.4M17 17l1.4 1.4M18.4 5.6L17 7M7 17l-1.4 1.4" />
    </>
  ),
  mountain: <path d="M2.8 19.6L9.4 7.6l4.1 7 2.5-3.8 5.2 8.8z" />,
  building: <path d="M4.6 20.4V6l7.4-2.4v16.8M12 9.4h7.4v11M3.6 20.4h16.8M8.2 8.6v.01M8.2 12v.01M8.2 15.4v.01M15.6 13v.01M15.6 16.4v.01" />,
  sparkle: <path d="M12 3.2l1.9 5.4 5.4 1.9-5.4 1.9L12 17.8l-1.9-5.4-5.4-1.9 5.4-1.9zM18.6 16.6l.7 1.8 1.8.7-1.8.7-.7 1.8-.7-1.8-1.8-.7 1.8-.7z" />,
  clock: (
    <>
      <circle cx="12" cy="12" r="8.6" />
      <path d="M12 7.2V12l3.2 2" />
    </>
  ),
  chevronDown: <path d="M6 9.4l6 6 6-6" />,
  seaplane: <path d="M3.4 14.2l17-4.4c.9-.2 1.5.6 1.1 1.3l-.7 1.2c-.3.5-.8.8-1.3.9L8 16.6zM8.6 12.4L7 8.6l2.2-.6 3 3.6M3.4 19.2h17.2" />,
} as const;

export type IconName = keyof typeof PATHS;

export const Icon: React.FC<{
  name: IconName;
  size?: number;
  color?: string;
  stroke?: number;
  fill?: string;
  style?: React.CSSProperties;
}> = ({name, size = 24, color = 'currentColor', stroke = 1.6, fill = 'none', style}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill={fill}
    stroke={color}
    strokeWidth={stroke}
    strokeLinecap="round"
    strokeLinejoin="round"
    style={{display: 'block', flex: 'none', ...style}}
  >
    {PATHS[name]}
  </svg>
);
