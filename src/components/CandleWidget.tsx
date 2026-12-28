import React from 'react';

interface CandleWidgetProps {
  lit: boolean;
  dimmed?: boolean;
  streakDays: number;
  size?: 'sm' | 'md' | 'lg';
  onClick?: () => void;
}

export const CandleWidget: React.FC<CandleWidgetProps> = ({
  lit,
  dimmed = false,
  streakDays,
  size = 'md',
  onClick,
}) => {
  const flameScale = Math.min(1.45, 0.78 + streakDays * 0.025);
  const px = size === 'sm' ? 44 : size === 'lg' ? 128 : 80;
  const heightPx = size === 'sm' ? 52 : size === 'lg' ? 156 : 98;

  return (
    <button
      type="button"
      onClick={onClick}
      disabled={!onClick}
      aria-label={lit ? `Vela encendida, ${streakDays} días seguidos` : 'Encender vela'}
      className={`relative inline-flex items-center justify-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E9BD55] rounded-2xl ${
        onClick ? 'cursor-pointer active:scale-95 transition-transform' : 'cursor-default'
      }`}
    >
      <svg width={px} height={heightPx} viewBox="0 0 100 124">
        <defs>
          <radialGradient id="cGlow" cx="50%" cy="30%" r="45%">
            <stop offset="0%" stopColor="#E9BD55" stopOpacity={lit ? (dimmed ? '0.28' : '0.55') : '0'} />
            <stop offset="100%" stopColor="#E9BD55" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="cWax" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#E8D8BE" />
            <stop offset="45%" stopColor="#FBF6EC" />
            <stop offset="100%" stopColor="#D7C3A1" />
          </linearGradient>
        </defs>

        <circle cx="50" cy="40" r="40" fill="url(#cGlow)" />

        {/* Flame */}
        {lit && (
          <g
            transform={`translate(50 56) scale(${dimmed ? 0.65 : flameScale}) translate(-50 -56)`}
            className="animate-flame"
          >
            <path
              d="M50 18c10 14 15 24 15 33 0 9-6.5 15-15 15s-15-6-15-15c0-9 5-19 15-33z"
              fill={dimmed ? '#D99B38' : '#E9BD55'}
            />
            <path
              d="M50 32c5 8 7.5 13 7.5 18 0 5-3.2 8-7.5 8s-7.5-3-7.5-8c0-5 2.5-10 7.5-18z"
              fill="#FBF6EC"
            />
          </g>
        )}

        {/* Wick */}
        <rect x="48.5" y="54" width="3" height="10" rx="1.5" fill="#2B1730" />

        {/* Saucer */}
        <ellipse cx="50" cy="112" rx="34" ry="7" fill="#E9BD55" opacity="0.88" />
        <ellipse cx="50" cy="110" rx="28" ry="5" fill="#7A2348" />

        {/* Candle Body */}
        <rect x="31" y="62" width="38" height="48" rx="6" fill="url(#cWax)" />
        {/* Wax drip */}
        <path
          d="M31 68c4 5 8 1 11 7 2 4 6 2 8-3 3 7 8 9 11 2 2-4 5-2 8-6"
          fill="#FBF6EC"
          opacity="0.92"
        />
        {/* Decorative gold band */}
        <rect x="31" y="92" width="38" height="4" fill="#E9BD55" opacity="0.7" />
      </svg>
    </button>
  );
};
