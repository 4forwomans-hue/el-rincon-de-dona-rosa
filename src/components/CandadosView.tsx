import React, { useState } from 'react';
import { Lock, CheckCircle2, KeyRound, Gift, ExternalLink, X, Sparkles } from 'lucide-react';
import {
  CANDADOS,
  CHECKOUT_URLS,
  PRICES_USD,
  SHOW_STRIKETHROUGH_BEFORE_PRICE,
  type CandadoDefinition,
} from '../config/constants';
import { t } from '../config/i18n';
import { getGuardianAngelByBirthDate } from '../data/angels';
import { cardImageUrl } from '../data/tarotDeck';
import { computeNatalSnapshot, getUpcomingLunarCalendar, getZodiacFromBirthDate } from '../utils/astronomy';
import {
  formatLocalApproxPrice,
  getLifePathNumber,
  getPersonalYear2027,
  getProductPriceUsd,
  isPaseActive,
  isProductUnlocked,
} from '../utils/helpers';
import { appendUtmToCheckoutUrl, trackPixelEvent } from '../utils/pixel';
import type { AppState } from '../types/app';
import { PapelPicadoStrip, ShufflingReadingSkeleton } from './Ornaments';

const CANDADO_CARD_THUMBS: Record<string, number> = {
  tirada_3: 17, // La Estrella
  cruz_celta: 10, // La Rueda
  tema_amor: 6, // Los Enamorados
  tema_trabajo: 1, // El Mago
  tema_dinero: 3, // La Emperatriz
  tema_familia: 19, // El Sol
  tema_decision: 2, // La Sacerdotisa
};

interface CandadosViewProps {
  state: AppState;
  onRedeemCode: (code: string) => Promise<{ ok: boolean; message: string }>;
  onUpdateBirthMeta: (time: string, city: string) => void;
  onGoToTiradas: () => void;
  onGoToChat: () => void;
}

