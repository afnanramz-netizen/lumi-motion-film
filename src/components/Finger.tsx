import React from 'react';
import {COLORS} from '../data/brand';
import type {FingerState} from '../data/demo';

/** Touch indicator shown on the screen during the demo: soft glass disc, gold core, ripple. */
export const Finger: React.FC<{state: FingerState}> = ({state}) => {
  const {x, y, alpha, press, ripple} = state;
  const size = 56;
  return (
    <div style={{position: 'absolute', left: 0, top: 0, width: 0, height: 0, pointerEvents: 'none', zIndex: 50}}>
      {ripple > 0 && ripple < 1 && (
        <div
          style={{
            position: 'absolute',
            left: x - size / 2,
            top: y - size / 2,
            width: size,
            height: size,
            borderRadius: '50%',
            border: `2px solid ${COLORS.gold}`,
            opacity: (1 - ripple) * 0.85,
            transform: `scale(${0.7 + ripple * 1.7})`,
          }}
        />
      )}
      <div
        style={{
          position: 'absolute',
          left: x - size / 2,
          top: y - size / 2,
          width: size,
          height: size,
          borderRadius: '50%',
          opacity: alpha,
          transform: `scale(${1 - 0.2 * press})`,
          background: 'radial-gradient(circle at 50% 40%, rgba(255,255,255,0.5), rgba(255,255,255,0.18) 70%)',
          border: '2px solid rgba(255,255,255,0.92)',
          boxShadow: `0 0 0 1px rgba(16,29,43,0.16), 0 ${10 - 5 * press}px ${24 - 8 * press}px rgba(16,29,43,0.32)`,
        }}
      >
        <div
          style={{
            position: 'absolute',
            left: '50%',
            top: '50%',
            width: 14,
            height: 14,
            marginLeft: -7,
            marginTop: -7,
            borderRadius: '50%',
            background: COLORS.gold,
            boxShadow: '0 0 10px rgba(198,168,117,0.9)',
          }}
        />
      </div>
    </div>
  );
};
