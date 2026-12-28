import {
  COUNTRIES,
  FX_RATES,
  PRICES_USD,
  type CountryCode,
} from '../config/constants';
import { getZodiacFromBirthDate } from './astronomy';
import type {
  AlebrijeAnimal,
  AlebrijeStage,
  AlebrijeState,
  AppState,
  ChestState,
  ElementType,
} from '../types/app';

export function getTodayKey(date = new Date()): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function getYesterdayKey(): string {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  return getTodayKey(d);
}

export function getWeekKey(date = new Date()): string {
  const d = new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()));
  const dayNum = d.getUTCDay() || 7;
  d.setUTCDate(d.getUTCDate() + 4 - dayNum);
  const yearStart = new Date(Date.UTC(d.getUTCFullYear(), 0, 1));
  const weekNo = Math.ceil(((d.getTime() - yearStart.getTime()) / 86400000 + 1) / 7);
  return `${d.getUTCFullYear()}-W${String(weekNo).padStart(2, '0')}`;
}

export function getMonthKey(date = new Date()): string {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
}

export function detectCountryByTimezone(): CountryCode {
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || '';
    if (/Mexico|Cancun|Monterrey|Tijuana|Merida|Mazatlan|Chihuahua/i.test(tz)) return 'MX';
    if (/Argentina|Buenos_Aires|Cordoba|Mendoza/i.test(tz)) return 'AR';
    if (/Bogota/i.test(tz)) return 'CO';
    if (/Santiago|Punta_Arenas/i.test(tz)) return 'CL';
    if (/Lima/i.test(tz)) return 'PE';
    if (/Guayaquil|Galapagos/i.test(tz)) return 'EC';
    if (/Guatemala/i.test(tz)) return 'GT';
  } catch {
    // fallback
  }
  return 'MX';
}

export function formatLocalApproxPrice(usd: number, country: CountryCode): string {
  const info = COUNTRIES.find((c) => c.code === country) ?? COUNTRIES[COUNTRIES.length - 1];
  const rate = FX_RATES[info.currency] ?? 1;
  const converted = usd * rate;
  const rounded =
    info.currency === 'COP' || info.currency === 'ARS' || info.currency === 'CLP'
      ? Math.round(converted / 100) * 100
      : Math.round(converted);
  if (info.currency === 'USD') {
    return `US$ ${usd}`;
  }
  return `${info.symbol} ${rounded.toLocaleString('es-MX')} aprox. (US$ ${usd})`;
}

export function getProductPriceUsd(productId: string, promoOn: boolean): number {
  if (productId === 'pase_30') {
    return promoOn ? PRICES_USD.pase_30_promo : PRICES_USD.pase_30_full;
  }
  return PRICES_USD[productId] ?? 3;
}

export function hashString(input: string): number {
  let h = 2166136261;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
}

export function getDailyCardSeed(birthDate: string, todayKey: string): { cardId: number; reversed: boolean } {
  const h = hashString(`${birthDate}|${todayKey}|tarot`);
  const cardId = h % 78;
  const reversed = (hashString(`${birthDate}|${todayKey}|rev`) % 100) < 25;
  return { cardId, reversed };
}

export function reduceToSingleDigit(n: number): number {
  let value = Math.abs(Math.floor(n));
  while (value > 9) {
    value = String(value)
      .split('')
      .reduce((acc, ch) => acc + Number(ch), 0);
  }
  return value || 1;
}

export function getLuckyNumber(birthDate: string, todayKey: string): number {
  const digits = `${birthDate}${todayKey}`.replace(/\D/g, '');
  const sum = digits.split('').reduce((acc, ch) => acc + Number(ch), 0);
  return reduceToSingleDigit(sum);
}

export function getLifePathNumber(birthDate: string): number {
  const digits = birthDate.replace(/\D/g, '');
  let sum = digits.split('').reduce((acc, ch) => acc + Number(ch), 0);
  while (sum > 9 && sum !== 11 && sum !== 22 && sum !== 33) {
    sum = String(sum)
      .split('')
      .reduce((acc, ch) => acc + Number(ch), 0);
  }
  return sum || 1;
}

export function getPersonalYear2027(birthDate: string): number {
  const [, m, d] = birthDate.split('-').map(Number);
  return reduceToSingleDigit((m || 1) + (d || 1) + 2 + 0 + 2 + 7);
}

