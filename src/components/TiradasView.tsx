import React, { useState } from 'react';
import { Lock, History, Sparkles, ArrowLeft } from 'lucide-react';
import { TAROT_DECK, type TarotCard } from '../data/tarotDeck';
import { getZodiacFromBirthDate } from '../utils/astronomy';
import { getTodayKey, isProductUnlocked } from '../utils/helpers';
import type { AppState, ReadingHistoryItem } from '../types/app';
import { TarotCardVisual } from './TarotCardVisual';

interface TiradasViewProps {
  state: AppState;
  onSaveReading: (item: ReadingHistoryItem, consumeFreeOneCard: boolean, consumeSpread3Credit: boolean) => void;
  onGoToCandados: () => void;
}

interface SpreadDef {
  id: string;
  title: string;
  count: number;
  positions: string[];
  themePreset?: string;
  freeDaily?: boolean;
}

const SPREAD_DEFS: SpreadDef[] = [
  { id: 'one_card', title: '1 carta (respuesta rápida)', count: 1, positions: ['Mensaje para hoy'], freeDaily: true },
  { id: 'tirada_3', title: '3 cartas (Pasado · Presente · Consejo)', count: 3, positions: ['Pasado', 'Presente', 'Consejo'] },
  {
    id: 'cruz_celta',
    title: 'Cruz Celta (10 cartas)',
    count: 10,
    positions: [
      'Situación actual',
      'Desafío o cruce',
      'Raíz del asunto',
      'Pasado reciente',
      'Lo que se corona',
      'Futuro cercano',
      'Tu actitud',
      'Entorno',
      'Esperanzas y miedos',
      'Síntesis final',
    ],
  },
  { id: 'tema_amor', title: 'Tirada de Amor', count: 3, positions: ['Tu corazón hoy', 'Qué cuidar', 'Paso amoroso'], themePreset: 'Amor' },
  { id: 'tema_trabajo', title: 'Tirada de Trabajo', count: 3, positions: ['Tu momento laboral', 'Aprendizaje', 'Próximo paso'], themePreset: 'Trabajo' },
  { id: 'tema_dinero', title: 'Tirada de Dinero', count: 3, positions: ['Tu relación actual', 'Bloqueo sutil', 'Invitación práctica'], themePreset: 'Dinero' },
  { id: 'tema_familia', title: 'Tirada de Familia', count: 3, positions: ['Energía del hogar', 'Qué honrar', 'Límite o gesto sano'], themePreset: 'Familia' },
  { id: 'tema_decision', title: 'Una Decisión', count: 3, positions: ['Camino A', 'Camino B', 'Tu voz interior'], themePreset: 'Una decisión' },
];

const THEMES = ['General', 'Amor', 'Trabajo', 'Dinero', 'Familia', 'Una decisión'];

function drawUniqueCards(count: number): Array<{ card: TarotCard; reversed: boolean; position: string }> {
  const pool = [...TAROT_DECK];
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  return pool.slice(0, count).map((card) => ({
    card,
    reversed: Math.random() < 0.25,
    position: '',
  }));
}

