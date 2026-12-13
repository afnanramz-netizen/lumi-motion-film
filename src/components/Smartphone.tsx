import React from 'react';
import type {PhonePose} from '../data/timeline';
import {clamp} from '../lib/motion';
import {DEVICE_H, DEVICE_W, PhoneFrame} from './PhoneFrame';

type Props = {
  pose: PhonePose;
  /** screen content (390×844 design px) */
  children?: React.ReactNode;
  /** extra 3D objects sharing the phone's world (see Float3D) */
  world?: React.ReactNode;
  /** floor shadow strength 0–1 (0 for a floating phone) */
  shadow?: number;
  /** distance from phone centre to the floor shadow, in px at scale 1 */
  floor?: number;
  shadowTint?: string;
  perspective?: number;
};

/**
 * Premium 3D smartphone presentation. Pose = camera/phone transform
 * (translate → rotate → scale) inside a perspective stage. CSS 3D transforms are
 * rock-solid in Chrome, so the render is identical on every machine.
 */
export const Smartphone: React.FC<Props> = ({
  pose,
  children,
  world,
  shadow = 1,
  floor = 0,
  shadowTint = '10,18,28',
  perspective = 2400,
}) => {
  if (pose.opacity <= 0.001) return null;
  const {x, y, scale, rotX, rotY, rotZ} = pose;
  const glare = clamp(rotY / 28, -1.4, 1.4) + rotX / 60;
  const lift = (DEVICE_H * scale) / 2 + 26 + floor * scale;

  return (
    <div style={{position: 'absolute', inset: 0, opacity: pose.opacity, perspective, perspectiveOrigin: '50% 50%'}}>
      {shadow > 0 && (
        <>
          {/* wide ambient pool */}
          <div
            style={{
              position: 'absolute',
              left: 960 + x - ((DEVICE_W * scale) / 2) * 1.25 - rotY * 2.6,
              top: 540 + y + lift - 40 * scale,
              width: DEVICE_W * scale * 1.25,
              height: 92 * scale,
              borderRadius: '50%',
              background: `radial-gradient(closest-side, rgba(${shadowTint},${0.34 * shadow}), rgba(${shadowTint},0))`,
              filter: 'blur(12px)',
              transform: `rotate(${rotZ * 0.3}deg)`,
            }}
          />
          {/* tight contact shadow */}
          <div
            style={{
              position: 'absolute',
              left: 960 + x - ((DEVICE_W * scale) / 2) * 0.82 - rotY * 1.6,
              top: 540 + y + lift - 20 * scale,
              width: DEVICE_W * scale * 0.82,
              height: 26 * scale,
              borderRadius: '50%',
              background: `radial-gradient(closest-side, rgba(${shadowTint},${0.5 * shadow}), rgba(${shadowTint},0))`,
              filter: 'blur(5px)',
            }}
          />
        </>
      )}
      <div
        style={{
          position: 'absolute',
          left: 960 - DEVICE_W / 2,
          top: 540 - DEVICE_H / 2,
          width: DEVICE_W,
          height: DEVICE_H,
          transformStyle: 'preserve-3d',
          transform: `translate3d(${x}px, ${y}px, 0) rotateX(${rotX}deg) rotateY(${rotY}deg) rotateZ(${rotZ}deg) scale(${scale})`,
        }}
      >
        <PhoneFrame screenOn={pose.screenOn} glare={glare}>
          {children}
        </PhoneFrame>
        {world}
      </div>
    </div>
  );
};

/** Places any 2D element inside the phone's 3D world at (x, y, z) from the phone centre. */
export const Float3D: React.FC<{x: number; y: number; z: number; children: React.ReactNode; scale?: number; opacity?: number}> = ({
  x,
  y,
  z,
  children,
  scale = 1,
  opacity = 1,
}) => (
  <div
    style={{
      position: 'absolute',
      left: DEVICE_W / 2,
      top: DEVICE_H / 2,
      transformStyle: 'preserve-3d',
      transform: `translate3d(${x}px, ${y}px, ${z}px) scale(${scale})`,
      opacity,
    }}
  >
    <div style={{transform: 'translate(-50%, -50%)'}}>{children}</div>
  </div>
);
