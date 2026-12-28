import React, { useEffect, useState } from 'react';
import { cardImageUrl, type TarotCard } from '../data/tarotDeck';

interface TarotCardVisualProps {
  card: TarotCard;
  reversed?: boolean;
  revealed: boolean;
  onClick?: () => void;
  size?: 'sm' | 'md' | 'lg';
  label?: string;
}

const CardBackArt: React.FC<{ compact?: boolean }> = ({ compact = false }) => (
  <div className="w-full h-full rounded-[14px] bg-gradient-to-br from-[#3A1840] via-[#26112C] to-[#1A0B1F] p-[3px] border border-[#E9BD55]/90 shadow-[0_14px_30px_rgba(0,0,0,0.5)]">
    <div className="w-full h-full rounded-[11px] border border-[#E9BD55]/60 relative flex items-center justify-center overflow-hidden bg-[#24102A]">
      <svg viewBox="0 0 120 180" className="w-full h-full" aria-hidden="true">
        {/* Fine ornamental inner frame */}
        <rect x="8" y="8" width="104" height="164" rx="8" fill="none" stroke="#E9BD55" strokeWidth="0.9" opacity="0.65" />
        <rect x="14" y="14" width="92" height="152" rx="6" fill="none" stroke="#E9BD55" strokeWidth="0.6" strokeDasharray="3 3" opacity="0.55" />

        {/* Subtle geometric lattice lines */}
        <path d="M60 14 L106 90 L60 166 L14 90 Z" fill="none" stroke="#E9BD55" strokeWidth="0.8" opacity="0.45" />
        <circle cx="60" cy="90" r="34" fill="none" stroke="#E9BD55" strokeWidth="0.9" opacity="0.5" />
        <circle cx="60" cy="90" r="24" fill="none" stroke="#E9BD55" strokeWidth="0.6" strokeDasharray="2 3" opacity="0.6" />

        {/* Central 8-point star */}
        <g transform="translate(60 90)" fill="#E9BD55">
          <path d="M0-22 L5.5-5.5 L22 0 L5.5 5.5 L0 22 L-5.5 5.5 L-22 0 L-5.5-5.5 Z" />
          <path d="M0-16 L4-4 L16 0 L4 4 L0 16 L-4 4 L-16 0 L-4-4 Z" transform="rotate(45)" opacity="0.7" />
          <circle cx="0" cy="0" r="3.5" fill="#24102A" />
        </g>

        {/* Top & bottom symmetrical moons/stars */}
        <path d="M60 28 L62.2 33.8 L68 36 L62.2 38.2 L60 44 L57.8 38.2 L52 36 L57.8 33.8 Z" fill="#F7DC91" opacity="0.9" />
        <path d="M60 136 L62.2 141.8 L68 144 L62.2 146.2 L60 152 L57.8 146.2 L52 144 L57.8 141.8 Z" fill="#F7DC91" opacity="0.9" />

        {/* Corner tiny stars */}
        <circle cx="24" cy="24" r="1.8" fill="#E9BD55" opacity="0.8" />
        <circle cx="96" cy="24" r="1.8" fill="#E9BD55" opacity="0.8" />
        <circle cx="24" cy="156" r="1.8" fill="#E9BD55" opacity="0.8" />
        <circle cx="96" cy="156" r="1.8" fill="#E9BD55" opacity="0.8" />
      </svg>
      {!compact && (
        <span className="sr-only">Carta boca abajo</span>
      )}
    </div>
  </div>
);