export const TiradasView: React.FC<TiradasViewProps> = ({ state, onSaveReading, onGoToCandados }) => {
  const [selectedSpread, setSelectedSpread] = useState<SpreadDef | null>(null);
  const [theme, setTheme] = useState('General');
  const [question, setQuestion] = useState('');
  const [phase, setPhase] = useState<'select' | 'form' | 'shuffling' | 'pick' | 'result'>('select');
  const [drawn, setDrawn] = useState<Array<{ card: TarotCard; reversed: boolean; revealed: boolean; position: string }>>([]);
  const [readingText, setReadingText] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [showHistory, setShowHistory] = useState(false);

  const today = getTodayKey();
  const freeOneCardAvailable = state.freeOneCardDate !== today;

  const canUseSpread = (spread: SpreadDef): boolean => {
    if (spread.freeDaily) return freeOneCardAvailable;
    if (spread.id === 'tirada_3' && state.spread3Credits > 0) return true;
    return isProductUnlocked(state, spread.id);
  };

  const handleChooseSpread = (spread: SpreadDef) => {
    if (!canUseSpread(spread)) {
      onGoToCandados();
      return;
    }
    setSelectedSpread(spread);
    setTheme(spread.themePreset || 'General');
    setQuestion('');
    setErrorMsg('');
    setReadingText('');
    setPhase('form');
  };

  const handleStartShuffle = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedSpread) return;
    setPhase('shuffling');
    const cards = drawUniqueCards(selectedSpread.count).map((item, idx) => ({
      ...item,
      position: selectedSpread.positions[idx] || `Carta ${idx + 1}`,
      revealed: false,
    }));
    setDrawn(cards);
    setTimeout(() => setPhase('pick'), 1350);
  };

  const fetchReading = async (cardsNow: typeof drawn) => {
    if (!selectedSpread) return;
    setLoading(true);
    setErrorMsg('');
    const birthDate = state.profile?.birthDate || '1990-01-01';
    const zodiac = getZodiacFromBirthDate(birthDate);
    try {
      const res = await fetch('/api/reading', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: 'spread',
          payload: {
            name: state.profile?.name || 'mija',
            zodiacSign: zodiac.name,
            spreadTitle: selectedSpread.title,
            theme,
            question: question.trim() || 'Qué energía me acompaña hoy',
            cards: cardsNow.map((c) => ({
              position: c.position,
              name: c.card.name,
              reversed: c.reversed,
              meaning: c.reversed ? c.card.reversed : c.card.upright,
            })),
          },
        }),
      });
      const data = (await res.json()) as { text?: string; error?: string };
      if (!res.ok || !data.text) {
        setErrorMsg(data.error || 'No se pudo completar la lectura en este momento.');
      } else {
        setReadingText(data.text);
        const usedCredit = selectedSpread.id === 'tirada_3' && !isProductUnlocked(state, 'tirada_3') && state.spread3Credits > 0;
        onSaveReading(
          {
            id: `${Date.now()}`,
            date: new Date().toLocaleDateString('es-MX', { day: 'numeric', month: 'short', year: 'numeric' }),
            spreadType: selectedSpread.title,
            theme,
            question: question.trim() || 'Energía del momento',
            cards: cardsNow.map((c) => ({ name: c.card.name, position: c.position, reversed: c.reversed })),
            readingText: data.text,
          },
          Boolean(selectedSpread.freeDaily),
          usedCredit
        );
      }
    } catch {
      setErrorMsg('Parece que no hay conexión para consultar la lectura ahora.');
    } finally {
      setLoading(false);
    }
  };

  const handleRevealCard = (index: number) => {
    const next = drawn.map((item, i) => (i === index ? { ...item, revealed: true } : item));
    setDrawn(next);
    if (next.every((c) => c.revealed)) {
      setPhase('result');
      void fetchReading(next);
    }
  };

  const handleRevealAll = () => {
    const next = drawn.map((item) => ({ ...item, revealed: true }));
    setDrawn(next);
    setPhase('result');
    void fetchReading(next);
  };

  return (
    <div className="space-y-6 pb-6">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h1 className="font-serif text-2xl font-semibold">Tiradas de Tarot</h1>
          <p className="text-xs text-[#FBF6EC]/70">
            Elige una tirada para reflexionar con calma junto a Doña Rosa.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setShowHistory((v) => !v)}
          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#371E3E] border border-[#E9BD55]/30 text-xs text-[#E9BD55] min-h-[40px] shrink-0"
        >
          <History className="w-4 h-4" />
          <span>{showHistory ? 'Ver tiradas' : `Historial (${state.readingHistory.length})`}</span>
        </button>
      </div>

      {showHistory ? (
        <div className="space-y-4">
          {state.readingHistory.length === 0 ? (
            <div className="rounded-3xl bg-[#371E3E] border border-[#E9BD55]/20 p-6 text-center text-sm text-[#FBF6EC]/75">
              Aún no guardas tiradas en este dispositivo.
            </div>
          ) : (
            state.readingHistory.map((item) => (
              <article key={item.id} className="rounded-3xl bg-[#371E3E] border border-[#E9BD55]/20 p-5 space-y-2">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-serif font-semibold text-base text-[#FBF6EC]">{item.spreadType}</h3>
                  <span className="text-xs text-[#E9BD55]">{item.date} · {item.theme}</span>
                </div>
                <p className="text-xs text-[#FBF6EC]/75 italic">“{item.question}”</p>
                <p className="text-xs text-[#F7DC91]">
                  {item.cards.map((c) => `${c.position}: ${c.name}${c.reversed ? ' (inv.)' : ''}`).join(' · ')}
                </p>
                <p className="text-sm text-[#FBF6EC]/90 leading-relaxed pt-2 border-t border-white/10 whitespace-pre-line">
                  {item.readingText}
                </p>
              </article>
            ))
          )}
        </div>
      ) : (
        <>
          {phase === 'select' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {SPREAD_DEFS.map((spread) => {
                const unlocked = canUseSpread(spread);
                return (
                  <button
                    key={spread.id}
                    type="button"
                    onClick={() => handleChooseSpread(spread)}
                    className="rounded-3xl bg-[#371E3E] border border-[#E9BD55]/25 hover:border-[#E9BD55]/70 p-5 text-left transition-all flex flex-col justify-between gap-3 min-h-[124px]"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-serif text-lg font-semibold leading-snug">{spread.title}</h3>
                      {unlocked ? (
                        <Sparkles className="w-4 h-4 text-[#E9BD55] shrink-0 mt-1" />
                      ) : (
                        <Lock className="w-4 h-4 text-[#E9BD55] shrink-0 mt-1" />
                      )}
                    </div>
                    <p className="text-xs text-[#FBF6EC]/75">
                      {spread.freeDaily
                        ? freeOneCardAvailable
                          ? 'Gratis disponible hoy'
                          : 'Ya usaste tu carta gratis de hoy — vuelve mañana'
                        : spread.id === 'tirada_3' && state.spread3Credits > 0
                          ? `Tienes ${state.spread3Credits} crédito(s) disponibles`
                          : unlocked
                            ? 'Disponible para consultar'
                            : 'Candado — toca para desbloquear'}
                    </p>
                  </button>
                );
              })}
            </div>
          )}

          {phase === 'form' && selectedSpread && (
            <form onSubmit={handleStartShuffle} className="rounded-3xl bg-[#371E3E] border border-[#E9BD55]/30 p-6 space-y-5 max-w-xl mx-auto">
              <button
                type="button"
                onClick={() => setPhase('select')}
                className="inline-flex items-center gap-1.5 text-xs text-[#E9BD55] hover:underline"
              >
                <ArrowLeft className="w-3.5 h-3.5" /> Elegir otra tirada
              </button>
              <div>
                <h2 className="font-serif text-xl font-semibold">{selectedSpread.title}</h2>
                <p className="text-xs text-[#FBF6EC]/70 mt-1">Respira hondo y escribe tu intención o pregunta (máx. 300 caracteres).</p>
              </div>
              <div className="flex flex-wrap gap-2">
                {THEMES.map((th) => (
                  <button
                    key={th}
                    type="button"
                    onClick={() => setTheme(th)}
                    className={`px-3.5 py-2 rounded-xl text-xs font-medium transition-colors min-h-[38px] ${
                      theme === th
                        ? 'bg-[#E9BD55] text-[#2B1730]'
                        : 'bg-[#2B1730] text-[#FBF6EC]/80 hover:bg-white/10'
                    }`}
                  >
                    {th}
                  </button>
                ))}
              </div>
              <div>
                <textarea
                  value={question}
                  onChange={(e) => setQuestion(e.target.value.slice(0, 300))}
                  rows={3}
                  placeholder="Ej. ¿Qué me invita a cuidar esta semana en mi corazón?"
                  className="w-full rounded-2xl bg-[#2B1730] border border-[#E9BD55]/30 px-4 py-3 text-sm text-[#FBF6EC] placeholder:text-[#FBF6EC]/35 focus:outline-none focus:border-[#E9BD55]"
                />
                <p className="text-[11px] text-right text-[#FBF6EC]/55 mt-1 tabular-nums">
                  {question.length}/300
                </p>
              </div>
              <button
                type="submit"
                className="w-full py-3.5 rounded-xl bg-[#E9BD55] text-[#2B1730] font-semibold text-sm hover:bg-[#F7DC91] transition-colors min-h-[48px]"
              >
                Barajar cartas
              </button>
            </form>
          )}

          {phase === 'shuffling' && (
            <div className="rounded-3xl bg-[#371E3E] border border-[#E9BD55]/30 p-10 text-center space-y-5">
              <div className="flex justify-center">
                <div className="w-28 h-40 rounded-2xl bg-gradient-to-br from-[#7A2348] to-[#2B1730] border-2 border-[#E9BD55] shadow-2xl animate-shuffle" />
              </div>
              <p className="font-serif text-lg text-[#E9BD55]">Barajando con calma tu mazo...</p>
            </div>
          )}

          {(phase === 'pick' || phase === 'result') && selectedSpread && (
            <div className="space-y-6">
              <div className="text-center space-y-1">
                <h2 className="font-serif text-xl font-semibold">{selectedSpread.title}</h2>
                <p className="text-xs text-[#FBF6EC]/75">
                  {phase === 'pick'
                    ? 'Toca cada carta para revelarla.'
                    : 'Lectura lista para reflexionar.'}
                </p>
              </div>

              <div className={`flex flex-wrap justify-center gap-4 ${drawn.length > 4 ? 'gap-3' : ''}`}>
                {drawn.map((item, idx) => (
                  <TarotCardVisual
                    key={`${item.card.id}-${idx}`}
                    card={item.card}
                    reversed={item.reversed}
                    revealed={item.revealed}
                    size={drawn.length > 4 ? 'sm' : 'md'}
                    label={item.position}
                    onClick={() => !item.revealed && handleRevealCard(idx)}
                  />
                ))}
              </div>

              {phase === 'pick' && drawn.length > 1 && (
                <div className="text-center">
                  <button
                    type="button"
                    onClick={handleRevealAll}
                    className="px-5 py-2.5 rounded-xl bg-[#E9BD55]/15 border border-[#E9BD55]/45 text-[#E9BD55] text-xs font-semibold hover:bg-[#E9BD55]/25 min-h-[42px]"
                  >
                    Revelar todas las cartas
                  </button>
                </div>
              )}

              {phase === 'result' && (
                <section className="rounded-3xl bg-[#371E3E] border border-[#E9BD55]/30 p-6 space-y-4">
                  <h3 className="font-serif text-lg font-semibold text-[#E9BD55]">
                    Mensaje de Doña Rosa
                  </h3>
                  {loading ? (
                    <p className="text-sm text-[#FBF6EC]/80">Doña Rosa está leyendo tus cartas con cariño...</p>
                  ) : errorMsg ? (
                    <div className="space-y-2">
                      <p className="text-sm text-[#F7DC91]">{errorMsg}</p>
                      <button
                        type="button"
                        onClick={() => void fetchReading(drawn)}
                        className="px-4 py-2 rounded-xl bg-[#E9BD55] text-[#2B1730] text-xs font-semibold min-h-[40px]"
                      >
                        Intentar de nuevo
                      </button>
                    </div>
                  ) : (
                    <p className="text-sm text-[#FBF6EC]/90 leading-relaxed whitespace-pre-line">
                      {readingText}
                    </p>
                  )}

                  <div className="pt-3 border-t border-white/10">
                    <button
                      type="button"
                      onClick={() => setPhase('select')}
                      className="px-5 py-2.5 rounded-xl bg-[#7A2348] border border-[#E9BD55]/40 text-[#FBF6EC] text-xs font-semibold hover:bg-[#8A3FB0] min-h-[42px]"
                    >
                      Volver a tiradas
                    </button>
                  </div>
                </section>
              )}
            </div>
          )}
        </>
      )}
    </div>
  );
};
