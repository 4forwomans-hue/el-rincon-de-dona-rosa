import React, { useState } from 'react';
import { Sparkles, Gift, ChevronRight } from 'lucide-react';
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
import { PWAInstallButton } from './PWAInstallModal';
import { TarotCardVisual } from './TarotCardVisual';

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
  const [chestOpened, setChestOpened] = useState(false);
  const [firstPetals] = useState(() => 15 + Math.floor(Math.random() * 11)); // 15-25 pétalas
  const [alebrije, setAlebrije] = useState<AlebrijeState | null>(null);
  const [alebrijeName, setAlebrijeName] = useState('');
  const [alebrijeFed, setAlebrijeFed] = useState(false);
  const [jumping, setJumping] = useState(false);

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
    setChestOpened(true);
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
    setJumping(true);
    setTimeout(() => setJumping(false), 700);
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
    <div className="min-h-screen bg-[#2B1730] text-[#FBF6EC] flex flex-col items-center justify-center px-4 py-8">
      <div className="w-full max-w-md space-y-6 animate-fade-up">
        {/* Progress bar */}
        <div className="flex items-center gap-1.5 justify-center">
          {[1, 2, 3, 4, 5, 6, 7].map((i) => (
            <span
              key={i}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                i <= step ? 'w-7 bg-[#E9BD55]' : 'w-2 bg-white/15'
              }`}
            />
          ))}
        </div>

        {/* STEP 1: Welcome */}
        {step === 1 && (
          <div className="rounded-3xl bg-[#371E3E] border border-[#E9BD55]/30 p-7 text-center space-y-5 shadow-2xl">
            <div className="flex justify-center">
              <DonaRosaAvatar size={112} />
            </div>
            <div className="space-y-2">
              <h1 className="font-serif text-3xl font-semibold text-[#FBF6EC]">
                {t('brand')}
              </h1>
              <p className="text-xs text-[#E9BD55]/90 leading-relaxed">
                {t('donaRosaTagline')}
              </p>
            </div>
            <p className="font-serif italic text-lg text-[#FBF6EC]/95 leading-relaxed">
              “{t('onboarding.welcomeText')}”
            </p>
            <button
              type="button"
              onClick={() => setStep(2)}
              className="w-full py-3.5 rounded-xl bg-[#E9BD55] text-[#2B1730] font-semibold text-base hover:bg-[#F7DC91] transition-colors flex items-center justify-center gap-2 min-h-[50px]"
            >
              <span>{t('onboarding.startBtn')}</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* STEP 2: Minimal profile form */}
        {step === 2 && (
          <form
            onSubmit={handleFormSubmit}
            className="rounded-3xl bg-[#371E3E] border border-[#E9BD55]/30 p-6 space-y-4 shadow-2xl"
          >
            <div className="flex items-center gap-3">
              <DonaRosaAvatar size={52} />
              <div>
                <h2 className="font-serif text-xl font-semibold">{t('onboarding.formTitle')}</h2>
                <p className="text-xs text-[#FBF6EC]/70 leading-snug">{t('onboarding.formSubtitle')}</p>
              </div>
            </div>

            <div className="space-y-3">
              <div>
                <label className="block text-xs text-[#E9BD55] mb-1">{t('onboarding.nameLabel')}</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={t('onboarding.namePlaceholder')}
                  className="w-full rounded-xl bg-[#2B1730] border border-[#E9BD55]/30 px-4 py-3 text-sm text-[#FBF6EC] placeholder:text-[#FBF6EC]/35 focus:outline-none focus:border-[#E9BD55]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs text-[#E9BD55] mb-1">{t('onboarding.birthDateLabel')}</label>
                  <input
                    type="date"
                    value={birthDate}
                    onChange={(e) => setBirthDate(e.target.value)}
                    className="w-full rounded-xl bg-[#2B1730] border border-[#E9BD55]/30 px-3 py-3 text-sm text-[#FBF6EC] focus:outline-none focus:border-[#E9BD55]"
                  />
                </div>
                <div>
                  <label className="block text-xs text-[#E9BD55] mb-1">{t('onboarding.countryLabel')}</label>
                  <select
                    value={country}
                    onChange={(e) => setCountry(e.target.value as CountryCode)}
                    className="w-full rounded-xl bg-[#2B1730] border border-[#E9BD55]/30 px-3 py-3 text-sm text-[#FBF6EC] focus:outline-none focus:border-[#E9BD55]"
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
                <label className="block text-xs text-[#E9BD55] mb-1">{t('onboarding.emailLabel')}</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="tu-correo@ejemplo.com"
                  className="w-full rounded-xl bg-[#2B1730] border border-[#E9BD55]/30 px-4 py-3 text-sm text-[#FBF6EC] placeholder:text-[#FBF6EC]/35 focus:outline-none focus:border-[#E9BD55]"
                />
                <p className="text-[11px] text-[#FBF6EC]/60 mt-1">{t('onboarding.emailHelper')}</p>
              </div>

              <label className="flex items-start gap-3 text-xs text-[#FBF6EC]/90 cursor-pointer pt-1">
                <input
                  type="checkbox"
                  checked={marketingConsent}
                  onChange={(e) => setMarketingConsent(e.target.checked)}
                  className="mt-0.5 accent-[#E9BD55] w-4 h-4 rounded"
                />
                <span>{t('onboarding.consentMessages')}</span>
              </label>

              <label className="flex items-start gap-3 text-xs text-[#FBF6EC]/90 cursor-pointer">
                <input
                  type="checkbox"
                  checked={isAdultConfirmed}
                  onChange={(e) => setIsAdultConfirmed(e.target.checked)}
                  className="mt-0.5 accent-[#E9BD55] w-4 h-4 rounded"
                />
                <span>{t('onboarding.ageConfirm')}</span>
              </label>
            </div>

            {error && <p className="text-xs text-[#F7DC91] bg-[#7A2348]/70 px-3 py-2 rounded-lg">{error}</p>}

            <button
              type="submit"
              className="w-full py-3.5 rounded-xl bg-[#E9BD55] text-[#2B1730] font-semibold text-sm hover:bg-[#F7DC91] transition-colors min-h-[48px]"
            >
              {t('common.continue')}
            </button>
          </form>
        )}

        {/* STEP 3: Light First Candle */}
        {step === 3 && (
          <div className="rounded-3xl bg-[#371E3E] border border-[#E9BD55]/30 p-7 text-center space-y-5 shadow-2xl">
            <h2 className="font-serif text-2xl font-semibold">{t('onboarding.candleTitle')}</h2>
            <p className="text-sm text-[#FBF6EC]/80">{t('onboarding.candleSubtitle')}</p>
            <div className="py-4 flex justify-center">
              <CandleWidget lit={candleLit} streakDays={1} size="lg" onClick={handleLightCandle} />
            </div>
            <button
              type="button"
              onClick={handleLightCandle}
              disabled={candleLit}
              className="w-full py-3.5 rounded-xl bg-[#E9BD55] text-[#2B1730] font-semibold text-sm hover:bg-[#F7DC91] transition-colors min-h-[48px]"
            >
              {candleLit ? '¡Tu vela ya brilla, mija!' : t('onboarding.candleBtn')}
            </button>
          </div>
        )}

        {/* STEP 4: Daily Card + Angel + Lucky Number */}
        {step === 4 && (
          <div className="rounded-3xl bg-[#371E3E] border border-[#E9BD55]/30 p-6 text-center space-y-5 shadow-2xl">
            <h2 className="font-serif text-2xl font-semibold">{t('onboarding.dailyTitle')}</h2>
            <div className="flex justify-center">
              <TarotCardVisual card={dailyCard} reversed={seed.reversed} revealed={true} size="md" />
            </div>
            <p className="text-sm text-[#FBF6EC]/90 leading-relaxed">
              {seed.reversed ? dailyCard.reversed : dailyCard.upright}
            </p>
            <div className="grid grid-cols-2 gap-3 text-left border-t border-white/10 pt-4">
              <div>
                <p className="text-[11px] text-[#E9BD55]">Ángel del Día</p>
                <p className="font-serif font-semibold text-sm">{angel.name}</p>
                <p className="text-xs text-[#FBF6EC]/70">{angel.quality}</p>
              </div>
              <div>
                <p className="text-[11px] text-[#E9BD55]">Número de la Suerte</p>
                <p className="font-serif font-semibold text-2xl tabular-nums">{lucky}</p>
                <p className="text-xs text-[#FBF6EC]/70">Signo: {zodiac.name}</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setStep(5)}
              className="w-full py-3.5 rounded-xl bg-[#E9BD55] text-[#2B1730] font-semibold text-sm hover:bg-[#F7DC91] transition-colors min-h-[48px]"
            >
              {t('common.continue')}
            </button>
          </div>
        )}

        {/* STEP 5: First Free Chest */}
        {step === 5 && (
          <div className="rounded-3xl bg-[#371E3E] border border-[#E9BD55]/30 p-7 text-center space-y-5 shadow-2xl">
            <h2 className="font-serif text-2xl font-semibold">{t('onboarding.chestTitle')}</h2>
            <p className="text-sm text-[#FBF6EC]/80">{t('onboarding.chestSubtitle')}</p>
            <div className="py-4 flex flex-col items-center gap-3">
              <div
                className={`w-28 h-24 rounded-3xl border-2 border-[#E9BD55] flex items-center justify-center bg-gradient-to-br from-[#7A2348] to-[#2B1730] shadow-xl ${
                  chestOpened ? 'animate-chest-open' : ''
                }`}
              >
                {chestOpened ? (
                  <Sparkles className="w-12 h-12 text-[#E9BD55]" />
                ) : (
                  <Gift className="w-12 h-12 text-[#E9BD55]" />
                )}
              </div>
              {chestOpened && (
                <p className="font-serif text-xl text-[#E9BD55] animate-fade-up">
                  ¡Ganaste +{firstPetals} pétalas!
                </p>
              )}
            </div>
            {!chestOpened ? (
              <button
                type="button"
                onClick={handleOpenChest}
                className="w-full py-3.5 rounded-xl bg-[#E9BD55] text-[#2B1730] font-semibold text-sm hover:bg-[#F7DC91] transition-colors min-h-[48px]"
              >
                {t('onboarding.chestBtn')}
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setStep(6)}
                className="w-full py-3.5 rounded-xl bg-[#E9BD55] text-[#2B1730] font-semibold text-sm hover:bg-[#F7DC91] transition-colors min-h-[48px]"
              >
                Conocer a mi alebrije
              </button>
            )}
          </div>
        )}

        {/* STEP 6 (5b): Birth of the Alebrije */}
        {step === 6 && alebrije && (
          <div className="rounded-3xl bg-[#371E3E] border border-[#E9BD55]/30 p-7 text-center space-y-4 shadow-2xl">
            <h2 className="font-serif text-2xl font-semibold">
              “{t('onboarding.alebrijeIntro')}”
            </h2>
            <p className="text-xs text-[#E9BD55]/90">
              {alebrije.animal.charAt(0).toUpperCase() + alebrije.animal.slice(1)} · Elemento {alebrije.element} ·{' '}
              {alebrije.polarity === 'Sol' ? t('alebrije.delSol') : t('alebrije.deLaLuna')}
            </p>
            <div className="py-2 flex justify-center">
              <AlebrijeSVG alebrije={{ ...alebrije, name: alebrijeName }} size={140} jumping={jumping} />
            </div>

            {!alebrijeFed ? (
              <div className="space-y-3">
                <input
                  type="text"
                  value={alebrijeName}
                  onChange={(e) => setAlebrijeName(e.target.value)}
                  placeholder={t('onboarding.alebrijeNamePlaceholder')}
                  maxLength={20}
                  className="w-full rounded-xl bg-[#2B1730] border border-[#E9BD55]/30 px-4 py-3 text-sm text-center text-[#FBF6EC] placeholder:text-[#FBF6EC]/40 focus:outline-none focus:border-[#E9BD55]"
                />
                <button
                  type="button"
                  onClick={handleFeedAlebrije}
                  className="w-full py-3.5 rounded-xl bg-[#E9BD55] text-[#2B1730] font-semibold text-sm hover:bg-[#F7DC91] transition-colors min-h-[48px]"
                >
                  {t('onboarding.alebrijeFeedBtn')}
                </button>
              </div>
            ) : (
              <div className="space-y-3 animate-fade-up">
                <p className="text-sm text-[#FBF6EC]/90">
                  ¡{alebrijeName.trim() || 'Solcito'} está feliz de caminar contigo!
                </p>
                <button
                  type="button"
                  onClick={() => setStep(7)}
                  className="w-full py-3.5 rounded-xl bg-[#E9BD55] text-[#2B1730] font-semibold text-sm hover:bg-[#F7DC91] transition-colors min-h-[48px]"
                >
                  {t('common.continue')}
                </button>
              </div>
            )}
          </div>
        )}

        {/* STEP 7: Farewell + PWA install */}
        {step === 7 && (
          <div className="rounded-3xl bg-[#371E3E] border border-[#E9BD55]/30 p-7 text-center space-y-5 shadow-2xl">
            <div className="flex justify-center">
              <DonaRosaAvatar size={84} />
            </div>
            <h2 className="font-serif italic text-2xl font-semibold text-[#FBF6EC]">
              “{t('onboarding.farewell')}”
            </h2>
            <p className="text-xs text-[#FBF6EC]/75">
              Instala el rincón en tu pantalla de inicio para recibir tu carta del día en un toque.
            </p>
            <div className="space-y-3">
              <PWAInstallButton />
              <button
                type="button"
                onClick={handleFinish}
                className="w-full py-3.5 rounded-xl bg-[#7A2348] border border-[#E9BD55]/40 text-[#FBF6EC] font-semibold text-sm hover:bg-[#8A3FB0] transition-colors min-h-[48px]"
              >
                {t('onboarding.enterHomeBtn')}
              </button>
            </div>
          </div>
        )}

        <p className="text-[11px] text-center text-[#FBF6EC]/55 leading-relaxed px-2">
          {t('legalFooterNotice')}
        </p>
      </div>
    </div>
  );
};