export const TarotCardVisual: React.FC<TarotCardVisualProps> = ({
  card,
  reversed = false,
  revealed,
  onClick,
  size = 'md',
  label,
}) => {
  const [imgLoaded, setImgLoaded] = useState(false);
  const [imgError, setImgError] = useState(false);
  const [burstKey, setBurstKey] = useState(0);
  const [wasRevealed, setWasRevealed] = useState(revealed);

  useEffect(() => {
    setImgLoaded(false);
    setImgError(false);
  }, [card.id]);

  useEffect(() => {
    if (revealed && !wasRevealed) {
      setBurstKey((k) => k + 1);
    }
    setWasRevealed(revealed);
  }, [revealed, wasRevealed]);

  const dims =
    size === 'sm'
      ? 'w-[100px] h-[160px]'
      : size === 'lg'
        ? 'w-[196px] h-[314px] sm:w-[216px] sm:h-[344px]'
        : 'w-[140px] h-[224px]';

  const displayName = card.roman ? `${card.roman} · ${card.name}` : card.name;
  const imgUrl = cardImageUrl(card.id);

  return (
    <div className="flex flex-col items-center gap-2">
      {label && (
        <span className="text-[13px] font-medium text-[#F7DC91] tracking-wide text-center max-w-[140px]">
          {label}
        </span>
      )}

      <div className="relative">
        {/* Golden reveal particles */}
        {burstKey > 0 && (
          <div key={burstKey} className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center" aria-hidden="true">
            {[
              { px: '-52px', py: '-48px' },
              { px: '56px', py: '-44px' },
              { px: '-64px', py: '12px' },
              { px: '62px', py: '18px' },
              { px: '-32px', py: '56px' },
              { px: '36px', py: '52px' },
            ].map((p, i) => (
              <span
                key={i}
                style={{ '--px': p.px, '--py': p.py } as React.CSSProperties}
                className="absolute w-2 h-2 rounded-full bg-[#F7DC91] shadow-[0_0_8px_#E9BD55] animate-gold-particle"
              />
            ))}
          </div>
        )}

        <button
          type="button"
          onClick={onClick}
          className={`perspective-1000 ${dims} focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E9BD55] rounded-[14px] cursor-pointer transition-transform duration-200 active:scale-[0.97] hover:-translate-y-0.5`}
        >
          <div className={`relative w-full h-full transform-style-3d ${revealed ? 'rotate-y-180' : ''}`}>
            {/* Ornate Back */}
            <div className="backface-hidden absolute inset-0 rounded-[14px]">
              <CardBackArt compact={size === 'sm'} />
            </div>

            {/* Illustrated Front */}
            <div className="backface-hidden rotate-y-180 absolute inset-0 rounded-[14px] p-[3px] bg-gradient-to-br from-[#F7DC91] via-[#E9BD55] to-[#C99A2E] shadow-[0_16px_34px_rgba(0,0,0,0.52)]">
              <div className="relative w-full h-full rounded-[11px] border border-[#2B1730]/50 overflow-hidden bg-[#24102A] flex flex-col">
                {/* Full-bleed artwork container */}
                <div className="relative flex-1 overflow-hidden bg-[#24102A]">
                  {(!imgLoaded || imgError) && (
                    <div className="absolute inset-0">
                      <CardBackArt compact />
                    </div>
                  )}
                  {!imgError && (
                    <img
                      src={imgUrl}
                      alt={displayName}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      onLoad={() => setImgLoaded(true)}
                      onError={() => setImgError(true)}
                      className={`w-full h-full object-cover transition-all duration-500 ${
                        imgLoaded ? 'opacity-100' : 'opacity-0'
                      } ${reversed ? 'rotate-180' : ''}`}
                    />
                  )}
                  {/* Gold sheen sweep when revealed */}
                  {burstKey > 0 && (
                    <div
                      key={`sheen-${burstKey}`}
                      className="pointer-events-none absolute inset-0 bg-gradient-to-r from-transparent via-[#F7DC91]/45 to-transparent animate-card-sheen"
                    />
                  )}
                </div>

                {/* Cream bottom serif strip */}
                <div className={`bg-[#FBF6EC] text-[#2B1730] text-center border-t border-[#E9BD55]/70 shrink-0 ${size === 'sm' ? 'px-1 py-1' : 'px-2 py-1.5'}`}>
                  <p className={`font-serif font-semibold leading-tight truncate ${size === 'sm' ? 'text-[11px]' : size === 'lg' ? 'text-[15px]' : 'text-[13px]'}`}>
                    {displayName}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </button>
      </div>

      {revealed && reversed && (
        <span className="text-[13px] font-medium text-[#F7DC91] tracking-wide">
          Invertida
        </span>
      )}
    </div>
  );
};