export function getAlebrijeAnimalByElement(element: ElementType): AlebrijeAnimal {
  if (element === 'Fuego') return 'jaguar';
  if (element === 'Tierra') return 'venado';
  if (element === 'Aire') return 'colibri';
  return 'ajolote';
}

export function getAlebrijeStage(daysCared: number): AlebrijeStage {
  if (daysCared >= 90) return 'Espíritu Mayor';
  if (daysCared >= 30) return 'Guardián';
  if (daysCared >= 10) return 'Joven';
  if (daysCared >= 3) return 'Cachorro';
  return 'Semilla';
}

export function createInitialAlebrije(birthDate: string): AlebrijeState {
  const zodiac = getZodiacFromBirthDate(birthDate);
  const parts = birthDate.split('-').map(Number);
  const monthIndex = Math.max(0, Math.min(11, (parts[1] || 1) - 1));
  const day = parts[2] || 1;
  return {
    name: '',
    animal: getAlebrijeAnimalByElement(zodiac.element),
    element: zodiac.element,
    polarity: day % 2 === 1 ? 'Sol' : 'Luna',
    monthIndex,
    hunger: 55,
    thirst: 55,
    daysCared: 0,
    lastCareDate: '',
    lastDecayAt: Date.now(),
    ownedOrnaments: [],
    equippedOrnaments: [],
    hatched: true,
  };
}

export const ALEBRIJE_PALETTES: Array<{ name: string; primary: string; secondary: string; accent: string }> = [
  { name: 'Turquesa', primary: '#19A7B2', secondary: '#E9BD55', accent: '#F472B6' }, // Enero
  { name: 'Rosa mexicano', primary: '#E11D74', secondary: '#F59E0B', accent: '#22D3EE' }, // Febrero
  { name: 'Verde jade', primary: '#10B981', secondary: '#FBBF24', accent: '#EC4899' }, // Marzo
  { name: 'Amarillo cempasúchil', primary: '#F59E0B', secondary: '#9333EA', accent: '#FB7185' }, // Abril
  { name: 'Morado', primary: '#8A3FB0', secondary: '#E9BD55', accent: '#2DD4BF' }, // Mayo
  { name: 'Coral', primary: '#F97362', secondary: '#FACC15', accent: '#38BDF8' }, // Junio
  { name: 'Azul cobalto', primary: '#2563EB', secondary: '#FBBF24', accent: '#F472B6' }, // Julio
  { name: 'Naranja', primary: '#EA580C', secondary: '#FDE047', accent: '#22C55E' }, // Agosto
  { name: 'Magenta', primary: '#C026D3', secondary: '#F59E0B', accent: '#4ADE80' }, // Septiembre
  { name: 'Verde limón', primary: '#65A30D', secondary: '#F43F5E', accent: '#FDE047' }, // Octubre
  { name: 'Dorado cempasúchil', primary: '#D97706', secondary: '#EC4899', accent: '#67E8F9' }, // Noviembre
  { name: 'Rojo granada', primary: '#BE123C', secondary: '#E9BD55', accent: '#34D399' }, // Diciembre
];

export function generateDailyChests(): ChestState[] {
  const rollReward = (guaranteedGood: boolean): Omit<ChestState, 'index' | 'opened'> => {
    const r = Math.random();
    if (!guaranteedGood && r < 0.25) {
      return { rewardType: 'empty', rewardLabel: 'Hoy este cofre guardó silencio...' };
    }
    if (r < 0.60) {
      const amount = 5 + Math.floor(Math.random() * 6);
      return { rewardType: 'petals_small', rewardAmount: amount, rewardLabel: `+${amount} pétalas` };
    }
    if (r < 0.87) {
      const amount = 15 + Math.floor(Math.random() * 11);
      return { rewardType: 'petals_big', rewardAmount: amount, rewardLabel: `+${amount} pétalas` };
    }
    const bonusPick = Math.floor(Math.random() * 4);
    if (bonusPick === 0) return { rewardType: 'spread_3', rewardAmount: 1, rewardLabel: 'Bono: Tirada de 3 cartas gratis' };
    if (bonusPick === 1) return { rewardType: 'day_candado', rewardAmount: 1, rewardLabel: 'Bono: 1 día en Compatibilidad' };
    if (bonusPick === 2) return { rewardType: 'chat_3', rewardAmount: 3, rewardLabel: 'Bono: 3 preguntas extra en el chat' };
    return { rewardType: 'double_petals', rewardAmount: 1, rewardLabel: 'Bono: pétalas dobles mañana' };
  };

  const chests: ChestState[] = [0, 1, 2].map((index) => ({
    index,
    opened: false,
    ...rollReward(false),
  }));

  // Regla obligatoria: nunca los 3 vacíos
  if (chests.every((c) => c.rewardType === 'empty')) {
    const guaranteedIdx = Math.floor(Math.random() * 3);
    chests[guaranteedIdx] = {
      index: guaranteedIdx,
      opened: false,
      ...rollReward(true),
    };
  }
  return chests;
}

