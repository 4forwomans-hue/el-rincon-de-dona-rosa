import React, { useEffect, useRef, useState } from 'react';

export const EightPointStar: React.FC<{ size?: number; className?: string }> = ({
  size = 14,
  className = '',
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="currentColor"
    className={`shrink-0 ${className}`}
    aria-hidden="true"
  >
    <path d="M12 1l2.4 7.6L22 12l-7.6 3.4L12 23l-2.4-7.6L2 12l7.6-3.4L12 1z" />
    <path d="M12 5l1.5 5.5L19 12l-5.5 1.5L12 19l-1.5-5.5L5 12l5.5-1.5L12 5z" opacity="0.55" transform="rotate(45 12 12)" />
  </svg>
);

export const GoldDivider: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div className={`flex items-center justify-center gap-3 py-1 ${className}`} aria-hidden="true">
    <span className="h-px flex-1 bg-gradient-to-r from-transparent via-[#E9BD55]/45 to-[#E9BD55]/60" />
    <EightPointStar size={12} className="text-[#E9BD55]" />
    <span className="h-px flex-1 bg-gradient-to-l from-transparent via-[#E9BD55]/45 to-[#E9BD55]/60" />
  </div>
);

export const PapelPicadoStrip: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="0 0 360 16"
    className={`w-full h-3.5 text-[#E9BD55] opacity-40 ${className}`}
    preserveAspectRatio="none"
    aria-hidden="true"
  >
    <path d="M0 1H360" stroke="currentColor" strokeWidth="1" />
    {Array.from({ length: 12 }).map((_, i) => {
      const x = i * 30;
      return (
        <g key={i} transform={`translate(${x} 1)`}>
          <path d="M2 0H28V10L21 14L15 10L9 14L2 10Z" fill="none" stroke="currentColor" strokeWidth="0.9" />
          <circle cx="15" cy="5.5" r="1.8" fill="currentColor" />
        </g>
      );
    })}
  </svg>
);

export const AnimatedNumber: React.FC<{ value: number; className?: string }> = ({
  value,
  className = '',
}) => {
  const [pop, setPop] = useState(false);
  const prevRef = useRef(value);

  useEffect(() => {
    if (prevRef.current !== value) {
      prevRef.current = value;
      setPop(true);
      const t = setTimeout(() => setPop(false), 420);
      return () => clearTimeout(t);
    }
  }, [value]);

  return (
    <span className={`tabular-nums ${pop ? 'animate-counter-pop' : ''} ${className}`}>
      {value}
    </span>
  );
};

export const ShufflingReadingSkeleton: React.FC<{ message?: string }> = ({
  message = 'Doña Rosa está barajando tus cartas…',
}) => (
  <div className="py-6 flex flex-col items-center justify-center gap-4 text-center">
    <div className="relative w-24 h-24 flex items-center justify-center">
      <div className="absolute w-12 h-18 rounded-lg border border-[#E9BD55]/75 bg-gradient-to-br from-[#7A2348] to-[#2B1730] shadow-lg animate-shuffle-1" />
      <div className="absolute w-12 h-18 rounded-lg border border-[#E9BD55] bg-gradient-to-br from-[#5A1C42] to-[#2B1730] shadow-lg animate-shuffle-2 flex items-center justify-center">
        <EightPointStar size={14} className="text-[#E9BD55]" />
      </div>
    </div>
    <p className="font-serif text-base text-[#2B1730]">{message}</p>
    <div className="w-full max-w-xs space-y-2">
      <div className="h-3 rounded-full bg-[#2B1730]/12 animate-pulse" />
      <div className="h-3 w-5/6 mx-auto rounded-full bg-[#2B1730]/10 animate-pulse" />
      <div className="h-3 w-2/3 mx-auto rounded-full bg-[#2B1730]/10 animate-pulse" />
    </div>
  </div>
);
