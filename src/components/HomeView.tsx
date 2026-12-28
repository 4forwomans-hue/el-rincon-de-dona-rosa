import React, { useState } from 'react';
import {
  Flame,
  Flower2,
  KeyRound,
  Gift,
  Share2,
  Copy,
  Check,
  Moon,
  Droplets,
  Utensils,
  X,
  Bell,
} from 'lucide-react';
import {
  PETALS_ALEBRIJE_FEED,
  PETALS_ALEBRIJE_WATER,
  PETALS_INVITE_FRIEND,
} from '../config/constants';
import { t } from '../config/i18n';
import { getAngelOfTheDay } from '../data/angels';
import { getCardById } from '../data/tarotDeck';
import { getCurrentSkyAlerts, getMoonPhaseInfo, getZodiacFromBirthDate } from '../utils/astronomy';
import { getAlebrijeStage, getLuckyNumber, getTodayKey } from '../utils/helpers';
import type { AppState } from '../types/app';
import { AlebrijeSVG } from './AlebrijeSVG';
import { DonaRosaAvatar } from './BrandLogo';
import { CandleWidget } from './CandleWidget';
import { ShareStoryModal } from './ShareStoryModal';

interface HomeViewProps {
  state: AppState;
  onRevealDailyCard: () => void;
  onLightCandle: () => void;
  onOpenChest: (index: number) => void;
  onShareReward: () => void;
  onFeedAlebrije: () => void;
  onWaterAlebrije: () => void;
  onInviteCopy: () => void;
  onRequestNotifications: () => void;
  loadingDaily: boolean;
  onGoToShop: () => void;
}

