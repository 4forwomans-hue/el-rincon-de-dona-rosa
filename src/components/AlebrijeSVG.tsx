import React from 'react';
import { ALEBRIJE_PALETTES, getAlebrijeStage } from '../utils/helpers';
import type { AlebrijeState } from '../types/app';

interface AlebrijeSVGProps {
  alebrije: AlebrijeState;
  size?: number;
  jumping?: boolean;
  eating?: boolean;
  className?: string;
}

export const AlebrijeSVG: React.FC<AlebrijeSVGProps> = ({
  alebrije,
  size = 156,
  jumping = false,
  eating = false,
  className = '',
}) => {
  const palette = ALEBRIJE_PALETTES[alebrije.monthIndex % 12] || ALEBRIJE_PALETTES[0];
  const stage = getAlebrijeStage(alebrije.daysCared);
  const isHungry = alebrije.hunger < 38;
  const isThirsty = alebrije.thirst < 38;
  const isSad = alebrije.hunger < 30 || alebrije.thirst < 30;
  const isHappy = !isSad && !isHungry && !isThirsty && (jumping || eating || (alebrije.hunger >= 75 && alebrije.thirst >= 75));

  const isSolar = alebrije.polarity === 'Sol';
  const trimColor = isSolar ? '#E9BD55' : '#E2E8F0';
  const trimLight = isSolar ? '#F7DC91' : '#F8FAFC';
  const outline = '#2A1228';

  const isSeed = stage === 'Semilla' && !alebrije.hatched;
  const isJovenPlus = stage === 'Joven' || stage === 'Guardián' || stage === 'Espíritu Mayor';
  const isGuardianPlus = stage === 'Guardián' || stage === 'Espíritu Mayor';
  const isSpirit = stage === 'Espíritu Mayor';

  const hasCorona = alebrije.equippedOrnaments.includes('corona_flores');
  const hasCollar = alebrije.equippedOrnaments.includes('collar_petalos');
  const hasPapel = alebrije.equippedOrnaments.includes('papel_picado');
  const hasEstrellas = alebrije.equippedOrnaments.includes('estrellas');
  const hasAuraVela = alebrije.equippedOrnaments.includes('aura_vela');

  const gradId = `alb-${alebrije.animal}-${alebrije.monthIndex}`;

  return (
    <div
      style={{ width: size, height: size }}
      className={`relative inline-flex items-center justify-center transition-all duration-300 ${
        jumping || eating ? 'animate-alebrije-jump' : 'animate-alebrije'
      } ${isSad ? 'grayscale-[48%] opacity-85' : ''} ${className}`}
    >
      {/* Floating hearts when eating */}
      {eating && (
        <div className="pointer-events-none absolute -top-2 inset-x-0 flex justify-center gap-4 z-20" aria-hidden="true">
          <svg width="16" height="16" viewBox="0 0 24 24" className="fill-[#F472B6] animate-heart">
            <path d="M12 21s-7-4.5-9.5-8.5C.5 9 2.5 5 6.5 5c2.2 0 3.7 1.2 5.5 3 1.8-1.8 3.3-3 5.5-3 4 0 6 4 4 7.5C19 16.5 12 21 12 21z" />
          </svg>
          <svg width="12" height="12" viewBox="0 0 24 24" className="fill-[#F7DC91] animate-heart" style={{ animationDelay: '0.18s' }}>
            <path d="M12 21s-7-4.5-9.5-8.5C.5 9 2.5 5 6.5 5c2.2 0 3.7 1.2 5.5 3 1.8-1.8 3.3-3 5.5-3 4 0 6 4 4 7.5C19 16.5 12 21 12 21z" />
          </svg>
        </div>
      )}

      <svg viewBox="0 0 160 160" className="w-full h-full overflow-visible" role="img" aria-label={`Alebrije ${alebrije.name || alebrije.animal}`}>
        <defs>
          <radialGradient id={`${gradId}-head`} cx="38%" cy="28%" r="72%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.32" />
            <stop offset="28%" stopColor={palette.primary} stopOpacity="1" />
            <stop offset="100%" stopColor={palette.primary} stopOpacity="0.82" />
          </radialGradient>
          <linearGradient id={`${gradId}-body`} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor={palette.primary} />
            <stop offset="100%" stopColor="#1E0F24" stopOpacity="0.45" />
          </linearGradient>
          <radialGradient id={`${gradId}-aura`} cx="50%" cy="55%" r="50%">
            <stop offset="0%" stopColor={isSolar ? '#F7DC91' : '#E2E8F0'} stopOpacity={isSpirit ? '0.45' : '0.26'} />
            <stop offset="100%" stopColor={isSolar ? '#E9BD55' : '#94A3B8'} stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Aura glow for Guardián, Espíritu Mayor, or Aura de Vela ornament */}
        {(isGuardianPlus || hasAuraVela) && (
          <g className="animate-glow-pulse">
            <circle cx="80" cy="86" r="64" fill={`url(#${gradId}-aura)`} />
            {isSolar ? (
              Array.from({ length: 12 }).map((_, i) => (
                <line
                  key={i}
                  x1="80"
                  y1="84"
                  x2={80 + Math.cos((i * Math.PI) / 6) * 68}
                  y2={84 + Math.sin((i * Math.PI) / 6) * 68}
                  stroke="#E9BD55"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeDasharray="5 50"
                />
              ))
            ) : (
              <g fill="#F8FAFC">
                <circle cx="26" cy="40" r="2.6" />
                <circle cx="134" cy="44" r="2.4" />
                <circle cx="22" cy="96" r="2" />
                <circle cx="138" cy="92" r="2.5" />
              </g>
            )}
          </g>
        )}

        {/* Ornament: Papel picado */}
        {hasPapel && (
          <g>
            <path d="M22 18 Q80 30 138 18" fill="none" stroke="#E9BD55" strokeWidth="1.6" />
            <polygon points="34,21 48,23 41,34" fill="#E11D74" />
            <polygon points="73,25 87,25 80,37" fill="#19A7B2" />
            <polygon points="112,23 126,21 119,34" fill="#F59E0B" />
          </g>
        )}

        {/* Ornament: Estrellas */}
        {hasEstrellas && (
          <g fill="#F7DC91">
            <path d="M30 28l3 7 7 3-7 3-3 7-3-7-7-3 7-3z" />
            <path d="M130 34l2.5 6 6 2.5-6 2.5-2.5 6-2.5-6-6-2.5 6-2.5z" />
          </g>
        )}

        {/* STAGE: Semilla (Patterned Golden Egg) */}
        {isSeed ? (
          <g>
            <ellipse cx="80" cy="134" rx="34" ry="7" fill="rgba(0,0,0,0.32)" />
            <ellipse cx="80" cy="86" rx="38" ry="48" fill={trimColor} stroke={outline} strokeWidth="3" />
            <path d="M44 86 Q80 68 116 86" fill="none" stroke={palette.primary} strokeWidth="6" strokeLinecap="round" />
            <path d="M46 102 Q80 116 114 102" fill="none" stroke={palette.accent} strokeWidth="4" strokeDasharray="5 5" strokeLinecap="round" />
            <circle cx="80" cy="60" r="8" fill={palette.primary} stroke="#FBF6EC" strokeWidth="2" />
            <circle cx="80" cy="60" r="3" fill={trimLight} />
          </g>
        ) : (
          <g>
            {/* Soft contact shadow on pedestal */}
            <ellipse cx="80" cy="136" rx="38" ry="7" fill="rgba(0,0,0,0.36)" />

            {/* Espíritu Mayor majestic wings / magical flames */}
            {isSpirit && (
              <g>
                <path
                  d="M52 86 C12 46 6 92 42 108 C48 110 54 102 58 94 Z"
                  fill={palette.secondary}
                  stroke={outline}
                  strokeWidth="2.4"
                />
                <path
                  d="M108 86 C148 46 154 92 118 108 C112 110 106 102 102 94 Z"
                  fill={palette.secondary}
                  stroke={outline}
                  strokeWidth="2.4"
                />
                <path d="M42 92 C24 72 20 88 38 98" fill="none" stroke={trimLight} strokeWidth="2" strokeLinecap="round" />
                <path d="M118 92 C136 72 140 88 122 98" fill="none" stroke={trimLight} strokeWidth="2" strokeLinecap="round" />
              </g>
            )}

            {/* Animated wagging tail (for Joven+ or always softly on animal silhouettes) */}
            {(isJovenPlus || alebrije.animal === 'ajolote') && (
              <g className="animate-tail-wag">
                {alebrije.animal === 'jaguar' && (
                  <path d="M102 116 C128 122 138 98 122 90" fill="none" stroke={palette.primary} strokeWidth="11" strokeLinecap="round" />
                )}
                {alebrije.animal === 'ajolote' && (
                  <path d="M100 118 C126 126 134 106 120 98" fill="none" stroke={palette.accent} strokeWidth="11" strokeLinecap="round" />
                )}
                {alebrije.animal === 'colibri' && (
                  <path d="M68 126 L56 144 L80 132 L104 144 L92 126 Z" fill={palette.secondary} stroke={outline} strokeWidth="2" />
                )}
                {alebrije.animal === 'venado' && (
                  <ellipse cx="106" cy="112" rx="10" ry="7" fill={trimLight} stroke={outline} strokeWidth="2" />
                )}
              </g>
            )}

            {/* Guardián cape / crest */}
            {isGuardianPlus && (
              <path
                d="M52 96 L80 112 L108 96 L116 128 Q80 140 44 128 Z"
                fill={palette.accent}
                stroke={trimColor}
                strokeWidth="2.2"
                opacity="0.92"
              />
            )}

            {/* Chubby round chibi body */}
            <ellipse cx="80" cy="112" rx="28" ry="23" fill={`url(#${gradId}-body)`} />
            <ellipse cx="80" cy="112" rx="28" ry="23" fill={palette.primary} stroke={outline} strokeWidth="2.8" />
            {/* Cream tummy patch */}
            <ellipse cx="80" cy="116" rx="15" ry="13" fill="#FBF6EC" opacity="0.88" />
            {/* Little paws / feet */}
            <ellipse cx="64" cy="130" rx="8" ry="5" fill={palette.primary} stroke={outline} strokeWidth="2.4" />
            <ellipse cx="96" cy="130" rx="8" ry="5" fill={palette.primary} stroke={outline} strokeWidth="2.4" />

            {/* Growing Oaxacan body patterns */}
            {stage !== 'Cachorro' && (
              <>
                <circle cx="59" cy="110" r="3.6" fill={palette.secondary} />
                <circle cx="101" cy="110" r="3.6" fill={palette.secondary} />
                <path d="M72 117 Q80 123 88 117" fill="none" stroke={palette.accent} strokeWidth="2.4" strokeLinecap="round" />
              </>
            )}

            {/* Species-specific ears / antlers / frills / wings */}
            <g transform={isSad ? 'translate(0 3)' : ''}>
              {alebrije.animal === 'jaguar' && (
                <>
                  <circle cx="50" cy="40" r="14" fill={palette.primary} stroke={outline} strokeWidth="2.8" />
                  <circle cx="110" cy="40" r="14" fill={palette.primary} stroke={outline} strokeWidth="2.8" />
                  <circle cx="50" cy="40" r="7.5" fill={palette.accent} />
                  <circle cx="110" cy="40" r="7.5" fill={palette.accent} />
                </>
              )}

              {alebrije.animal === 'venado' && (
                <>
                  {isJovenPlus && (
                    <>
                      <path d="M58 42 C46 18 34 18 28 28 M42 26 L46 14" fill="none" stroke={trimColor} strokeWidth="5.2" strokeLinecap="round" />
                      <path d="M102 42 C114 18 126 18 132 28 M118 26 L114 14" fill="none" stroke={trimColor} strokeWidth="5.2" strokeLinecap="round" />
                    </>
                  )}
                  <ellipse cx="40" cy="56" rx="14" ry="8" transform={isSad ? 'rotate(18 40 56)' : 'rotate(-22 40 56)'} fill={palette.primary} stroke={outline} strokeWidth="2.6" />
                  <ellipse cx="120" cy="56" rx="14" ry="8" transform={isSad ? 'rotate(-18 120 56)' : 'rotate(22 120 56)'} fill={palette.primary} stroke={outline} strokeWidth="2.6" />
                </>
              )}

              {alebrije.animal === 'colibri' && (
                <>
                  <path d="M50 96 C20 74 14 106 48 112 Z" fill={palette.accent} stroke={outline} strokeWidth="2.5" />
                  <path d="M110 96 C140 74 146 106 112 112 Z" fill={palette.accent} stroke={outline} strokeWidth="2.5" />
                  <path d="M70 36 L80 16 L90 36 Z" fill={palette.secondary} stroke={outline} strokeWidth="2.2" />
                </>
              )}

              {alebrije.animal === 'ajolote' && (
                <g fill={palette.accent} stroke={outline} strokeWidth="2.2">
                  <ellipse cx="38" cy="58" rx="13" ry="6" transform="rotate(-24 38 58)" />
                  <ellipse cx="35" cy="72" rx="12" ry="5.2" transform="rotate(-2 35 72)" />
                  <ellipse cx="40" cy="84" rx="10" ry="4.5" transform="rotate(18 40 84)" />
                  <ellipse cx="122" cy="58" rx="13" ry="6" transform="rotate(24 122 58)" />
                  <ellipse cx="125" cy="72" rx="12" ry="5.2" transform="rotate(2 125 72)" />
                  <ellipse cx="120" cy="84" rx="10" ry="4.5" transform="rotate(-18 120 84)" />
                </g>
              )}
            </g>

            {/* HUGE Chibi Head with top-down gradient lighting */}
            <ellipse cx="80" cy="68" rx="37" ry="33" fill={palette.primary} stroke={outline} strokeWidth="3" />
            <ellipse cx="80" cy="68" rx="35.5" ry="31.5" fill={`url(#${gradId}-head)`} />

            {/* Oaxacan folk forehead flower/diamond motif */}
            <g>
              <path d="M72 48 L80 40 L88 48 L80 56 Z" fill={palette.secondary} stroke={trimLight} strokeWidth="1.2" />
              {isJovenPlus && (
                <>
                  <circle cx="62" cy="48" r="2.6" fill={trimLight} />
                  <circle cx="98" cy="48" r="2.6" fill={trimLight} />
                </>
              )}
              {isGuardianPlus && (
                <path d="M54 55 Q60 50 66 55 M94 55 Q100 50 106 55" fill="none" stroke={palette.accent} strokeWidth="1.8" strokeLinecap="round" />
              )}
            </g>

            {/* Rosy glowing cheeks */}
            <ellipse cx="52" cy="78" rx="7" ry="4.2" fill="#F472B6" opacity="0.55" />
            <ellipse cx="108" cy="78" rx="7" ry="4.2" fill="#F472B6" opacity="0.55" />

            {/* Expressive HUGE Chibi Eyes */}
            {isHappy && !isHungry && !isThirsty ? (
              <g fill="none" stroke={outline} strokeWidth="3.6" strokeLinecap="round">
                <path d="M55 70 Q63 60 71 70" />
                <path d="M89 70 Q97 60 105 70" />
              </g>
            ) : (
              <g className={isSad ? '' : 'animate-alebrije-blink'}>
                {/* Left eye */}
                <circle cx="63" cy={isHungry ? 71 : 69} r="9" fill="#1E0F24" />
                <circle cx="60.5" cy={isHungry ? 68 : 65.5} r="3.2" fill="#FFFFFF" />
                <circle cx="66" cy={isHungry ? 73.5 : 71.5} r="1.6" fill="#F7DC91" />
                {/* Right eye */}
                <circle cx="97" cy={isHungry ? 71 : 69} r="9" fill="#1E0F24" />
                <circle cx="94.5" cy={isHungry ? 68 : 65.5} r="3.2" fill="#FFFFFF" />
                <circle cx="100" cy={isHungry ? 73.5 : 71.5} r="1.6" fill="#F7DC91" />
              </g>
            )}

            {/* Thirsty sweat drop expression */}
            {isThirsty && (
              <path d="M116 54 C121 62 122 66 116 68 C110 66 111 62 116 54 Z" fill="#38BDF8" stroke="#FBF6EC" strokeWidth="1" />
            )}

            {/* Cute nose/beak & mouth */}
            {alebrije.animal === 'colibri' ? (
              <polygon points="73,74 87,74 80,88" fill={trimColor} stroke={outline} strokeWidth="2" />
            ) : (
              <>
                <ellipse cx="80" cy="76" rx="4.5" ry="3.2" fill={outline} />
                {isSad ? (
                  <path d="M72 86 Q80 81 88 86" fill="none" stroke={outline} strokeWidth="2.6" strokeLinecap="round" />
                ) : (
                  <path d="M71 82 Q75.5 87 80 82 Q84.5 87 89 82" fill="none" stroke={outline} strokeWidth="2.6" strokeLinecap="round" />
                )}
              </>
            )}

            {/* Ornament: Collar de pétalos */}
            {hasCollar && (
              <g>
                {[56, 65, 75, 85, 95, 104].map((x, idx) => (
                  <circle
                    key={x}
                    cx={x}
                    cy={96 + Math.sin((idx / 5) * Math.PI) * 5.5}
                    r="5"
                    fill={idx % 2 === 0 ? '#E9BD55' : '#F472B6'}
                    stroke={outline}
                    strokeWidth="1.2"
                  />
                ))}
              </g>
            )}

            {/* Ornament: Corona de flores */}
            {hasCorona && (
              <g>
                <circle cx="64" cy="36" r="6.5" fill="#F59E0B" stroke={outline} strokeWidth="1.2" />
                <circle cx="80" cy="31" r="7.5" fill="#E11D74" stroke={outline} strokeWidth="1.2" />
                <circle cx="96" cy="36" r="6.5" fill="#F59E0B" stroke={outline} strokeWidth="1.2" />
                <circle cx="80" cy="31" r="2.6" fill="#FBF6EC" />
              </g>
            )}
          </g>
        )}
      </svg>
    </div>
  );
};
