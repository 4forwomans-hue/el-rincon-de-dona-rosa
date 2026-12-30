import type { CountryCode } from '../config/constants';

export type TabId = 'inicio' | 'tiradas' | 'chat' | 'candados' | 'tienda' | 'guia';
export type LegalPageId = 'terminos' | 'privacidad' | 'reembolsos' | 'contacto';

export type ElementType = 'Fuego' | 'Tierra' | 'Aire' | 'Agua';
export type AlebrijeAnimal = 'jaguar' | 'venado' | 'colibri' | 'ajolote';
export type AlebrijeStage = 'Semilla' | 'Cachorro' | 'Joven' | 'Guardián' | 'Espíritu Mayor';

export interface AlebrijeState {
  name: string;
  animal: AlebrijeAnimal;
  element: ElementType;
  polarity: 'Sol' | 'Luna';
  monthIndex: number; // 0-11
  hunger: number; // 0-100
  thirst: number; // 0-100
  daysCared: number;
  lastCareDate: string; // YYYY-MM-DD
  lastDecayAt: number; // timestamp ms
  ownedOrnaments: string[];
  equippedOrnaments: string[];
  hatched: boolean;
}

export interface ChestState {
  index: number;
  opened: boolean;
  rewardLabel?: string;
  rewardType?: 'empty' | 'petals_small' | 'petals_big' | 'spread_3' | 'day_candado' | 'chat_3' | 'double_petals' | 'ornament';
  rewardAmount?: number;
}

export interface ReadingHistoryItem {
  id: string;
  date: string;
  spreadType: string;
  theme: string;
  question: string;
  cards: Array<{ name: string; position: string; reversed: boolean }>;
  readingText: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: number;
  topic?: string;
}

export interface PurchaseRecord {
  productId: string;
  code: string;
  activatedAt: string;
  expiresAt?: string;
  priceUsd: number;
  country: CountryCode;
  sourceUtm?: Record<string, string>;
  refunded?: boolean;
}

export interface UserProfile {
  name: string;
  email: string;
  birthDate: string; // YYYY-MM-DD
  birthTime?: string; // HH:mm
  birthCity?: string;
  country: CountryCode;
  marketingConsent: boolean;
  isAdultConfirmed: boolean;
  createdAt: string;
  referralCode: string;
  referredBy?: string;
}

export interface AppState {
  onboarded: boolean;
  visitCount: number;
  notificationsAsked: boolean;
  notificationsEnabled: boolean;
  profile: UserProfile | null;

  // Gamification
  candleStreak: number;
  candleDimmed: boolean;
  lastCandleDate: string; // YYYY-MM-DD
  freeGraceWeekKey: string; // e.g. 2026-W52
  graceTokens: number;
  milestone7Claimed: boolean;
  milestone30Claimed: boolean;
  petals: number;
  petalsEarnedTotal: number;
  petalsSpentTotal: number;
  keys: number;
  doublePetalsNextDay: boolean;
  doublePetalsActiveDate: string;

  // Daily content cache
  dailyDate: string;
  dailyCardRevealed: boolean;
  dailyCardId: number;
  dailyCardReversed: boolean;
  dailyCardMessage: string;
  dailyHoroscope: string;
  dailySharedDate: string;
  chestsDate: string;
  chests: ChestState[];

  // Alebrije
  alebrije: AlebrijeState | null;

  // Spreads & Chat
  freeOneCardDate: string;
  spread3Credits: number;
  chatQuestionsUsedFree: number;
  chatExtraQuestions: number;
  chatMonthlyCount: number;
  chatMonthlyKey: string; // YYYY-MM
  chatHistory: ChatMessage[];
  readingHistory: ReadingHistoryItem[];

  // Unlocks & Purchases
  unlockedItems: Record<string, string | 'permanent'>; // productId -> ISO expiration or 'permanent'
  paseExpiresAt: string | null;
  purchases: PurchaseRecord[];
  refundedItems: string[];
  guiaExtrasRedeemed: string[];
  guiaBonusGranted: boolean;

  // Referrals & tracking
  invitedFriendsCount: number;
  utmParams: Record<string, string>;

  // Admin & UI preferences
  promoOn: boolean;
  selectedLogo: 'A' | 'B';
  topicStats: Record<string, number>;
  lastActiveAt: string;
  seenCandleDates: string[];
}
