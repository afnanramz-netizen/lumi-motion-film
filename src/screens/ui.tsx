import React from 'react';
import {Img, staticFile} from 'remotion';
import {Icon, IconName} from '../components/Icon';
import {COLORS, FONT, GOLD_GRADIENT} from '../data/brand';
import {rgba} from '../lib/color';

/** Shared LUMI app UI kit — every screen is built from these so the design stays consistent. */
export const W = 390;
export const H = 844;

/** In-app photos use right-sized copies (see scripts/make-ui-images.mjs) — full 3840 px originals made 4K renders glitch. */
export const img = (file: string) => staticFile(`images/ui/${file}`);

export const INK = COLORS.navy;
export const INK_60 = 'rgba(16,29,43,0.62)';
export const INK_40 = 'rgba(16,29,43,0.42)';
export const HAIR = 'rgba(16,29,43,0.08)';
export const CARD_SHADOW = '0 12px 32px rgba(70,52,24,0.10), 0 1px 0 rgba(255,255,255,0.9) inset';

export const Photo: React.FC<{file: string; pos?: string; scale?: number; style?: React.CSSProperties}> = ({
  file,
  pos = '50% 50%',
  scale = 1,
  style,
}) => (
  <Img
    src={img(file)}
    style={{
      position: 'absolute',
      inset: 0,
      width: '100%',
      height: '100%',
      objectFit: 'cover',
      objectPosition: pos,
      transform: scale === 1 ? undefined : `scale(${scale})`,
      ...style,
    }}
  />
);

export const StatusBar: React.FC<{color?: string; bg?: number}> = ({color = INK, bg = 0}) => (
  <div style={{position: 'absolute', left: 0, top: 0, width: W, height: 52, zIndex: 40, pointerEvents: 'none'}}>
    {bg > 0 && (
      <div
        style={{
          position: 'absolute',
          inset: 0,
          opacity: bg,
          background: `linear-gradient(180deg, ${COLORS.ivory} 62%, rgba(246,242,234,0))`,
        }}
      />
    )}
    <div
      style={{
        position: 'absolute',
        left: 37,
        top: 15,
        fontFamily: FONT.sans,
        fontWeight: 700,
        fontSize: 15.5,
        color,
        letterSpacing: '-0.01em',
      }}
    >
      9:41
    </div>
    <svg style={{position: 'absolute', right: 30, top: 18}} width={72} height={14} viewBox="0 0 72 14" fill={color}>
      <rect x="0" y="9" width="3" height="4" rx="1" />
      <rect x="5" y="6.5" width="3" height="6.5" rx="1" />
      <rect x="10" y="4" width="3" height="9" rx="1" />
      <rect x="15" y="1" width="3" height="12" rx="1" />
      <path d="M25 5.2a9 9 0 0 1 12.4 0M27.6 8a5.2 5.2 0 0 1 7.2 0" stroke={color} strokeWidth="1.8" fill="none" strokeLinecap="round" />
      <circle cx="31.2" cy="11" r="1.4" />
      <rect x="44.5" y="1.5" width="23" height="11" rx="3.4" stroke={color} strokeOpacity=".45" fill="none" />
      <rect x="46.2" y="3.2" width="17" height="7.6" rx="2" />
      <rect x="69" y="5" width="1.8" height="4" rx=".9" fillOpacity=".45" />
    </svg>
  </div>
);

export const NAV_ITEMS: Array<{icon: IconName; label: string}> = [
  {icon: 'home', label: 'Home'},
  {icon: 'compass', label: 'Explore'},
  {icon: 'heart', label: 'Saved'},
  {icon: 'calendar', label: 'Trips'},
  {icon: 'user', label: 'Profile'},
];

/** `active` may be fractional so the gold marker can glide between tabs. */
export const BottomNav: React.FC<{active: number}> = ({active}) => (
  <div
    style={{
      position: 'absolute',
      left: 0,
      bottom: 0,
      width: W,
      height: 88,
      background: COLORS.ivory,
      borderTop: `1px solid ${HAIR}`,
      zIndex: 30,
    }}
  >
    <div
      style={{
        position: 'absolute',
        left: 39 + 78 * active - 14,
        top: -1.5,
        width: 28,
        height: 3,
        borderRadius: 2,
        background: GOLD_GRADIENT,
      }}
    />
    {NAV_ITEMS.map((it, i) => {
      const on = Math.max(0, 1 - Math.abs(i - active));
      return (
        <div key={it.label} style={{position: 'absolute', left: i * 78, top: 14, width: 78, textAlign: 'center'}}>
          <div style={{display: 'flex', justifyContent: 'center'}}>
            <Icon name={it.icon} size={25} color={on > 0.5 ? INK : INK_40} stroke={on > 0.5 ? 1.8 : 1.5} />
          </div>
          <div
            style={{
              marginTop: 6,
              fontFamily: FONT.sans,
              fontSize: 10.5,
              letterSpacing: '0.04em',
              fontWeight: on > 0.5 ? 700 : 500,
              color: on > 0.5 ? INK : INK_40,
            }}
          >
            {it.label}
          </div>
        </div>
      );
    })}
    <div style={{position: 'absolute', left: (W - 134) / 2, bottom: 8, width: 134, height: 5, borderRadius: 3, background: 'rgba(16,29,43,0.82)'}} />
  </div>
);

