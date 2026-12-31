import React, { useEffect, useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import { ArrowLeft, BookOpen, Search, Sparkles, X } from 'lucide-react';
import { cardImageUrl } from '../data/tarotDeck';
import { FICHAS_GUIA, GUIA_GRUPOS, cartaDeNacimiento, segundaCarta, type FichaGuia } from '../data/guia2027';

interface GuiaViewProps {
  birthDate?: string;
  onBack: () => void;
}

const SALES_PAGE = 'https://tu-2027-en-cartas.vercel.app';

/** Tarjeta de inicio: abre la guía si está desbloqueada, o invita a conseguirla. */
export const GuiaHomeCard: React.FC<{ unlocked: boolean; onOpen: () => void }> = ({ unlocked, onOpen }) => (
  <section className="glass-card p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
    <div className="flex items-center gap-4">
      <div className="w-12 h-12 rounded-2xl bg-[#E9BD55]/15 border border-[#E9BD55]/50 flex items-center justify-center shrink-0">
        <BookOpen className="w-6 h-6 text-[#F7DC91]" />
      </div>
      <div>
        <h3 className="font-serif text-[19px] font-semibold text-[#F7DC91]">Mi guía 2027</h3>
        <p className="text-[14px] text-[#FBF6EC]/90 leading-snug">
          {unlocked
            ? 'Las 78 cartas con su ficha y tu carta de 2027, siempre a la mano.'
            : 'Aprende a leer las 78 cartas sin memorizarlas, con tu carta de 2027.'}
        </p>
      </div>
    </div>
    {unlocked ? (
      <button type="button" onClick={onOpen} className="btn-gold px-5 shrink-0">
        Abrir mi guía
      </button>
    ) : (
      <a href={SALES_PAGE} target="_blank" rel="noopener noreferrer" className="btn-gold px-5 shrink-0 text-center">
        Conocer la guía
      </a>
    )}
  </section>
);

const Ficha: React.FC<{ ficha: FichaGuia; onClose: () => void }> = ({ ficha, onClose }) => {
  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [onClose]);
  return createPortal(
  <div className="fixed inset-0 z-[60] bg-[#1E0F24] overflow-y-auto" role="dialog" aria-modal="true" aria-label={ficha.nombre}>
    <div className="max-w-xl mx-auto px-4 py-6">
      <div className="flex justify-end">
        <button type="button" onClick={onClose} aria-label="Cerrar" className="p-2 rounded-full border border-[#E9BD55]/40 text-[#F7DC91]">
          <X className="w-5 h-5" />
        </button>
      </div>
      <div className="flex flex-col items-center text-center gap-3 mt-1">
        <img
          src={cardImageUrl(ficha.id)}
          alt={ficha.nombre}
          width={480}
          height={800}
          className="w-44 h-auto rounded-xl border border-[#E9BD55]/60 shadow-xl"
        />
        <p className="text-[13px] uppercase tracking-wider text-[#E9BD55]">{ficha.grupo}</p>
        <h2 className="font-serif text-[28px] font-semibold text-[#F7DC91] leading-tight">{ficha.nombre}</h2>
        <p className="text-[15px] text-[#FBF6EC]/90">{ficha.claves}</p>
      </div>
      <div className="glass-card p-5 mt-5 space-y-4 text-[16px] leading-[1.55] text-[#FBF6EC]">
        <p><b className="text-[#F7DC91]">Mira: </b>{ficha.mira}</p>
        <p className="font-serif text-[18px] text-[#F7DC91]">{ficha.idea}</p>
        <p><b className="text-[#F7DC91]">Amor: </b>{ficha.amor}</p>
        <p><b className="text-[#F7DC91]">Trabajo: </b>{ficha.trabajo}</p>
        <p><b className="text-[#F7DC91]">Invertida: </b>{ficha.invertida}</p>
        <p className="border-t border-[#E9BD55]/30 pt-4 italic">{ficha.pregunta}</p>
      </div>
      <p className="text-[12px] text-[#FBF6EC]/70 text-center mt-4">
        Para reflexionar y disfrutar. Las cartas no predicen el futuro.
      </p>
      <button type="button" onClick={onClose} className="btn-gold w-full mt-5">
        Volver a las cartas
      </button>
    </div>
  </div>,
  document.body,
  );
};

