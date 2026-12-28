import React from 'react';
import { Flame, Droplets, Wind, Coins, Sparkles } from 'lucide-react';
import type { TarotCard } from '../data/tarotDeck';

interface TarotCardVisualProps {
  card: TarotCard;
  reversed?: boolean;
  revealed: boolean;
  onClick?: () => void;
  size?: 'sm' | 'md' | 'lg';
  label?: string;
}

export const TarotCardVisual: React.FC<TarotCardVisualProps> = ({
  card,
  reversed = false,
  revealed,
  onClick,
  size = 'md',
  label,
}) => {
  const dims =
    size === 'sm'
      ? 'w-24 h-36'
      : size === 'lg'
        ? 'w-44 h-64 sm:w-48 sm:h-72'
        : 'w-32 h-48';

  const suitIcon = () => {
    const cls = size === 'sm' ? 'w-6 h-6' : 'w-10 h-10';
    if (card.arcana === 'bastos') return <Flame className={`${cls} text-[#E9BD55]`} />;
    if (card.arcana === 'copas') return <Droplets className={`${cls} text-[#E9BD55]`} />;
    if (card.arcana === 'espadas') return <Wind className={`${cls} text-[#E9BD55]`} />;
    if (card.arcana === 'oros') return <Coins className={`${cls} text-[#E9BD55]`} />;
    return <Sparkles className={`${cls} text-[#E9BD55]`} />;
  };

  return (
    <div className="flex flex-col items-center gap-2">
      {label && <span className="text-xs text-[#E9BD55]/90 tracking-wide">{label}</span>}
      <button
        type="button"
        onClick={onClick}
        className={`perspective-1000 ${dims} focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E9BD55] rounded-2xl cursor-pointer`}
      >
        <div className={`relative w-full h-full transform-style-3d ${revealed ? 'rotate-y-180' : ''}`}>
          {/* Back of card */}
          <div className="backface-hidden absolute inset-0 rounded-2xl bg-gradient-to-br from-[#7A2348] via-[#4A1A3A] to-[#2B1730] border-2 border-[#E9BD55] p-2 shadow-xl flex flex-col items-center justify-center">
            <div className="w-full h-full rounded-xl border border-[#E9BD55]/50 flex flex-col items-center justify-center gap-2 bg-[#2B1730]/40">
              <svg viewBox="0 0 64 64" className="w-12 h-12" aria-hidden="true">
                <circle cx="32" cy="32" r="24" fill="none" stroke="#E9BD55" strokeWidth="1.5" strokeDasharray="3 4" />
                <path d="M32 10l4 14 14 4-14 4-4 14-4-14-14-4 14-4z" fill="#E9BD55" opacity="0.9" />
                <circle cx="32" cy="32" r="4" fill="#2B1730" />
              </svg>
              {size !== 'sm' && (
                <span className="font-serif text-[11px] text-[#FBF6EC]/85 tracking-wide text-center px-2">
                  Doña Rosa
                </span>
              )}
            </div>
          </div>

          {/* Front of card */}
          <div className="backface-hidden rotate-y-180 absolute inset-0 rounded-2xl bg-gradient-to-b from-[#FBF6EC] to-[#EFE5D0] text-[#2B1730] border-2 border-[#E9BD55] p-2 shadow-xl flex flex-col justify-between">
            <div
              className={`w-full h-full rounded-xl border border-[#7A2348]/40 p-2 flex flex-col items-center justify-between ${
                reversed ? 'rotate-180' : ''
              }`}
            >
              <span className="text-[11px] font-semibold tracking-wider text-[#7A2348]">
                {card.roman ?? card.num ?? ''}
              </span>
              <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-[#2B1730] border-2 border-[#E9BD55] flex items-center justify-center shadow-inner">
                {suitIcon()}
              </div>
              <div className="text-center">
                <p className={`font-serif font-semibold leading-tight text-[#2B1730] ${size === 'sm' ? 'text-[11px]' : 'text-sm'}`}>
                  {card.name}
                </p>
                {size !== 'sm' && (
                  <p className="text-[11px] text-[#7A2348] mt-0.5">{card.keyword}</p>
                )}
              </div>
            </div>
          </div>
        </div>
      </button>
      {revealed && reversed && (
        <span className="text-[11px] text-[#E9BD55]/90">Invertida</span>
      )}
    </div>
  );
};
