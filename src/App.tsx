import React, { useEffect, useState } from 'react';
import { Home, Layers, MessageCircle, Lock, ShoppingBag } from 'lucide-react';
import {
  ALEBRIJE_ORNAMENTS,
  PETALS_ALEBRIJE_FEED,
  PETALS_ALEBRIJE_WATER,
  PETALS_DAILY_CANDLE,
  PETALS_INVITE_FRIEND,
  PETALS_SHARE_CARD,
  SHOP_ITEMS,
} from './config/constants';
import { t } from './config/i18n';
import { getCardById } from './data/tarotDeck';
import { getMoonPhaseInfo, getZodiacFromBirthDate } from './utils/astronomy';
import {
  generateDailyChests,
  getDailyCardSeed,
  getLuckyNumber,
  getMonthKey,
  getProductPriceUsd,
  getTodayKey,
  getWeekKey,
  getYesterdayKey,
  loadAppState,
  saveAppState,
} from './utils/helpers';
import { captureFirstVisitUtm, initMetaPixel, trackPixelEvent } from './utils/pixel';
import type { AlebrijeState, AppState, ChatMessage, LegalPageId, ReadingHistoryItem, TabId, UserProfile } from './types/app';
import { AdminPanel } from './components/AdminPanel';
import { BrandLogo } from './components/BrandLogo';
import { CandadosView } from './components/CandadosView';
import { ChatView } from './components/ChatView';
import { GuiaHomeCard, GuiaView } from './components/GuiaView';
import { HomeView } from './components/HomeView';
import { LegalModal } from './components/LegalModal';
import { OnboardingFlow } from './components/OnboardingFlow';
import { OfflineIndicator, PWAInstallButton } from './components/PWAInstallModal';
import { TiendaView } from './components/TiendaView';
import { TiradasView } from './components/TiradasView';

