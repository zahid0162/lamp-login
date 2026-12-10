import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import type { LampStage, LightTheme } from '../types/lamp';
import { LIGHT_THEME_LABELS } from '../types/lamp';

interface HangingLampProps {
  stage: LampStage;
  theme: LightTheme;
  onPull: () => void;
}

const MAX_DRAG_PX = 68;
const TRIGGER_DRAG_PX = 24;

const LAMP_THEME_PALETTE: Record<
  LightTheme,
  {
    aura: string;
    rimStart: string;
    rimMid: string;
    rimEnd: string;
    reflectorStops: [string, string, string, string];
    bulbStops: [string, string, string, string];
    filament: string;
    ringStroke: string;
    ringFill: string;
  }
> = {
  cool: {
    aura:
      'radial-gradient(circle, rgba(248,250,252,0.9) 0%, rgba(186,230,253,0.45) 35%, rgba(56,189,248,0.12) 65%, transparent 100%)',
    rimStart: '#bae6fd',
    rimMid: '#f8fafc',
    rimEnd: '#38bdf8',
    reflectorStops: ['#ffffff', '#e0f2fe', '#7dd3fc', '#0369a1'],
    bulbStops: ['#ffffff', '#f0f9ff', '#bae6fd', '#38bdf8'],
    filament: '#ffffff',
    ringStroke: 'rgba(186, 230, 253, 0.34)',
    ringFill: 'rgba(186, 230, 253, 0.16)',
  },
  amber: {
    aura:
      'radial-gradient(circle, rgba(254,243,199,0.94) 0%, rgba(251,191,36,0.5) 38%, rgba(217,119,6,0.16) 68%, transparent 100%)',
    rimStart: '#fde68a',
    rimMid: '#fef3c7',
    rimEnd: '#d97706',
    reflectorStops: ['#fffbeb', '#fcd34d', '#d97706', '#78350f'],
    bulbStops: ['#ffffff', '#fef08a', '#f59e0b', '#d97706'],
    filament: '#fffbeb',
    ringStroke: 'rgba(253, 224, 71, 0.4)',
    ringFill: 'rgba(253, 224, 71, 0.2)',
  },
  daylight: {
    aura:
      'radial-gradient(circle, rgba(255,255,255,0.96) 0%, rgba(254,249,195,0.48) 38%, rgba(226,232,240,0.18) 68%, transparent 100%)',
    rimStart: '#e2e8f0',
    rimMid: '#ffffff',
    rimEnd: '#94a3b8',
    reflectorStops: ['#ffffff', '#fefce8', '#e2e8f0', '#64748b'],
    bulbStops: ['#ffffff', '#ffffff', '#fef9c3', '#e2e8f0'],
    filament: '#ffffff',
    ringStroke: 'rgba(15, 23, 42, 0.28)',
    ringFill: 'rgba(15, 23, 42, 0.08)',
  },
  emerald: {
    aura:
      'radial-gradient(circle, rgba(236,253,245,0.9) 0%, rgba(110,231,183,0.45) 36%, rgba(16,185,129,0.14) 68%, transparent 100%)',
    rimStart: '#a7f3d0',
    rimMid: '#ecfdf5',
    rimEnd: '#10b981',
    reflectorStops: ['#ffffff', '#d1fae5', '#6ee7b7', '#047857'],
    bulbStops: ['#ffffff', '#ecfdf5', '#a7f3d0', '#10b981'],
    filament: '#ecfdf5',
    ringStroke: 'rgba(110, 231, 183, 0.36)',
    ringFill: 'rgba(110, 231, 183, 0.16)',
  },
};