export const GuiaView: React.FC<GuiaViewProps> = ({ birthDate, onBack }) => {
  const [grupo, setGrupo] = useState<string>('Arcanos mayores');
  const [busca, setBusca] = useState('');
  const [abierta, setAbierta] = useState<FichaGuia | null>(null);
  const miCarta = birthDate ? cartaDeNacimiento(birthDate) : null;

  const lista = useMemo(() => {
    const q = busca.trim().toLowerCase();
    if (q) return FICHAS_GUIA.filter((f) => f.nombre.toLowerCase().includes(q) || f.claves.toLowerCase().includes(q));
    return FICHAS_GUIA.filter((f) => f.grupo === grupo);
  }, [grupo, busca]);

  const fichaMia = miCarta != null ? FICHAS_GUIA[miCarta] : null;
  const n2 = birthDate ? segundaCarta(birthDate) : null;
  const fichaDos = n2 != null ? FICHAS_GUIA[n2] : null;

  return (
    <div className="space-y-5">
      <button type="button" onClick={onBack} className="flex items-center gap-2 text-[15px] text-[#F7DC91]">
        <ArrowLeft className="w-4 h-4" /> Volver
      </button>

      <header className="text-center space-y-1">
        <h1 className="font-serif text-[28px] font-semibold text-[#F7DC91]">Mi guía 2027</h1>
        <p className="text-[15px] text-[#FBF6EC]/90">Mira la escena, une el palo y el número, y llévala a tu 2027.</p>
      </header>

      {fichaMia && (
        <button
          type="button"
          onClick={() => setAbierta(fichaMia)}
          className="glass-card w-full p-4 flex items-center gap-4 text-left border border-[#E9BD55]/60"
        >
          <img src={cardImageUrl(fichaMia.id)} alt={fichaMia.nombre} width={480} height={800} className="w-16 h-auto rounded-lg" />
          <div>
            <p className="text-[13px] uppercase tracking-wider text-[#E9BD55] flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5" /> Tu carta de 2027
            </p>
            <p className="font-serif text-[20px] text-[#F7DC91] leading-tight">{fichaMia.nombre}</p>
            <p className="text-[14px] text-[#FBF6EC]/90">{fichaMia.idea}</p>
          </div>
        </button>
      )}

      {fichaDos && (
        <button
          type="button"
          onClick={() => setAbierta(fichaDos)}
          className="glass-card w-full p-4 flex items-center gap-4 text-left border border-[#E9BD55]/60"
        >
          <img src={cardImageUrl(fichaDos.id)} alt={fichaDos.nombre} width={480} height={800} className="w-16 h-auto rounded-lg" />
          <div>
            <p className="text-[13px] uppercase tracking-wider text-[#E9BD55] flex items-center gap-1">
              🔓 Tu segunda carta, revelada
            </p>
            <p className="font-serif text-[20px] text-[#F7DC91] leading-tight">{fichaDos.nombre}</p>
            <p className="text-[14px] text-[#FBF6EC]/90">{fichaDos.idea}</p>
            <p className="text-[13px] text-[#E9BD55] mt-1">Tus 3 preguntas a Doña Rosa te esperan en la pestaña Doña Rosa.</p>
          </div>
        </button>
      )}

      <div className="relative">
        <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#E9BD55]" />
        <input
          type="search"
          value={busca}
          onChange={(e) => setBusca(e.target.value)}
          placeholder="Busca una carta (ej. Torre, Copas)"
          className="w-full pl-9 pr-3 py-3 rounded-2xl bg-[#1E0F24]/70 border border-[#E9BD55]/40 text-[16px] text-[#FBF6EC] placeholder:text-[#FBF6EC]/60"
        />
      </div>

      {!busca && (
        <div className="flex gap-2 overflow-x-auto pb-1 -mx-1 px-1">
          {GUIA_GRUPOS.map((g) => (
            <button
              key={g}
              type="button"
              onClick={() => setGrupo(g)}
              className={`shrink-0 px-4 py-2 rounded-full text-[14px] border ${
                grupo === g ? 'bg-[#E9BD55] text-[#1E0F24] border-[#E9BD55] font-semibold' : 'border-[#E9BD55]/40 text-[#FBF6EC]'
              }`}
            >
              {g}
            </button>
          ))}
        </div>
      )}

      <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-3">
        {lista.map((f) => (
          <button key={f.id} type="button" onClick={() => setAbierta(f)} className="flex flex-col items-center gap-1.5 text-center">
            <img
              src={cardImageUrl(f.id)}
              alt={f.nombre}
              width={480}
              height={800}
              loading="lazy"
              className="w-full h-auto rounded-lg border border-[#E9BD55]/40 aspect-[3/5] object-cover bg-[#2A1533]"
            />
            <span className="text-[13px] leading-tight text-[#FBF6EC]">{f.nombre}</span>
          </button>
        ))}
        {lista.length === 0 && <p className="col-span-full text-center text-[15px] text-[#FBF6EC]/80">No encontramos esa carta.</p>}
      </div>

      <p className="text-[13px] text-center text-[#FBF6EC]/80">
        Tus PDF (guía, bonos y baraja para imprimir) también están en el correo de tu compra.
      </p>

      {abierta && <Ficha ficha={abierta} onClose={() => setAbierta(null)} />}
    </div>
  );
};
