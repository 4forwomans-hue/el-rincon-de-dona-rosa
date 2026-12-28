import React, { useState } from 'react';
import { Flower2, Check } from 'lucide-react';
import { ALEBRIJE_ORNAMENTS, CANDADOS, SHOP_ITEMS } from '../config/constants';
import { t } from '../config/i18n';
import type { AppState } from '../types/app';
import { AlebrijeSVG } from './AlebrijeSVG';

interface TiendaViewProps {
  state: AppState;
  onRedeemShopItem: (itemId: string, selectedCandadoId?: string) => void;
  onBuyOrnament: (ornamentId: string, cost: number) => void;
  onToggleOrnament: (ornamentId: string) => void;
}

export const TiendaView: React.FC<TiendaViewProps> = ({
  state,
  onRedeemShopItem,
  onBuyOrnament,
  onToggleOrnament,
}) => {
  const [selectedCandadoForWeek, setSelectedCandadoForWeek] = useState(CANDADOS[3].id);
  const [toast, setToast] = useState('');

  const notify = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(''), 2600);
  };

  return (
    <div className="space-y-6 pb-6">
      <div className="rounded-3xl bg-gradient-to-br from-[#3D2244] to-[#2B1730] border border-[#E9BD55]/30 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <h1 className="font-serif text-2xl font-semibold">{t('shop.title')}</h1>
          <p className="text-xs text-[#FBF6EC]/75 max-w-lg leading-relaxed">
            {t('shop.subtitle')}
          </p>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <Flower2 className="w-6 h-6 text-[#E9BD55]" />
          <span className="font-serif text-3xl font-semibold tabular-nums text-[#FBF6EC]">
            {state.petals}
          </span>
          <span className="text-xs text-[#E9BD55]">pétalas</span>
        </div>
      </div>

      {toast && (
        <div className="rounded-2xl bg-[#7A2348] border border-[#E9BD55]/50 text-[#FBF6EC] text-xs px-4 py-3 animate-fade-up">
          {toast}
        </div>
      )}

      {/* Main rewards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {SHOP_ITEMS.map((item) => {
          const missing = Math.max(0, item.cost - state.petals);
          const pct = Math.min(100, Math.round((state.petals / item.cost) * 100));
          const canBuy = state.petals >= item.cost;

          return (
            <article
              key={item.id}
              className="rounded-3xl bg-[#371E3E] border border-[#E9BD55]/25 p-5 flex flex-col justify-between gap-4"
            >
              <div className="space-y-2">
                <div className="flex items-baseline justify-between gap-2">
                  <h2 className="font-serif text-lg font-semibold">{t(item.titleKey)}</h2>
                  <span className="text-sm font-semibold text-[#E9BD55] tabular-nums shrink-0">
                    {item.cost} pétalas
                  </span>
                </div>
                <p className="text-xs text-[#FBF6EC]/75 leading-relaxed">{t(item.descKey)}</p>

                {item.kind === 'unlock_week' && (
                  <select
                    value={selectedCandadoForWeek}
                    onChange={(e) => setSelectedCandadoForWeek(e.target.value)}
                    className="w-full mt-1 rounded-xl bg-[#2B1730] border border-[#E9BD55]/30 px-3 py-2 text-xs text-[#FBF6EC]"
                  >
                    {CANDADOS.filter((c) => c.id !== 'pack_chat_5').map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.title}
                      </option>
                    ))}
                  </select>
                )}

                <div className="pt-2 space-y-1">
                  <div className="flex justify-between text-[11px]">
                    <span className="text-[#FBF6EC]/70">
                      {missing > 0 ? `${t('shop.missing')} ${missing} pétalas` : t('shop.enough')}
                    </span>
                    <span className="text-[#E9BD55] tabular-nums">{pct}%</span>
                  </div>
                  <div className="h-2 rounded-full bg-[#2B1730] overflow-hidden">
                    <div
                      className="h-full bg-[#E9BD55] transition-all duration-300"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              </div>

              <button
                type="button"
                disabled={!canBuy}
                onClick={() => {
                  onRedeemShopItem(item.id, item.kind === 'unlock_week' ? selectedCandadoForWeek : undefined);
                  notify(`¡Canjeaste ${t(item.titleKey)}!`);
                }}
                className="w-full py-3 rounded-xl bg-[#E9BD55] text-[#2B1730] font-semibold text-xs hover:bg-[#F7DC91] disabled:opacity-40 min-h-[44px]"
              >
                {t('shop.redeem')}
              </button>
            </article>
          );
        })}
      </div>

      {/* Alebrije ornaments */}
      <section className="rounded-3xl bg-[#371E3E] border border-[#E9BD55]/25 p-6 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="font-serif text-xl font-semibold">{t('shop.ornamentsTitle')}</h2>
            <p className="text-xs text-[#FBF6EC]/70">
              Visten a tu alebrije con tradición. Nunca se venden por dinero.
            </p>
          </div>
          {state.alebrije && (
            <div className="self-center sm:self-auto">
              <AlebrijeSVG alebrije={state.alebrije} size={86} />
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {ALEBRIJE_ORNAMENTS.map((orn) => {
            const owned = Boolean(state.alebrije?.ownedOrnaments.includes(orn.id));
            const equipped = Boolean(state.alebrije?.equippedOrnaments.includes(orn.id));
            const missing = Math.max(0, orn.cost - state.petals);
            const pct = Math.min(100, Math.round((state.petals / orn.cost) * 100));

            return (
              <div
                key={orn.id}
                className="rounded-2xl bg-[#2B1730]/70 border border-white/10 p-4 flex flex-col justify-between gap-3"
              >
                <div className="space-y-1">
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="font-serif font-semibold text-sm">{orn.name}</h3>
                    {!owned && (
                      <span className="text-xs text-[#E9BD55] tabular-nums">{orn.cost}</span>
                    )}
                  </div>
                  <p className="text-[11px] text-[#FBF6EC]/70">{orn.desc}</p>
                </div>

                {owned ? (
                  <button
                    type="button"
                    onClick={() => onToggleOrnament(orn.id)}
                    className={`w-full py-2 rounded-xl text-xs font-semibold min-h-[40px] flex items-center justify-center gap-1 ${
                      equipped
                        ? 'bg-[#E9BD55]/20 text-[#E9BD55] border border-[#E9BD55]/50'
                        : 'bg-[#7A2348] text-[#FBF6EC] hover:bg-[#8A3FB0]'
                    }`}
                  >
                    {equipped && <Check className="w-3.5 h-3.5" />}
                    <span>{equipped ? t('shop.equipped') : t('shop.equip')}</span>
                  </button>
                ) : (
                  <div className="space-y-2">
                    <div className="space-y-1">
                      <p className="text-[10px] text-[#FBF6EC]/65 tabular-nums">
                        {missing > 0 ? `${t('shop.missing')} ${missing} pétalas` : t('shop.enough')}
                      </p>
                      <div className="h-1.5 rounded-full bg-white/10 overflow-hidden">
                        <div className="h-full bg-[#E9BD55]" style={{ width: `${pct}%` }} />
                      </div>
                    </div>
                    <button
                      type="button"
                      disabled={state.petals < orn.cost}
                      onClick={() => {
                        onBuyOrnament(orn.id, orn.cost);
                        notify(`¡Agregaste "${orn.name}" a tu alebrije!`);
                      }}
                      className="w-full py-2 rounded-xl bg-[#E9BD55] text-[#2B1730] font-semibold text-xs hover:bg-[#F7DC91] disabled:opacity-40 min-h-[40px]"
                    >
                      {t('shop.redeem')}
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