export function isPaseActive(state: AppState): boolean {
  if (!state.paseExpiresAt) return false;
  return new Date(state.paseExpiresAt).getTime() > Date.now();
}

export function isProductUnlocked(state: AppState, productId: string): boolean {
  if (state.refundedItems.includes(productId)) return false;
  if (isPaseActive(state)) return true;
  const entry = state.unlockedItems[productId];
  if (!entry) return false;
  if (entry === 'permanent') return true;
  return new Date(entry).getTime() > Date.now();
}

export function applyAlebrijeDecay(alebrije: AlebrijeState | null): AlebrijeState | null {
  if (!alebrije) return null;
  const now = Date.now();
  const elapsedHours = Math.max(0, (now - (alebrije.lastDecayAt || now)) / 3600000);
  if (elapsedHours < 0.25) return alebrije;
  const drop = Math.floor(elapsedHours * 3.5);
  if (drop <= 0) return alebrije;
  return {
    ...alebrije,
    hunger: Math.max(0, alebrije.hunger - drop),
    thirst: Math.max(0, alebrije.thirst - drop),
    lastDecayAt: now,
  };
}

export function createDefaultState(): AppState {
  const today = getTodayKey();
  return {
    onboarded: false,
    visitCount: 1,
    notificationsAsked: false,
    notificationsEnabled: false,
    profile: null,
    candleStreak: 0,
    candleDimmed: false,
    lastCandleDate: '',
    freeGraceWeekKey: '',
    graceTokens: 0,
    milestone7Claimed: false,
    milestone30Claimed: false,
    petals: 0,
    petalsEarnedTotal: 0,
    petalsSpentTotal: 0,
    keys: 0,
    doublePetalsNextDay: false,
    doublePetalsActiveDate: '',
    dailyDate: today,
    dailyCardRevealed: false,
    dailyCardId: 0,
    dailyCardReversed: false,
    dailyCardMessage: '',
    dailyHoroscope: '',
    dailySharedDate: '',
    chestsDate: today,
    chests: generateDailyChests(),
    alebrije: null,
    freeOneCardDate: '',
    spread3Credits: 0,
    chatQuestionsUsedFree: 0,
    chatExtraQuestions: 0,
    chatMonthlyCount: 0,
    chatMonthlyKey: getMonthKey(),
    chatHistory: [],
    readingHistory: [],
    unlockedItems: {},
    paseExpiresAt: null,
    purchases: [],
    refundedItems: [],
    guiaExtrasRedeemed: [],
    guiaBonusGranted: false,
    invitedFriendsCount: 0,
    utmParams: {},
    promoOn: true,
    selectedLogo: 'A',
    topicStats: {},
    lastActiveAt: new Date().toISOString(),
    seenCandleDates: [],
  };
}

export const STORAGE_KEY = 'el_rincon_dona_rosa_state_v1';

export function loadAppState(): AppState {
  if (typeof window === 'undefined') return createDefaultState();
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return createDefaultState();
    const parsed = JSON.parse(raw) as Partial<AppState>;
    const merged: AppState = {
      ...createDefaultState(),
      ...parsed,
    };
    merged.alebrije = applyAlebrijeDecay(merged.alebrije);
    return merged;
  } catch {
    return createDefaultState();
  }
}

export function saveAppState(state: AppState): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // ignore storage quota errors gracefully
  }
}
