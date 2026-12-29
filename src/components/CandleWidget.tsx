import React from 'react';

interface CandleWidgetProps {
  lit: boolean;
  dimmed?: boolean;
  streakDays: number;
  size?: 'sm' | 'md' | 'lg';
  showBadge?: boolean;
  onClick?: () => void;
}

export const CandleWidget: React.FC<CandleWidgetProps> = ({
  lit,
  dimmed = false,
  streakDays,
  size = 'md',
  showBadge = false,
  onClick,
}) => {
  const flameScale = Math.min(1.48, 0.78 + streakDays * 0.025);
  const px = size === 'sm' ? 48 : size === 'lg' ? 136 : 92;
  const heightPx = size === 'sm' ? 58 : size === 'lg' ? 168 : 114;

  return (
    <div className="inline-flex items-center gap-3">
      <button
        type="button"
        onClick={onClick}
        disabled={!onClick}
        aria-label={lit ? `Vela encendida, ${streakDays} ${streakDays === 1 ? 'día seguido' : 'días seguidos'}` : 'Encender vela'}
        className={`relative inline-flex items-center justify-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E9BD55] rounded-2xl ${
          onClick ? 'cursor-pointer active:scale-95 transition-transform' : 'cursor-default'
        }`}
      >
        <svg width={px} height={heightPx} viewBox="0 0 110 138" className="overflow-visible">
          <defs>
            <radialGradient id="candleHalo" cx="50%" cy="32%" r="46%">
              <stop offset="0%" stopColor="#F7DC91" stopOpacity={lit ? (dimmed ? '0.28' : '0.62') : '0'} />
              <stop offset="45%" stopColor="#EA580C" stopOpacity={lit ? (dimmed ? '0.12' : '0.24') : '0'} />
              <stop offset="100%" stopColor="#E9BD55" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="waxGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#DFCCB0" />
              <stop offset="32%" stopColor="#FBF6EC" />
              <stop offset="72%" stopColor="#F4E7D1" />
              <stop offset="100%" stopColor="#C9B292" />
            </linearGradient>
            <linearGradient id="saucerGold" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#B88622" />
              <stop offset="50%" stopColor="#F7DC91" />
              <stop offset="100%" stopColor="#B88622" />
            </linearGradient>
          </defs>

          {/* Pulsing ambient flame halo */}
          <circle cx="55" cy="44" r="46" fill="url(#candleHalo)" className={lit ? 'animate-glow-pulse' : ''} />

          {/* Layered Orange / Yellow / White Flame */}
          {lit && (
            <g
              transform={`translate(55 62) scale(${dimmed ? 0.62 : flameScale}) translate(-55 -62)`}
              className="animate-flame"
            >
              {/* Outer orange */}
              <path
                d="M55 15 C68 34 74 44 74 54 C74 64 65.5 72 55 72 C44.5 72 36 64 36 54 C36 44 42 34 55 15 Z"
                fill={dimmed ? '#C26D27' : '#EA580C'}
                opacity="0.92"
              />
              {/* Mid golden yellow */}
              <path
                d="M55 24 C64 38 68 46 68 54 C68 62 62 68 55 68 C48 68 42 62 42 54 C42 46 46 38 55 24 Z"
                fill={dimmed ? '#E9BD55' : '#FACC15'}
              />
              {/* Inner cream-white core */}
              <path
                d="M55 38 C60 46 62 51 62 56 C62 61 59 64 55 64 C51 64 48 61 48 56 C48 51 50 46 55 38 Z"
                fill="#FFFFFF"
              />
            </g>
          )}

          {/* Wick */}
          <rect x="53.5" y="60" width="3" height="11" rx="1.5" fill="#2A130B" />

          {/* Ornate brass saucer */}
          <ellipse cx="55" cy="124" rx="40" ry="8" fill="url(#saucerGold)" />
          <ellipse cx="55" cy="121.5" rx="32" ry="5.5" fill="#3A1840" stroke="#E9BD55" strokeWidth="1" />

          {/* Wax cylinder */}
          <rect x="33" y="68" width="44" height="53" rx="6" fill="url(#waxGrad)" stroke="#C9B292" strokeWidth="1" />
          {/* Top melted wax rim */}
          <ellipse cx="55" cy="70" rx="22" ry="5" fill="#FFFDF8" />

          {/* Realistic dripping cream wax */}
          <path
            d="M34 71 C37 82 41 75 43 89 C44 95 48 93 48 84 C49 77 54 78 55 83 C56 91 61 92 61 81 C63 75 67 80 69 94 C70 98 73 96 74 86 L76 71 Z"
            fill="#FBF6EC"
          />

          {/* Subtle golden ribbon */}
          <rect x="33" y="102" width="44" height="5" fill="#E9BD55" opacity="0.85" />
          <path d="M51 104.5 L55 101 L59 104.5 L55 108 Z" fill="#FBF6EC" />
        </svg>
      </button>

      {showBadge && (
        <div className="flex flex-col items-center justify-center w-12 h-12 rounded-full bg-gradient-to-br from-[#F7DC91] via-[#E9BD55] to-[#C99A2E] text-[#2B1730] shadow-[0_4px_16px_rgba(233,189,85,0.35)] border border-[#FBF6EC]/60 shrink-0">
          <span className="font-serif text-lg font-bold leading-none tabular-nums">{streakDays}</span>
          <span className="text-[11px] font-bold leading-none mt-0.5">{streakDays === 1 ? 'día' : 'días'}</span>
        </div>
      )}
    </div>
  );
};
