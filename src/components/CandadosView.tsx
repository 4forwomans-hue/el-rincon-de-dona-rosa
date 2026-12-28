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

interface CandadosViewProps {
  state: AppState;
  onRedeemCode: (code: string) => { ok: boolean; message: string };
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

  // Extra inputs inside unlocked candados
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

  const handleRedeem = (e: React.FormEvent) => {
    e.preventDefault();
    const res = onRedeemCode(codeInput.trim().toUpperCase());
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
    <div className="space-y-6 pb-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h1 className="font-serif text-2xl font-semibold">Candados y Pase Completo</h1>
          <p className="text-xs text-[#FBF6EC]/70">{t('common.priceDisclaimer')}</p>
        </div>
        <button
          type="button"
          onClick={() => {
            setCodeFeedback(null);
            setShowCodeModal(true);
          }}
          className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-[#E9BD55]/15 border border-[#E9BD55]/50 text-[#E9BD55] text-xs font-semibold hover:bg-[#E9BD55]/25 min-h-[42px]"
        >
          <KeyRound className="w-4 h-4" />
          <span>{t('common.haveCode')}</span>
        </button>
      </div>

      {/* Pase Completo comparison hero */}
      <section className="rounded-3xl bg-gradient-to-br from-[#7A2348] via-[#4D1D48] to-[#2B1730] border border-[#E9BD55]/50 p-6 shadow-xl space-y-4">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <p className="text-xs text-[#E9BD55]">
              {state.promoOn ? 'Precio de lanzamiento' : 'Pase Completo'}
            </p>
            <h2 className="font-serif text-2xl font-semibold text-[#FBF6EC]">
              {paseOn ? 'Tu Pase Completo está activo' : 'Desbloquea todos los candados'}
            </h2>
          </div>
          {paseOn && state.paseExpiresAt && (
            <span className="text-xs text-[#F7DC91]">
              Vence: {new Date(state.paseExpiresAt).toLocaleDateString('es-MX')}
            </span>
          )}
        </div>

        <p className="text-xs sm:text-sm text-[#FBF6EC]/85 leading-relaxed">
          Incluye los 22 candados (tarot, Mapa Astral 2027, Compatibilidad, Ángel de la Guarda, Registros Akáshicos, Calendario Lunar) y chat amplio con Doña Rosa.
          {' '}<strong>Comparación:</strong> 8 candados por separado = US$ 32.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
          <div className="rounded-2xl bg-[#2B1730]/75 border border-[#E9BD55]/40 p-4 flex flex-col justify-between gap-3">
            <div>
              <p className="font-serif text-lg font-semibold">Pase 30 días</p>
              <p className="text-sm text-[#E9BD55] font-semibold mt-1 tabular-nums">
                {SHOW_STRIKETHROUGH_BEFORE_PRICE && state.promoOn && (
                  <span className="line-through text-[#FBF6EC]/50 mr-2">US$ {PRICES_USD.pase_30_full}</span>
                )}
                {formatLocalApproxPrice(pase30Usd, country)}
              </p>
              {state.promoOn && (
                <p className="text-[11px] text-[#F7DC91] mt-0.5">Precio de lanzamiento</p>
              )}
            </div>
            <div className="flex flex-col gap-2">
              <button
                type="button"
                onClick={() => handleUnlockClick('pase_30')}
                className="w-full py-2.5 rounded-xl bg-[#E9BD55] text-[#2B1730] font-semibold text-xs hover:bg-[#F7DC91] min-h-[42px]"
              >
                Desbloquear Pase 30 días
              </button>
              <button
                type="button"
                onClick={() => handleUnlockClick('pase_30')}
                className="inline-flex items-center justify-center gap-1 text-[11px] text-[#FBF6EC]/75 hover:text-[#E9BD55]"
              >
                <Gift className="w-3.5 h-3.5" /> {t('common.gift')}
              </button>
            </div>
          </div>

          <div className="rounded-2xl bg-[#2B1730]/75 border border-[#E9BD55]/30 p-4 flex flex-col justify-between gap-3">
            <div>
              <p className="font-serif text-lg font-semibold">Pase 1 año</p>
              <p className="text-sm text-[#E9BD55] font-semibold mt-1 tabular-nums">
                {formatLocalApproxPrice(PRICES_USD.pase_1_ano, country)}
              </p>
              <p className="text-[11px] text-[#FBF6EC]/70 mt-0.5">Pago único por 12 meses completos</p>
            </div>
            <div className="flex flex-col gap-2">
              <button
                type="button"
                onClick={() => handleUnlockClick('pase_1_ano')}
                className="w-full py-2.5 rounded-xl bg-[#7A2348] border border-[#E9BD55]/45 text-[#FBF6EC] font-semibold text-xs hover:bg-[#8A3FB0] min-h-[42px]"
              >
                Desbloquear Pase 1 año
              </button>
              <button
                type="button"
                onClick={() => handleUnlockClick('pase_1_ano')}
                className="inline-flex items-center justify-center gap-1 text-[11px] text-[#FBF6EC]/75 hover:text-[#E9BD55]"
              >
                <Gift className="w-3.5 h-3.5" /> {t('common.gift')}
              </button>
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
            className={`px-3.5 py-2 rounded-xl text-xs font-medium whitespace-nowrap shrink-0 transition-colors min-h-[38px] ${
              filter === cat ? 'bg-[#E9BD55] text-[#2B1730]' : 'bg-[#371E3E] text-[#FBF6EC]/80 hover:bg-white/10'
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
          return (
            <article
              key={c.id}
              className="rounded-3xl bg-[#371E3E] border border-[#E9BD55]/25 p-5 flex flex-col justify-between gap-4"
            >
              <div className="space-y-2.5">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-[11px] text-[#E9BD55]">{c.category}</p>
                    <h3 className="font-serif text-lg font-semibold leading-snug">{c.title}</h3>
                  </div>
                  {unlocked ? (
                    <CheckCircle2 className="w-5 h-5 text-[#E9BD55] shrink-0" />
                  ) : (
                    <Lock className="w-5 h-5 text-[#E9BD55] shrink-0" />
                  )}
                </div>
                <p className="text-xs text-[#FBF6EC]/80 leading-relaxed">{c.desc}</p>

                {/* Free preview with blur on locked part */}
                <div className="rounded-2xl bg-[#2B1730]/65 p-3 space-y-1 text-xs">
                  {c.previewLines.map((line, i) => (
                    <p key={i} className="text-[#FBF6EC]/85 leading-relaxed">{line}</p>
                  ))}
                  {!unlocked && (
                    <p className="text-[#FBF6EC]/70 blur-[3px] select-none leading-relaxed pt-1">
                      {c.lockedPreviewLines.join(' ')}
                    </p>
                  )}
                </div>
              </div>

              <div className="space-y-2 pt-1">
                {unlocked ? (
                  <button
                    type="button"
                    onClick={() => openCandado(c)}
                    className="w-full py-2.5 rounded-xl bg-[#E9BD55] text-[#2B1730] font-semibold text-xs hover:bg-[#F7DC91] min-h-[44px] flex items-center justify-center gap-1.5"
                  >
                    <Sparkles className="w-4 h-4" /> Abrir lectura
                  </button>
                ) : refunded ? (
                  <p className="text-xs text-[#F7DC91] text-center py-2">
                    Este artículo fue reembolsado y no puede volver a comprarse con este correo.
                  </p>
                ) : (
                  <>
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-[#FBF6EC]/65">Precio</span>
                      <span className="font-semibold text-[#E9BD55] tabular-nums">
                        {formatLocalApproxPrice(usd, country)}
                      </span>
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => handleUnlockClick(c.id)}
                        className="py-2.5 px-3 rounded-xl bg-[#E9BD55] text-[#2B1730] font-semibold text-xs hover:bg-[#F7DC91] min-h-[42px] inline-flex items-center justify-center gap-1"
                      >
                        <span>{t('common.unlock')}</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setCodeFeedback(null);
                          setShowCodeModal(true);
                        }}
                        className="py-2.5 px-3 rounded-xl bg-[#2B1730] border border-[#E9BD55]/40 text-[#FBF6EC] font-medium text-xs hover:bg-white/10 min-h-[42px]"
                      >
                        {t('common.haveCode')}
                      </button>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleUnlockClick(c.id)}
                      className="w-full py-1 text-[11px] text-[#FBF6EC]/70 hover:text-[#E9BD55] inline-flex items-center justify-center gap-1"
                    >
                      <Gift className="w-3 h-3" /> {t('common.gift')}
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
            className="w-full max-w-sm rounded-3xl bg-[#371E3E] border border-[#E9BD55]/40 p-6 space-y-4 shadow-2xl"
          >
            <div className="flex items-start justify-between">
              <div>
                <h3 className="font-serif text-xl font-semibold">Canjear código</h3>
                <p className="text-xs text-[#FBF6EC]/70">Ingresa el código que llegó a tu correo.</p>
              </div>
              <button
                type="button"
                onClick={() => setShowCodeModal(false)}
                className="p-2 rounded-full hover:bg-white/10 min-w-[40px] min-h-[40px] flex items-center justify-center"
                aria-label="Cerrar"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <input
              type="text"
              value={codeInput}
              onChange={(e) => setCodeInput(e.target.value)}
              placeholder="Ej. ROSA-MAPA-2027"
              className="w-full rounded-xl bg-[#2B1730] border border-[#E9BD55]/40 px-4 py-3 text-sm uppercase tracking-wider text-[#FBF6EC] focus:outline-none focus:border-[#E9BD55]"
            />
            {codeFeedback && (
              <p
                className={`text-xs px-3 py-2 rounded-xl ${
                  codeFeedback.ok
                    ? 'bg-emerald-900/40 text-emerald-200'
                    : 'bg-[#7A2348]/70 text-[#F7DC91]'
                }`}
              >
                {codeFeedback.message}
              </p>
            )}
            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-[#E9BD55] text-[#2B1730] font-semibold text-sm hover:bg-[#F7DC91] min-h-[46px]"
            >
              Activar acceso
            </button>
            <p className="text-[11px] text-[#FBF6EC]/60 leading-relaxed">
              ¿Compraste los dos extras del guía “Tu 2027 en Cartas”? Ingresa tus códigos de regalo (y el tercer código para 7 días del Pase Completo).
            </p>
          </form>
        </div>
      )}

      {/* Modal: Unlocked Candado Reader */}
      {activeCandado && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
          <div className="w-full max-w-lg rounded-3xl bg-[#371E3E] border border-[#E9BD55]/40 p-6 space-y-4 shadow-2xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs text-[#E9BD55]">{activeCandado.category}</p>
                <h3 className="font-serif text-xl font-semibold">{activeCandado.title}</h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveCandado(null)}
                className="p-2 rounded-full hover:bg-white/10 min-w-[40px] min-h-[40px] flex items-center justify-center"
                aria-label="Cerrar"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {activeCandado.needsBirthTime && (
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs text-[#E9BD55] mb-1">Hora de nacimiento</label>
                  <input
                    type="time"
                    value={birthTime}
                    onChange={(e) => setBirthTime(e.target.value)}
                    className="w-full rounded-xl bg-[#2B1730] border border-[#E9BD55]/30 px-3 py-2.5 text-sm text-[#FBF6EC]"
                  />
                </div>
                <div>
                  <label className="block text-xs text-[#E9BD55] mb-1">Ciudad donde naciste</label>
                  <input
                    type="text"
                    value={birthCity}
                    onChange={(e) => setBirthCity(e.target.value)}
                    placeholder="Ej. Oaxaca"
                    className="w-full rounded-xl bg-[#2B1730] border border-[#E9BD55]/30 px-3 py-2.5 text-sm text-[#FBF6EC]"
                  />
                </div>
              </div>
            )}

            {activeCandado.needsPartner && (
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs text-[#E9BD55] mb-1">Nombre de la otra persona</label>
                  <input
                    type="text"
                    value={partnerName}
                    onChange={(e) => setPartnerName(e.target.value)}
                    placeholder="Ej. Luis"
                    className="w-full rounded-xl bg-[#2B1730] border border-[#E9BD55]/30 px-3 py-2.5 text-sm text-[#FBF6EC]"
                  />
                </div>
                <div>
                  <label className="block text-xs text-[#E9BD55] mb-1">Fecha de nacimiento</label>
                  <input
                    type="date"
                    value={partnerDate}
                    onChange={(e) => setPartnerDate(e.target.value)}
                    className="w-full rounded-xl bg-[#2B1730] border border-[#E9BD55]/30 px-3 py-2.5 text-sm text-[#FBF6EC]"
                  />
                </div>
              </div>
            )}

            {activeCandado.needsNumberInput && (
              <div>
                <label className="block text-xs text-[#E9BD55] mb-1">¿Qué número repetido viste?</label>
                <input
                  type="text"
                  value={repeatedNum}
                  onChange={(e) => setRepeatedNum(e.target.value)}
                  placeholder="Ej. 11:11, 22:22, 333"
                  className="w-full rounded-xl bg-[#2B1730] border border-[#E9BD55]/30 px-4 py-2.5 text-sm text-[#FBF6EC]"
                />
              </div>
            )}

            {activeCandado.id === 'calendario_lunar' && (
              <div className="space-y-2 rounded-2xl bg-[#2B1730]/70 p-4 text-xs">
                <p className="text-[#E9BD55] font-semibold">Próximas fases lunares reales</p>
                {getUpcomingLunarCalendar().map((ev) => (
                  <div key={ev.phase} className="pt-1.5 border-t border-white/10 first:border-t-0">
                    <p className="font-semibold text-[#FBF6EC]">
                      {ev.phase} · <span className="text-[#E9BD55]">{ev.dateLabel}</span>
                    </p>
                    <p className="text-[#FBF6EC]/75">{ev.ritual}</p>
                  </div>
                ))}
              </div>
            )}

            {!readingText && (
              <button
                type="button"
                disabled={loading}
                onClick={handleGenerateCandadoReading}
                className="w-full py-3 rounded-xl bg-[#E9BD55] text-[#2B1730] font-semibold text-sm hover:bg-[#F7DC91] disabled:opacity-50 min-h-[46px]"
              >
                {loading ? 'Doña Rosa está preparando tu lectura...' : 'Abrir mi lectura personalizada'}
              </button>
            )}

            {errorMsg && <p className="text-xs text-[#F7DC91]">{errorMsg}</p>}
            {readingText && (
              <div className="rounded-2xl bg-[#2B1730]/75 p-4 text-sm text-[#FBF6EC]/90 leading-relaxed whitespace-pre-line">
                {readingText}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