export const HomeIndicator: React.FC<{color?: string}> = ({color = 'rgba(16,29,43,0.82)'}) => (
  <div style={{position: 'absolute', left: (W - 134) / 2, bottom: 8, width: 134, height: 5, borderRadius: 3, background: color, zIndex: 35}} />
);

export const GoldButton: React.FC<{
  label: string;
  width: number;
  height?: number;
  press?: number;
  /** 0–1: swaps the label for a spinner */
  loading?: number;
  /** spinner rotation in degrees */
  spin?: number;
  icon?: IconName;
  style?: React.CSSProperties;
}> = ({label, width, height = 56, press = 0, loading = 0, spin = 0, icon, style}) => (
  <div
    style={{
      width,
      height,
      borderRadius: height / 2,
      background: GOLD_GRADIENT,
      boxShadow: `0 ${14 - 8 * press}px ${30 - 14 * press}px rgba(168,134,80,${0.4 - 0.15 * press}), inset 0 1px 0 rgba(255,255,255,0.55)`,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 10,
      color: INK,
      fontFamily: FONT.sans,
      fontWeight: 800,
      fontSize: 15,
      letterSpacing: '0.03em',
      transform: `scale(${1 - 0.035 * press})`,
      filter: `brightness(${1 - 0.06 * press})`,
      position: 'relative',
      overflow: 'hidden',
      ...style,
    }}
  >
    <div style={{display: 'flex', alignItems: 'center', gap: 10, opacity: 1 - loading, transform: `translateY(${loading * -10}px)`}}>
      <span>{label}</span>
      {icon && <Icon name={icon} size={19} color={INK} stroke={2} />}
    </div>
    {loading > 0 && (
      <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: loading, transform: `translateY(${(1 - loading) * 10}px)`}}>
        <svg width={26} height={26} viewBox="0 0 26 26" style={{transform: `rotate(${spin}deg)`}}>
          <circle cx="13" cy="13" r="10" fill="none" stroke={rgba(COLORS.navy, 0.18)} strokeWidth="2.6" />
          <path d="M13 3a10 10 0 0 1 10 10" fill="none" stroke={INK} strokeWidth="2.6" strokeLinecap="round" />
        </svg>
      </div>
    )}
  </div>
);

export const SectionTitle: React.FC<{title: string; action?: string; style?: React.CSSProperties}> = ({title, action, style}) => (
  <div style={{display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', ...style}}>
    <div style={{fontFamily: FONT.serif, fontWeight: 500, fontSize: 24, color: INK, letterSpacing: '-0.005em'}}>{title}</div>
    {action && <div style={{fontFamily: FONT.sans, fontWeight: 700, fontSize: 12.5, color: COLORS.goldDeep}}>{action}</div>}
  </div>
);

export const Stars: React.FC<{n?: number; size?: number; color?: string}> = ({n = 5, size = 13, color = COLORS.gold}) => (
  <div style={{display: 'flex', gap: 2}}>
    {Array.from({length: n}).map((_, i) => (
      <Icon key={i} name="star" size={size} color={color} fill={color} stroke={1} />
    ))}
  </div>
);

export const Chip: React.FC<{label: string; icon?: IconName; style?: React.CSSProperties; color?: string; bg?: string}> = ({
  label,
  icon,
  style,
  color = COLORS.ivory,
  bg = 'rgba(16,29,43,0.45)',
}) => (
  <div
    style={{
      display: 'inline-flex',
      alignItems: 'center',
      gap: 6,
      padding: '7px 12px',
      borderRadius: 14,
      background: bg,
      color,
      fontFamily: FONT.sans,
      fontWeight: 700,
      fontSize: 10.5,
      letterSpacing: '0.12em',
      ...style,
    }}
  >
    {icon && <Icon name={icon} size={12} color={color} stroke={2} />}
    {label}
  </div>
);

/** Round glass control used over photographs (back / save / share). */
export const GlassButton: React.FC<{icon: IconName; size?: number; style?: React.CSSProperties; active?: boolean}> = ({
  icon,
  size = 42,
  style,
  active,
}) => (
  <div
    style={{
      width: size,
      height: size,
      borderRadius: '50%',
      background: 'rgba(16,29,43,0.34)',
      border: '1px solid rgba(255,255,255,0.4)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      ...style,
    }}
  >
    <Icon name={icon} size={20} color={active ? COLORS.gold : COLORS.white} fill={active ? COLORS.gold : 'none'} stroke={1.8} />
  </div>
);

/** Bottom-up dark scrim for legible text over photography. */
export const scrim = (from = 0.35, to = 0.82) =>
  `linear-gradient(180deg, rgba(10,18,28,0) ${from * 100}%, rgba(10,18,28,${to}) 100%)`;

export const entrance = (e: number, dy = 26) => ({
  opacity: Math.min(1, e * 1.6),
  transform: `translateY(${(1 - e) * dy}px)`,
});
