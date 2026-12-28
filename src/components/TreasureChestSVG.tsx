import React from 'react';
import { Lock } from 'lucide-react';

interface TreasureChestSVGProps {
  opened: boolean;
  opening?: boolean;
  locked?: boolean;
  rewardType?: 'empty' | 'petals_small' | 'petals_big' | 'spread_3' | 'day_candado' | 'chat_3' | 'double_petals' | 'ornament';
  size?: number;
}

export const TreasureChestSVG: React.FC<TreasureChestSVGProps> = ({
  opened,
  opening = false,
  locked = false,
  rewardType,
  size = 86,
}) => {
  const isSpecial =
    rewardType === 'spread_3' ||
    rewardType === 'day_candado' ||
    rewardType === 'chat_3' ||
    rewardType === 'double_petals' ||
    rewardType === 'ornament';

  const isEmpty = rewardType === 'empty';

  return (
    <div
      style={{ width: size, height: Math.round(size * 0.92) }}
      className={`relative inline-flex items-center justify-center ${
        opening ? 'animate-chest-opening' : ''
      } ${locked && !opened ? 'opacity-65' : ''}`}
    >
      {/* Light beam when open or opening */}
      {(opened || opening) && !isEmpty && (
        <div
          className="pointer-events-none absolute -top-6 left-1/2 -translate-x-1/2 w-16 h-20 rounded-full blur-md animate-glow-pulse"
          style={{
            background: isSpecial
              ? 'radial-gradient(ellipse at center, rgba(247,220,145,0.92) 0%, rgba(233,189,85,0.45) 45%, transparent 75%)'
              : 'radial-gradient(ellipse at center, rgba(233,189,85,0.68) 0%, rgba(233,189,85,0.18) 55%, transparent 80%)',
          }}
          aria-hidden="true"
        />
      )}

      {/* Dust puff & dry leaf on empty opened chest */}
      {opened && isEmpty && (
        <div className="pointer-events-none absolute -top-3 left-1/2 -translate-x-1/2 flex items-center gap-1" aria-hidden="true">
          <span className="w-5 h-3 rounded-full bg-[#D8CBB8]/40 blur-[2px]" />
          <svg width="16" height="14" viewBox="0 0 20 16" className="-rotate-12 opacity-80">
            <path d="M2 12 C6 2 14 2 18 4 C14 12 8 14 2 12 Z" fill="#B58D63" stroke="#6E4E2E" strokeWidth="1" />
            <path d="M3 11 L15 5" stroke="#6E4E2E" strokeWidth="0.8" />
          </svg>
        </div>
      )}

      <svg viewBox="0 0 110 100" className="w-full h-full relative z-10 overflow-visible" role="img" aria-label={opened ? 'Cofre abierto' : 'Cofre cerrado'}>
        <defs>
          <linearGradient id="woodBody" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#6E3B27" />
            <stop offset="50%" stopColor="#4F281A" />
            <stop offset="100%" stopColor="#35190F" />
          </linearGradient>
          <linearGradient id="woodLid" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#854B33" />
            <stop offset="65%" stopColor="#5C301F" />
            <stop offset="100%" stopColor="#3E1E12" />
          </linearGradient>
          <linearGradient id="goldTrim" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F7DC91" />
            <stop offset="50%" stopColor="#E9BD55" />
            <stop offset="100%" stopColor="#B88622" />
          </linearGradient>
        </defs>

        {/* Ground shadow */}
        <ellipse cx="55" cy="91" rx="40" ry="6" fill="rgba(0,0,0,0.42)" />

        {/* Back curved lid swung open when opened */}
        {opened && (
          <g transform="translate(0 -18)">
            <path d="M16 56 C16 32 94 32 94 56 Z" fill="#2A120B" stroke="url(#goldTrim)" strokeWidth="4" />
            <path d="M26 56 C26 40 84 40 84 56" fill="none" stroke="#E9BD55" strokeWidth="1.5" opacity="0.55" />
            {/* Inner glow */}
            {!isEmpty && (
              <ellipse cx="55" cy="60" rx="34" ry="8" fill="#F7DC91" opacity="0.8" />
            )}
          </g>
        )}

        {/* Chest Box Body */}
        <rect x="16" y="48" width="78" height="40" rx="7" fill="url(#woodBody)" stroke="url(#goldTrim)" strokeWidth="3.5" />

        {/* Subtle wood grain lines */}
        <path d="M22 60 H88 M22 72 H88 M22 81 H88" stroke="#2A130B" strokeWidth="1.2" opacity="0.45" />

        {/* Vertical gold straps */}
        <rect x="26" y="48" width="7" height="40" fill="url(#goldTrim)" />
        <rect x="77" y="48" width="7" height="40" fill="url(#goldTrim)" />

        {/* Corner brackets */}
        <path d="M16 58 L24 58 L24 48" fill="none" stroke="#F7DC91" strokeWidth="2.5" />
        <path d="M94 58 L86 58 L86 48" fill="none" stroke="#F7DC91" strokeWidth="2.5" />
        <path d="M16 78 L24 78 L24 88" fill="none" stroke="#F7DC91" strokeWidth="2.5" />
        <path d="M94 78 L86 78 L86 88" fill="none" stroke="#F7DC91" strokeWidth="2.5" />

        {/* Embedded purple gems */}
        <polygon points="29.5,64 32,68 29.5,72 27,68" fill="#B565F2" stroke="#F7DC91" strokeWidth="0.8" />
        <polygon points="80.5,64 83,68 80.5,72 78,68" fill="#B565F2" stroke="#F7DC91" strokeWidth="0.8" />

        {/* Closed curved lid */}
        {!opened && (
          <g>
            <path d="M14 52 C14 26 96 26 96 52 Z" fill="url(#woodLid)" stroke="url(#goldTrim)" strokeWidth="3.5" />
            <rect x="26" y="33" width="7" height="19" fill="url(#goldTrim)" />
            <rect x="77" y="33" width="7" height="19" fill="url(#goldTrim)" />
            {/* Crown gem on lid */}
            <polygon points="55,34 60,40 55,46 50,40" fill="#9D4EDD" stroke="#F7DC91" strokeWidth="1.2" />
            {/* Turning key indicator during opening */}
            {opening && (
              <g transform="translate(55 60) rotate(25)">
                <circle cx="0" cy="-12" r="5" fill="none" stroke="#F7DC91" strokeWidth="2.2" />
                <line x1="0" y1="-7" x2="0" y2="8" stroke="#F7DC91" strokeWidth="2.2" />
              </g>
            )}
          </g>
        )}

        {/* Gold lock plate */}
        <rect x="46" y="47" width="18" height="20" rx="4" fill="url(#goldTrim)" stroke="#6B4A10" strokeWidth="1.2" />
        <circle cx="55" cy="54.5" r="2.7" fill="#2B1730" />
        <path d="M53.8 55.5 L56.2 55.5 L57 62 L53 62 Z" fill="#2B1730" />

        {/* Contents peeking inside when open */}
        {opened && !isEmpty && (
          <g transform="translate(0 -4)">
            <circle cx="44" cy="46" r="5" fill="#E11D74" opacity="0.9" />
            <circle cx="55" cy="43" r="6" fill="#F7DC91" />
            <circle cx="66" cy="46" r="5" fill="#E9BD55" />
          </g>
        )}
      </svg>

      {/* Padlock badge when no keys left */}
      {!opened && locked && (
        <div className="absolute -top-1 -right-1 z-20 w-7 h-7 rounded-full bg-[#2B1730] border border-[#E9BD55]/75 flex items-center justify-center shadow-md">
          <Lock className="w-3.5 h-3.5 text-[#E9BD55]" />
        </div>
      )}
    </div>
  );
};
