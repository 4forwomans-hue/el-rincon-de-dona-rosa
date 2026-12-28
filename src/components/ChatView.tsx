import React, { useRef, useState } from 'react';
import { Send, Lock } from 'lucide-react';
import { CHAT_FREE_QUESTIONS, CHAT_MONTHLY_CAP } from '../config/constants';
import { t } from '../config/i18n';
import { getZodiacFromBirthDate } from '../utils/astronomy';
import { getMonthKey, isPaseActive } from '../utils/helpers';
import type { AppState, ChatMessage } from '../types/app';
import { DonaRosaAvatar } from './BrandLogo';

interface ChatViewProps {
  state: AppState;
  onAddChatMessages: (userMsg: ChatMessage, modelMsg: ChatMessage, topic: string, usedFree: boolean) => void;
  onGoToCandados: () => void;
}

export const ChatView: React.FC<ChatViewProps> = ({ state, onAddChatMessages, onGoToCandados }) => {
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const endRef = useRef<HTMLDivElement | null>(null);

  const paseOn = isPaseActive(state);
  const freeLeft = Math.max(0, CHAT_FREE_QUESTIONS - state.chatQuestionsUsedFree);
  const totalNonPaseLeft = freeLeft + state.chatExtraQuestions;
  const monthKey = getMonthKey();
  const monthlyUsed = state.chatMonthlyKey === monthKey ? state.chatMonthlyCount : 0;
  const canSend = paseOn ? monthlyUsed < CHAT_MONTHLY_CAP : totalNonPaseLeft > 0;

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    const text = input.trim();
    if (!text || loading || !canSend) return;

    setInput('');
    setErrorMsg('');
    setLoading(true);

    const birthDate = state.profile?.birthDate || '1990-01-01';
    const zodiac = getZodiacFromBirthDate(birthDate);

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      text,
      timestamp: Date.now(),
    };

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: text,
          history: state.chatHistory.slice(-8).map((m) => ({ role: m.role, text: m.text })),
          userContext: {
            name: state.profile?.name,
            birthDate,
            zodiacSign: zodiac.name,
            country: state.profile?.country || 'MX',
            alebrijeName: state.alebrije?.name,
          },
        }),
      });
      const data = (await res.json()) as { reply?: string; topic?: string; error?: string };
      if (!res.ok || !data.reply) {
        setErrorMsg(data.error || 'Doña Rosa no pudo responder en este instante. Intenta de nuevo.');
        setLoading(false);
        return;
      }

      const modelMsg: ChatMessage = {
        id: `m-${Date.now()}`,
        role: 'model',
        text: data.reply,
        timestamp: Date.now(),
        topic: data.topic,
      };
      onAddChatMessages(userMsg, modelMsg, data.topic || 'Autoconocimiento', !paseOn && freeLeft > 0);
      setTimeout(() => endRef.current?.scrollIntoView({ behavior: 'smooth' }), 80);
    } catch {
      setErrorMsg('No se pudo conectar con Doña Rosa. Revisa tu conexión e inténtalo de nuevo.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-[calc(100vh-190px)] min-h-[460px] rounded-3xl bg-[#371E3E] border border-[#E9BD55]/25 overflow-hidden shadow-xl">
      {/* Chat Header with avatar + exact tagline */}
      <div className="p-4 border-b border-white/10 flex items-center gap-3 bg-[#2B1730]/55 shrink-0">
        <DonaRosaAvatar size={46} />
        <div className="min-w-0">
          <h1 className="font-serif text-lg font-semibold leading-tight">Doña Rosa</h1>
          <p className="text-[11px] text-[#E9BD55]/90 leading-snug">
            {t('donaRosaTagline')}
          </p>
        </div>
      </div>

      {/* Balance strip (never exposes CHAT_MONTHLY_CAP) */}
      <div className="px-4 py-2 bg-[#2B1730]/35 border-b border-white/10 text-[11px] text-[#FBF6EC]/75 flex items-center justify-between shrink-0">
        <span>
          {paseOn
            ? 'Pase Completo activo'
            : `Preguntas disponibles: ${totalNonPaseLeft}`}
        </span>
        {!paseOn && (
          <button
            type="button"
            onClick={onGoToCandados}
            className="text-[#E9BD55] hover:underline font-medium"
          >
            Ver packs y Pase
          </button>
        )}
      </div>

      {/* Messages area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {state.chatHistory.length === 0 && (
          <div className="rounded-2xl bg-[#2B1730]/60 p-4 text-sm text-[#FBF6EC]/90 leading-relaxed max-w-[88%]">
            “Cuéntame, {state.profile?.name || 'mija'}, ¿qué traes hoy en el corazón? Podemos platicar de tarot, tus ángeles, tu signo, los números o cómo cuidar tu paz.”
          </div>
        )}

        {state.chatHistory.map((msg) => (
          <div
            key={msg.id}
            className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-[86%] rounded-2xl px-4 py-3 text-sm leading-relaxed whitespace-pre-line ${
                msg.role === 'user'
                  ? 'bg-[#7A2348] text-[#FBF6EC] border border-[#E9BD55]/25'
                  : 'bg-[#2B1730]/80 text-[#FBF6EC]/95 border border-white/10'
              }`}
            >
              {msg.text}
            </div>
          </div>
        ))}

        {loading && (
          <div className="flex justify-start">
            <div className="rounded-2xl px-4 py-3 text-xs text-[#E9BD55] bg-[#2B1730]/60">
              Doña Rosa está escribiendo con calma...
            </div>
          </div>
        )}

        {errorMsg && (
          <div className="rounded-xl bg-[#7A2348]/70 text-[#F7DC91] text-xs px-3 py-2">
            {errorMsg}
          </div>
        )}

        <div ref={endRef} />
      </div>

      {/* Composer */}
      {canSend ? (
        <form onSubmit={handleSend} className="p-3 border-t border-white/10 bg-[#2B1730]/55 flex items-center gap-2 shrink-0">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Escribe tu pregunta sobre tarot, astros o paz..."
            maxLength={500}
            className="flex-1 rounded-xl bg-[#2B1730] border border-[#E9BD55]/30 px-4 py-3 text-sm text-[#FBF6EC] placeholder:text-[#FBF6EC]/40 focus:outline-none focus:border-[#E9BD55]"
          />
          <button
            type="submit"
            disabled={!input.trim() || loading}
            aria-label="Enviar pregunta"
            className="w-12 h-12 rounded-xl bg-[#E9BD55] text-[#2B1730] flex items-center justify-center hover:bg-[#F7DC91] disabled:opacity-40 shrink-0"
          >
            <Send className="w-5 h-5" />
          </button>
        </form>
      ) : (
        <div className="p-4 border-t border-white/10 bg-[#2B1730]/75 text-center space-y-2 shrink-0">
          <p className="text-xs text-[#FBF6EC]/85 flex items-center justify-center gap-1.5">
            <Lock className="w-3.5 h-3.5 text-[#E9BD55]" />
            <span>Ya usaste tus preguntas gratuitas.</span>
          </p>
          <button
            type="button"
            onClick={onGoToCandados}
            className="px-5 py-2.5 rounded-xl bg-[#E9BD55] text-[#2B1730] font-semibold text-xs hover:bg-[#F7DC91] min-h-[42px]"
          >
            Ver Pack de 5 preguntas o Pase Completo
          </button>
        </div>
      )}
    </div>
  );
};
