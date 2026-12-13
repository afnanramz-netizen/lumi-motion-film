import React from 'react';
import {Smartphone} from '../components/Smartphone';
import {phonePose} from '../data/timeline';
import {useT} from '../lib/time';
import {AppFlow} from '../screens/AppFlow';

/**
 * The hero phone: pose comes from the shared camera path, the screen from the shared
 * app demo — so scenes 02–05 are one continuous shot with no seams.
 */
export const ScenePhone: React.FC<{world?: React.ReactNode; shadowTint?: string; shadow?: number}> = ({world, shadowTint, shadow}) => {
  const t = useT();
  return (
    <Smartphone pose={phonePose(t)} world={world} shadowTint={shadowTint} shadow={shadow}>
      <AppFlow />
    </Smartphone>
  );
};

/** Huge, barely-there serif word behind the phone — adds depth and parallax. */
export const BigWord: React.FC<{text: string; x: number; y: number; size?: number; color: string; opacity: number}> = ({
  text,
  x,
  y,
  size = 520,
  color,
  opacity,
}) =>
  opacity <= 0.001 ? null : (
    <div
      style={{
        position: 'absolute',
        left: x,
        top: y,
        fontFamily: "'Cormorant Garamond', serif",
        fontWeight: 300,
        fontSize: size,
        lineHeight: 1,
        letterSpacing: '-0.02em',
        whiteSpace: 'nowrap',
        color,
        opacity,
        pointerEvents: 'none',
      }}
    >
      {text}
    </div>
  );
