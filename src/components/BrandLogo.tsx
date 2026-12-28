import React, { useState } from 'react';

export const BrandLogo: React.FC<{ variant?: 'A' | 'B'; size?: number; className?: string }> = ({
  variant = 'A',
  size = 48,
  className = '',
}) => {
  const src = variant === 'B' ? '/icon-b.svg' : '/icon.svg';
  return (
    <img
      src={src}
      width={size}
      height={size}
      alt={`El Rincón de Doña Rosa (${variant})`}
      className={`rounded-full shrink-0 ${className}`}
      referrerPolicy="no-referrer"
    />
  );
};

export const DonaRosaAvatar: React.FC<{ size?: number; className?: string }> = ({
  size = 48,
  className = '',
}) => {
  const [imgError, setImgError] = useState(false);

  return (
    <div
      style={{ width: size, height: size }}
      className={`relative rounded-full border-2 border-[#E9BD55] overflow-hidden shrink-0 bg-[#4A1A3A] shadow-md ${className}`}
    >
      {!imgError ? (
        <img
          src="/dona-rosa.jpg"
          alt="Doña Rosa"
          onError={() => setImgError(true)}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover"
        />
      ) : (
        <svg viewBox="0 0 120 120" className="w-full h-full" role="img" aria-label="Doña Rosa">
          <defs>
            <radialGradient id="drBg" cx="50%" cy="35%" r="65%">
              <stop offset="0%" stopColor="#7A2348" />
              <stop offset="100%" stopColor="#2B1730" />
            </radialGradient>
          </defs>
          <rect width="120" height="120" fill="url(#drBg)" />
          {/* Warm candle glow halo */}
          <circle cx="60" cy="48" r="34" fill="#E9BD55" opacity="0.18" />
          {/* Rebozo / Oaxaca shawl */}
          <path d="M18 120c4-26 20-38 42-38s38 12 42 38z" fill="#7A2348" stroke="#E9BD55" strokeWidth="2" />
          <path d="M36 86c10 12 38 12 48 0" fill="none" stroke="#E9BD55" strokeWidth="2.5" strokeDasharray="3 4" />
          <circle cx="60" cy="96" r="4" fill="#E9BD55" />
          {/* Silver bun hair */}
          <circle cx="60" cy="24" r="13" fill="#D9D2CC" />
          <circle cx="60" cy="24" r="9" fill="#ECE6E1" />
          {/* Hair flower */}
          <circle cx="72" cy="28" r="5" fill="#E11D74" />
          <circle cx="72" cy="28" r="2" fill="#E9BD55" />
          {/* Face */}
          <ellipse cx="60" cy="54" rx="20" ry="23" fill="#C98A63" />
          {/* Hair framing */}
          <path d="M39 52c0-16 10-25 21-25s21 9 21 25c-4-10-12-16-21-16s-17 6-21 16z" fill="#DFD8D2" />
          {/* Warm eyes & gentle smile */}
          <path d="M49 52c2-2 5-2 7 0" stroke="#3B2317" strokeWidth="2.2" fill="none" strokeLinecap="round" />
          <path d="M64 52c2-2 5-2 7 0" stroke="#3B2317" strokeWidth="2.2" fill="none" strokeLinecap="round" />
          <circle cx="46" cy="58" r="3" fill="#E11D74" opacity="0.22" />
          <circle cx="74" cy="58" r="3" fill="#E11D74" opacity="0.22" />
          <path d="M52 63c4 5 12 5 16 0" stroke="#7A2348" strokeWidth="2.2" fill="none" strokeLinecap="round" />
          {/* Gold earrings */}
          <circle cx="39" cy="60" r="3.2" fill="#E9BD55" />
          <circle cx="81" cy="60" r="3.2" fill="#E9BD55" />
        </svg>
      )}
    </div>
  );
};
