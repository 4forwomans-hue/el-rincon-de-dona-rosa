import React, { useRef, useState } from 'react';
import { Send, Lock } from 'lucide-react';
import { CHAT_FREE_QUESTIONS, CHAT_MONTHLY_CAP } from '../config/constants';
import { t } from '../config/i18n';
import { getZodiacFromBirthDate } from '../utils/astronomy';
import { getMonthKey, isPaseActive } from '../utils/helpers';
import type { AppState, ChatMessage } from '../types/app';
import { DonaRosaAvatar } from './BrandLogo';
import { PapelPicadoStrip, ShufflingReadingSkeleton } from './Ornaments';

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
    <div className="glass-card flex flex-col h-[calc(100vh-196px)] min-h-[480px] overflow-hidden">
      <PapelPicadoStrip />

      {/* Header */}
      <div className="p-4 border-b border-[#E9BD55]/20 flex items-center gap-3.5 bg-[#1E0F24]/55 shrink-0">
        <DonaRosaAvatar size={52} />
        <div className="min-w-0">
          <h1 className="font-serif text-[22px] font-semibold leading-tight text-[#FBF6EC]">
            Doña Rosa
          </h1>
          <p className="text-[13px] text-[#F7DC91] leading-snug">
            {t('donaRosaTagline')}
          </p>
        </div>
      </div>

      {/* Balance strip (never exposes CHAT_MONTHLY_CAP) */}
      <div className="px-4 py-2.5 bg-[#1E0F24]/35 border-b border-white/10 text-[13px] text-[#FBF6EC]/90 flex items-center justify-between shrink-0">
        <span>
          {paseOn ? 'Pase Completo activo' : `Preguntas disponibles: ${totalNonPaseLeft}`}
        </span>
        {!paseOn && (
          <button
            type="button"
            onClick={onGoToCandados}
            className="text-[#F7DC91] hover:underline font-medium"
          >
            Ver packs y Pase
          </button>
        )}
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-4">
        {state.chatHistory.length === 0 && (
          <div className="letter-card px-5 py-4 text-[15px] leading-[1.55] max-w-[90%]">
            “Cuéntame, {state.profile?.name || 'mija'}, ¿qué traes hoy en el corazón? Podemos platicar de tarot, tus ángeles, tu signo, los números o cómo cuidar tu paz.”
          </div>
        )}

        {state.chatHistory.map((msg) => (
          <div
            key={msg.id}
            className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-[88%] px-4 py-3.5 text-[15px] leading-[1.55] whitespace-pre-line ${
                msg.role === 'user'
                  ? 'rounded-2xl bg-[#7A2348] text-[#FBF6EC] border border-[#E9BD55]/35 shadow-md'
                  : 'letter-card'
              }`}
            >
              {msg.text}
            </div>
          </div>
        ))}

        {loading && (
          <div className="letter-card max-w-[88%] px-4 py-2">
            <ShufflingReadingSkeleton message="Doña Rosa está barajando tus cartas…" />
          </div>
        )}

        {errorMsg && (
          <div className="rounded-xl bg-[#7A2348]/80 border border-[#E9BD55]/40 text-[#FBF6EC] text-[14px] px-4 py-3">
            {errorMsg}
          </div>
        )}

        <div ref={endRef} />
      </div>

      {/* Composer */}
      {canSend ? (
        <form onSubmit={handleSend} className="p-3.5 border-t border-[#E9BD55]/20 bg-[#1E0F24]/60 flex items-center gap-2.5 shrink-0">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Escribe tu pregunta sobre tarot, astros o paz..."
            maxLength={500}
            className="flex-1 rounded-xl bg-[#1E0F24]/85 border border-[#E9BD55]/35 px-4 py-3.5 text-[15px] text-[#FBF6EC] placeholder:text-[#FBF6EC]/60 focus:outline-none focus:border-[#E9BD55]"
          />
          <button
            type="submit"
            disabled={!input.trim() || loading}
            aria-label="Enviar pregunta"
            className="btn-gold w-13 !min-w-[52px] !min-h-[52px] flex items-center justify-center shrink-0"
          >
            <Send strokeWidth={1.8} className="w-5 h-5" />
          </button>
        </form>
      ) : (
        <div className="p-5 border-t border-[#E9BD55]/20 bg-[#1E0F24]/70 text-center space-y-3 shrink-0">
          <p className="text-[15px] text-[#FBF6EC]/95 flex items-center justify-center gap-2">
            <Lock strokeWidth={1.6} className="w-4 h-4 text-[#E9BD55]" />
            <span>Ya usaste tus preguntas gratuitas.</span>
          </p>
          <button
            type="button"
            onClick={onGoToCandados}
            className="btn-gold px-6"
          >
            Ver Pack de 5 preguntas o Pase Completo
          </button>
        </div>
      )}
    </div>
  );
};
