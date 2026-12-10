import React from 'react';
import type { LampStage, LightTheme } from '../types/lamp';

interface RoomLightingProps {
  stage: LampStage;
  theme: LightTheme;
}

const THEME_ROOM_GRADIENTS: Record<LightTheme, string> = {
  cool:
    'radial-gradient(125% 115% at 18% 20%, rgba(224, 242, 254, 0.22) 0%, rgba(125, 211, 252, 0.13) 26%, rgba(30, 58, 95, 0.42) 55%, rgba(10, 15, 26, 0.96) 100%)',
  amber:
    'radial-gradient(125% 115% at 18% 20%, rgba(254, 243, 199, 0.24) 0%, rgba(251, 191, 36, 0.14) 26%, rgba(120, 53, 15, 0.4) 55%, rgba(18, 10, 5, 0.97) 100%)',
  daylight:
    'radial-gradient(125% 115% at 18% 20%, #ffffff 0%, #f1f5f9 36%, #e2e8f0 70%, #cbd5e1 100%)',
  emerald:
    'radial-gradient(125% 115% at 18% 20%, rgba(209, 250, 229, 0.22) 0%, rgba(52, 211, 153, 0.12) 26%, rgba(6, 78, 59, 0.42) 55%, rgba(4, 15, 12, 0.97) 100%)',
};

const THEME_WAVE_GRADIENTS: Record<LightTheme, string> = {
  cool:
    'radial-gradient(circle, rgba(240, 249, 255, 0.24) 0%, rgba(186, 230, 253, 0.14) 22%, rgba(56, 189, 248, 0.06) 48%, transparent 72%)',
  amber:
    'radial-gradient(circle, rgba(255, 251, 235, 0.24) 0%, rgba(253, 224, 71, 0.14) 22%, rgba(245, 158, 11, 0.06) 48%, transparent 72%)',
  daylight:
    'radial-gradient(circle, rgba(255, 255, 255, 0.6) 0%, rgba(254, 249, 195, 0.24) 28%, rgba(226, 232, 240, 0.12) 52%, transparent 74%)',
  emerald:
    'radial-gradient(circle, rgba(236, 253, 245, 0.22) 0%, rgba(110, 231, 183, 0.13) 22%, rgba(16, 185, 129, 0.06) 48%, transparent 72%)',
};

const THEME_CONE_GRADIENTS: Record<LightTheme, string> = {
  cool:
    'linear-gradient(180deg, rgba(248, 250, 252, 0.35) 0%, rgba(186, 230, 253, 0.18) 32%, rgba(56, 189, 248, 0.06) 72%, transparent 100%)',
  amber:
    'linear-gradient(180deg, rgba(255, 251, 235, 0.36) 0%, rgba(252, 211, 77, 0.18) 32%, rgba(217, 119, 6, 0.06) 72%, transparent 100%)',
  daylight:
    'linear-gradient(180deg, rgba(255, 255, 255, 0.65) 0%, rgba(254, 243, 199, 0.28) 34%, rgba(255, 255, 255, 0.08) 72%, transparent 100%)',
  emerald:
    'linear-gradient(180deg, rgba(236, 253, 245, 0.34) 0%, rgba(110, 231, 183, 0.18) 32%, rgba(16, 185, 129, 0.06) 72%, transparent 100%)',
};

const THEME_FLOOR_POOLS: Record<LightTheme, string> = {
  cool:
    'radial-gradient(ellipse at center, rgba(186, 230, 253, 0.28) 0%, rgba(56, 189, 248, 0.08) 55%, transparent 100%)',
  amber:
    'radial-gradient(ellipse at center, rgba(252, 211, 77, 0.28) 0%, rgba(217, 119, 6, 0.08) 55%, transparent 100%)',
  daylight:
    'radial-gradient(ellipse at center, rgba(255, 255, 255, 0.55) 0%, rgba(148, 163, 184, 0.12) 55%, transparent 100%)',
  emerald:
    'radial-gradient(ellipse at center, rgba(110, 231, 183, 0.26) 0%, rgba(16, 185, 129, 0.08) 55%, transparent 100%)',
};

const THEME_RIGHT_FILL: Record<LightTheme, string> = {
  cool:
    'radial-gradient(circle, rgba(186, 230, 253, 0.16) 0%, rgba(56, 189, 248, 0.06) 45%, transparent 72%)',
  amber:
    'radial-gradient(circle, rgba(253, 230, 138, 0.16) 0%, rgba(245, 158, 11, 0.06) 45%, transparent 72%)',
  daylight:
    'radial-gradient(circle, rgba(255, 255, 255, 0.75) 0%, rgba(241, 245, 249, 0.3) 45%, transparent 72%)',
  emerald:
    'radial-gradient(circle, rgba(167, 243, 208, 0.15) 0%, rgba(16, 185, 129, 0.06) 45%, transparent 72%)',
};