export const HomeView: React.FC<HomeViewProps> = ({
  state,
  onRevealDailyCard,
  onLightCandle,
  onOpenChest,
  onShareReward,
  onFeedAlebrije,
  onWaterAlebrije,
  onInviteCopy,
  onRequestNotifications,
  loadingDaily,
  onGoToShop,
}) => {
  const [showShare, setShowShare] = useState(false);
  const [showAlebrijeModal, setShowAlebrijeModal] = useState(false);
  const [jumping, setJumping] = useState(false);
  const [copied, setCopied] = useState(false);
  const [openingIdx, setOpeningIdx] = useState<number | null>(null);

  const today = getTodayKey();
  const profile = state.profile;
  const birthDate = profile?.birthDate || '1990-01-01';
  const card = getCardById(state.dailyCardId);
  const angel = getAngelOfTheDay(today);
  const luckyNumber = getLuckyNumber(birthDate, today);
  const zodiac = getZodiacFromBirthDate(birthDate);
  const moon = getMoonPhaseInfo(new Date());
  const skyAlerts = getCurrentSkyAlerts(new Date());
  const candleLitToday = state.lastCandleDate === today;
  const alebrije = state.alebrije;
  const isAlebrijeSad = Boolean(alebrije && (alebrije.hunger < 30 || alebrije.thirst < 30));

  const inviteUrl = `${window.location.origin}/?ref=${profile?.referralCode || 'ROSA'}`;

  const handleOpenChestClick = (index: number) => {
    if (state.keys <= 0 || state.chests[index]?.opened) return;
    setOpeningIdx(index);
    setTimeout(() => {
      onOpenChest(index);
      setOpeningIdx(null);
    }, 420);
  };

  const handleFeed = () => {
    if (state.petals < PETALS_ALEBRIJE_FEED) return;
    onFeedAlebrije();
    setJumping(true);
    setTimeout(() => setJumping(false), 680);
  };

  const handleWater = () => {
    if (state.petals < PETALS_ALEBRIJE_WATER) return;
    onWaterAlebrije();
    setJumping(true);
    setTimeout(() => setJumping(false), 680);
  };

  const handleCopyInvite = () => {
    navigator.clipboard?.writeText(inviteUrl).catch(() => {});
    setCopied(true);
    onInviteCopy();
    setTimeout(() => setCopied(false), 2400);
  };

  const showNotifCard = state.visitCount >= 2 && !state.notificationsAsked && 'Notification' in window;

  return (
    <div className="space-y-6 pb-6">
      {/* Top Spiritual Altar Strip (Doña Rosa + Candle + Alebrije + Counters) */}
      <section className="rounded-3xl bg-gradient-to-br from-[#3D2244] via-[#371E3E] to-[#2B1730] border border-[#E9BD55]/25 p-5 shadow-xl">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <DonaRosaAvatar size={56} />
            <div>
              <p className="font-serif text-lg font-semibold leading-tight text-[#FBF6EC]">
                Hola, {profile?.name || 'mija'}
              </p>
              <p className="text-xs text-[#FBF6EC]/70">
                {zodiac.symbol} {zodiac.name} · {moon.name}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-5 text-sm">
            <div className="flex items-center gap-1.5">
              <Flame className={`w-4 h-4 ${candleLitToday ? 'text-[#E9BD55]' : 'text-[#FBF6EC]/45'}`} />
              <span className="font-semibold tabular-nums">{state.candleStreak}</span>
              <span className="text-xs text-[#FBF6EC]/65">días</span>
            </div>
            <button
              type="button"
              onClick={onGoToShop}
              className="flex items-center gap-1.5 hover:text-[#E9BD55] transition-colors min-h-[40px]"
            >
              <Flower2 className="w-4 h-4 text-[#E9BD55]" />
              <span className="font-semibold tabular-nums">{state.petals}</span>
              <span className="text-xs text-[#FBF6EC]/65">pétalas</span>
            </button>
            <div className="flex items-center gap-1.5">
              <KeyRound className="w-4 h-4 text-[#E9BD55]" />
              <span className="font-semibold tabular-nums">{state.keys}</span>
              <span className="text-xs text-[#FBF6EC]/65">llaves</span>
            </div>
          </div>
        </div>

        <div className="mt-5 pt-4 border-t border-white/10 grid grid-cols-2 gap-4 items-center">
          {/* Candle beside Alebrije */}
          <div className="flex flex-col items-center justify-center text-center gap-1">
            <CandleWidget
              lit={candleLitToday || state.candleDimmed}
              dimmed={state.candleDimmed && !candleLitToday}
              streakDays={state.candleStreak}
              size="md"
              onClick={!candleLitToday ? onLightCandle : undefined}
            />
            {candleLitToday ? (
              <p className="text-xs text-[#E9BD55]">
                Vela encendida · {state.candleStreak} {t('home.streakDays')}
              </p>
            ) : (
              <button
                type="button"
                onClick={onLightCandle}
                className="text-xs font-semibold text-[#2B1730] bg-[#E9BD55] hover:bg-[#F7DC91] px-3.5 py-2 rounded-xl transition-colors min-h-[38px]"
              >
                Encender vela (+3 llaves)
              </button>
            )}
            {state.candleDimmed && (
              <p className="text-[11px] text-[#F7DC91]">Usaste el perdón semanal para proteger tu racha.</p>
            )}
          </div>

          {alebrije && (
            <button
              type="button"
              onClick={() => setShowAlebrijeModal(true)}
              className="flex flex-col items-center justify-center gap-1 rounded-2xl p-2 hover:bg-white/5 transition-colors cursor-pointer"
            >
              <AlebrijeSVG alebrije={alebrije} size={96} jumping={jumping} />
              <p className="font-serif text-sm font-semibold text-[#FBF6EC] truncate max-w-[140px]">
                {alebrije.name || 'Tu alebrije'}
              </p>
              <p className="text-[11px] text-[#FBF6EC]/70">
                {isAlebrijeSad ? t('alebrije.sadMessage') : `${getAlebrijeStage(alebrije.daysCared)} · Toca para cuidar`}
              </p>
            </button>
          )}
        </div>
      </section>

      {/* Notification prompt after 2nd visit */}
      {showNotifCard && (
        <section className="rounded-2xl bg-[#7A2348]/50 border border-[#E9BD55]/30 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-start gap-3">
            <Bell className="w-5 h-5 text-[#E9BD55] shrink-0 mt-0.5" />
            <p className="text-sm text-[#FBF6EC]/90">
              “¿Te aviso cuando tu vela y tus cofres te esperen?”
            </p>
          </div>
          <button
            type="button"
            onClick={onRequestNotifications}
            className="px-4 py-2 rounded-xl bg-[#E9BD55] text-[#2B1730] text-xs font-semibold hover:bg-[#F7DC91] whitespace-nowrap shrink-0 min-h-[40px]"
          >
            Activar avisos
          </button>
        </section>
      )}

      {/* Main 2-column grid on desktop, single column mobile-first */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Card of the Day */}
        <section className="lg:col-span-7 rounded-3xl bg-[#371E3E] border border-[#E9BD55]/25 p-6 shadow-xl flex flex-col items-center text-center gap-4">
          <div className="w-full flex items-center justify-between">
            <div className="text-left">
              <p className="text-xs text-[#E9BD55] tracking-wide">{t('home.cardOfTheDay')}</p>
              <h2 className="font-serif text-xl font-semibold">
                {state.dailyCardRevealed ? card.name : 'Tu mensaje te espera'}
              </h2>
            </div>
            {state.dailyCardRevealed && (
              <button
                type="button"
                onClick={() => setShowShare(true)}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#E9BD55]/15 hover:bg-[#E9BD55]/25 text-[#E9BD55] text-xs font-semibold transition-colors min-h-[40px]"
              >
                <Share2 className="w-4 h-4" />
                <span>{t('common.share')}</span>
              </button>
            )}
          </div>

          <div className="py-1">
            <button
              type="button"
              onClick={onRevealDailyCard}
              className="focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E9BD55] rounded-2xl"
            >
              <div className={`perspective-1000 w-44 h-64 sm:w-48 sm:h-72 mx-auto`}>
                <div className={`relative w-full h-full transform-style-3d ${state.dailyCardRevealed ? 'rotate-y-180' : ''}`}>
                  <div className="backface-hidden absolute inset-0 rounded-2xl bg-gradient-to-br from-[#7A2348] via-[#4A1A3A] to-[#2B1730] border-2 border-[#E9BD55] p-3 shadow-2xl flex flex-col items-center justify-center gap-3">
                    <div className="w-full h-full rounded-xl border border-[#E9BD55]/45 flex flex-col items-center justify-center gap-2 bg-[#2B1730]/35">
                      <svg viewBox="0 0 64 64" className="w-12 h-12" aria-hidden="true">
                        <circle cx="32" cy="32" r="24" fill="none" stroke="#E9BD55" strokeWidth="1.5" strokeDasharray="3 4" />
                        <path d="M32 10l4 14 14 4-14 4-4 14-4-14-14-4 14-4z" fill="#E9BD55" />
                      </svg>
                      <span className="font-serif text-xs text-[#FBF6EC]/85 px-3">{t('home.tapToReveal')}</span>
                    </div>
                  </div>
                  <div className="backface-hidden rotate-y-180 absolute inset-0 rounded-2xl bg-gradient-to-b from-[#FBF6EC] to-[#EFE5D0] text-[#2B1730] border-2 border-[#E9BD55] p-2.5 shadow-2xl">
                    <div className={`w-full h-full rounded-xl border border-[#7A2348]/40 p-3 flex flex-col items-center justify-between ${state.dailyCardReversed ? 'rotate-180' : ''}`}>
                      <span className="text-xs font-semibold text-[#7A2348]">{card.roman ?? card.num ?? ''}</span>
                      <div className="w-20 h-20 rounded-full bg-[#2B1730] border-2 border-[#E9BD55] flex items-center justify-center">
                        <span className="font-serif text-2xl text-[#E9BD55]">{zodiac.symbol}</span>
                      </div>
                      <div>
                        <p className="font-serif font-semibold text-base leading-tight">{card.name}</p>
                        <p className="text-xs text-[#7A2348] mt-1">{card.keyword}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </button>
          </div>

          {!state.dailyCardRevealed ? (
            <button
              type="button"
              onClick={onRevealDailyCard}
              className="w-full max-w-xs py-3 rounded-xl bg-[#E9BD55] text-[#2B1730] font-semibold text-sm hover:bg-[#F7DC91] transition-colors min-h-[48px]"
            >
              Revelar mi Carta del Día
            </button>
          ) : (
            <div className="space-y-3 max-w-lg animate-fade-up">
              {state.dailyCardReversed && (
                <p className="text-xs text-[#E9BD55]">Esta carta salió invertida: invita a mirar hacia adentro con suavidad.</p>
              )}
              <p className="text-sm text-[#FBF6EC]/90 leading-relaxed whitespace-pre-line">
                {loadingDaily
                  ? t('common.loading')
                  : state.dailyCardMessage || (state.dailyCardReversed ? card.reversed : card.upright)}
              </p>
              <button
                type="button"
                onClick={() => setShowShare(true)}
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#7A2348] border border-[#E9BD55]/35 text-[#FBF6EC] text-xs font-semibold hover:bg-[#8A3FB0] transition-colors min-h-[42px]"
              >
                <Share2 className="w-3.5 h-3.5 text-[#E9BD55]" />
                <span>
                  {state.dailySharedDate === today
                    ? 'Volver a compartir'
                    : t('home.shareRewardBtn')}
                </span>
              </button>
            </div>
          )}
        </section>

        {/* Right column: Angel + Lucky Number + Horoscope */}
        <div className="lg:col-span-5 space-y-5">
          <section className="rounded-3xl bg-[#371E3E] border border-[#E9BD55]/20 p-5 space-y-3">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs text-[#E9BD55]">{t('home.angelOfTheDay')}</p>
                <h3 className="font-serif text-xl font-semibold">{angel.name}</h3>
                <p className="text-xs text-[#FBF6EC]/70">{angel.quality}</p>
              </div>
              <div className="text-right shrink-0">
                <p className="text-xs text-[#E9BD55]">{t('home.luckyNumber')}</p>
                <p className="font-serif text-3xl font-semibold tabular-nums text-[#FBF6EC]">{luckyNumber}</p>
              </div>
            </div>
            <p className="font-serif italic text-sm text-[#FBF6EC]/85 leading-relaxed pt-2 border-t border-white/10">
              “{angel.prayer}”
            </p>
          </section>

          <section className="rounded-3xl bg-[#371E3E] border border-[#E9BD55]/20 p-5 space-y-2">
            <p className="text-xs text-[#E9BD55]">
              {t('home.horoscopeTitle')} · {zodiac.name}
            </p>
            <p className="text-sm text-[#FBF6EC]/90 leading-relaxed">
              {state.dailyHoroscope ||
                `Hoy la energía de ${zodiac.name} te invita a caminar sin prisa y escuchar tus corazonadas. Tu color de apoyo es ${zodiac.luckyColor.toLowerCase()} y tu número guía es el ${luckyNumber}.`}
            </p>
            <p className="text-xs text-[#FBF6EC]/65 pt-1">
              Color del día: {zodiac.luckyColor} · Número: {luckyNumber}
            </p>
          </section>
        </div>
      </div>

      {/* 3 Daily Chests */}
      <section className="rounded-3xl bg-[#371E3E] border border-[#E9BD55]/25 p-6 space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div>
            <h2 className="font-serif text-xl font-semibold">{t('home.chestsTitle')}</h2>
            <p className="text-xs text-[#FBF6EC]/70">{t('home.chestsSubtitle')}</p>
          </div>
          <p className="text-xs text-[#E9BD55] tabular-nums">
            Llaves disponibles: {state.keys}
          </p>
        </div>

        <div className="grid grid-cols-3 gap-3 sm:gap-4">
          {state.chests.map((chest) => {
            const disabled = chest.opened || state.keys <= 0;
            return (
              <button
                key={chest.index}
                type="button"
                disabled={disabled}
                onClick={() => handleOpenChestClick(chest.index)}
                className={`rounded-2xl border p-4 flex flex-col items-center justify-center gap-2 text-center min-h-[126px] transition-all ${
                  chest.opened
                    ? 'bg-[#2B1730]/70 border-white/10 text-[#FBF6EC]/85'
                    : state.keys > 0
                      ? 'bg-gradient-to-br from-[#7A2348]/70 to-[#2B1730] border-[#E9BD55]/60 hover:border-[#E9BD55] active:scale-95 cursor-pointer'
                      : 'bg-[#2B1730]/50 border-white/10 opacity-60 cursor-not-allowed'
                } ${openingIdx === chest.index ? 'animate-chest-open' : ''}`}
              >
                <Gift className={`w-7 h-7 ${chest.opened ? 'text-[#FBF6EC]/40' : 'text-[#E9BD55]'}`} />
                {chest.opened ? (
                  <span className="text-xs leading-snug text-[#F7DC91]">
                    {chest.rewardLabel || t('home.chestEmpty')}
                  </span>
                ) : (
                  <span className="text-xs font-medium text-[#FBF6EC]">
                    {state.keys > 0 ? 'Abrir cofre' : 'Sin llave'}
                  </span>
                )}
              </button>
            );
          })}
        </div>
        {state.doublePetalsNextDay && (
          <p className="text-xs text-[#E9BD55]">Tienes activo el bono de pétalas dobles para mañana.</p>
        )}
      </section>

      {/* Sky Alerts & Invite a Friend */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <section className="rounded-3xl bg-[#371E3E] border border-[#E9BD55]/20 p-5 space-y-3">
          <div className="flex items-center gap-2">
            <Moon className="w-4 h-4 text-[#E9BD55]" />
            <h2 className="font-serif text-lg font-semibold">{t('home.skyAlertsTitle')}</h2>
          </div>
          <div className="space-y-3">
            {skyAlerts.map((alert) => (
              <div key={alert.id} className="pt-2 border-t border-white/10 first:border-t-0 first:pt-0 space-y-1">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <p className="font-serif font-semibold text-sm text-[#FBF6EC]">{alert.title}</p>
                  <span className="text-xs text-[#E9BD55]">{alert.dateLabel}</span>
                </div>
                <p className="text-xs text-[#FBF6EC]/80 leading-relaxed">{alert.description}</p>
                <p className="text-xs text-[#F7DC91]/90 leading-relaxed">
                  <strong>Ritual breve:</strong> {alert.ritual}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-3xl bg-[#371E3E] border border-[#E9BD55]/20 p-5 flex flex-col justify-between gap-4">
          <div className="space-y-2">
            <h2 className="font-serif text-lg font-semibold">{t('home.inviteTitle')}</h2>
            <p className="text-xs text-[#FBF6EC]/80 leading-relaxed">{t('home.inviteDesc')}</p>
            <p className="text-xs text-[#E9BD55] tabular-nums">
              Amigas invitadas: {state.invitedFriendsCount} · +{PETALS_INVITE_FRIEND} pétalas por registro
            </p>
          </div>
          <button
            type="button"
            onClick={handleCopyInvite}
            className="w-full py-3 rounded-xl bg-[#7A2348] border border-[#E9BD55]/40 text-[#FBF6EC] font-semibold text-xs hover:bg-[#8A3FB0] transition-colors flex items-center justify-center gap-2 min-h-[44px]"
          >
            {copied ? <Check className="w-4 h-4 text-[#E9BD55]" /> : <Copy className="w-4 h-4 text-[#E9BD55]" />}
            <span>{copied ? t('home.inviteCopied') : t('home.inviteCopy')}</span>
          </button>
        </section>
      </div>

      {/* Share Story Modal */}
      <ShareStoryModal
        open={showShare}
        onClose={() => setShowShare(false)}
        card={card}
        reversed={state.dailyCardReversed}
        dailyMessage={state.dailyCardMessage}
        alebrije={alebrije}
        userName={profile?.name || 'mija'}
        luckyNumber={luckyNumber}
        alreadyRewarded={state.dailySharedDate === today}
        onShared={onShareReward}
      />

      {/* Alebrije Detail Modal */}
      {showAlebrijeModal && alebrije && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4">
          <div className="w-full max-w-sm rounded-3xl bg-[#371E3E] border border-[#E9BD55]/40 p-6 text-[#FBF6EC] space-y-4 shadow-2xl animate-fade-up">
            <div className="flex items-start justify-between">
              <div>
                <h3 className="font-serif text-xl font-semibold">{alebrije.name || 'Tu alebrije'}</h3>
                <p className="text-xs text-[#E9BD55]">
                  {getAlebrijeStage(alebrije.daysCared)} · Elemento {alebrije.element} ·{' '}
                  {alebrije.polarity === 'Sol' ? t('alebrije.delSol') : t('alebrije.deLaLuna')}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowAlebrijeModal(false)}
                className="p-2 rounded-full hover:bg-white/10 min-w-[40px] min-h-[40px] flex items-center justify-center"
                aria-label="Cerrar"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex justify-center py-2">
              <AlebrijeSVG alebrije={alebrije} size={136} jumping={jumping} />
            </div>

            {isAlebrijeSad && (
              <p className="text-xs text-center text-[#F7DC91] bg-[#7A2348]/60 rounded-xl px-3 py-2">
                “{t('alebrije.sadMessage')}. Al cuidarlo vuelve a brillar enseguida.”
              </p>
            )}

            <div className="space-y-3">
              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span>{t('alebrije.hunger')}</span>
                  <span className="tabular-nums">{alebrije.hunger}%</span>
                </div>
                <div className="h-2 rounded-full bg-[#2B1730] overflow-hidden">
                  <div
                    className="h-full bg-[#E9BD55] transition-all duration-300"
                    style={{ width: `${alebrije.hunger}%` }}
                  />
                </div>
              </div>
              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span>{t('alebrije.thirst')}</span>
                  <span className="tabular-nums">{alebrije.thirst}%</span>
                </div>
                <div className="h-2 rounded-full bg-[#2B1730] overflow-hidden">
                  <div
                    className="h-full bg-[#8A3FB0] transition-all duration-300"
                    style={{ width: `${alebrije.thirst}%` }}
                  />
                </div>
              </div>
            </div>

            <p className="text-xs text-center text-[#FBF6EC]/70 tabular-nums">
              {t('alebrije.daysCared')}: {alebrije.daysCared} · Crece solo con cariño diario
            </p>

            <div className="grid grid-cols-2 gap-3 pt-1">
              <button
                type="button"
                onClick={handleFeed}
                disabled={state.petals < PETALS_ALEBRIJE_FEED}
                className="py-3 px-3 rounded-xl bg-[#E9BD55] text-[#2B1730] font-semibold text-xs hover:bg-[#F7DC91] disabled:opacity-45 flex items-center justify-center gap-1.5 min-h-[46px]"
              >
                <Utensils className="w-4 h-4" />
                <span>{t('alebrije.feed')} ({PETALS_ALEBRIJE_FEED})</span>
              </button>
              <button
                type="button"
                onClick={handleWater}
                disabled={state.petals < PETALS_ALEBRIJE_WATER}
                className="py-3 px-3 rounded-xl bg-[#7A2348] border border-[#E9BD55]/45 text-[#FBF6EC] font-semibold text-xs hover:bg-[#8A3FB0] disabled:opacity-45 flex items-center justify-center gap-1.5 min-h-[46px]"
              >
                <Droplets className="w-4 h-4 text-[#E9BD55]" />
                <span>{t('alebrije.water')} ({PETALS_ALEBRIJE_WATER})</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
