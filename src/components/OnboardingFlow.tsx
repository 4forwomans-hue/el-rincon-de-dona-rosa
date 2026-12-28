import React, { useState } from 'react';
import { ChevronRight } from 'lucide-react';
import { COUNTRIES, type CountryCode } from '../config/constants';
import { t } from '../config/i18n';
import { getAngelOfTheDay } from '../data/angels';
import { getCardById } from '../data/tarotDeck';
import { getZodiacFromBirthDate } from '../utils/astronomy';
import {
  createInitialAlebrije,
  detectCountryByTimezone,
  getDailyCardSeed,
  getLuckyNumber,
  getTodayKey,
} from '../utils/helpers';
import type { AlebrijeState, UserProfile } from '../types/app';
import { AlebrijeSVG } from './AlebrijeSVG';
import { DonaRosaAvatar } from './BrandLogo';
import { CandleWidget } from './CandleWidget';
import { GoldDivider, PapelPicadoStrip } from './Ornaments';
import { PWAInstallButton } from './PWAInstallModal';
import { TarotCardVisual } from './TarotCardVisual';
import { TreasureChestSVG } from './TreasureChestSVG';

interface OnboardingFlowProps {
  onComplete: (data: {
    profile: UserProfile;
    cardId: number;
    reversed: boolean;
    firstChestPetals: number;
    alebrije: AlebrijeState;
  }) => void;
  referredBy?: string;
}