export default function App() {
  const [state, setState] = useState<AppState>(() => loadAppState());
  const [activeTab, setActiveTab] = useState<TabId>('inicio');
  const [legalPage, setLegalPage] = useState<LegalPageId | null>(null);
  const [loadingDaily, setLoadingDaily] = useState(false);
  const [toast, setToast] = useState('');
  const [isAdminRoute, setIsAdminRoute] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.location.pathname === '/admin' || window.location.hash === '#/admin' : false
  );

  // Sync changes to localStorage
  useEffect(() => {
    saveAppState(state);
  }, [state]);

  // First boot: Meta Pixel, UTM capture, visit count, daily rollover
  useEffect(() => {
    initMetaPixel();
    const utm = captureFirstVisitUtm();
    const today = getTodayKey();
    const yesterday = getYesterdayKey();
    const weekKey = getWeekKey();

    setState((prev) => {
      const mergedUtm = Object.keys(prev.utmParams).length > 0 ? prev.utmParams : utm;
      let next: AppState = {
        ...prev,
        visitCount: prev.onboarded ? prev.visitCount + 1 : prev.visitCount,
        utmParams: mergedUtm,
        lastActiveAt: new Date().toISOString(),
      };

      // Rollover daily card & chests if it's a new calendar day
      if (next.onboarded && next.dailyDate !== today && next.profile) {
        const seed = getDailyCardSeed(next.profile.birthDate, today);
        const activateDouble = next.doublePetalsNextDay;
        next = {
          ...next,
          dailyDate: today,
          dailyCardId: seed.cardId,
          dailyCardReversed: seed.reversed,
          dailyCardRevealed: false,
          dailyCardMessage: '',
          dailyHoroscope: '',
          chestsDate: today,
          chests: generateDailyChests(),
          doublePetalsNextDay: false,
          doublePetalsActiveDate: activateDouble ? today : '',
        };

        // Check candle streak missed day & grace rules
        if (next.lastCandleDate && next.lastCandleDate !== yesterday && next.lastCandleDate !== today) {
          if (next.freeGraceWeekKey !== weekKey) {
            next.candleDimmed = true;
            next.freeGraceWeekKey = weekKey;
          } else if (next.graceTokens > 0) {
            next.candleDimmed = true;
            next.graceTokens -= 1;
          } else {
            next.candleStreak = 0;
            next.candleDimmed = false;
          }
        }
      }
      return next;
    });

    trackPixelEvent('PageView', loadAppState().profile?.country || 'MX');
  }, []);

  // Listen to popstate / hashchange for /admin
  useEffect(() => {
    const syncRoute = () => {
      setIsAdminRoute(window.location.pathname === '/admin' || window.location.hash === '#/admin');
    };
    window.addEventListener('popstate', syncRoute);
    window.addEventListener('hashchange', syncRoute);
    return () => {
      window.removeEventListener('popstate', syncRoute);
      window.removeEventListener('hashchange', syncRoute);
    };
  }, []);

  const showToast = (msg: string, ms = 3200) => {
    setToast(msg);
    setTimeout(() => setToast(''), ms);
  };

  // Código que llega por enlace (?codigo=XXXX): se guarda y se canjea al terminar el registro
  useEffect(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const fromUrl = params.get('codigo');
      if (fromUrl) {
        localStorage.setItem('rincon_pending_code', fromUrl.trim().toUpperCase().slice(0, 40));
        params.delete('codigo');
        const qs = params.toString();
        window.history.replaceState({}, '', window.location.pathname + (qs ? `?${qs}` : '') + window.location.hash);
      }
    } catch {
      /* sin almacenamiento disponible */
    }
  }, []);

  const country = state.profile?.country || 'MX';

  const handleOnboardingComplete = (data: {
    profile: UserProfile;
    cardId: number;
    reversed: boolean;
    firstChestPetals: number;
    alebrije: AlebrijeState;
  }) => {
    const today = getTodayKey();
    const totalInitial = PETALS_DAILY_CANDLE + data.firstChestPetals;
    setState((prev) => ({
      ...prev,
      onboarded: true,
      profile: data.profile,
      candleStreak: 1,
      lastCandleDate: today,
      seenCandleDates: [today],
      keys: 3,
      petals: totalInitial,
      petalsEarnedTotal: totalInitial,
      dailyDate: today,
      dailyCardId: data.cardId,
      dailyCardReversed: data.reversed,
      dailyCardRevealed: true,
      chestsDate: today,
      chests: generateDailyChests(),
      alebrije: data.alebrije,
    }));
    trackPixelEvent('CompleteRegistration', data.profile.country);
    trackPixelEvent('VelaEncendida', data.profile.country, { streak: 1 });
    trackPixelEvent('CartaDelDia', data.profile.country);
    void fetchDailyMessages(data.profile.name, data.profile.birthDate, data.cardId, data.reversed, today);
  };

  const fetchDailyMessages = async (
    name: string,
    birthDate: string,
    cardId: number,
    reversed: boolean,
    today: string
  ) => {
    setLoadingDaily(true);
    const card = getCardById(cardId);
    const zodiac = getZodiacFromBirthDate(birthDate);
    const lucky = getLuckyNumber(birthDate, today);
    const moon = getMoonPhaseInfo(new Date());

    try {
      const [cardRes, horoRes] = await Promise.all([
        fetch('/api/reading', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            type: 'daily_card',
            payload: {
              name,
              birthDate,
              zodiacSign: zodiac.name,
              today,
              cardName: card.name,
              reversed,
              meaning: reversed ? card.reversed : card.upright,
            },
          }),
        }),
        fetch('/api/reading', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            type: 'daily_horoscope',
            payload: {
              name,
              zodiacSign: zodiac.name,
              today,
              moonPhase: moon.name,
              luckyNumber: lucky,
              luckyColor: zodiac.luckyColor,
            },
          }),
        }),
      ]);

      const cardData = (await cardRes.json()) as { text?: string };
      const horoData = (await horoRes.json()) as { text?: string };

      setState((prev) => ({
        ...prev,
        dailyCardMessage: cardData.text || prev.dailyCardMessage,
        dailyHoroscope: horoData.text || prev.dailyHoroscope,
      }));
    } catch {
      // Fallback stays as traditional card text from deck
    } finally {
      setLoadingDaily(false);
    }
  };

  const handleLightCandle = () => {
    const today = getTodayKey();
    if (state.lastCandleDate === today) return;
    const multiplier = state.doublePetalsActiveDate === today ? 2 : 1;
    const gain = PETALS_DAILY_CANDLE * multiplier;

    setState((prev) => {
      const nextStreak = prev.candleStreak + 1;
      const hit7 = nextStreak >= 7 && !prev.milestone7Claimed;
      const hit30 = nextStreak >= 30 && !prev.milestone30Claimed;
      const nextPase = hit30
        ? new Date(Math.max(Date.now(), prev.paseExpiresAt ? new Date(prev.paseExpiresAt).getTime() : 0) + 7 * 86400000).toISOString()
        : prev.paseExpiresAt;

      if (hit7) showToast('¡7 días seguidos! Ganaste 1 Tirada de 3 cartas gratis.');
      else if (hit30) showToast('¡30 días seguidos! Ganaste 1 semana gratis del Pase.');
      else showToast(`¡Vela encendida! +${gain} pétalas y +3 llaves.`);

      return {
        ...prev,
        candleStreak: nextStreak,
        candleDimmed: false,
        lastCandleDate: today,
        seenCandleDates: prev.seenCandleDates.includes(today) ? prev.seenCandleDates : [...prev.seenCandleDates, today],
        keys: prev.keys + 3,
        petals: prev.petals + gain,
        petalsEarnedTotal: prev.petalsEarnedTotal + gain,
        spread3Credits: prev.spread3Credits + (hit7 ? 1 : 0),
        milestone7Claimed: prev.milestone7Claimed || hit7,
        milestone30Claimed: prev.milestone30Claimed || hit30,
        paseExpiresAt: nextPase,
      };
    });
    trackPixelEvent('VelaEncendida', country, { streak: state.candleStreak + 1 });
  };

  const handleRevealDailyCard = () => {
    if (state.dailyCardRevealed) return;
    const today = getTodayKey();
    handleLightCandle();
    setState((prev) => ({ ...prev, dailyCardRevealed: true }));
    trackPixelEvent('CartaDelDia', country);
    if (state.profile) {
      void fetchDailyMessages(state.profile.name, state.profile.birthDate, state.dailyCardId, state.dailyCardReversed, today);
    }
  };

  const handleOpenChest = (index: number) => {
    const chest = state.chests[index];
    if (!chest || chest.opened || state.keys <= 0) return;
    const today = getTodayKey();
    const mult = state.doublePetalsActiveDate === today ? 2 : 1;

    setState((prev) => {
      const updatedChests = prev.chests.map((c, i) => (i === index ? { ...c, opened: true } : c));
      let addPetals = 0;
      let addSpread3 = 0;
      let addChat = 0;
      let nextDouble = prev.doublePetalsNextDay;
      const nextUnlocks = { ...prev.unlockedItems };

      if (chest.rewardType === 'petals_small' || chest.rewardType === 'petals_big') {
        addPetals = (chest.rewardAmount || 10) * mult;
      } else if (chest.rewardType === 'spread_3') {
        addSpread3 = 1;
      } else if (chest.rewardType === 'chat_3') {
        addChat = 3;
      } else if (chest.rewardType === 'double_petals') {
        nextDouble = true;
      } else if (chest.rewardType === 'day_candado') {
        nextUnlocks.compatibilidad = new Date(Date.now() + 86400000).toISOString();
      }

      return {
        ...prev,
        keys: Math.max(0, prev.keys - 1),
        chests: updatedChests,
        petals: prev.petals + addPetals,
        petalsEarnedTotal: prev.petalsEarnedTotal + addPetals,
        spread3Credits: prev.spread3Credits + addSpread3,
        chatExtraQuestions: prev.chatExtraQuestions + addChat,
        doublePetalsNextDay: nextDouble,
        unlockedItems: nextUnlocks,
      };
    });
    showToast(chest.rewardLabel || 'Cofre abierto');
    trackPixelEvent('CofreAbierto', country, { reward: chest.rewardType });
  };

  const handleShareReward = () => {
    const today = getTodayKey();
    if (state.dailySharedDate !== today) {
      setState((prev) => ({
        ...prev,
        dailySharedDate: today,
        petals: prev.petals + PETALS_SHARE_CARD,
        petalsEarnedTotal: prev.petalsEarnedTotal + PETALS_SHARE_CARD,
      }));
      showToast(`¡Gracias por compartir! +${PETALS_SHARE_CARD} pétalas.`);
    }
    trackPixelEvent('Compartir', country);
  };

  const careAlebrije = (type: 'feed' | 'water') => {
    const cost = type === 'feed' ? PETALS_ALEBRIJE_FEED : PETALS_ALEBRIJE_WATER;
    if (!state.alebrije || state.petals < cost) return;
    const today = getTodayKey();

    setState((prev) => {
      if (!prev.alebrije) return prev;
      const isNewCareDay = prev.alebrije.lastCareDate !== today;
      return {
        ...prev,
        petals: prev.petals - cost,
        petalsSpentTotal: prev.petalsSpentTotal + cost,
        alebrije: {
          ...prev.alebrije,
          hunger: type === 'feed' ? Math.min(100, prev.alebrije.hunger + 45) : prev.alebrije.hunger,
          thirst: type === 'water' ? Math.min(100, prev.alebrije.thirst + 45) : prev.alebrije.thirst,
          daysCared: isNewCareDay ? prev.alebrije.daysCared + 1 : prev.alebrije.daysCared,
          lastCareDate: today,
          lastDecayAt: Date.now(),
        },
      };
    });
    trackPixelEvent('AlebrijeAlimentado', country, { action: type });
  };

  const handleSaveReading = (item: ReadingHistoryItem, consumeFreeOneCard: boolean, consumeSpread3Credit: boolean) => {
    const today = getTodayKey();
    setState((prev) => ({
      ...prev,
      readingHistory: [item, ...prev.readingHistory].slice(0, 40),
      freeOneCardDate: consumeFreeOneCard ? today : prev.freeOneCardDate,
      spread3Credits: consumeSpread3Credit ? Math.max(0, prev.spread3Credits - 1) : prev.spread3Credits,
    }));
  };

  const handleAddChatMessages = (userMsg: ChatMessage, modelMsg: ChatMessage, topic: string, usedFree: boolean) => {
    const monthKey = getMonthKey();
    setState((prev) => ({
      ...prev,
      chatHistory: [...prev.chatHistory, userMsg, modelMsg],
      chatQuestionsUsedFree: usedFree ? prev.chatQuestionsUsedFree + 1 : prev.chatQuestionsUsedFree,
      chatExtraQuestions:
        !usedFree && !(prev.paseExpiresAt && new Date(prev.paseExpiresAt).getTime() > Date.now())
          ? Math.max(0, prev.chatExtraQuestions - 1)
          : prev.chatExtraQuestions,
      chatMonthlyKey: monthKey,
      chatMonthlyCount: prev.chatMonthlyKey === monthKey ? prev.chatMonthlyCount + 1 : 1,
      topicStats: {
        ...prev.topicStats,
        [topic]: (prev.topicStats[topic] || 0) + 1,
      },
    }));
    trackPixelEvent('ChatPregunta', country, { topic });
  };

  const handleRedeemCode = async (rawCode: string): Promise<{ ok: boolean; message: string }> => {
    const code = rawCode.trim().toUpperCase();
    if (!code) return { ok: false, message: 'Escribe un código válido.' };

    let productId: string | null = null;
    try {
      const r = await fetch('/api/redeem', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ code }),
      });
      if (r.ok) productId = ((await r.json()) as { productId?: string }).productId || null;
      else if (r.status !== 404 && r.status !== 400) {
        return { ok: false, message: 'No pudimos verificar tu código ahora. Inténtalo de nuevo en un momento.' };
      }
    } catch {
      return { ok: false, message: 'No pudimos verificar tu código ahora. Revisa tu conexión e inténtalo de nuevo.' };
    }

    {
      if (productId) {
        if (state.refundedItems.includes(productId)) {
          return { ok: false, message: 'Este artículo fue reembolsado y no puede reactivarse con este correo.' };
        }
        const now = Date.now();
        const priceUsd = getProductPriceUsd(productId, state.promoOn);

        setState((prev) => {
          const next = { ...prev };
          const isGuia1 = productId === 'tirada_3' && code.startsWith('GUIA-');
          const isGuia2 = productId === 'mapa_astral_2027' && code.startsWith('GUIA-');
          const nextGuiaExtras = [...prev.guiaExtrasRedeemed];
          if (isGuia1 && !nextGuiaExtras.includes('tirada')) nextGuiaExtras.push('tirada');
          if (isGuia2 && !nextGuiaExtras.includes('mapa')) nextGuiaExtras.push('mapa');

          let nextPase = prev.paseExpiresAt;
          const nextUnlocks = { ...prev.unlockedItems };
          let nextChatExtra = prev.chatExtraQuestions;
          let bonusGranted = prev.guiaBonusGranted;

          if (productId === 'pase_30') {
            nextPase = new Date(Math.max(now, prev.paseExpiresAt ? new Date(prev.paseExpiresAt).getTime() : 0) + 30 * 86400000).toISOString();
          } else if (productId === 'pase_1_ano') {
            nextPase = new Date(Math.max(now, prev.paseExpiresAt ? new Date(prev.paseExpiresAt).getTime() : 0) + 365 * 86400000).toISOString();
          } else if (productId === 'pase_7_regalo') {
            nextPase = new Date(Math.max(now, prev.paseExpiresAt ? new Date(prev.paseExpiresAt).getTime() : 0) + 7 * 86400000).toISOString();
            bonusGranted = true;
            // El regalo solo se entrega a compradoras de la guía: también libera "Mi guía 2027".
            nextUnlocks.guia_2027 = 'permanent';
          } else if (productId === 'pack_chat_5') {
            nextChatExtra += 5;
          } else {
            nextUnlocks[productId] = 'permanent';
          }

          return {
            ...next,
            unlockedItems: nextUnlocks,
            paseExpiresAt: nextPase,
            chatExtraQuestions: nextChatExtra,
            guiaExtrasRedeemed: nextGuiaExtras,
            guiaBonusGranted: bonusGranted,
            purchases: [
              ...prev.purchases,
              {
                productId,
                code,
                activatedAt: new Date().toISOString(),
                priceUsd,
                country,
                sourceUtm: prev.utmParams,
              },
            ],
          };
        });

        trackPixelEvent('CodigoCanjeado', country, { productId });
        return {
          ok: true,
          message:
            productId === 'pase_30'
              ? '¡Pase de 30 días activado con éxito!'
              : productId === 'pase_1_ano'
                ? '¡Pase de 1 año activado con éxito!'
                : productId === 'pase_7_regalo'
                  ? '¡Regalo activado! Disfruta 7 días del Pase Completo.'
                  : productId === 'guia_2027'
                    ? '¡Tu guía 2027 ya está en la app!'
                  : productId === 'pack_chat_5'
                    ? '¡Listo! Sumamos 5 preguntas al chat con Doña Rosa.'
                    : '¡Candado desbloqueado! Ya puedes abrir tu lectura.',
        };
      }
    }
    return { ok: false, message: 'No reconocimos ese código. Revisa el correo que recibiste.' };
  };

  useEffect(() => {
    if (!state.onboarded) return;
    let pending: string | null = null;
    try {
      pending = localStorage.getItem('rincon_pending_code');
    } catch {
      pending = null;
    }
    if (!pending) return;
    try {
      localStorage.removeItem('rincon_pending_code');
    } catch {
      /* ignorar */
    }
    handleRedeemCode(pending).then((r) => {
      if (r.ok) {
        if (r.message.startsWith('¡Regalo') || r.message.startsWith('¡Tu guía')) {
          setActiveTab('guia');
          showToast(
            r.message.startsWith('¡Regalo')
              ? '🎁 ¡Listo! Tu guía 2027 ya vive aquí en la app y tienes 7 días del Pase Completo. Los PDF también llegaron a tu correo.'
              : '📖 ¡Tu guía 2027 ya está en la app! Los PDF también llegaron a tu correo.',
            9000,
          );
        } else {
          setActiveTab('candados');
          showToast(r.message, 6000);
        }
      }
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state.onboarded]);

  const handleRedeemShopItem = (itemId: string, selectedCandadoId?: string) => {
    const item = SHOP_ITEMS.find((i) => i.id === itemId);
    if (!item || state.petals < item.cost) return;

    setState((prev) => {
      const nextUnlocks = { ...prev.unlockedItems };
      let nextPase = prev.paseExpiresAt;
      let nextGrace = prev.graceTokens;
      let nextSpread3 = prev.spread3Credits;

      if (item.id === 'candle_grace') nextGrace += 1;
      if (item.id === 'spread_3_credit') nextSpread3 += 1;
      if (item.id === 'candado_week' && selectedCandadoId) {
        nextUnlocks[selectedCandadoId] = new Date(Date.now() + 7 * 86400000).toISOString();
      }
      if (item.id === 'pase_month') {
        nextPase = new Date(Math.max(Date.now(), prev.paseExpiresAt ? new Date(prev.paseExpiresAt).getTime() : 0) + 30 * 86400000).toISOString();
      }

      return {
        ...prev,
        petals: prev.petals - item.cost,
        petalsSpentTotal: prev.petalsSpentTotal + item.cost,
        graceTokens: nextGrace,
        spread3Credits: nextSpread3,
        unlockedItems: nextUnlocks,
        paseExpiresAt: nextPase,
      };
    });
  };

  const handleBuyOrnament = (ornamentId: string, cost: number) => {
    if (!state.alebrije || state.petals < cost) return;
    if (state.alebrije.ownedOrnaments.includes(ornamentId)) return;
    setState((prev) => {
      if (!prev.alebrije) return prev;
      return {
        ...prev,
        petals: prev.petals - cost,
        petalsSpentTotal: prev.petalsSpentTotal + cost,
        alebrije: {
          ...prev.alebrije,
          ownedOrnaments: [...prev.alebrije.ownedOrnaments, ornamentId],
          equippedOrnaments: [...prev.alebrije.equippedOrnaments, ornamentId],
        },
      };
    });
  };

  const handleToggleOrnament = (ornamentId: string) => {
    setState((prev) => {
      if (!prev.alebrije) return prev;
      const isOn = prev.alebrije.equippedOrnaments.includes(ornamentId);
      return {
        ...prev,
        alebrije: {
          ...prev.alebrije,
          equippedOrnaments: isOn
            ? prev.alebrije.equippedOrnaments.filter((id) => id !== ornamentId)
            : [...prev.alebrije.equippedOrnaments, ornamentId],
        },
      };
    });
  };

  const handleRequestNotifications = async () => {
    if (!('Notification' in window)) return;
    const perm = await Notification.requestPermission();
    setState((prev) => ({
      ...prev,
      notificationsAsked: true,
      notificationsEnabled: perm === 'granted',
    }));
    if (perm === 'granted') {
      showToast('¡Listo! Tus recordatorios están preparados.');
    }
  };

  if (isAdminRoute && import.meta.env.DEV) {
    return (
      <AdminPanel
        state={state}
        onTogglePromo={(val) => setState((prev) => ({ ...prev, promoOn: val }))}
        onSelectLogo={(v) => setState((prev) => ({ ...prev, selectedLogo: v }))}
        onManualGrant={(_email, productId) => {
          setState((prev) => {
            if (productId === 'pase_30' || productId === 'pase_1_ano') {
              const days = productId === 'pase_1_ano' ? 365 : 30;
              return {
                ...prev,
                paseExpiresAt: new Date(Date.now() + days * 86400000).toISOString(),
              };
            }
            return {
              ...prev,
              unlockedItems: { ...prev.unlockedItems, [productId]: 'permanent' },
              refundedItems: prev.refundedItems.filter((id) => id !== productId),
            };
          });
        }}
        onManualRevoke={(_email, productId) => {
          setState((prev) => {
            const nextUnlocks = { ...prev.unlockedItems };
            delete nextUnlocks[productId];
            return {
              ...prev,
              unlockedItems: nextUnlocks,
              paseExpiresAt: productId.startsWith('pase_') ? null : prev.paseExpiresAt,
              refundedItems: prev.refundedItems.includes(productId)
                ? prev.refundedItems
                : [...prev.refundedItems, productId],
            };
          });
        }}
        onBack={() => {
          window.history.pushState({}, '', '/');
          setIsAdminRoute(false);
        }}
      />
    );
  }

  if (!state.onboarded) {
    return (
      <>
        <OfflineIndicator />
        <OnboardingFlow onComplete={handleOnboardingComplete} referredBy={state.utmParams.ref} />
      </>
    );
  }

  const navItems: Array<{ id: TabId; label: string; icon: React.ReactNode }> = [
    { id: 'inicio', label: t('nav.inicio'), icon: <Home className="w-5 h-5" /> },
    { id: 'tiradas', label: t('nav.tiradas'), icon: <Layers className="w-5 h-5" /> },
    { id: 'chat', label: t('nav.chat'), icon: <MessageCircle className="w-5 h-5" /> },
    { id: 'candados', label: t('nav.candados'), icon: <Lock className="w-5 h-5" /> },
    { id: 'tienda', label: t('nav.tienda'), icon: <ShoppingBag className="w-5 h-5" /> },
  ];

  // Quick check to keep unused warning clean
  void ALEBRIJE_ORNAMENTS;

  return (
    <div className="starry-canvas text-[#FBF6EC] flex flex-col">
      <OfflineIndicator />

      {/* Clean top bar with dark glass aesthetic */}
      <header className="sticky top-0 z-30 bg-[#1E0F24]/82 backdrop-blur-md border-b border-[#E9BD55]/20">
        <div className="max-w-6xl mx-auto px-4 h-14 flex items-center justify-between gap-6">
          <div className="flex items-center gap-2.5 shrink-0">
            <BrandLogo variant={state.selectedLogo} size={32} />
            <span className="font-serif text-[17px] sm:text-[18px] font-semibold whitespace-nowrap text-[#FBF6EC]">
              {t('brand')}
            </span>
          </div>

          <nav className="hidden md:flex items-center gap-6 text-[15px] font-medium text-[#FBF6EC]/85">
            {navItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveTab(item.id)}
                className={`whitespace-nowrap shrink-0 pb-0.5 transition-colors border-b-2 ${
                  activeTab === item.id
                    ? 'text-[#F7DC91] border-[#E9BD55]'
                    : 'border-transparent hover:text-[#FBF6EC]'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          <div className="shrink-0">
            <PWAInstallButton
              compact
              variant={state.selectedLogo}
              onInstalledTrack={() => trackPixelEvent('InstalarApp', country)}
            />
          </div>
        </div>
      </header>

      {toast && (
        <div className="fixed top-16 left-1/2 -translate-x-1/2 z-40 px-4 py-2.5 rounded-2xl bg-[#7A2348] border border-[#E9BD55]/70 text-[14px] text-[#FBF6EC] shadow-xl max-w-[92vw] text-center animate-fade-up">
          {toast}
        </div>
      )}

      {/* Main Content with smooth fade + slide tab transitions */}
      <main className="relative z-10 flex-1 w-full max-w-6xl mx-auto px-4 pt-6 pb-24 md:pb-10">
        <div key={activeTab} className="animate-tab-enter">
          {activeTab === 'guia' && (
            <GuiaView birthDate={state.profile?.birthDate} onBack={() => setActiveTab('inicio')} />
          )}

          {activeTab === 'inicio' && (
            <div className="mb-5">
              <GuiaHomeCard
                unlocked={state.unlockedItems.guia_2027 === 'permanent'}
                onOpen={() => setActiveTab('guia')}
              />
            </div>
          )}

          {activeTab === 'inicio' && (
            <HomeView
              state={state}
              onRevealDailyCard={handleRevealDailyCard}
              onLightCandle={handleLightCandle}
              onOpenChest={handleOpenChest}
              onShareReward={handleShareReward}
              onFeedAlebrije={() => careAlebrije('feed')}
              onWaterAlebrije={() => careAlebrije('water')}
              onInviteCopy={() => {
                trackPixelEvent('InvitarAmiga', country);
                showToast('Enlace personal copiado. Compártelo con tu amiga.');
                void PETALS_INVITE_FRIEND;
              }}
              onRequestNotifications={() => void handleRequestNotifications()}
              loadingDaily={loadingDaily}
              onGoToShop={() => setActiveTab('tienda')}
            />
          )}

          {activeTab === 'tiradas' && (
            <TiradasView
              state={state}
              onSaveReading={handleSaveReading}
              onGoToCandados={() => setActiveTab('candados')}
            />
          )}

          {activeTab === 'chat' && (
            <ChatView
              state={state}
              onAddChatMessages={handleAddChatMessages}
              onGoToCandados={() => setActiveTab('candados')}
            />
          )}

          {activeTab === 'candados' && (
            <CandadosView
              state={state}
              onRedeemCode={handleRedeemCode}
              onUpdateBirthMeta={(time, city) => {
                setState((prev) => ({
                  ...prev,
                  profile: prev.profile ? { ...prev.profile, birthTime: time, birthCity: city } : null,
                }));
              }}
              onGoToTiradas={() => setActiveTab('tiradas')}
              onGoToChat={() => setActiveTab('chat')}
            />
          )}

          {activeTab === 'tienda' && (
            <TiendaView
              state={state}
              onRedeemShopItem={handleRedeemShopItem}
              onBuyOrnament={handleBuyOrnament}
              onToggleOrnament={handleToggleOrnament}
            />
          )}
        </div>

        {/* Legal Footer on every screen */}
        <footer className="mt-10 pt-6 border-t border-[#E9BD55]/20 text-center space-y-3 text-[13px] text-[#FBF6EC]/85">
          <p className="max-w-2xl mx-auto leading-[1.5]">
            {t('legalFooterNotice')}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-5 text-[#F7DC91]">
            <button type="button" onClick={() => setLegalPage('terminos')} className="hover:underline">
              {t('legal.terms')}
            </button>
            <button type="button" onClick={() => setLegalPage('privacidad')} className="hover:underline">
              {t('legal.privacy')}
            </button>
            <button type="button" onClick={() => setLegalPage('reembolsos')} className="hover:underline">
              {t('legal.refunds')}
            </button>
            <button type="button" onClick={() => setLegalPage('contacto')} className="hover:underline">
              {t('legal.contact')}
            </button>
            {import.meta.env.DEV && (
              <button
                type="button"
                onClick={() => {
                  window.history.pushState({}, '', '/admin');
                  setIsAdminRoute(true);
                }}
                className="text-[#FBF6EC]/85 hover:text-[#F7DC91]"
              >
                Admin
              </button>
            )}
          </div>
        </footer>
      </main>

      {/* Mobile Bottom Fixed Navigation — dark glass with glowing active gold dot */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#1E0F24]/88 backdrop-blur-md border-t border-[#E9BD55]/25 pb-safe">
        <div className="grid grid-cols-5 items-center h-16">
          {navItems.map((item) => {
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveTab(item.id)}
                className={`relative flex flex-col items-center justify-center gap-0.5 min-h-[48px] transition-colors ${
                  active ? 'text-[#E9BD55]' : 'text-[#FBF6EC]/70 hover:text-[#FBF6EC]'
                }`}
              >
                {item.icon}
                <span className="text-[11px] font-medium tracking-tight truncate max-w-[68px]">
                  {item.label}
                </span>
                {active && (
                  <span
                    className="w-1.5 h-1.5 rounded-full bg-[#F7DC91] shadow-[0_0_8px_#E9BD55] mt-0.5"
                    aria-hidden="true"
                  />
                )}
              </button>
            );
          })}
        </div>
      </nav>

      <LegalModal page={legalPage} onClose={() => setLegalPage(null)} />
    </div>
  );
}
