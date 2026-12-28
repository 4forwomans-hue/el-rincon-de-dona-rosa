import React from 'react';
import { ALEBRIJE_PALETTES, getAlebrijeStage } from '../utils/helpers';
import type { AlebrijeState } from '../types/app';

interface AlebrijeSVGProps {
  alebrije: AlebrijeState;
  size?: number;
  jumping?: boolean;
  className?: string;
}

export const AlebrijeSVG: React.FC<AlebrijeSVGProps> = ({
  alebrije,
  size = 110,
  jumping = false,
  className = '',
}) => {
  const palette = ALEBRIJE_PALETTES[alebrije.monthIndex % 12] || ALEBRIJE_PALETTES[0];
  const stage = getAlebrijeStage(alebrije.daysCared);
  const isSad = alebrije.hunger < 30 || alebrije.thirst < 30;
  const isSolar = alebrije.polarity === 'Sol';
  const trimColor = isSolar ? '#E9BD55' : '#E2E8F0';
  const showPatterns = stage === 'Joven' || stage === 'Guardián' || stage === 'Espíritu Mayor';
  const showAura = stage === 'Guardián' || stage === 'Espíritu Mayor' || alebrije.equippedOrnaments.includes('aura_vela');
  const showWings = stage === 'Espíritu Mayor';

  const hasCorona = alebrije.equippedOrnaments.includes('corona_flores');
  const hasCollar = alebrije.equippedOrnaments.includes('collar_petalos');
  const hasPapel = alebrije.equippedOrnaments.includes('papel_picado');
  const hasEstrellas = alebrije.equippedOrnaments.includes('estrellas');

  return (
    <div
      style={{ width: size, height: size }}
      className={`relative inline-flex items-center justify-center transition-all duration-300 ${
        jumping ? 'animate-alebrije-jump' : 'animate-alebrije'
      } ${isSad ? 'grayscale-[55%] opacity-80' : ''} ${className}`}
    >
      <svg viewBox="0 0 140 140" className="w-full h-full overflow-visible" role="img" aria-label={`Alebrije ${alebrije.name || alebrije.animal}`}>
        {/* Aura by polarity / stage */}
        {showAura && (
          <g opacity={stage === 'Espíritu Mayor' ? 0.85 : 0.45}>
            <circle cx="70" cy="74" r="54" fill={isSolar ? '#E9BD55' : '#CBD5E1'} opacity="0.16" />
            {isSolar ? (
              Array.from({ length: 12 }).map((_, i) => (
                <line
                  key={i}
                  x1="70"
                  y1="74"
                  x2={70 + Math.cos((i * Math.PI) / 6) * 60}
                  y2={74 + Math.sin((i * Math.PI) / 6) * 60}
                  stroke="#E9BD55"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeDasharray="4 42"
                />
              ))
            ) : (
              <>
                <circle cx="24" cy="38" r="2.6" fill="#F8FAFC" />
                <circle cx="116" cy="40" r="2.4" fill="#F8FAFC" />
                <circle cx="20" cy="86" r="2" fill="#E2E8F0" />
                <circle cx="122" cy="82" r="2.5" fill="#E2E8F0" />
              </>
            )}
          </g>
        )}

        {/* Ornaments: Estrellas */}
        {hasEstrellas && (
          <g fill="#F7DC91">
            <path d="M26 24l3 7 7 3-7 3-3 7-3-7-7-3 7-3z" />
            <path d="M114 28l2.5 6 6 2.5-6 2.5-2.5 6-2.5-6-6-2.5 6-2.5z" />
          </g>
        )}

        {/* Ornaments: Papel picado */}
        {hasPapel && (
          <g>
            <path d="M18 16 Q70 28 122 16" fill="none" stroke="#E9BD55" strokeWidth="1.5" />
            <polygon points="30,19 42,21 36,31" fill="#E11D74" />
            <polygon points="64,23 76,23 70,34" fill="#19A7B2" />
            <polygon points="98,21 110,19 104,31" fill="#F59E0B" />
          </g>
        )}

        {/* Stage: Semilla (Golden Egg) */}
        {stage === 'Semilla' && !alebrije.hatched ? (
          <g>
            <ellipse cx="70" cy="78" rx="34" ry="42" fill={trimColor} stroke="#FBF6EC" strokeWidth="3" />
            <path d="M38 78c16-14 48 14 64 0" fill="none" stroke={palette.primary} strokeWidth="5" strokeLinecap="round" />
            <circle cx="70" cy="56" r="6" fill={palette.accent} />
            <circle cx="70" cy="98" r="5" fill={palette.primary} />
          </g>
        ) : (
          <g>
            {/* Spirit Wings for Espíritu Mayor */}
            {showWings && (
              <g>
                <path d="M46 72 C14 42 8 76 34 90 C40 93 48 88 52 82 Z" fill={palette.secondary} stroke={trimColor} strokeWidth="2.2" />
                <path d="M94 72 C126 42 132 76 106 90 C100 93 92 88 88 82 Z" fill={palette.secondary} stroke={trimColor} strokeWidth="2.2" />
              </g>
            )}

            {/* Animal-specific body & ears/fins/tail */}
            {alebrije.animal === 'jaguar' && (
              <g>
                <path d="M92 98c24 8 30-16 14-24" fill="none" stroke={palette.primary} strokeWidth="9" strokeLinecap="round" />
                <circle cx="48" cy="40" r="12" fill={palette.primary} stroke={trimColor} strokeWidth="2" />
                <circle cx="92" cy="40" r="12" fill={palette.primary} stroke={trimColor} strokeWidth="2" />
                <circle cx="48" cy="40" r="6" fill={palette.accent} />
                <circle cx="92" cy="40" r="6" fill={palette.accent} />
                <ellipse cx="70" cy="90" rx="28" ry="26" fill={palette.primary} />
                <circle cx="70" cy="60" r="27" fill={palette.primary} stroke={trimColor} strokeWidth="2" />
                {showPatterns && (
                  <>
                    <circle cx="52" cy="86" r="4" fill={palette.secondary} />
                    <circle cx="88" cy="86" r="4" fill={palette.secondary} />
                    <circle cx="70" cy="96" r="5" fill={palette.accent} />
                  </>
                )}
              </g>
            )}

            {alebrije.animal === 'venado' && (
              <g>
                {/* Antlers */}
                <path d="M54 42 C46 22 36 22 30 28 M42 29 L46 18" fill="none" stroke={trimColor} strokeWidth="4.5" strokeLinecap="round" />
                <path d="M86 42 C94 22 104 22 110 28 M98 29 L94 18" fill="none" stroke={trimColor} strokeWidth="4.5" strokeLinecap="round" />
                <ellipse cx="42" cy="54" rx="11" ry="6" transform="rotate(-24 42 54)" fill={palette.primary} stroke={trimColor} strokeWidth="2" />
                <ellipse cx="98" cy="54" rx="11" ry="6" transform="rotate(24 98 54)" fill={palette.primary} stroke={trimColor} strokeWidth="2" />
                <ellipse cx="70" cy="92" rx="26" ry="25" fill={palette.primary} />
                <ellipse cx="70" cy="62" rx="24" ry="27" fill={palette.primary} stroke={trimColor} strokeWidth="2" />
                {showPatterns && (
                  <>
                    <circle cx="70" cy="48" r="4.5" fill={palette.secondary} />
                    <circle cx="58" cy="88" r="3.5" fill={palette.accent} />
                    <circle cx="82" cy="88" r="3.5" fill={palette.accent} />
                  </>
                )}
              </g>
            )}

            {alebrije.animal === 'colibri' && (
              <g>
                <path d="M48 76 C18 54 12 88 46 92 Z" fill={palette.accent} stroke={trimColor} strokeWidth="2" />
                <path d="M92 76 C122 54 128 88 94 92 Z" fill={palette.accent} stroke={trimColor} strokeWidth="2" />
                <path d="M60 112 L52 126 L70 116 L88 126 L80 112 Z" fill={palette.secondary} />
                <ellipse cx="70" cy="88" rx="24" ry="26" fill={palette.primary} />
                <circle cx="70" cy="58" r="24" fill={palette.primary} stroke={trimColor} strokeWidth="2" />
                {/* Crest */}
                <path d="M62 35 L70 20 L78 35 Z" fill={palette.secondary} />
                {showPatterns && (
                  <>
                    <path d="M56 90 Q70 100 84 90" fill="none" stroke={palette.secondary} strokeWidth="3.5" strokeLinecap="round" />
                  </>
                )}
              </g>
            )}

            {alebrije.animal === 'ajolote' && (
              <g>
                {/* Frills / branquias */}
                <g fill={palette.accent} stroke={trimColor} strokeWidth="1.5">
                  <ellipse cx="38" cy="52" rx="12" ry="5" transform="rotate(-25 38 52)" />
                  <ellipse cx="36" cy="64" rx="11" ry="4.5" transform="rotate(-5 36 64)" />
                  <ellipse cx="40" cy="75" rx="10" ry="4" transform="rotate(18 40 75)" />
                  <ellipse cx="102" cy="52" rx="12" ry="5" transform="rotate(25 102 52)" />
                  <ellipse cx="104" cy="64" rx="11" ry="4.5" transform="rotate(5 104 64)" />
                  <ellipse cx="100" cy="75" rx="10" ry="4" transform="rotate(-18 100 75)" />
                </g>
                <path d="M90 104c24 8 30-10 18-16" fill="none" stroke={palette.accent} strokeWidth="8" strokeLinecap="round" />
                <ellipse cx="70" cy="94" rx="26" ry="22" fill={palette.primary} />
                <ellipse cx="70" cy="62" rx="29" ry="24" fill={palette.primary} stroke={trimColor} strokeWidth="2" />
                {showPatterns && (
                  <>
                    <circle cx="70" cy="48" r="4" fill={palette.secondary} />
                    <circle cx="56" cy="94" r="3.5" fill={palette.secondary} />
                    <circle cx="84" cy="94" r="3.5" fill={palette.secondary} />
                  </>
                )}
              </g>
            )}

            {/* Common folk forehead mark */}
            <path d="M64 46 L70 39 L76 46 L70 52 Z" fill={palette.secondary} opacity="0.9" />

            {/* Expressive Eyes */}
            <g className={isSad ? '' : 'animate-alebrije-blink'}>
              <circle cx="58" cy="60" r="5" fill="#2B1730" />
              <circle cx="82" cy="60" r="5" fill="#2B1730" />
              <circle cx="56.5" cy="58.5" r="2" fill="#FBF6EC" />
              <circle cx="80.5" cy="58.5" r="2" fill="#FBF6EC" />
            </g>

            {/* Cheeks */}
            <ellipse cx="50" cy="67" rx="4.5" ry="2.8" fill={palette.accent} opacity="0.5" />
            <ellipse cx="90" cy="67" rx="4.5" ry="2.8" fill={palette.accent} opacity="0.5" />

            {/* Nose / Beak / Smile */}
            {alebrije.animal === 'colibri' ? (
              <polygon points="65,64 75,64 70,77" fill={trimColor} />
            ) : (
              <>
                <ellipse cx="70" cy="65" rx="4" ry="2.8" fill="#2B1730" />
                {isSad ? (
                  <path d="M63 73c4-4 10-4 14 0" fill="none" stroke="#2B1730" strokeWidth="2.2" strokeLinecap="round" />
                ) : (
                  <path d="M62 71c4 5 12 5 16 0" fill="none" stroke="#2B1730" strokeWidth="2.2" strokeLinecap="round" />
                )}
              </>
            )}

            {/* Ornaments: Collar de pétalos */}
            {hasCollar && (
              <g>
                {[50, 58, 66, 74, 82, 90].map((x, idx) => (
                  <circle key={x} cx={x} cy={83 + Math.sin((idx / 5) * Math.PI) * 5} r="4.2" fill={idx % 2 === 0 ? '#E9BD55' : '#F472B6'} />
                ))}
              </g>
            )}

            {/* Ornaments: Corona de flores */}
            {hasCorona && (
              <g>
                <circle cx="56" cy="36" r="5.5" fill="#F59E0B" />
                <circle cx="70" cy="32" r="6.5" fill="#E11D74" />
                <circle cx="84" cy="36" r="5.5" fill="#F59E0B" />
                <circle cx="70" cy="32" r="2.2" fill="#FBF6EC" />
              </g>
            )}
          </g>
        )}
      </svg>
    </div>
  );
};