export const OnboardingFlow: React.FC<OnboardingFlowProps> = ({ onComplete, referredBy }) => {
  const [step, setStep] = useState<number>(1);
  const [name, setName] = useState('');
  const [birthDate, setBirthDate] = useState('');
  const [country, setCountry] = useState<CountryCode>(() => detectCountryByTimezone());
  const [email, setEmail] = useState('');
  const [marketingConsent, setMarketingConsent] = useState(false);
  const [isAdultConfirmed, setIsAdultConfirmed] = useState(false);
  const [error, setError] = useState('');

  const [candleLit, setCandleLit] = useState(false);
  const [chestOpening, setChestOpening] = useState(false);
  const [chestOpened, setChestOpened] = useState(false);
  const [firstPetals] = useState(() => 15 + Math.floor(Math.random() * 11));
  const [alebrije, setAlebrije] = useState<AlebrijeState | null>(null);
  const [alebrijeName, setAlebrijeName] = useState('');
  const [alebrijeFed, setAlebrijeFed] = useState(false);
  const [eating, setEating] = useState(false);

  const today = getTodayKey();
  const seed = getDailyCardSeed(birthDate || '1990-01-01', today);
  const dailyCard = getCardById(seed.cardId);
  const angel = getAngelOfTheDay(today);
  const lucky = getLuckyNumber(birthDate || '1990-01-01', today);
  const zodiac = getZodiacFromBirthDate(birthDate || '1990-01-01');

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return setError('Escribe tu nombre, mija.');
    if (!birthDate) return setError('Indica tu fecha de nacimiento.');
    if (!email.trim() || !email.includes('@')) return setError('Escribe un correo válido.');
    if (!isAdultConfirmed) return setError('Confirma que eres mayor de 18 años para continuar.');
    setError('');
    setAlebrije(createInitialAlebrije(birthDate));
    setStep(3);
  };

  const handleLightCandle = () => {
    setCandleLit(true);
    setTimeout(() => setStep(4), 950);
  };

  const handleOpenChest = () => {
    if (chestOpening || chestOpened) return;
    setChestOpening(true);
    setTimeout(() => {
      setChestOpening(false);
      setChestOpened(true);
    }, 1050);
  };

  const handleFeedAlebrije = () => {
    if (!alebrije) return;
    setAlebrije({
      ...alebrije,
      name: alebrijeName.trim() || 'Solcito',
      hunger: 100,
      thirst: 100,
      daysCared: 1,
      lastCareDate: today,
    });
    setAlebrijeFed(true);
    setEating(true);
    setTimeout(() => setEating(false), 1200);
  };

  const handleFinish = () => {
    const profile: UserProfile = {
      name: name.trim(),
      email: email.trim().toLowerCase(),
      birthDate,
      country,
      marketingConsent,
      isAdultConfirmed: true,
      createdAt: new Date().toISOString(),
      referralCode: `ROSA-${Math.random().toString(36).slice(2, 7).toUpperCase()}`,
      referredBy,
    };
    const finalAlebrije = alebrije || createInitialAlebrije(birthDate);
    onComplete({
      profile,
      cardId: seed.cardId,
      reversed: seed.reversed,
      firstChestPetals: firstPetals,
      alebrije: {
        ...finalAlebrije,
        name: alebrijeName.trim() || finalAlebrije.name || 'Luz',
      },
    });
  };

  return (
    <div className="starry-canvas text-[#FBF6EC] flex flex-col items-center justify-center px-4 py-8">
      <div className="relative z-10 w-full max-w-md space-y-6 animate-fade-up">
        {/* Progress bar */}
        <div className="flex items-center gap-1.5 justify-center">
          {[1, 2, 3, 4, 5, 6, 7].map((i) => (
            <span
              key={i}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                i <= step ? 'w-7 bg-[#E9BD55]' : 'w-2 bg-white/20'
              }`}
            />
          ))}
        </div>

        {/* STEP 1: Welcome */}
        {step === 1 && (
          <div className="glass-card overflow-hidden text-center">
            <PapelPicadoStrip />
            <div className="p-7 space-y-5">
              <div className="flex justify-center">
                <DonaRosaAvatar size={120} />
              </div>
              <div className="space-y-2">
                <h1 className="font-serif text-[28px] font-semibold text-[#FBF6EC]">
                  {t('brand')}
                </h1>
                <p className="text-[13px] text-[#F7DC91] leading-relaxed">
                  {t('donaRosaTagline')}
                </p>
              </div>
              <GoldDivider />
              <div className="letter-card p-4">
                <p className="font-serif italic text-[17px] text-[#2B1730] leading-[1.5]">
                  “{t('onboarding.welcomeText')}”
                </p>
              </div>
              <button
                type="button"
                onClick={() => setStep(2)}
                className="btn-gold w-full flex items-center justify-center gap-2"
              >
                <span>{t('onboarding.startBtn')}</span>
                <ChevronRight strokeWidth={2} className="w-5 h-5" />
              </button>
            </div>
          </div>
        )}

        {/* STEP 2: Minimal form */}
        {step === 2 && (
          <form onSubmit={handleFormSubmit} className="glass-card overflow-hidden">
            <PapelPicadoStrip />
            <div className="p-6 space-y-4">
              <div className="flex items-center gap-3.5">
                <DonaRosaAvatar size={56} />
                <div>
                  <h2 className="font-serif text-[22px] font-semibold">{t('onboarding.formTitle')}</h2>
                  <p className="text-[13px] text-[#FBF6EC]/90 leading-snug">{t('onboarding.formSubtitle')}</p>
                </div>
              </div>

              <div className="space-y-3.5">
                <div>
                  <label className="block text-[13px] text-[#F7DC91] mb-1">{t('onboarding.nameLabel')}</label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={t('onboarding.namePlaceholder')}
                    className="w-full rounded-xl bg-[#1E0F24]/85 border border-[#E9BD55]/35 px-4 py-3 text-[15px] text-[#FBF6EC] placeholder:text-[#FBF6EC]/55 focus:outline-none focus:border-[#E9BD55]"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[13px] text-[#F7DC91] mb-1">{t('onboarding.birthDateLabel')}</label>
                    <input
                      type="date"
                      value={birthDate}
                      onChange={(e) => setBirthDate(e.target.value)}
                      className="w-full rounded-xl bg-[#1E0F24]/85 border border-[#E9BD55]/35 px-3 py-3 text-[15px] text-[#FBF6EC] focus:outline-none focus:border-[#E9BD55]"
                    />
                  </div>
                  <div>
                    <label className="block text-[13px] text-[#F7DC91] mb-1">{t('onboarding.countryLabel')}</label>
                    <select
                      value={country}
                      onChange={(e) => setCountry(e.target.value as CountryCode)}
                      className="w-full rounded-xl bg-[#1E0F24]/85 border border-[#E9BD55]/35 px-3 py-3 text-[15px] text-[#FBF6EC] focus:outline-none focus:border-[#E9BD55]"
                    >
                      {COUNTRIES.map((c) => (
                        <option key={c.code} value={c.code}>
                          {c.name}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-[13px] text-[#F7DC91] mb-1">{t('onboarding.emailLabel')}</label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="tu-correo@ejemplo.com"
                    className="w-full rounded-xl bg-[#1E0F24]/85 border border-[#E9BD55]/35 px-4 py-3 text-[15px] text-[#FBF6EC] placeholder:text-[#FBF6EC]/55 focus:outline-none focus:border-[#E9BD55]"
                  />
                  <p className="text-[13px] text-[#FBF6EC]/85 mt-1">{t('onboarding.emailHelper')}</p>
                </div>

                <label className="flex items-start gap-3 text-[14px] text-[#FBF6EC]/95 cursor-pointer pt-1">
                  <input
                    type="checkbox"
                    checked={marketingConsent}
                    onChange={(e) => setMarketingConsent(e.target.checked)}
                    className="mt-0.5 accent-[#E9BD55] w-4 h-4 rounded"
                  />
                  <span>{t('onboarding.consentMessages')}</span>
                </label>

                <label className="flex items-start gap-3 text-[14px] text-[#FBF6EC]/95 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={isAdultConfirmed}
                    onChange={(e) => setIsAdultConfirmed(e.target.checked)}
                    className="mt-0.5 accent-[#E9BD55] w-4 h-4 rounded"
                  />
                  <span>{t('onboarding.ageConfirm')}</span>
                </label>
              </div>

              {error && <p className="text-[14px] text-[#F7DC91] bg-[#7A2348]/80 px-3 py-2 rounded-lg">{error}</p>}

              <button type="submit" className="btn-gold w-full">
                {t('common.continue')}
              </button>
            </div>
          </form>
        )}

        {/* STEP 3: First Candle */}
        {step === 3 && (
          <div className="glass-card p-7 text-center space-y-5">
            <h2 className="font-serif text-[25px] font-semibold">{t('onboarding.candleTitle')}</h2>
            <p className="text-[15px] text-[#FBF6EC]/90">{t('onboarding.candleSubtitle')}</p>
            <div className="py-4 flex justify-center">
              <CandleWidget lit={candleLit} streakDays={1} size="lg" onClick={handleLightCandle} />
            </div>
            <button
              type="button"
              onClick={handleLightCandle}
              disabled={candleLit}
              className="btn-gold w-full"
            >
              {candleLit ? '¡Tu vela ya brilla, mija!' : t('onboarding.candleBtn')}
            </button>
          </div>
        )}

        {/* STEP 4: Daily Card + Angel + Lucky Number */}
        {step === 4 && (
          <div className="glass-card p-6 text-center space-y-5">
            <h2 className="font-serif text-[25px] font-semibold">{t('onboarding.dailyTitle')}</h2>
            <div className="flex justify-center">
              <TarotCardVisual card={dailyCard} reversed={seed.reversed} revealed={true} size="md" />
            </div>
            <div className="letter-card p-4 text-left space-y-3">
              <p className="text-[15px] text-[#2B1730] leading-[1.5]">
                {seed.reversed ? dailyCard.reversed : dailyCard.upright}
              </p>
              <div className="grid grid-cols-2 gap-3 pt-2 border-t border-[#7A2348]/20">
                <div>
                  <p className="text-[13px] text-[#7A2348]">Ángel del Día</p>
                  <p className="font-serif font-semibold text-[16px] text-[#2B1730]">{angel.name}</p>
                </div>
                <div className="text-right">
                  <p className="text-[13px] text-[#7A2348]">Número</p>
                  <p className="font-serif font-semibold text-[22px] text-[#2B1730] tabular-nums">{lucky} · {zodiac.name}</p>
                </div>
              </div>
            </div>
            <button type="button" onClick={() => setStep(5)} className="btn-gold w-full">
              {t('common.continue')}
            </button>
          </div>
        )}

        {/* STEP 5: First Free Illustrated Treasure Chest */}
        {step === 5 && (
          <div className="glass-card p-7 text-center space-y-5">
            <h2 className="font-serif text-[25px] font-semibold">{t('onboarding.chestTitle')}</h2>
            <p className="text-[15px] text-[#FBF6EC]/90">{t('onboarding.chestSubtitle')}</p>
            <div className="py-4 flex flex-col items-center gap-3">
              <TreasureChestSVG
                opened={chestOpened}
                opening={chestOpening}
                rewardType="petals_big"
                size={132}
              />
              {chestOpened && (
                <p className="font-serif text-[22px] text-[#F7DC91] animate-fade-up">
                  ¡Ganaste +{firstPetals} pétalas!
                </p>
              )}
            </div>
            {!chestOpened ? (
              <button
                type="button"
                disabled={chestOpening}
                onClick={handleOpenChest}
                className="btn-gold w-full"
              >
                {chestOpening ? 'Abriendo tu cofre…' : t('onboarding.chestBtn')}
              </button>
            ) : (
              <button type="button" onClick={() => setStep(6)} className="btn-gold w-full">
                Conocer a mi alebrije
              </button>
            )}
          </div>
        )}

        {/* STEP 6: Chibi Alebrije Birth */}
        {step === 6 && alebrije && (
          <div className="glass-card p-7 text-center space-y-4">
            <h2 className="font-serif text-[24px] font-semibold">
              “{t('onboarding.alebrijeIntro')}”
            </h2>
            <p className="text-[14px] text-[#F7DC91]">
              {alebrije.animal.charAt(0).toUpperCase() + alebrije.animal.slice(1)} · Elemento {alebrije.element} ·{' '}
              {alebrije.polarity === 'Sol' ? t('alebrije.delSol') : t('alebrije.deLaLuna')}
            </p>
            <div className="py-2 flex justify-center">
              <AlebrijeSVG alebrije={{ ...alebrije, name: alebrijeName }} size={168} eating={eating} />
            </div>

            {!alebrijeFed ? (
              <div className="space-y-3">
                <input
                  type="text"
                  value={alebrijeName}
                  onChange={(e) => setAlebrijeName(e.target.value)}
                  placeholder={t('onboarding.alebrijeNamePlaceholder')}
                  maxLength={20}
                  className="w-full rounded-xl bg-[#1E0F24]/85 border border-[#E9BD55]/35 px-4 py-3 text-[15px] text-center text-[#FBF6EC] placeholder:text-[#FBF6EC]/55 focus:outline-none focus:border-[#E9BD55]"
                />
                <button type="button" onClick={handleFeedAlebrije} className="btn-gold w-full">
                  {t('onboarding.alebrijeFeedBtn')}
                </button>
              </div>
            ) : (
              <div className="space-y-3 animate-fade-up">
                <p className="text-[15px] text-[#FBF6EC]/95">
                  ¡{alebrijeName.trim() || 'Solcito'} está feliz de caminar contigo!
                </p>
                <button type="button" onClick={() => setStep(7)} className="btn-gold w-full">
                  {t('common.continue')}
                </button>
              </div>
            )}
          </div>
        )}

        {/* STEP 7: Farewell + PWA install */}
        {step === 7 && (
          <div className="glass-card p-7 text-center space-y-5">
            <div className="flex justify-center">
              <DonaRosaAvatar size={92} />
            </div>
            <h2 className="font-serif italic text-[24px] font-semibold text-[#FBF6EC]">
              “{t('onboarding.farewell')}”
            </h2>
            <p className="text-[14px] text-[#FBF6EC]/90">
              Instala el rincón en tu pantalla de inicio para recibir tu carta del día en un toque.
            </p>
            <div className="space-y-3">
              <PWAInstallButton />
              <button type="button" onClick={handleFinish} className="btn-gold w-full">
                {t('onboarding.enterHomeBtn')}
              </button>
            </div>
          </div>
        )}

        <p className="text-[13px] text-center text-[#FBF6EC]/85 leading-[1.45] px-2">
          {t('legalFooterNotice')}
        </p>
      </div>
    </div>
  );
};
