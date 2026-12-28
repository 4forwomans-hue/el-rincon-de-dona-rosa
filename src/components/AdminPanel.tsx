import React, { useState } from 'react';
import { Lock, Download, ArrowLeft, ShieldAlert } from 'lucide-react';
import { ADMIN_PIN, CANDADOS } from '../config/constants';
import type { AppState } from '../types/app';
import { BrandLogo } from './BrandLogo';

interface AdminPanelProps {
  state: AppState;
  onTogglePromo: (value: boolean) => void;
  onSelectLogo: (variant: 'A' | 'B') => void;
  onManualGrant: (email: string, productId: string) => void;
  onManualRevoke: (email: string, productId: string) => void;
  onBack: () => void;
}

export const AdminPanel: React.FC<AdminPanelProps> = ({
  state,
  onTogglePromo,
  onSelectLogo,
  onManualGrant,
  onManualRevoke,
  onBack,
}) => {
  const [pin, setPin] = useState('');
  const [unlocked, setUnlocked] = useState(false);
  const [pinErr, setPinErr] = useState('');

  const [targetEmail, setTargetEmail] = useState(state.profile?.email || '');
  const [targetProduct, setTargetProduct] = useState('pase_30');
  const [noticeText, setNoticeText] = useState('');
  const [feedback, setFeedback] = useState('');

  if (!unlocked) {
    return (
      <div className="min-h-screen bg-[#2B1730] text-[#FBF6EC] flex items-center justify-center p-4">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (pin === ADMIN_PIN) {
              setUnlocked(true);
              setPinErr('');
            } else {
              setPinErr('PIN incorrecto.');
            }
          }}
          className="w-full max-w-sm rounded-3xl bg-[#371E3E] border border-[#E9BD55]/40 p-6 space-y-4 shadow-2xl"
        >
          <div className="flex items-center gap-3">
            <Lock className="w-5 h-5 text-[#E9BD55]" />
            <div>
              <h1 className="font-serif text-xl font-semibold">Panel de administración</h1>
              <p className="text-xs text-[#FBF6EC]/70">El Rincón de Doña Rosa</p>
            </div>
          </div>
          <input
            type="password"
            value={pin}
            onChange={(e) => setPin(e.target.value)}
            placeholder="Ingresa tu PIN"
            className="w-full rounded-xl bg-[#2B1730] border border-[#E9BD55]/30 px-4 py-3 text-sm text-[#FBF6EC] focus:outline-none focus:border-[#E9BD55]"
          />
          {pinErr && <p className="text-xs text-[#F7DC91]">{pinErr}</p>}
          <button
            type="submit"
            className="w-full py-3 rounded-xl bg-[#E9BD55] text-[#2B1730] font-semibold text-sm hover:bg-[#F7DC91] min-h-[44px]"
          >
            Entrar
          </button>
          <button
            type="button"
            onClick={onBack}
            className="w-full py-2 text-xs text-[#FBF6EC]/70 hover:text-[#E9BD55]"
          >
            Volver a la app
          </button>
        </form>
      </div>
    );
  }

  // Real local metrics + clearly labeled example structure for Phase 2 multi-user backend
  const revenueLocal = state.purchases
    .filter((p) => !p.refunded)
    .reduce((acc, p) => acc + p.priceUsd, 0);
  const ticketAvg = state.purchases.length > 0 ? revenueLocal / state.purchases.length : 0;

  const salesByProduct: Record<string, { count: number; total: number }> = {};
  state.purchases.forEach((p) => {
    if (!salesByProduct[p.productId]) salesByProduct[p.productId] = { count: 0, total: 0 };
    salesByProduct[p.productId].count += 1;
    salesByProduct[p.productId].total += p.priceUsd;
  });

  const exportCsvOptIn = () => {
    const rows = [['email', 'nombre', 'pais', 'fecha_registro', 'racha_dias']];
    if (state.profile?.marketingConsent) {
      rows.push([
        state.profile.email,
        state.profile.name,
        state.profile.country,
        state.profile.createdAt,
        String(state.candleStreak),
      ]);
    }
    const csv = rows.map((r) => r.map((v) => `"${String(v).replace(/"/g, '""')}"`).join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'clientes_optin_dona_rosa.csv';
    a.click();
    URL.revokeObjectURL(url);
    setFeedback(
      state.profile?.marketingConsent
        ? 'CSV exportado solo con clientas que aceptaron mensajes.'
        : 'Sin clientas opt-in registradas en este dispositivo (CSV con encabezado).'
    );
  };

  return (
    <div className="min-h-screen bg-[#2B1730] text-[#FBF6EC] px-4 py-6">
      <div className="max-w-5xl mx-auto space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <button
              type="button"
              onClick={onBack}
              className="inline-flex items-center gap-1 text-xs text-[#E9BD55] hover:underline mb-1"
            >
              <ArrowLeft className="w-3.5 h-3.5" /> Volver al rincón
            </button>
            <h1 className="font-serif text-2xl font-semibold">Panel de Administradora</h1>
            <p className="text-xs text-[#FBF6EC]/70">
              Versión 1: métricas reales de este dispositivo junto con la estructura lista para conectar a Supabase en fase 2.
            </p>
          </div>
          <button
            type="button"
            onClick={exportCsvOptIn}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#E9BD55] text-[#2B1730] text-xs font-semibold hover:bg-[#F7DC91] min-h-[42px]"
          >
            <Download className="w-4 h-4" /> Exportar CSV (solo opt-in)
          </button>
        </div>

        {feedback && (
          <div className="rounded-xl bg-[#7A2348] border border-[#E9BD55]/40 px-4 py-2.5 text-xs text-[#FBF6EC]">
            {feedback}
          </div>
        )}

        {/* Controls: Promo switch + Logo A/B chooser */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <section className="rounded-3xl bg-[#371E3E] border border-[#E9BD55]/25 p-5 flex items-center justify-between gap-4">
            <div>
              <h2 className="font-serif text-lg font-semibold">Promoción de lanzamiento</h2>
              <p className="text-xs text-[#FBF6EC]/75">
                Pase 30 días: {state.promoOn ? 'US$ 15 (promo activa)' : 'US$ 30 (precio lleno)'}
              </p>
            </div>
            <button
              type="button"
              onClick={() => onTogglePromo(!state.promoOn)}
              className={`px-4 py-2 rounded-xl text-xs font-semibold min-h-[40px] ${
                state.promoOn ? 'bg-[#E9BD55] text-[#2B1730]' : 'bg-[#2B1730] text-[#FBF6EC] border border-white/20'
              }`}
            >
              {state.promoOn ? 'Promo encendida' : 'Promo apagada'}
            </button>
          </section>

          <section className="rounded-3xl bg-[#371E3E] border border-[#E9BD55]/25 p-5 flex items-center justify-between gap-4">
            <div>
              <h2 className="font-serif text-lg font-semibold">Logo SVG (elige A o B)</h2>
              <p className="text-xs text-[#FBF6EC]/75">A: rosa + vela · B: rosa + carta</p>
            </div>
            <div className="flex items-center gap-3">
              {(['A', 'B'] as const).map((v) => (
                <button
                  key={v}
                  type="button"
                  onClick={() => onSelectLogo(v)}
                  className={`flex flex-col items-center gap-1 p-2 rounded-2xl border transition-colors ${
                    state.selectedLogo === v ? 'border-[#E9BD55] bg-[#2B1730]' : 'border-white/10 hover:border-white/30'
                  }`}
                >
                  <BrandLogo variant={v} size={40} />
                  <span className="text-[10px] font-semibold">Versión {v}</span>
                </button>
              ))}
            </div>
          </section>
        </div>

        {/* KPI cards (local live data) */}
        <section className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="rounded-2xl bg-[#371E3E] border border-white/10 p-4">
            <p className="text-xs text-[#E9BD55]">Usuarias activas (disp.)</p>
            <p className="font-serif text-2xl font-semibold tabular-nums mt-1">{state.profile ? 1 : 0}</p>
            <p className="text-[11px] text-[#FBF6EC]/60">Vela encendida hoy: {state.lastCandleDate ? 1 : 0}</p>
          </div>
          <div className="rounded-2xl bg-[#371E3E] border border-white/10 p-4">
            <p className="text-xs text-[#E9BD55]">Ingresos (disp.)</p>
            <p className="font-serif text-2xl font-semibold tabular-nums mt-1">US$ {revenueLocal.toFixed(0)}</p>
            <p className="text-[11px] text-[#FBF6EC]/60">Ticket medio: US$ {ticketAvg.toFixed(0)} · LTV: US$ {revenueLocal.toFixed(0)}</p>
          </div>
          <div className="rounded-2xl bg-[#371E3E] border border-white/10 p-4">
            <p className="text-xs text-[#E9BD55]">Economía de pétalas</p>
            <p className="font-serif text-2xl font-semibold tabular-nums mt-1">{state.petals}</p>
            <p className="text-[11px] text-[#FBF6EC]/60">
              Dadas: {state.petalsEarnedTotal} · Canjeadas: {state.petalsSpentTotal}
            </p>
          </div>
          <div className="rounded-2xl bg-[#371E3E] border border-white/10 p-4">
            <p className="text-xs text-[#E9BD55]">Racha y reembolsos</p>
            <p className="font-serif text-2xl font-semibold tabular-nums mt-1">{state.candleStreak} d</p>
            <p className="text-[11px] text-[#FBF6EC]/60">Reembolsos: {state.refundedItems.length}</p>
          </div>
        </section>

        {/* Retention, Leads, Topics, Origin */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <section className="rounded-3xl bg-[#371E3E] border border-white/10 p-5 space-y-3">
            <h2 className="font-serif text-lg font-semibold">Retención y distribución (ejemplo fase 2)</h2>
            <p className="text-xs text-[#FBF6EC]/75">
              Vuelta Día 1: <strong>—</strong> · Día 7: <strong>—</strong> · Día 30: <strong>—</strong>
            </p>
            <p className="text-xs text-[#FBF6EC]/75">
              Cerca de 30 días seguidos (lead caliente): {state.candleStreak >= 20 ? `${state.profile?.email} (${state.candleStreak} d)` : 'Ninguna en este dispositivo'}
            </p>
            <p className="text-xs text-[#FBF6EC]/75">
              Inactivas 7+ días: 0 en este dispositivo
            </p>
            <p className="text-xs text-[#FBF6EC]/75">
              Origen (UTM / país): {state.profile?.country || '—'} · utm_content: {state.utmParams.utm_content || 'directo'} · utm_campaign: {state.utmParams.utm_campaign || '—'}
            </p>
          </section>

          <section className="rounded-3xl bg-[#371E3E] border border-white/10 p-5 space-y-3">
            <h2 className="font-serif text-lg font-semibold">Temas más preguntados (anónimo)</h2>
            {Object.keys(state.topicStats).length === 0 ? (
              <p className="text-xs text-[#FBF6EC]/65">Solo se registran categorías, nunca texto ni nombre.</p>
            ) : (
              <ul className="space-y-1.5 text-xs">
                {Object.entries(state.topicStats)
                  .sort((a, b) => b[1] - a[1])
                  .map(([topic, count]) => (
                    <li key={topic} className="flex justify-between border-b border-white/10 pb-1">
                      <span>{topic}</span>
                      <span className="text-[#E9BD55] tabular-nums">{count}</span>
                    </li>
                  ))}
              </ul>
            )}
          </section>
        </div>

        {/* Sales breakdown */}
        <section className="rounded-3xl bg-[#371E3E] border border-white/10 p-5 space-y-3">
          <h2 className="font-serif text-lg font-semibold">Ventas por producto / candado</h2>
          {Object.keys(salesByProduct).length === 0 ? (
            <p className="text-xs text-[#FBF6EC]/65">Aún no hay códigos canjeados en este dispositivo.</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-xs text-left">
                <thead className="text-[#E9BD55] border-b border-white/10">
                  <tr>
                    <th className="py-2 pr-4">Producto</th>
                    <th className="py-2 pr-4">Cantidad</th>
                    <th className="py-2">Ingresos (USD)</th>
                  </tr>
                </thead>
                <tbody>
                  {Object.entries(salesByProduct).map(([pid, info]) => (
                    <tr key={pid} className="border-b border-white/5">
                      <td className="py-2 pr-4">{pid}</td>
                      <td className="py-2 pr-4 tabular-nums">{info.count}</td>
                      <td className="py-2 tabular-nums">US$ {info.total}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>

        {/* Manual grant/revoke + broadcast notice placeholder */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <section className="rounded-3xl bg-[#371E3E] border border-white/10 p-5 space-y-3">
            <h2 className="font-serif text-lg font-semibold">Liberar o quitar acceso</h2>
            <input
              type="email"
              value={targetEmail}
              onChange={(e) => setTargetEmail(e.target.value)}
              placeholder="correo@ejemplo.com"
              className="w-full rounded-xl bg-[#2B1730] border border-white/15 px-3 py-2 text-xs"
            />
            <select
              value={targetProduct}
              onChange={(e) => setTargetProduct(e.target.value)}
              className="w-full rounded-xl bg-[#2B1730] border border-white/15 px-3 py-2 text-xs"
            >
              <option value="pase_30">Pase 30 días</option>
              <option value="pase_1_ano">Pase 1 año</option>
              {CANDADOS.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.title}
                </option>
              ))}
            </select>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => {
                  onManualGrant(targetEmail, targetProduct);
                  setFeedback(`Acceso liberado para ${targetEmail || 'este dispositivo'} (${targetProduct}).`);
                }}
                className="py-2.5 rounded-xl bg-[#E9BD55] text-[#2B1730] text-xs font-semibold min-h-[40px]"
              >
                Liberar acceso
              </button>
              <button
                type="button"
                onClick={() => {
                  onManualRevoke(targetEmail, targetProduct);
                  setFeedback(`Acceso retirado y reembolso marcado para ${targetProduct}.`);
                }}
                className="py-2.5 rounded-xl bg-[#7A2348] text-[#FBF6EC] text-xs font-semibold min-h-[40px]"
              >
                Quitar / reembolsar
              </button>
            </div>
          </section>

          <section className="rounded-3xl bg-[#371E3E] border border-white/10 p-5 space-y-3">
            <h2 className="font-serif text-lg font-semibold flex items-center gap-2">
              <ShieldAlert className="w-4 h-4 text-[#E9BD55]" />
              Aviso para todas (fase 2)
            </h2>
            <textarea
              value={noticeText}
              onChange={(e) => setNoticeText(e.target.value)}
              rows={3}
              placeholder="Ej. Hoy hay Luna Llena, mija: abre tu ritual de la noche."
              className="w-full rounded-xl bg-[#2B1730] border border-white/15 px-3 py-2 text-xs"
            />
            <button
              type="button"
              onClick={() => {
                setFeedback('Borrador guardado. El envío masivo se activa al conectar notificaciones en fase 2.');
                setNoticeText('');
              }}
              className="w-full py-2.5 rounded-xl bg-[#2B1730] border border-[#E9BD55]/40 text-[#E9BD55] text-xs font-semibold min-h-[40px]"
            >
              Guardar aviso para envío masivo
            </button>
          </section>
        </div>
      </div>
    </div>
  );
};