export const RoomLighting: React.FC<RoomLightingProps> = ({ stage, theme }) => {
  const isWarm = stage === 1;
  const isRevealed = stage === 2;
  const isDaylight = isRevealed && theme === 'daylight';

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 overflow-hidden z-0"
    >
      {/* 1. Deep Obsidian Base Room */}
      <div className="absolute inset-0 bg-[#050608]" />

      {/* 2. Stage 3 Full-Room Illumination based on active LightTheme */}
      <div
        className="absolute inset-0 transition-all duration-1000 ease-out"
        style={{
          opacity: isRevealed ? 1 : 0,
          background: THEME_ROOM_GRADIENTS[theme],
        }}
      />

      {/* 3. Expanding Light-Spreading Wave originating from lamp bulb on the left */}
      <div
        className="absolute rounded-full transition-all duration-[1100ms] ease-[cubic-bezier(0.16,1,0.3,1)]"
        style={{
          left: '16%',
          top: '140px',
          width: '220vmax',
          height: '220vmax',
          transform: isRevealed
            ? 'translate(-50%, -50%) scale(1)'
            : 'translate(-50%, -50%) scale(0.06)',
          opacity: isRevealed ? 1 : 0,
          background: THEME_WAVE_GRADIENTS[theme],
        }}
      />

      {/* 4. Subtle Architectural Wall / Floor Horizon revealed in Stage 3 */}
      <div
        className="absolute inset-x-0 bottom-0 h-[36vh] transition-all duration-1000 ease-out"
        style={{
          opacity: isRevealed ? 1 : 0,
          background: isDaylight
            ? 'linear-gradient(to top, rgba(203, 213, 225, 0.55) 0%, rgba(226, 232, 240, 0.22) 55%, transparent 100%)'
            : 'linear-gradient(to top, rgba(6, 10, 18, 0.85) 0%, rgba(15, 23, 42, 0.35) 55%, transparent 100%)',
          borderTop: isDaylight
            ? '1px solid rgba(15, 23, 42, 0.06)'
            : '1px solid rgba(255, 255, 255, 0.06)',
        }}
      />

      {/* 5. Stage 2 Warm Yellow/Amber Lamp Glow (left side localized room glow) */}
      <div
        className="absolute inset-0 transition-opacity duration-700 ease-out"
        style={{
          opacity: isWarm ? 1 : 0,
          background:
            'radial-gradient(650px 560px at 18% 210px, rgba(251, 191, 36, 0.28) 0%, rgba(217, 119, 6, 0.14) 36%, rgba(120, 53, 15, 0.05) 65%, transparent 100%)',
        }}
      />

      {/* 6. Directional Downward Volumetric Light Cone from Shade */}
      <div
        className="
          absolute top-[112px]
          left-4 sm:left-[9%] md:left-[12%] lg:left-[15%]
          w-[220px] sm:w-[250px] md:w-[270px] lg:w-[290px]
          h-[85vh]
          transition-all duration-700 ease-out
        "
      >
        {/* Warm Cone (Stage 2) */}
        <div
          className="absolute -left-[95%] -right-[95%] top-0 bottom-0 transition-opacity duration-700 ease-out"
          style={{
            opacity: isWarm ? 0.95 : 0,
            clipPath: 'polygon(39% 0%, 61% 0%, 100% 100%, 0% 100%)',
            background:
              'linear-gradient(180deg, rgba(254, 240, 138, 0.34) 0%, rgba(251, 191, 36, 0.16) 28%, rgba(217, 119, 6, 0.05) 68%, transparent 100%)',
            filter: 'blur(24px)',
          }}
        />

        {/* Stage 3 Active Theme Cone */}
        <div
          className="absolute -left-[110%] -right-[110%] top-0 bottom-0 transition-all duration-700 ease-out"
          style={{
            opacity: isRevealed ? 0.9 : 0,
            clipPath: 'polygon(40% 0%, 60% 0%, 100% 100%, 0% 100%)',
            background: THEME_CONE_GRADIENTS[theme],
            filter: 'blur(26px)',
          }}
        />
      </div>

      {/* 7. Warm / Themed Floor Pool beneath the Lamp */}
      <div
        className="
          absolute bottom-[6vh]
          left-[-40px] sm:left-[4%] md:left-[7%] lg:left-[10%]
          w-[340px] sm:w-[440px] h-[150px]
          rounded-full transition-all duration-700 ease-out
        "
        style={{
          opacity: isWarm ? 0.55 : isRevealed ? 0.42 : 0,
          background: isRevealed
            ? THEME_FLOOR_POOLS[theme]
            : 'radial-gradient(ellipse at center, rgba(251, 191, 36, 0.32) 0%, rgba(217, 119, 6, 0.08) 55%, transparent 100%)',
          filter: 'blur(22px)',
        }}
      />

      {/* 8. Ambient Right-Side Fill Light (illuminates the login card area in Stage 3) */}
      <div
        className="absolute right-[4%] top-1/2 -translate-y-1/2 w-[620px] h-[620px] rounded-full transition-all duration-1000 ease-out"
        style={{
          opacity: isRevealed ? 0.75 : 0,
          transform: isRevealed ? 'translateY(-50%) scale(1)' : 'translateY(-50%) scale(0.7)',
          background: THEME_RIGHT_FILL[theme],
          filter: 'blur(40px)',
        }}
      />
    </div>
  );
};
