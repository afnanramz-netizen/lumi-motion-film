import React from 'react';
import {COLORS, FONT, GOLD_GRADIENT} from '../data/brand';
import {Icon, IconName} from './Icon';

/** Small frosted info card that floats around the phone for depth and parallax. */
export const GlassChip: React.FC<{
  icon?: IconName;
  title: string;
  sub?: string;
  dark?: boolean;
  width?: number;
}> = ({icon, title, sub, dark = false, width}) => (
  <div
    style={{
      display: 'flex',
      alignItems: 'center',
      gap: 16,
      padding: '16px 24px 16px 16px',
      borderRadius: 26,
      width,
      background: dark ? 'rgba(27,45,66,0.78)' : 'rgba(255,255,255,0.78)',
      border: `1px solid ${dark ? 'rgba(198,168,117,0.4)' : 'rgba(255,255,255,0.9)'}`,
      boxShadow: dark
        ? '0 24px 60px rgba(0,0,0,0.45)'
        : '0 24px 60px rgba(60,44,20,0.16), 0 2px 0 rgba(255,255,255,0.8) inset',
      fontFamily: FONT.sans,
      whiteSpace: 'nowrap',
    }}
  >
    {icon && (
      <div
        style={{
          width: 52,
          height: 52,
          borderRadius: 18,
          background: GOLD_GRADIENT,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <Icon name={icon} size={26} color={COLORS.navy} stroke={1.7} />
      </div>
    )}
    <div>
      <div style={{fontSize: 22, fontWeight: 700, color: dark ? COLORS.ivory : COLORS.navy, letterSpacing: '-0.01em'}}>{title}</div>
      {sub && <div style={{fontSize: 16, fontWeight: 500, color: dark ? 'rgba(246,242,234,0.65)' : 'rgba(16,29,43,0.6)', marginTop: 3}}>{sub}</div>}
    </div>
  </div>
);
