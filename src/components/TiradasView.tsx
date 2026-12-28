import React, { useState } from 'react';
import { Lock, History, ArrowLeft } from 'lucide-react';
import { TAROT_DECK, type TarotCard } from '../data/tarotDeck';
import { getZodiacFromBirthDate } from '../utils/astronomy';
import { getTodayKey, isProductUnlocked } from '../utils/helpers';
import type { AppState, ReadingHistoryItem } from '../types/app';
import { EightPointStar, PapelPicadoStrip, ShufflingReadingSkeleton } from './Ornaments';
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
    <div className="space-y-6 pb-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-serif text-[26px] font-semibold text-[#FBF6EC]">Tiradas de Tarot</h1>
          <p className="text-[15px] text-[#FBF6EC]/90">
            Elige una tirada para reflexionar con calma junto a Doña Rosa.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setShowHistory((v) => !v)}
          className="btn-outline-gold px-4 !min-h-[44px] !text-[14px] inline-flex items-center gap-2 shrink-0"
        >
          <History strokeWidth={1.6} className="w-4 h-4 text-[#E9BD55]" />
          <span>{showHistory ? 'Ver tiradas' : `Historial (${state.readingHistory.length})`}</span>
        </button>
      </div>

      {showHistory ? (
        <div className="space-y-5">
          {state.readingHistory.length === 0 ? (
            <div className="glass-card p-8 text-center text-[15px] text-[#FBF6EC]/90">
              Aún no guardas tiradas en este dispositivo.
            </div>
          ) : (
            state.readingHistory.map((item) => (
              <article key={item.id} className="glass-card p-6 space-y-3">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-serif font-semibold text-[20px] text-[#FBF6EC]">{item.spreadType}</h3>
                  <span className="text-[13px] text-[#F7DC91]">{item.date} · {item.theme}</span>
                </div>
                <p className="text-[14px] text-[#FBF6EC]/90 italic">“{item.question}”</p>
                <p className="text-[13px] text-[#F7DC91]">
                  {item.cards.map((c) => `${c.position}: ${c.name}${c.reversed ? ' (inv.)' : ''}`).join(' · ')}
                </p>
                <div className="letter-card p-4 mt-2">
                  <p className="text-[15px] text-[#2B1730] leading-[1.55] whitespace-pre-line">
                    {item.readingText}
                  </p>
                </div>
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
                    className="glass-card hover:border-[#F7DC91] p-5 text-left transition-all flex flex-col justify-between gap-3 min-h-[132px] active:scale-[0.98]"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-serif text-[20px] font-semibold leading-snug text-[#FBF6EC]">
                        {spread.title}
                      </h3>
                      {unlocked ? (
                        <EightPointStar size={16} className="text-[#E9BD55] mt-1" />
                      ) : (
                        <Lock strokeWidth={1.6} className="w-5 h-5 text-[#E9BD55] shrink-0 mt-1" />
                      )}
                    </div>
                    <p className="text-[14px] text-[#FBF6EC]/90">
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
            <form onSubmit={handleStartShuffle} className="glass-card overflow-hidden max-w-xl mx-auto">
              <PapelPicadoStrip />
              <div className="p-6 space-y-5">
                <button
                  type="button"
                  onClick={() => setPhase('select')}
                  className="inline-flex items-center gap-1.5 text-[14px] text-[#F7DC91] hover:underline"
                >
                  <ArrowLeft strokeWidth={1.6} className="w-4 h-4" /> Elegir otra tirada
                </button>
                <div>
                  <h2 className="font-serif text-[24px] font-semibold text-[#FBF6EC]">{selectedSpread.title}</h2>
                  <p className="text-[15px] text-[#FBF6EC]/90 mt-1">
                    Respira hondo y escribe tu intención o pregunta (máx. 300 caracteres).
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  {THEMES.map((th) => (
                    <button
                      key={th}
                      type="button"
                      onClick={() => setTheme(th)}
                      className={`px-4 py-2 rounded-xl text-[14px] font-medium transition-colors min-h-[42px] ${
                        theme === th
                          ? 'bg-[#E9BD55] text-[#2B1730]'
                          : 'bg-white/10 text-[#FBF6EC] hover:bg-white/15'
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
                    className="w-full rounded-2xl bg-[#1E0F24]/75 border border-[#E9BD55]/35 px-4 py-3 text-[15px] text-[#FBF6EC] placeholder:text-[#FBF6EC]/60 focus:outline-none focus:border-[#E9BD55]"
                  />
                  <p className="text-[13px] text-right text-[#FBF6EC]/85 mt-1 tabular-nums">
                    {question.length}/300
                  </p>
                </div>
                <button type="submit" className="btn-gold w-full">
                  Barajar cartas
                </button>
              </div>
            </form>
          )}

          {phase === 'shuffling' && (
            <div className="glass-card p-10">
              <div className="letter-card max-w-sm mx-auto p-6">
                <ShufflingReadingSkeleton message="Doña Rosa está barajando tus cartas…" />
              </div>
            </div>
          )}

          {(phase === 'pick' || phase === 'result') && selectedSpread && (
            <div className="space-y-6">
              <div className="text-center space-y-1">
                <h2 className="font-serif text-[24px] font-semibold text-[#FBF6EC]">{selectedSpread.title}</h2>
                <p className="text-[15px] text-[#FBF6EC]/90">
                  {phase === 'pick' ? 'Toca cada carta para revelarla.' : 'Lectura lista para reflexionar.'}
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
                    className="btn-outline-gold px-6"
                  >
                    Revelar todas las cartas
                  </button>
                </div>
              )}

              {phase === 'result' && (
                <section className="letter-card p-6 space-y-4">
                  <h3 className="font-serif text-[22px] font-semibold text-[#7A2348] flex items-center gap-2">
                    <EightPointStar size={14} className="text-[#C99A2E]" />
                    Mensaje de Doña Rosa
                  </h3>
                  {loading ? (
                    <ShufflingReadingSkeleton />
                  ) : errorMsg ? (
                    <div className="space-y-3">
                      <p className="text-[15px] text-[#7A2348]">{errorMsg}</p>
                      <button
                        type="button"
                        onClick={() => void fetchReading(drawn)}
                        className="btn-gold px-6"
                      >
                        Intentar de nuevo
                      </button>
                    </div>
                  ) : (
                    <p className="text-[16px] text-[#2B1730] leading-[1.6] whitespace-pre-line">
                      {readingText}
                    </p>
                  )}

                  <div className="pt-4 border-t border-[#7A2348]/20">
                    <button
                      type="button"
                      onClick={() => setPhase('select')}
                      className="btn-gold px-6"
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