export const CandadosView: React.FC<CandadosViewProps> = ({
  state,
  onRedeemCode,
  onUpdateBirthMeta,
  onGoToTiradas,
  onGoToChat,
}) => {
  const [filter, setFilter] = useState<'Todos' | CandadoDefinition['category']>('Todos');
  const [showCodeModal, setShowCodeModal] = useState(false);
  const [codeInput, setCodeInput] = useState('');
  const [codeFeedback, setCodeFeedback] = useState<{ ok: boolean; message: string } | null>(null);
  const [activeCandado, setActiveCandado] = useState<CandadoDefinition | null>(null);

  const [birthTime, setBirthTime] = useState(state.profile?.birthTime || '');
  const [birthCity, setBirthCity] = useState(state.profile?.birthCity || '');
  const [partnerName, setPartnerName] = useState('');
  const [partnerDate, setPartnerDate] = useState('');
  const [repeatedNum, setRepeatedNum] = useState('11:11');

  const [readingText, setReadingText] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const country = state.profile?.country || 'MX';
  const paseOn = isPaseActive(state);
  const pase30Usd = getProductPriceUsd('pase_30', state.promoOn);

  const visibleCandados = filter === 'Todos' ? CANDADOS : CANDADOS.filter((c) => c.category === filter);

  const handleUnlockClick = (productId: string) => {
    const usd = getProductPriceUsd(productId, state.promoOn);
    trackPixelEvent('InitiateCheckout', country, { value: usd, currency: 'USD', content_name: productId });
    const rawUrl = CHECKOUT_URLS[productId] || CHECKOUT_URLS.pase_30;
    const finalUrl = appendUtmToCheckoutUrl(rawUrl, state.utmParams, country);
    const link = document.createElement('a');
    link.href = finalUrl;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.click();
  };

  const handleRedeem = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await onRedeemCode(codeInput.trim().toUpperCase());
    setCodeFeedback(res);
    if (res.ok) setCodeInput('');
  };

  const openCandado = (c: CandadoDefinition) => {
    trackPixelEvent('CandadoVisto', country, { candado: c.title });
    setActiveCandado(c);
    setReadingText('');
    setErrorMsg('');
  };

  const handleGenerateCandadoReading = async () => {
    if (!activeCandado) return;
    if (activeCandado.id === 'tirada_3' || activeCandado.id === 'cruz_celta' || activeCandado.id.startsWith('tema_')) {
      setActiveCandado(null);
      onGoToTiradas();
      return;
    }
    if (activeCandado.id === 'pack_chat_5') {
      setActiveCandado(null);
      onGoToChat();
      return;
    }
    if (activeCandado.needsBirthTime && birthTime && birthCity) {
      onUpdateBirthMeta(birthTime, birthCity);
    }

    setLoading(true);
    setErrorMsg('');
    const birthDate = state.profile?.birthDate || '1990-01-01';
    const zodiac = getZodiacFromBirthDate(birthDate);
    const computed: Record<string, unknown> = {
      caminoDeVida: getLifePathNumber(birthDate),
      anoPersonal2027: getPersonalYear2027(birthDate),
    };
    if (activeCandado.id === 'mapa_astral_2027') {
      computed.cartaNatal = computeNatalSnapshot(birthDate, birthTime || state.profile?.birthTime);
    }
    if (activeCandado.id === 'angel_guarda') {
      computed.angelGuarda = getGuardianAngelByBirthDate(birthDate);
    }
    if (activeCandado.id === 'calendario_lunar') {
      computed.proximasFases = getUpcomingLunarCalendar().map((ev) => ({
        fase: ev.phase,
        fecha: ev.dateLabel,
        ritual: ev.ritual,
      }));
    }

    try {
      const res = await fetch('/api/reading', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: 'candado',
          payload: {
            title: activeCandado.title,
            name: state.profile?.name || 'mija',
            zodiacSign: zodiac.name,
            birthDate,
            country,
            extra: {
              birthTime: birthTime || state.profile?.birthTime,
              birthCity: birthCity || state.profile?.birthCity,
              partnerName,
              partnerDate,
              repeatedNum,
            },
            computed,
          },
        }),
      });
      const data = (await res.json()) as { text?: string; error?: string };
      if (!res.ok || !data.text) {
        setErrorMsg(data.error || 'No se pudo generar esta lectura en este momento.');
      } else {
        setReadingText(data.text);
      }
    } catch {
      setErrorMsg('Verifica tu conexión para abrir esta lectura.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6 pb-8">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h1 className="font-serif text-[26px] font-semibold text-[#FBF6EC]">Candados y Pase Completo</h1>
          <p className="text-[14px] text-[#FBF6EC]/90">{t('common.priceDisclaimer')}</p>
        </div>
        <button
          type="button"
          onClick={() => {
            setCodeFeedback(null);
            setShowCodeModal(true);
          }}
          className="btn-outline-gold px-4 !min-h-[44px] !text-[14px] inline-flex items-center gap-2 shrink-0"
        >
          <KeyRound strokeWidth={1.6} className="w-4 h-4 text-[#E9BD55]" />
          <span>{t('common.haveCode')}</span>
        </button>
      </div>

      {/* Pase Completo comparison hero */}
      <section className="glass-card overflow-hidden !border-[#E9BD55]/50">
        <PapelPicadoStrip />
        <div className="p-6 space-y-5 bg-gradient-to-br from-[#7A2348]/45 via-transparent to-[#24102A]/40">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <div>
              <p className="text-[13px] font-medium text-[#F7DC91]">
                {state.promoOn ? 'Precio de lanzamiento' : 'Pase Completo'}
              </p>
              <h2 className="font-serif text-[24px] font-semibold text-[#FBF6EC]">
                {paseOn ? 'Tu Pase Completo está activo' : 'Desbloquea todos los candados'}
              </h2>
            </div>
            {paseOn && state.paseExpiresAt && (
              <span className="text-[13px] text-[#F7DC91]">
                Vence: {new Date(state.paseExpiresAt).toLocaleDateString('es-MX')}
              </span>
            )}
          </div>

          <p className="text-[15px] text-[#FBF6EC]/95 leading-[1.5]">
            Incluye los 22 candados (tarot, Mapa Astral 2027, Compatibilidad, Ángel de la Guarda, Registros Akáshicos, Calendario Lunar) y chat amplio con Doña Rosa.
            {' '}<strong>Comparación:</strong> 8 candados por separado = US$ 32.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="rounded-2xl bg-[#1E0F24]/70 border border-[#E9BD55]/45 p-5 flex flex-col justify-between gap-4">
              <div>
                <p className="font-serif text-[20px] font-semibold text-[#FBF6EC]">Pase 30 días</p>
                <p className="text-[16px] text-[#F7DC91] font-semibold mt-1 tabular-nums">
                  {SHOW_STRIKETHROUGH_BEFORE_PRICE && state.promoOn && (
                    <span className="line-through text-[#FBF6EC]/70 mr-2">US$ {PRICES_USD.pase_30_full}</span>
                  )}
                  {formatLocalApproxPrice(pase30Usd, country)}
                </p>
                {state.promoOn && (
                  <p className="text-[13px] text-[#F7DC91] mt-0.5">Precio de lanzamiento</p>
                )}
              </div>
              <div className="flex flex-col gap-2">
                <button
                  type="button"
                  onClick={() => handleUnlockClick('pase_30')}
                  className="btn-gold w-full"
                >
                  Desbloquear Pase 30 días
                </button>
                <button
                  type="button"
                  onClick={() => handleUnlockClick('pase_30')}
                  className="inline-flex items-center justify-center gap-1.5 text-[13px] text-[#FBF6EC]/90 hover:text-[#F7DC91] min-h-[36px]"
                >
                  <Gift strokeWidth={1.6} className="w-4 h-4 text-[#E9BD55]" /> {t('common.gift')}
                </button>
              </div>
            </div>

            <div className="rounded-2xl bg-[#1E0F24]/70 border border-[#E9BD55]/30 p-5 flex flex-col justify-between gap-4">
              <div>
                <p className="font-serif text-[20px] font-semibold text-[#FBF6EC]">Pase 1 año</p>
                <p className="text-[16px] text-[#F7DC91] font-semibold mt-1 tabular-nums">
                  {formatLocalApproxPrice(PRICES_USD.pase_1_ano, country)}
                </p>
                <p className="text-[13px] text-[#FBF6EC]/85 mt-0.5">Pago único por 12 meses completos</p>
              </div>
              <div className="flex flex-col gap-2">
                <button
                  type="button"
                  onClick={() => handleUnlockClick('pase_1_ano')}
                  className="btn-outline-gold w-full"
                >
                  Desbloquear Pase 1 año
                </button>
                <button
                  type="button"
                  onClick={() => handleUnlockClick('pase_1_ano')}
                  className="inline-flex items-center justify-center gap-1.5 text-[13px] text-[#FBF6EC]/90 hover:text-[#F7DC91] min-h-[36px]"
                >
                  <Gift strokeWidth={1.6} className="w-4 h-4 text-[#E9BD55]" /> {t('common.gift')}
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Filter tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        {(['Todos', 'Tarot', 'Astrología', 'Numerología', 'Espiritualidad', 'Chat'] as const).map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setFilter(cat)}
            className={`px-4 py-2 rounded-xl text-[14px] font-medium whitespace-nowrap shrink-0 transition-colors min-h-[42px] ${
              filter === cat ? 'bg-[#E9BD55] text-[#2B1730]' : 'bg-white/10 text-[#FBF6EC] hover:bg-white/15'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Candados grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {visibleCandados.map((c) => {
          const unlocked = isProductUnlocked(state, c.id);
          const refunded = state.refundedItems.includes(c.id);
          const usd = getProductPriceUsd(c.id, state.promoOn);
          const thumbId = CANDADO_CARD_THUMBS[c.id];

          return (
            <article key={c.id} className="glass-card p-5 flex flex-col justify-between gap-4">
              <div className="space-y-3">
                <div className="flex items-start gap-3.5">
                  {thumbId !== undefined && (
                    <div className="w-12 h-[76px] rounded-[8px] border border-[#E9BD55]/70 overflow-hidden shrink-0 bg-[#24102A]">
                      <img
                        src={cardImageUrl(thumbId)}
                        alt={c.title}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover"
                      />
                    </div>
                  )}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="text-[13px] text-[#F7DC91]">{c.category}</p>
                        <h3 className="font-serif text-[20px] font-semibold leading-snug text-[#FBF6EC]">
                          {c.title}
                        </h3>
                      </div>
                      {unlocked ? (
                        <CheckCircle2 strokeWidth={1.6} className="w-5 h-5 text-[#E9BD55] shrink-0 mt-1" />
                      ) : (
                        <Lock strokeWidth={1.6} className="w-5 h-5 text-[#E9BD55] shrink-0 mt-1" />
                      )}
                    </div>
                    <p className="text-[15px] text-[#FBF6EC]/90 leading-[1.45] mt-1">{c.desc}</p>
                  </div>
                </div>

                {/* Free preview */}
                <div className="rounded-2xl bg-[#1E0F24]/65 border border-white/10 p-3.5 space-y-1.5 text-[14px]">
                  {c.previewLines.map((line, i) => (
                    <p key={i} className="text-[#FBF6EC]/95 leading-[1.45]">{line}</p>
                  ))}
                  {!unlocked && (
                    <p className="text-[#FBF6EC]/85 blur-[3px] select-none leading-[1.45] pt-1">
                      {c.lockedPreviewLines.join(' ')}
                    </p>
                  )}
                </div>
              </div>

              <div className="space-y-2.5 pt-1">
                {unlocked ? (
                  <button
                    type="button"
                    onClick={() => openCandado(c)}
                    className="btn-gold w-full inline-flex items-center justify-center gap-2"
                  >
                    <Sparkles strokeWidth={1.8} className="w-4 h-4" /> Abrir lectura
                  </button>
                ) : refunded ? (
                  <p className="text-[14px] text-[#F7DC91] text-center py-2">
                    Este artículo fue reembolsado y no puede volver a comprarse con este correo.
                  </p>
                ) : (
                  <>
                    <div className="flex items-center justify-between text-[14px]">
                      <span className="text-[#FBF6EC]/90">Precio</span>
                      <span className="font-semibold text-[#F7DC91] tabular-nums">
                        {formatLocalApproxPrice(usd, country)}
                      </span>
                    </div>
                    <div className="grid grid-cols-2 gap-2.5">
                      <button
                        type="button"
                        onClick={() => handleUnlockClick(c.id)}
                        className="btn-gold !text-[15px] px-3 inline-flex items-center justify-center gap-1"
                      >
                        <span>{t('common.unlock')}</span>
                        <ExternalLink strokeWidth={1.8} className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setCodeFeedback(null);
                          setShowCodeModal(true);
                        }}
                        className="btn-outline-gold !text-[15px] px-3"
                      >
                        {t('common.haveCode')}
                      </button>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleUnlockClick(c.id)}
                      className="w-full py-1 text-[13px] text-[#FBF6EC]/85 hover:text-[#F7DC91] inline-flex items-center justify-center gap-1.5 min-h-[34px]"
                    >
                      <Gift strokeWidth={1.6} className="w-3.5 h-3.5 text-[#E9BD55]" /> {t('common.gift')}
                    </button>
                  </>
                )}
              </div>
            </article>
          );
        })}
      </div>

      {/* Modal: Tengo un código */}
      {showCodeModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4">
          <form
            onSubmit={handleRedeem}
            className="w-full max-w-sm glass-card !bg-[#2E1635]/95 p-6 space-y-4 shadow-2xl"
          >
            <div className="flex items-start justify-between">
              <div>
                <h3 className="font-serif text-[22px] font-semibold text-[#FBF6EC]">Canjear código</h3>
                <p className="text-[14px] text-[#FBF6EC]/90">Ingresa el código que llegó a tu correo.</p>
              </div>
              <button
                type="button"
                onClick={() => setShowCodeModal(false)}
                className="p-2 rounded-full hover:bg-white/10 min-w-[44px] min-h-[44px] flex items-center justify-center"
                aria-label="Cerrar"
              >
                <X strokeWidth={1.6} className="w-5 h-5" />
              </button>
            </div>
            <input
              type="text"
              value={codeInput}
              onChange={(e) => setCodeInput(e.target.value)}
              placeholder="Ej. ROSA-AB12CD"
              className="w-full rounded-xl bg-[#1E0F24] border border-[#E9BD55]/45 px-4 py-3 text-[15px] uppercase tracking-wider text-[#FBF6EC] placeholder:text-[#FBF6EC]/60 focus:outline-none focus:border-[#E9BD55]"
            />
            {codeFeedback && (
              <p
                className={`text-[14px] px-3 py-2.5 rounded-xl ${
                  codeFeedback.ok
                    ? 'bg-emerald-900/50 text-emerald-100'
                    : 'bg-[#7A2348]/80 text-[#F7DC91]'
                }`}
              >
                {codeFeedback.message}
              </p>
            )}
            <button type="submit" className="btn-gold w-full">
              Activar acceso
            </button>
            <p className="text-[13px] text-[#FBF6EC]/85 leading-[1.45]">
              ¿Compraste los dos extras del guía “Tu 2027 en Cartas”? Ingresa tus códigos de regalo (y el tercer código para 7 días del Pase Completo).
            </p>
          </form>
        </div>
      )}

      {/* Modal: Unlocked Candado Reader */}
      {activeCandado && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
          <div className="w-full max-w-lg glass-card !bg-[#2E1635]/95 p-6 space-y-4 shadow-2xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-[13px] text-[#F7DC91]">{activeCandado.category}</p>
                <h3 className="font-serif text-[24px] font-semibold text-[#FBF6EC]">{activeCandado.title}</h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveCandado(null)}
                className="p-2 rounded-full hover:bg-white/10 min-w-[44px] min-h-[44px] flex items-center justify-center"
                aria-label="Cerrar"
              >
                <X strokeWidth={1.6} className="w-5 h-5" />
              </button>
            </div>

            {activeCandado.needsBirthTime && (
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[13px] text-[#F7DC91] mb-1">Hora de nacimiento</label>
                  <input
                    type="time"
                    value={birthTime}
                    onChange={(e) => setBirthTime(e.target.value)}
                    className="w-full rounded-xl bg-[#1E0F24] border border-[#E9BD55]/35 px-3 py-2.5 text-[15px] text-[#FBF6EC]"
                  />
                </div>
                <div>
                  <label className="block text-[13px] text-[#F7DC91] mb-1">Ciudad donde naciste</label>
                  <input
                    type="text"
                    value={birthCity}
                    onChange={(e) => setBirthCity(e.target.value)}
                    placeholder="Ej. Oaxaca"
                    className="w-full rounded-xl bg-[#1E0F24] border border-[#E9BD55]/35 px-3 py-2.5 text-[15px] text-[#FBF6EC]"
                  />
                </div>
              </div>
            )}

            {activeCandado.needsPartner && (
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[13px] text-[#F7DC91] mb-1">Nombre de la otra persona</label>
                  <input
                    type="text"
                    value={partnerName}
                    onChange={(e) => setPartnerName(e.target.value)}
                    placeholder="Ej. Luis"
                    className="w-full rounded-xl bg-[#1E0F24] border border-[#E9BD55]/35 px-3 py-2.5 text-[15px] text-[#FBF6EC]"
                  />
                </div>
                <div>
                  <label className="block text-[13px] text-[#F7DC91] mb-1">Fecha de nacimiento</label>
                  <input
                    type="date"
                    value={partnerDate}
                    onChange={(e) => setPartnerDate(e.target.value)}
                    className="w-full rounded-xl bg-[#1E0F24] border border-[#E9BD55]/35 px-3 py-2.5 text-[15px] text-[#FBF6EC]"
                  />
                </div>
              </div>
            )}

            {activeCandado.needsNumberInput && (
              <div>
                <label className="block text-[13px] text-[#F7DC91] mb-1">¿Qué número repetido viste?</label>
                <input
                  type="text"
                  value={repeatedNum}
                  onChange={(e) => setRepeatedNum(e.target.value)}
                  placeholder="Ej. 11:11, 22:22, 333"
                  className="w-full rounded-xl bg-[#1E0F24] border border-[#E9BD55]/35 px-4 py-2.5 text-[15px] text-[#FBF6EC]"
                />
              </div>
            )}

            {activeCandado.id === 'calendario_lunar' && (
              <div className="letter-card p-4 space-y-2 text-[14px]">
                <p className="text-[#7A2348] font-serif font-semibold text-[16px]">Próximas fases lunares reales</p>
                {getUpcomingLunarCalendar().map((ev) => (
                  <div key={ev.phase} className="pt-1.5 border-t border-[#7A2348]/20 first:border-t-0">
                    <p className="font-semibold text-[#2B1730]">
                      {ev.phase} · <span className="text-[#7A2348]">{ev.dateLabel}</span>
                    </p>
                    <p className="text-[#2B1730]/90">{ev.ritual}</p>
                  </div>
                ))}
              </div>
            )}

            {!readingText && !loading && (
              <button
                type="button"
                onClick={handleGenerateCandadoReading}
                className="btn-gold w-full"
              >
                Abrir mi lectura personalizada
              </button>
            )}

            {loading && (
              <div className="letter-card p-4">
                <ShufflingReadingSkeleton />
              </div>
            )}

            {errorMsg && <p className="text-[14px] text-[#F7DC91]">{errorMsg}</p>}
            {readingText && (
              <div className="letter-card p-5 text-[16px] text-[#2B1730] leading-[1.6] whitespace-pre-line">
                {readingText}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
