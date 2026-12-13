import React from 'react';

export const SCREEN_W = 390;
export const SCREEN_H = 844;
export const BEZEL = 13;
export const DEVICE_W = SCREEN_W + BEZEL * 2; // 416
export const DEVICE_H = SCREEN_H + BEZEL * 2; // 870
export const DEVICE_R = 68;
export const SCREEN_R = 55;
export const DEPTH = 17;

const metalSide = (k: number) => {
  // k: 0 (front edge) → 1 (back). Bright polished rim, graphite body.
  if (k < 0.12) return 'linear-gradient(135deg,#d8d4cb,#8d8982 45%,#c9c5bc)';
  const g = Math.round(96 - k * 52);
  return `linear-gradient(135deg, rgb(${g + 14},${g + 15},${g + 18}), rgb(${g - 10},${g - 9},${g - 6}) 55%, rgb(${g + 8},${g + 9},${g + 12}))`;
};

type Props = {
  children?: React.ReactNode;
  /** 0 = screen asleep (black glass), 1 = lit */
  screenOn?: number;
  /** −1…1 : slides the specular highlight across the glass as the phone turns */
  glare?: number;
};

/**
 * A reusable premium phone body: brushed-titanium frame with real extruded depth
 * (stacked rounded layers), glass screen with moving reflection, Dynamic-Island style
 * pill and hardware buttons. `children` is rendered inside the 390×844 screen.
 * Must live inside a `transform-style: preserve-3d` parent (see Smartphone).
 */
export const PhoneFrame: React.FC<Props> = ({children, screenOn = 1, glare = 0}) => {
  const layers: React.ReactNode[] = [];
  for (let i = 1; i <= DEPTH; i++) {
    layers.push(
      <div
        key={i}
        style={{
          position: 'absolute',
          inset: 0,
          borderRadius: DEVICE_R,
          background: metalSide(i / DEPTH),
          transform: `translateZ(${-i}px)`,
        }}
      />,
    );
  }

  const btn = (side: 'l' | 'r', top: number, h: number, key: string) => (
    <div
      key={key}
      style={{
        position: 'absolute',
        top,
        height: h,
        width: 5,
        [side === 'l' ? 'left' : 'right']: -4,
        borderRadius: 3,
        background: 'linear-gradient(90deg,#8e8a83,#d6d2c9 45%,#6f6c66)',
        transform: `translateZ(${-DEPTH / 2}px)`,
      }}
    />
  );

  const hi = glare * 24;

  return (
    <div
      style={{
        position: 'absolute',
        left: 0,
        top: 0,
        width: DEVICE_W,
        height: DEVICE_H,
        transformStyle: 'preserve-3d',
      }}
    >
      {/* back glass */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          borderRadius: DEVICE_R,
          background: 'linear-gradient(160deg,#3a3b3f,#1b1c1f 60%,#2a2b2e)',
          transform: `translateZ(${-DEPTH - 1}px) rotateY(180deg)`,
        }}
      />
      {layers}
      {btn('l', 128, 34, 'action')}
      {btn('l', 190, 66, 'volup')}
      {btn('l', 270, 66, 'voldn')}
      {btn('r', 222, 104, 'power')}

      {/* front face */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          borderRadius: DEVICE_R,
          background:
            'linear-gradient(128deg,#f0ece4 0%,#a5a199 12%,#47484c 30%,#26272a 48%,#3c3d41 64%,#a09c94 84%,#ece8df 100%)',
          boxShadow: 'inset 0 0 0 1.5px rgba(255,255,255,0.35), inset 0 0 0 3px rgba(0,0,0,0.35), inset 0 0 14px rgba(0,0,0,0.5)',
        }}
      />
      {/* black bezel */}
      <div style={{position: 'absolute', inset: 5, borderRadius: DEVICE_R - 5, background: '#040405'}} />

      {/* screen */}
      <div
        style={{
          position: 'absolute',
          left: BEZEL,
          top: BEZEL,
          width: SCREEN_W,
          height: SCREEN_H,
          borderRadius: SCREEN_R,
          overflow: 'hidden',
          background: '#000',
        }}
      >
        <div style={{position: 'absolute', inset: 0, opacity: 0.04 + 0.96 * screenOn}}>{children}</div>

        {/* glass: moving specular + soft sheen */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            pointerEvents: 'none',
            zIndex: 150,
            background: `linear-gradient(${112 + glare * 8}deg, rgba(255,255,255,0) ${28 + hi}%, rgba(255,255,255,0.15) ${41 + hi}%, rgba(255,255,255,0.03) ${50 + hi}%, rgba(255,255,255,0) ${60 + hi}%), linear-gradient(165deg, rgba(255,255,255,0.09) 0%, rgba(255,255,255,0) 32%, rgba(255,255,255,0) 70%, rgba(255,255,255,0.05) 100%)`,
          }}
        />
        {/* dynamic island */}
        <div
          style={{
            position: 'absolute',
            left: (SCREEN_W - 120) / 2,
            top: 11,
            width: 120,
            height: 35,
            borderRadius: 18,
            zIndex: 200,
            background: '#000',
          }}
        >
          <div
            style={{
              position: 'absolute',
              right: 14,
              top: 10,
              width: 15,
              height: 15,
              borderRadius: '50%',
              background: 'radial-gradient(circle at 35% 35%, #34415a 0%, #10151f 55%, #05070b 100%)',
              boxShadow: '0 0 0 1px rgba(255,255,255,0.05)',
            }}
          />
        </div>
      </div>
    </div>
  );
};