export const HangingLamp: React.FC<HangingLampProps> = ({ stage, theme, onPull }) => {
  const [dragY, setDragY] = useState(0);
  const [dragX, setDragX] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [swingKey, setSwingKey] = useState(0);
  const [isSnapping, setIsSnapping] = useState(false);

  const startPointRef = useRef<{ x: number; y: number } | null>(null);
  const triggeredDuringDragRef = useRef(false);
  const didMoveRef = useRef(false);
  const prevStateRef = useRef<{ stage: LampStage; theme: LightTheme }>({
    stage,
    theme,
  });

  // Trigger natural pendulum swing whenever stage or theme changes
  useEffect(() => {
    if (
      prevStateRef.current.stage !== stage ||
      prevStateRef.current.theme !== theme
    ) {
      prevStateRef.current = { stage, theme };
      setSwingKey((k) => k + 1);
    }
  }, [stage, theme]);

  const executePull = useCallback(() => {
    setIsSnapping(true);
    setDragY(0);
    setDragX(0);
    onPull();
    const timer = window.setTimeout(() => setIsSnapping(false), 380);
    return () => window.clearTimeout(timer);
  }, [onPull]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.currentTarget.setPointerCapture(e.pointerId);
    startPointRef.current = { x: e.clientX, y: e.clientY };
    triggeredDuringDragRef.current = false;
    didMoveRef.current = false;
    setIsSnapping(false);
    setIsDragging(true);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging || !startPointRef.current) return;

    const rawDeltaY = e.clientY - startPointRef.current.y;
    const rawDeltaX = e.clientX - startPointRef.current.x;

    if (Math.abs(rawDeltaY) > 4 || Math.abs(rawDeltaX) > 4) {
      didMoveRef.current = true;
    }

    const clampedY =
      rawDeltaY <= 0
        ? 0
        : rawDeltaY <= MAX_DRAG_PX
          ? rawDeltaY
          : MAX_DRAG_PX + (rawDeltaY - MAX_DRAG_PX) * 0.22;

    const clampedX = Math.max(-18, Math.min(18, rawDeltaX * 0.35));

    setDragY(Math.min(clampedY, 92));
    setDragX(clampedX);

    if (clampedY >= TRIGGER_DRAG_PX && !triggeredDuringDragRef.current) {
      triggeredDuringDragRef.current = true;
    }
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    setIsDragging(false);
    startPointRef.current = null;

    if (triggeredDuringDragRef.current || !didMoveRef.current) {
      executePull();
    } else {
      setIsSnapping(true);
      setDragY(0);
      setDragX(0);
      window.setTimeout(() => setIsSnapping(false), 320);
    }
  };

  const handlePointerCancel = () => {
    setIsDragging(false);
    startPointRef.current = null;
    setIsSnapping(true);
    setDragY(0);
    setDragX(0);
    window.setTimeout(() => setIsSnapping(false), 320);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'Enter' || e.key === ' ' || e.key === 'ArrowDown') {
      e.preventDefault();
      setDragY(28);
      window.setTimeout(() => {
        executePull();
      }, 110);
    }
  };

  const isWarm = stage === 1;
  const isRevealed = stage === 2;
  const isLit = stage > 0;
  const isDaylight = isRevealed && theme === 'daylight';

  const activePalette = isWarm
    ? LAMP_THEME_PALETTE.amber
    : LAMP_THEME_PALETTE[theme];

  const pullTiltDeg = isDragging ? dragX * 0.14 + dragY * 0.025 : 0;

  const ropeAnchorX = 166;
  const ropeAnchorY = 204;
  const ropeBaseLength = 152;
  const handleX = ropeAnchorX + dragX;
  const handleY = ropeAnchorY + ropeBaseLength + dragY;
  const controlX = ropeAnchorX + dragX * 0.45;
  const controlY = ropeAnchorY + (ropeBaseLength + dragY) * 0.52;

  const ariaLabel =
    stage === 0
      ? 'Hanging lamp pull cord. Activate to turn on warm room light.'
      : stage === 1
        ? 'Hanging lamp pull cord. Activate again to illuminate the room and reveal sign in.'
        : `Hanging lamp pull cord. Current theme is ${LIGHT_THEME_LABELS[theme]}. Activate to switch light color and theme.`;

  const readyToTrigger = dragY >= TRIGGER_DRAG_PX;

  return (
    <div
      className="pointer-events-none fixed top-0 left-4 sm:left-[9%] md:left-[12%] lg:left-[15%] z-30 select-none"
      style={{ width: 'clamp(220px, 24vw, 290px)' }}
    >
      {/* Swing pivot anchored at the ceiling */}
      <div
        key={swingKey}
        className={`origin-top ${swingKey > 0 ? 'animate-lamp-swing' : 'animate-lamp-idle'}`}
      >
        <div
          className="origin-top"
          style={{
            transform: `rotate(${pullTiltDeg}deg)`,
            transition: isDragging
              ? 'none'
              : 'transform 520ms cubic-bezier(0.22, 1, 0.36, 1)',
          }}
        >
          {/* Localized Bulb Aura directly behind the SVG */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 -translate-x-1/2 rounded-full transition-all duration-700 ease-out"
            style={{
              top: '165px',
              width: isRevealed ? '300px' : isWarm ? '260px' : '110px',
              height: isRevealed ? '300px' : isWarm ? '260px' : '110px',
              opacity: isRevealed ? 0.92 : isWarm ? 0.85 : 0.08,
              background: isLit
                ? activePalette.aura
                : 'radial-gradient(circle, rgba(148,163,184,0.18) 0%, transparent 70%)',
              filter: 'blur(18px)',
            }}
          />

          <svg
            viewBox="0 0 280 490"
            className={`w-full h-auto overflow-visible transition-all duration-700 ${
              isDaylight
                ? 'drop-shadow-[0_18px_28px_rgba(15,23,42,0.22)]'
                : 'drop-shadow-[0_18px_30px_rgba(0,0,0,0.85)]'
            }`}
            aria-hidden="true"
          >
            <defs>
              {/* Ceiling Canopy Gradient */}
              <linearGradient id="canopyGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#14171f" />
                <stop offset="45%" stopColor="#2e3442" />
                <stop offset="100%" stopColor="#0e1016" />
              </linearGradient>

              {/* Brushed Brass Collar Gradient */}
              <linearGradient id="brassGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#6b4e23" />
                <stop offset="32%" stopColor="#e5be73" />
                <stop offset="60%" stopColor="#b98a3b" />
                <stop offset="100%" stopColor="#523b18" />
              </linearGradient>

              {/* Outer Matte Metal Shade */}
              <linearGradient id="shadeOuterGrad" x1="0%" y1="0%" x2="100%" y2="15%">
                <stop offset="0%" stopColor="#191c24" />
                <stop offset="28%" stopColor="#323846" />
                <stop offset="68%" stopColor="#1c202a" />
                <stop offset="100%" stopColor="#0d0f14" />
              </linearGradient>

              {/* Shade Rim Specular Highlight based on stage & theme */}
              <linearGradient id="shadeRimHighlight" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop
                  offset="0%"
                  stopColor={isLit ? activePalette.rimStart : '#475569'}
                  stopOpacity={isLit ? 0.72 : 0.28}
                />
                <stop
                  offset="50%"
                  stopColor={isLit ? activePalette.rimMid : '#94a3b8'}
                  stopOpacity={isLit ? 0.92 : 0.4}
                />
                <stop
                  offset="100%"
                  stopColor={isLit ? activePalette.rimEnd : '#334155'}
                  stopOpacity={isLit ? 0.55 : 0.2}
                />
              </linearGradient>

              {/* Inner Shade Reflector */}
              <radialGradient id="innerReflectorOff" cx="50%" cy="45%" r="60%">
                <stop offset="0%" stopColor="#222631" />
                <stop offset="70%" stopColor="#14171e" />
                <stop offset="100%" stopColor="#0b0d12" />
              </radialGradient>

              <radialGradient id="innerReflectorLit" cx="50%" cy="40%" r="65%">
                <stop offset="0%" stopColor={activePalette.reflectorStops[0]} />
                <stop offset="38%" stopColor={activePalette.reflectorStops[1]} />
                <stop offset="75%" stopColor={activePalette.reflectorStops[2]} />
                <stop offset="100%" stopColor={activePalette.reflectorStops[3]} />
              </radialGradient>

              {/* Glass Bulb Gradient */}
              <radialGradient id="bulbGlowLit" cx="50%" cy="45%" r="55%">
                <stop offset="0%" stopColor={activePalette.bulbStops[0]} />
                <stop offset="38%" stopColor={activePalette.bulbStops[1]} />
                <stop offset="78%" stopColor={activePalette.bulbStops[2]} />
                <stop offset="100%" stopColor={activePalette.bulbStops[3]} stopOpacity="0.9" />
              </radialGradient>

              <radialGradient id="bulbOff" cx="42%" cy="35%" r="60%">
                <stop offset="0%" stopColor="#475569" stopOpacity="0.45" />
                <stop offset="65%" stopColor="#1e293b" stopOpacity="0.55" />
                <stop offset="100%" stopColor="#0f172a" stopOpacity="0.8" />
              </radialGradient>

              {/* Pull Handle Gradient */}
              <linearGradient id="handleGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop
                  offset="0%"
                  stopColor={
                    isRevealed && theme === 'cool'
                      ? '#e2e8f0'
                      : isRevealed && theme === 'emerald'
                        ? '#a7f3d0'
                        : isDaylight
                          ? '#475569'
                          : '#f3d08a'
                  }
                />
                <stop
                  offset="48%"
                  stopColor={
                    isRevealed && theme === 'cool'
                      ? '#94a3b8'
                      : isRevealed && theme === 'emerald'
                        ? '#34d399'
                        : isDaylight
                          ? '#1e293b'
                          : '#b88635'
                  }
                />
                <stop
                  offset="100%"
                  stopColor={
                    isRevealed && theme === 'cool'
                      ? '#475569'
                      : isRevealed && theme === 'emerald'
                        ? '#065f46'
                        : isDaylight
                          ? '#0f172a'
                          : '#573c14'
                  }
                />
              </linearGradient>
            </defs>

            {/* Ceiling Canopy */}
            <path
              d="M 114 0 L 166 0 L 162 12 Q 140 16 118 12 Z"
              fill="url(#canopyGrad)"
            />
            <rect x="131" y="11" width="18" height="6" rx="2" fill="url(#brassGrad)" />

            {/* Suspension Power Cord */}
            <line
              x1="140"
              y1="17"
              x2="140"
              y2="112"
              stroke="#1e222b"
              strokeWidth="4.5"
            />
            <line
              x1="139"
              y1="17"
              x2="139"
              y2="112"
              stroke="#475569"
              strokeWidth="1"
              strokeDasharray="3 3"
              opacity="0.65"
            />

            {/* Machined Brass Socket Housing */}
            <rect x="128" y="106" width="24" height="12" rx="3" fill="url(#brassGrad)" />
            <rect x="122" y="117" width="36" height="14" rx="4" fill="url(#brassGrad)" />
            <line
              x1="124"
              y1="122"
              x2="156"
              y2="122"
              stroke="#fef3c7"
              strokeOpacity="0.35"
              strokeWidth="1"
            />

            {/* Architectural Dome Shade */}
            <path
              d="M 120 130 C 118 142, 62 162, 50 202 L 230 202 C 218 162, 162 142, 160 130 Z"
              fill="url(#shadeOuterGrad)"
            />
            {/* Subtle specular rim on left curve of shade */}
            <path
              d="M 121 132 C 118 145, 72 164, 58 198"
              fill="none"
              stroke="#ffffff"
              strokeOpacity={isLit ? 0.24 : 0.14}
              strokeWidth="1.8"
              strokeLinecap="round"
            />

            {/* Shade Bottom Ellipse (Inner Reflector Opening) */}
            <ellipse
              cx="140"
              cy="202"
              rx="90"
              ry="17"
              fill={isLit ? 'url(#innerReflectorLit)' : 'url(#innerReflectorOff)'}
              className="transition-all duration-700"
            />

            {/* Outer Shade Lip */}
            <ellipse
              cx="140"
              cy="202"
              rx="90"
              ry="17"
              fill="none"
              stroke="url(#shadeRimHighlight)"
              strokeWidth="2.2"
            />

            {/* Pull Switch Eyelet mounted under right rim of shade */}
            <circle cx={ropeAnchorX} cy={ropeAnchorY} r="4" fill="url(#brassGrad)" />
            <circle
              cx={ropeAnchorX}
              cy={ropeAnchorY + 4}
              r="2.8"
              fill="none"
              stroke="url(#brassGrad)"
              strokeWidth="1.8"
            />

            {/* Bulb Glass Envelope */}
            <path
              d="M 127 195 C 127 195, 121 206, 121 215 C 121 226.5, 129.5 235, 140 235 C 150.5 235, 159 226.5, 159 215 C 159 206, 153 195, 153 195 Z"
              fill={isLit ? 'url(#bulbGlowLit)' : 'url(#bulbOff)'}
              className={isLit ? 'animate-filament-ignite' : ''}
            />

            {/* Bulb Filament Detail */}
            <path
              d="M 134 198 L 136 212 Q 140 218 144 212 L 146 198"
              fill="none"
              stroke={isLit ? activePalette.filament : '#475569'}
              strokeWidth={isLit ? '2' : '1.3'}
              strokeLinecap="round"
              opacity={isLit ? 1 : 0.6}
            />

            {/* Specular Glass Shine on Bulb */}
            <path
              d="M 128 206 C 126 212, 128 220, 133 224"
              fill="none"
              stroke="#ffffff"
              strokeOpacity={isLit ? 0.75 : 0.25}
              strokeWidth="1.6"
              strokeLinecap="round"
            />

            {/* Braided Pull Rope with natural quadratic curve */}
            <path
              d={`M ${ropeAnchorX} ${ropeAnchorY + 6} Q ${controlX} ${controlY} ${handleX} ${handleY}`}
              fill="none"
              stroke={isDaylight ? '#334155' : isLit ? '#e2e8f0' : '#94a3b8'}
              strokeOpacity={isDaylight ? 0.88 : isLit ? 0.85 : 0.65}
              strokeWidth="2.4"
              strokeLinecap="round"
              style={{
                transition: isDragging
                  ? 'none'
                  : isSnapping
                    ? 'all 340ms cubic-bezier(0.34, 1.56, 0.64, 1)'
                    : 'stroke 400ms ease',
              }}
            />

            {/* Subtle woven bead highlight along rope */}
            <path
              d={`M ${ropeAnchorX} ${ropeAnchorY + 6} Q ${controlX} ${controlY} ${handleX} ${handleY}`}
              fill="none"
              stroke={isDaylight ? '#cbd5e1' : '#ffffff'}
              strokeOpacity={isDaylight ? 0.6 : isLit ? 0.45 : 0.25}
              strokeWidth="1"
              strokeDasharray="2 5"
              strokeLinecap="round"
              style={{
                transition: isDragging
                  ? 'none'
                  : isSnapping
                    ? 'all 340ms cubic-bezier(0.34, 1.56, 0.64, 1)'
                    : 'stroke 400ms ease',
              }}
            />

            {/* Weighted Brass/Slate Pull Handle */}
            <g
              transform={`translate(${handleX}, ${handleY})`}
              style={{
                transition: isDragging
                  ? 'none'
                  : isSnapping
                    ? 'transform 340ms cubic-bezier(0.34, 1.56, 0.64, 1)'
                    : 'transform 200ms ease',
              }}
            >
              {/* Soft outer halo / glint ring when interactive */}
              <circle
                cx="0"
                cy="12"
                r={readyToTrigger ? '19' : '15'}
                fill="none"
                stroke={isLit ? activePalette.ringStroke : 'rgba(226, 232, 240, 0.28)'}
                strokeWidth="1.2"
                className={!isDragging ? 'animate-pulse' : 'opacity-0'}
              />
              <circle
                cx="0"
                cy="12"
                r={readyToTrigger ? '18' : '13'}
                fill={isLit ? activePalette.ringFill : 'rgba(226, 232, 240, 0.12)'}
                className="transition-all duration-200"
              />
              {/* Handle Brass Collar */}
              <rect x="-3.5" y="-1" width="7" height="4" rx="1.5" fill="url(#brassGrad)" />
              {/* Acorn / Cylinder Pull Weight */}
              <path
                d="M -5.5 3 C -6.5 9, -7 16, -4.5 21 C -2.5 24, 2.5 24, 4.5 21 C 7 16, 6.5 9, 5.5 3 Z"
                fill="url(#handleGrad)"
              />
              {/* Handle Highlight */}
              <path
                d="M -2.5 5.5 C -3 11, -3 15, -2 19"
                fill="none"
                stroke="#ffffff"
                strokeOpacity="0.45"
                strokeWidth="1.2"
                strokeLinecap="round"
              />
            </g>
          </svg>

          {/* Interactive Hit Target Layer aligned precisely over the pull rope & handle */}
          <div
            role="button"
            tabIndex={0}
            aria-label={ariaLabel}
            aria-pressed={isLit}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerCancel}
            onKeyDown={handleKeyDown}
            className="pointer-events-auto group absolute cursor-grab active:cursor-grabbing focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-300/80 rounded-full"
            style={{
              left: '47%',
              top: '40%',
              width: '26%',
              height: '45%',
              transform: `translate(${dragX * 0.55}px, ${dragY * 0.45}px)`,
              touchAction: 'none',
            }}
            title={
              stage === 0
                ? 'Pull or click to turn on the light'
                : stage === 1
                  ? 'Pull or click again to illuminate the room'
                  : 'Pull or click to switch light color and theme'
            }
          />

          {/* Stage Instruction Cue beside/below the handle */}
          <div
            className="pointer-events-none relative -mt-10 sm:-mt-8 pl-[52%] pr-2 transition-all duration-500"
            style={{
              transform: `translateY(${dragY * 0.35}px)`,
            }}
            aria-live="polite"
          >
            <div className="flex items-start gap-2 max-w-[195px] sm:max-w-[235px]">
              <ChevronDown
                className={`w-4 h-4 mt-0.5 shrink-0 transition-colors duration-500 animate-rope-nudge ${
                  isWarm
                    ? 'text-amber-200/90'
                    : isDaylight
                      ? 'text-slate-600/80'
                      : isRevealed
                        ? 'text-slate-300/75'
                        : 'text-slate-300/80'
                }`}
                aria-hidden="true"
              />
              <p
                className={`text-xs leading-snug tracking-wide transition-colors duration-500 ${
                  isWarm
                    ? 'text-amber-100/90 sm:text-sm'
                    : isDaylight
                      ? 'text-slate-600/90'
                      : isRevealed
                        ? 'text-slate-300/75'
                        : 'text-slate-300/85 sm:text-sm'
                }`}
              >
                {stage === 0
                  ? 'Pull the rope to turn on the lights.'
                  : stage === 1
                    ? 'Pull once more to illuminate the room.'
                    : `Pull again to change theme (${LIGHT_THEME_LABELS[theme]})`}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
