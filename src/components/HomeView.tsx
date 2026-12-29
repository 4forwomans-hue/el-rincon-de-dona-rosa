import React, { useState } from 'react';
import {
  Flame,
  Flower2,
  KeyRound,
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
import type { AppState, ChestState } from '../types/app';
import { AlebrijeSVG } from './AlebrijeSVG';
import { DonaRosaAvatar } from './BrandLogo';
import { CandleWidget } from './CandleWidget';
import {
  AnimatedNumber,
  EightPointStar,
  GoldDivider,
  PapelPicadoStrip,
  ShufflingReadingSkeleton,
} from './Ornaments';
import { ShareStoryModal } from './ShareStoryModal';
import { TarotCardVisual } from './TarotCardVisual';
import { TreasureChestSVG } from './TreasureChestSVG';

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
  const [eating, setEating] = useState(false);
  const [copied, setCopied] = useState(false);

  const [openingIdx, setOpeningIdx] = useState<number | null>(null);
  const [petalBurstKey, setPetalBurstKey] = useState(0);
  const [specialChestModal, setSpecialChestModal] = useState<ChestState | null>(null);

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
    const chest = state.chests[index];
    if (!chest || state.keys <= 0 || chest.opened || openingIdx !== null) return;
    setOpeningIdx(index);

    // 1.2s opening sequence: shake twice -> key turns -> lid opens -> light beam
    setTimeout(() => {
      onOpenChest(index);
      setOpeningIdx(null);

      const isPetals = chest.rewardType === 'petals_small' || chest.rewardType === 'petals_big';
      const isSpecial =
        chest.rewardType === 'spread_3' ||
        chest.rewardType === 'day_candado' ||
        chest.rewardType === 'chat_3' ||
        chest.rewardType === 'double_petals' ||
        chest.rewardType === 'ornament';

      if (isPetals) {
        setPetalBurstKey((k) => k + 1);
      }
      if (isSpecial) {
        setSpecialChestModal(chest);
        if (typeof navigator !== 'undefined' && 'vibrate' in navigator) {
          try {
            navigator.vibrate([40, 60, 80]);
          } catch {
            // ignore vibration errors
          }
        }
      }
    }, 1150);
  };

  const handleFeed = () => {
    if (state.petals < PETALS_ALEBRIJE_FEED) return;
    onFeedAlebrije();
    setEating(true);
    setTimeout(() => setEating(false), 1200);
  };

  const handleWater = () => {
    if (state.petals < PETALS_ALEBRIJE_WATER) return;
    onWaterAlebrije();
    setJumping(true);
    setTimeout(() => setJumping(false), 700);
  };

  const handleCopyInvite = () => {
    navigator.clipboard?.writeText(inviteUrl).catch(() => {});
    setCopied(true);
    onInviteCopy();
    setTimeout(() => setCopied(false), 2400);
  };

  const showNotifCard = state.visitCount >= 2 && !state.notificationsAsked && 'Notification' in window;

  return (
    <div className="space-y-8 pb-8 relative">
      {/* Top Spiritual Altar Strip */}
      <section className="glass-card overflow-hidden">
        <PapelPicadoStrip />
        <div className="p-5 sm:p-6 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="flex items-center gap-3.5">
              <DonaRosaAvatar size={60} />
              <div>
                <h1 className="font-serif text-[24px] sm:text-[26px] font-semibold leading-tight text-[#FBF6EC]">
                  Hola, {profile?.name || 'mija'}
                </h1>
                <p className="text-[14px] text-[#FBF6EC]/90">
                  {zodiac.symbol} {zodiac.name} · {moon.name}
                </p>
              </div>
            </div>

            <div className="flex items-center flex-wrap gap-5 text-[15px]">
              <div className="flex items-center gap-1.5">
                <Flame strokeWidth={1.6} className={`w-5 h-5 ${candleLitToday ? 'text-[#E9BD55]' : 'text-[#FBF6EC]/85'}`} />
                <AnimatedNumber value={state.candleStreak} className="font-semibold text-[#FBF6EC]" />
                <span className="text-[13px] text-[#FBF6EC]/90">{state.candleStreak === 1 ? 'día' : 'días'}</span>
              </div>
              <button
                type="button"
                onClick={onGoToShop}
                className="flex items-center gap-1.5 hover:text-[#F7DC91] transition-colors min-h-[44px]"
              >
                <Flower2 strokeWidth={1.6} className="w-5 h-5 text-[#E9BD55]" />
                <AnimatedNumber value={state.petals} className="font-semibold text-[#FBF6EC]" />
                <span className="text-[13px] text-[#FBF6EC]/90">pétalas</span>
              </button>
              <div className="flex items-center gap-1.5">
                <KeyRound strokeWidth={1.6} className="w-5 h-5 text-[#E9BD55]" />
                <AnimatedNumber value={state.keys} className="font-semibold text-[#FBF6EC]" />
                <span className="text-[13px] text-[#FBF6EC]/90">llaves</span>
              </div>
            </div>
          </div>

          <GoldDivider />

          {/* Candle beside ~160px Alebrije on glowing pedestal */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 items-center">
            <div className="flex flex-col items-center justify-center text-center gap-3">
              <CandleWidget
                lit={candleLitToday || state.candleDimmed}
                dimmed={state.candleDimmed && !candleLitToday}
                streakDays={state.candleStreak}
                size="md"
                showBadge
                onClick={!candleLitToday ? onLightCandle : undefined}
              />
              {candleLitToday ? (
                <p className="text-[14px] text-[#F7DC91]">
                  Tu vela brilla · {state.candleStreak} {state.candleStreak === 1 ? 'día seguido' : t('home.streakDays')}
                </p>
              ) : (
                <button
                  type="button"
                  onClick={onLightCandle}
                  className="btn-gold px-5"
                >
                  Encender vela (+3 llaves)
                </button>
              )}
              {state.candleDimmed && (
                <p className="text-[13px] text-[#F7DC91]">
                  Usaste tu perdón semanal para cuidar tu racha.
                </p>
              )}
            </div>

            {alebrije && (
              <div className="flex flex-col items-center justify-center gap-2">
                <button
                  type="button"
                  onClick={() => setShowAlebrijeModal(true)}
                  className="relative flex flex-col items-center justify-center group cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E9BD55] rounded-3xl p-2"
                >
                  {/* Soft glowing pedestal beneath Alebrije */}
                  <div
                    className="pointer-events-none absolute bottom-1 w-40 h-8 rounded-full blur-sm"
                    style={{
                      background: 'radial-gradient(ellipse at center, rgba(233,189,85,0.45) 0%, rgba(138,63,176,0.22) 55%, transparent 80%)',
                    }}
                    aria-hidden="true"
                  />
                  <AlebrijeSVG alebrije={alebrije} size={160} jumping={jumping} eating={eating} />
                </button>
                <p className="font-serif text-[18px] font-semibold text-[#FBF6EC] truncate max-w-[200px]">
                  {alebrije.name || 'Tu alebrije'}
                </p>
                <p className="text-[13px] text-[#FBF6EC]/90">
                  {isAlebrijeSad ? t('alebrije.sadMessage') : `${getAlebrijeStage(alebrije.daysCared)} · Toca para cuidar`}
                </p>
                {/* Mini bowl & drop gauges */}
                <button
                  type="button"
                  onClick={() => setShowAlebrijeModal(true)}
                  className="w-full max-w-[210px] grid grid-cols-2 gap-3 pt-1 cursor-pointer"
                >
                  <div className="space-y-1">
                    <div className="flex items-center justify-between text-[13px] text-[#FBF6EC]/90">
                      <Utensils strokeWidth={1.6} className="w-3.5 h-3.5 text-[#E9BD55]" />
                      <span className="tabular-nums">{alebrije.hunger}%</span>
                    </div>
                    <div className="h-2 rounded-full bg-white/12 overflow-hidden">
                      <div className="h-full bg-[#E9BD55] transition-all duration-300" style={{ width: `${alebrije.hunger}%` }} />
                    </div>
                  </div>
                  <div className="space-y-1">
                    <div className="flex items-center justify-between text-[13px] text-[#FBF6EC]/90">
                      <Droplets strokeWidth={1.6} className="w-3.5 h-3.5 text-[#7DD3FC]" />
                      <span className="tabular-nums">{alebrije.thirst}%</span>
                    </div>
                    <div className="h-2 rounded-full bg-white/12 overflow-hidden">
                      <div className="h-full bg-[#38BDF8] transition-all duration-300" style={{ width: `${alebrije.thirst}%` }} />
                    </div>
                  </div>
                </button>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Notification prompt after 2nd visit */}
      {showNotifCard && (
        <section className="glass-card p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <Bell strokeWidth={1.6} className="w-5 h-5 text-[#E9BD55] shrink-0 mt-0.5" />
            <p className="text-[15px] text-[#FBF6EC]/95">
              “¿Te aviso cuando tu vela y tus cofres te esperen?”
            </p>
          </div>
          <button
            type="button"
            onClick={onRequestNotifications}
            className="btn-gold px-5 shrink-0"
          >
            Activar avisos
          </button>
        </section>
      )}

      {/* Card of the Day + Angel / Lucky Number / Horoscope */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <section className="lg:col-span-7 glass-card p-6 sm:p-7 flex flex-col items-center text-center gap-5">
          <div className="w-full flex items-center justify-between gap-3">
            <div className="text-left">
              <p className="text-[13px] text-[#F7DC91] flex items-center gap-1.5">
                <EightPointStar size={11} className="text-[#E9BD55]" />
                {t('home.cardOfTheDay')}
              </p>
              <h2 className="font-serif text-[24px] sm:text-[26px] font-semibold text-[#FBF6EC] mt-0.5">
                {state.dailyCardRevealed ? (card.roman ? `${card.roman} · ${card.name}` : card.name) : 'Tu mensaje te espera'}
              </h2>
            </div>
            {state.dailyCardRevealed && (
              <button
                type="button"
                onClick={() => setShowShare(true)}
                className="btn-outline-gold px-4 !min-h-[44px] !text-[14px] inline-flex items-center gap-1.5 shrink-0"
              >
                <Share2 strokeWidth={1.6} className="w-4 h-4 text-[#E9BD55]" />
                <span>{t('common.share')}</span>
              </button>
            )}
          </div>

          <div className="py-2">
            <TarotCardVisual
              card={card}
              reversed={state.dailyCardReversed}
              revealed={state.dailyCardRevealed}
              size="lg"
              onClick={onRevealDailyCard}
            />
          </div>

          {!state.dailyCardRevealed ? (
            <button
              type="button"
              onClick={onRevealDailyCard}
              className="btn-gold w-full max-w-xs"
            >
              Revelar mi Carta del Día
            </button>
          ) : (
            <div className="w-full space-y-4 animate-fade-up">
              {/* Cream handwritten letter card for high-contrast comfortable reading */}
              <div className="letter-card p-5 text-left">
                {loadingDaily ? (
                  <ShufflingReadingSkeleton />
                ) : (
                  <p className="text-[16px] leading-[1.6] text-[#2B1730] whitespace-pre-line">
                    {state.dailyCardMessage || (state.dailyCardReversed ? card.reversed : card.upright)}
                  </p>
                )}
              </div>

              <button
                type="button"
                onClick={() => setShowShare(true)}
                className="btn-gold w-full max-w-sm inline-flex items-center justify-center gap-2"
              >
                <Share2 strokeWidth={1.8} className="w-4 h-4" />
                <span>
                  {state.dailySharedDate === today
                    ? 'Volver a compartir'
                    : t('home.shareRewardBtn')}
                </span>
              </button>
            </div>
          )}
        </section>

        {/* Right Column: Angel + Lucky Number + Horoscope */}
        <div className="lg:col-span-5 space-y-6">
          <section className="glass-card p-6 space-y-4">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-[13px] text-[#F7DC91]">{t('home.angelOfTheDay')}</p>
                <h3 className="font-serif text-[24px] font-semibold text-[#FBF6EC]">{angel.name}</h3>
                <p className="text-[14px] text-[#FBF6EC]/90">{angel.quality}</p>
              </div>
              <div className="text-right shrink-0">
                <p className="text-[13px] text-[#F7DC91]">{t('home.luckyNumber')}</p>
                <p className="font-serif text-[32px] font-semibold leading-tight tabular-nums text-[#E9BD55]">
                  {luckyNumber}
                </p>
              </div>
            </div>
            <div className="letter-card p-4">
              <p className="font-serif italic text-[15px] text-[#2B1730] leading-[1.55]">
                “{angel.prayer}”
              </p>
            </div>
          </section>

          <section className="glass-card p-6 space-y-3">
            <p className="text-[13px] text-[#F7DC91] flex items-center gap-1.5">
              <EightPointStar size={11} className="text-[#E9BD55]" />
              {t('home.horoscopeTitle')} · {zodiac.name}
            </p>
            <div className="letter-card p-4 space-y-2">
              <p className="text-[15px] text-[#2B1730] leading-[1.55]">
                {state.dailyHoroscope ||
                  `Hoy la energía de ${zodiac.name} te invita a caminar sin prisa y escuchar tus corazonadas. Tu color de apoyo es ${zodiac.luckyColor.toLowerCase()} y tu número guía es el ${luckyNumber}.`}
              </p>
              <p className="text-[13px] font-medium text-[#7A2348]">
                Color del día: {zodiac.luckyColor} · Número: {luckyNumber}
              </p>
            </div>
          </section>
        </div>
      </div>

      {/* 3 Illustrated Treasure Chests */}
      <section className="glass-card overflow-hidden relative">
        <PapelPicadoStrip />
        <div className="p-6 space-y-5 relative">
          {/* Flying rose petals animation when opening petal reward */}
          {petalBurstKey > 0 && (
            <div key={petalBurstKey} className="pointer-events-none absolute inset-x-0 top-1/2 flex justify-center z-30" aria-hidden="true">
              {[-60, -25, 10, 45, 80, -90].map((tx, i) => (
                <Flower2
                  key={i}
                  className="w-6 h-6 text-[#F472B6] absolute animate-flying-petal"
                  style={{ '--tx': `${tx}px`, '--ty': `${-260 - i * 25}px`, animationDelay: `${i * 0.06}s` } as React.CSSProperties}
                />
              ))}
            </div>
          )}

          <div className="flex flex-wrap items-end justify-between gap-2">
            <div>
              <h2 className="font-serif text-[24px] font-semibold text-[#FBF6EC]">{t('home.chestsTitle')}</h2>
              <p className="text-[15px] text-[#FBF6EC]/90">{t('home.chestsSubtitle')}</p>
            </div>
            <p className="text-[14px] font-medium text-[#F7DC91] tabular-nums">
              Llaves disponibles: <AnimatedNumber value={state.keys} />
            </p>
          </div>

          <div className="grid grid-cols-3 gap-3 sm:gap-5">
            {state.chests.map((chest) => {
              const disabled = chest.opened || state.keys <= 0 || openingIdx !== null;
              const isOpenable = !chest.opened && state.keys > 0;
              return (
                <button
                  key={chest.index}
                  type="button"
                  disabled={disabled}
                  onClick={() => handleOpenChestClick(chest.index)}
                  className={`rounded-[20px] border p-3 sm:p-5 flex flex-col items-center justify-center gap-2 text-center min-h-[156px] transition-all ${
                    chest.opened
                      ? 'bg-white/[0.04] border-[#E9BD55]/25'
                      : isOpenable
                        ? 'bg-gradient-to-b from-[#7A2348]/45 to-[#24102A]/80 border-[#E9BD55]/65 hover:border-[#F7DC91] animate-chest-pulse cursor-pointer active:scale-[0.97]'
                        : 'bg-white/[0.03] border-white/15 cursor-not-allowed'
                  }`}
                >
                  <TreasureChestSVG
                    opened={chest.opened}
                    opening={openingIdx === chest.index}
                    locked={!chest.opened && state.keys <= 0}
                    rewardType={chest.rewardType}
                    size={84}
                  />
                  {chest.opened ? (
                    <span className="text-[13px] font-medium leading-snug text-[#F7DC91]">
                      {chest.rewardLabel || t('home.chestEmpty')}
                    </span>
                  ) : (
                    <span className="text-[14px] font-semibold text-[#FBF6EC]">
                      {state.keys > 0 ? (openingIdx === chest.index ? 'Abriendo…' : 'Abrir') : 'Sin llave'}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
          {state.doublePetalsNextDay && (
            <p className="text-[14px] text-[#F7DC91]">
              Tienes activo el bono de pétalas dobles para mañana.
            </p>
          )}
        </div>
      </section>

      {/* Sky Alerts & Invite a Friend */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <section className="glass-card p-6 space-y-4">
          <div className="flex items-center gap-2">
            <Moon strokeWidth={1.6} className="w-5 h-5 text-[#E9BD55]" />
            <h2 className="font-serif text-[22px] font-semibold text-[#FBF6EC]">{t('home.skyAlertsTitle')}</h2>
          </div>
          <div className="space-y-4">
            {skyAlerts.map((alert) => (
              <div key={alert.id} className="pt-3 border-t border-[#E9BD55]/20 first:border-t-0 first:pt-0 space-y-1.5">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <p className="font-serif font-semibold text-[17px] text-[#FBF6EC]">{alert.title}</p>
                  <span className="text-[13px] text-[#F7DC91]">{alert.dateLabel}</span>
                </div>
                <p className="text-[15px] text-[#FBF6EC]/90 leading-[1.5]">{alert.description}</p>
                <p className="text-[14px] text-[#F7DC91] leading-[1.5]">
                  <strong>Ritual breve:</strong> {alert.ritual}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="glass-card p-6 flex flex-col justify-between gap-5">
          <div className="space-y-2.5">
            <h2 className="font-serif text-[22px] font-semibold text-[#FBF6EC]">{t('home.inviteTitle')}</h2>
            <p className="text-[15px] text-[#FBF6EC]/90 leading-[1.5]">{t('home.inviteDesc')}</p>
            <p className="text-[14px] text-[#F7DC91] tabular-nums">
              Amigas invitadas: {state.invitedFriendsCount} · +{PETALS_INVITE_FRIEND} pétalas por registro
            </p>
          </div>
          <button
            type="button"
            onClick={handleCopyInvite}
            className="btn-outline-gold w-full inline-flex items-center justify-center gap-2"
          >
            {copied ? <Check strokeWidth={1.8} className="w-4 h-4 text-[#E9BD55]" /> : <Copy strokeWidth={1.6} className="w-4 h-4 text-[#E9BD55]" />}
            <span>{copied ? t('home.inviteCopied') : t('home.inviteCopy')}</span>
          </button>
        </section>
      </div>

      {/* Special Chest Reward Modal with Confetti */}
      {specialChestModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4">
          <div className="relative w-full max-w-sm rounded-[24px] bg-gradient-to-br from-[#4A1C46] to-[#24102A] border-2 border-[#E9BD55] p-7 text-center space-y-5 shadow-[0_0_50px_rgba(233,189,85,0.35)] animate-special-land overflow-hidden">
            {/* Confetti papel picado */}
            <div className="pointer-events-none absolute inset-x-0 top-0 flex justify-around" aria-hidden="true">
              {['#E11D74', '#E9BD55', '#19A7B2', '#F7DC91', '#8A3FB0', '#F59E0B'].map((color, i) => (
                <span
                  key={i}
                  style={{
                    backgroundColor: color,
                    '--cx': `${(i - 2.5) * 32}px`,
                    '--cy': `${180 + (i % 3) * 35}px`,
                  } as React.CSSProperties}
                  className="w-3 h-3 rounded-sm animate-confetti"
                />
              ))}
            </div>
            <EightPointStar size={28} className="text-[#F7DC91] mx-auto" />
            <h3 className="font-serif text-[26px] font-semibold text-[#F7DC91]">
              ¡Premio especial!
            </h3>
            <p className="text-[17px] text-[#FBF6EC] font-medium leading-relaxed">
              {specialChestModal.rewardLabel}
            </p>
            <button
              type="button"
              onClick={() => setSpecialChestModal(null)}
              className="btn-gold w-full"
            >
              Recibir con gratitud
            </button>
          </div>
        </div>
      )}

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
          <div className="w-full max-w-sm glass-card !bg-[#2E1635]/95 p-6 text-[#FBF6EC] space-y-5 shadow-2xl animate-fade-up">
            <div className="flex items-start justify-between">
              <div>
                <h3 className="font-serif text-[24px] font-semibold">{alebrije.name || 'Tu alebrije'}</h3>
                <p className="text-[13px] text-[#F7DC91]">
                  {getAlebrijeStage(alebrije.daysCared)} · Elemento {alebrije.element} ·{' '}
                  {alebrije.polarity === 'Sol' ? t('alebrije.delSol') : t('alebrije.deLaLuna')}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowAlebrijeModal(false)}
                className="p-2 rounded-full hover:bg-white/10 min-w-[44px] min-h-[44px] flex items-center justify-center"
                aria-label="Cerrar"
              >
                <X strokeWidth={1.6} className="w-5 h-5" />
              </button>
            </div>

            <div className="flex justify-center py-2">
              <AlebrijeSVG alebrije={alebrije} size={172} jumping={jumping} eating={eating} />
            </div>

            {isAlebrijeSad && (
              <p className="text-[14px] text-center text-[#F7DC91] bg-[#7A2348]/70 rounded-xl px-3 py-2.5">
                “{t('alebrije.sadMessage')}. Al cuidarlo vuelve a brillar enseguida.”
              </p>
            )}

            <div className="space-y-3">
              <div>
                <div className="flex justify-between items-center text-[14px] mb-1.5">
                  <span className="inline-flex items-center gap-1.5"><Utensils strokeWidth={1.6} className="w-4 h-4 text-[#E9BD55]" /> {t('alebrije.hunger')}</span>
                  <span className="tabular-nums font-medium">{alebrije.hunger}%</span>
                </div>
                <div className="h-2.5 rounded-full bg-white/12 overflow-hidden">
                  <div className="h-full bg-[#E9BD55] transition-all duration-300" style={{ width: `${alebrije.hunger}%` }} />
                </div>
              </div>
              <div>
                <div className="flex justify-between items-center text-[14px] mb-1.5">
                  <span className="inline-flex items-center gap-1.5"><Droplets strokeWidth={1.6} className="w-4 h-4 text-[#7DD3FC]" /> {t('alebrije.thirst')}</span>
                  <span className="tabular-nums font-medium">{alebrije.thirst}%</span>
                </div>
                <div className="h-2.5 rounded-full bg-white/12 overflow-hidden">
                  <div className="h-full bg-[#38BDF8] transition-all duration-300" style={{ width: `${alebrije.thirst}%` }} />
                </div>
              </div>
            </div>

            <p className="text-[13px] text-center text-[#FBF6EC]/85 tabular-nums">
              {t('alebrije.daysCared')}: {alebrije.daysCared} · Crece solo con cariño diario
            </p>

            <div className="grid grid-cols-2 gap-3 pt-1">
              <button
                type="button"
                onClick={handleFeed}
                disabled={state.petals < PETALS_ALEBRIJE_FEED}
                className="btn-gold !text-[15px] flex items-center justify-center gap-1.5 px-2"
              >
                <Utensils strokeWidth={1.8} className="w-4 h-4" />
                <span>{t('alebrije.feed')} ({PETALS_ALEBRIJE_FEED})</span>
              </button>
              <button
                type="button"
                onClick={handleWater}
                disabled={state.petals < PETALS_ALEBRIJE_WATER}
                className="btn-outline-gold !text-[15px] flex items-center justify-center gap-1.5 px-2"
              >
                <Droplets strokeWidth={1.8} className="w-4 h-4 text-[#7DD3FC]" />
                <span>{t('alebrije.water')} ({PETALS_ALEBRIJE_WATER})</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
