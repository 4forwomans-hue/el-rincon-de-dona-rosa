import React, { useState } from 'react';
import { Flower2, Check } from 'lucide-react';
import { ALEBRIJE_ORNAMENTS, CANDADOS, SHOP_ITEMS } from '../config/constants';
import { t } from '../config/i18n';
import type { AppState } from '../types/app';
import { AlebrijeSVG } from './AlebrijeSVG';
import { AnimatedNumber, PapelPicadoStrip } from './Ornaments';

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
    <div className="space-y-6 pb-8">
      <div className="glass-card overflow-hidden">
        <PapelPicadoStrip />
        <div className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <h1 className="font-serif text-[26px] font-semibold text-[#FBF6EC]">{t('shop.title')}</h1>
            <p className="text-[15px] text-[#FBF6EC]/90 max-w-lg leading-[1.5]">
              {t('shop.subtitle')}
            </p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <Flower2 strokeWidth={1.6} className="w-7 h-7 text-[#E9BD55]" />
            <AnimatedNumber value={state.petals} className="font-serif text-[34px] font-semibold text-[#FBF6EC]" />
            <span className="text-[14px] text-[#F7DC91]">pétalas</span>
          </div>
        </div>
      </div>

      {toast && (
        <div className="rounded-2xl bg-[#7A2348] border border-[#E9BD55]/60 text-[#FBF6EC] text-[14px] px-4 py-3 animate-fade-up">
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
            <article key={item.id} className="glass-card p-6 flex flex-col justify-between gap-5">
              <div className="space-y-2.5">
                <div className="flex items-baseline justify-between gap-2">
                  <h2 className="font-serif text-[21px] font-semibold text-[#FBF6EC]">{t(item.titleKey)}</h2>
                  <span className="text-[15px] font-semibold text-[#F7DC91] tabular-nums shrink-0">
                    {item.cost} pétalas
                  </span>
                </div>
                <p className="text-[15px] text-[#FBF6EC]/90 leading-[1.5]">{t(item.descKey)}</p>

                {item.kind === 'unlock_week' && (
                  <select
                    value={selectedCandadoForWeek}
                    onChange={(e) => setSelectedCandadoForWeek(e.target.value)}
                    className="w-full mt-1 rounded-xl bg-[#1E0F24]/85 border border-[#E9BD55]/35 px-3 py-2.5 text-[14px] text-[#FBF6EC]"
                  >
                    {CANDADOS.filter((c) => c.id !== 'pack_chat_5').map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.title}
                      </option>
                    ))}
                  </select>
                )}

                <div className="pt-2 space-y-1.5">
                  <div className="flex justify-between text-[13px]">
                    <span className="text-[#FBF6EC]/90">
                      {missing > 0 ? `${t('shop.missing')} ${missing} pétalas` : t('shop.enough')}
                    </span>
                    <span className="text-[#F7DC91] font-medium tabular-nums">{pct}%</span>
                  </div>
                  <div className="h-2.5 rounded-full bg-white/12 overflow-hidden">
                    <div className="h-full bg-[#E9BD55] transition-all duration-300" style={{ width: `${pct}%` }} />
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
                className="btn-gold w-full"
              >
                {t('shop.redeem')}
              </button>
            </article>
          );
        })}
      </div>

      {/* Alebrije ornaments */}
      <section className="glass-card p-6 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="font-serif text-[24px] font-semibold text-[#FBF6EC]">{t('shop.ornamentsTitle')}</h2>
            <p className="text-[15px] text-[#FBF6EC]/90">
              Visten a tu alebrije con tradición. Nunca se venden por dinero.
            </p>
          </div>
          {state.alebrije && (
            <div className="self-center sm:self-auto">
              <AlebrijeSVG alebrije={state.alebrije} size={118} />
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {ALEBRIJE_ORNAMENTS.map((orn) => {
            const owned = Boolean(state.alebrije?.ownedOrnaments.includes(orn.id));
            const equipped = Boolean(state.alebrije?.equippedOrnaments.includes(orn.id));
            const missing = Math.max(0, orn.cost - state.petals);
            const pct = Math.min(100, Math.round((state.petals / orn.cost) * 100));

            return (
              <div
                key={orn.id}
                className="rounded-2xl bg-[#1E0F24]/60 border border-[#E9BD55]/20 p-4 flex flex-col justify-between gap-4"
              >
                <div className="space-y-1">
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="font-serif font-semibold text-[17px] text-[#FBF6EC]">{orn.name}</h3>
                    {!owned && (
                      <span className="text-[14px] font-semibold text-[#F7DC91] tabular-nums">{orn.cost}</span>
                    )}
                  </div>
                  <p className="text-[14px] text-[#FBF6EC]/90">{orn.desc}</p>
                </div>

                {owned ? (
                  <button
                    type="button"
                    onClick={() => onToggleOrnament(orn.id)}
                    className={`w-full min-h-[48px] rounded-xl text-[15px] font-semibold flex items-center justify-center gap-1.5 transition-colors ${
                      equipped
                        ? 'bg-[#E9BD55]/20 text-[#F7DC91] border border-[#E9BD55]/60'
                        : 'bg-[#7A2348] text-[#FBF6EC] border border-[#E9BD55]/30 hover:bg-[#8A3FB0]'
                    }`}
                  >
                    {equipped && <Check strokeWidth={1.8} className="w-4 h-4" />}
                    <span>{equipped ? t('shop.equipped') : t('shop.equip')}</span>
                  </button>
                ) : (
                  <div className="space-y-2.5">
                    <div className="space-y-1">
                      <p className="text-[13px] text-[#FBF6EC]/85 tabular-nums">
                        {missing > 0 ? `${t('shop.missing')} ${missing} pétalas` : t('shop.enough')}
                      </p>
                      <div className="h-2 rounded-full bg-white/12 overflow-hidden">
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
                      className="btn-gold w-full !min-h-[48px] !text-[15px]"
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
