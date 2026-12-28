import { PIXEL_ID } from '../config/constants';

export type PixelEventName =
  | 'PageView'
  | 'CompleteRegistration'
  | 'VelaEncendida'
  | 'CartaDelDia'
  | 'CofreAbierto'
  | 'AlebrijeAlimentado'
  | 'CandadoVisto'
  | 'InitiateCheckout'
  | 'CodigoCanjeado'
  | 'ChatPregunta'
  | 'Compartir'
  | 'InvitarAmiga'
  | 'InstalarApp';

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
    _fbq?: unknown;
  }
}

export function initMetaPixel(): void {
  if (typeof window === 'undefined' || !PIXEL_ID || PIXEL_ID === '000000000000000') {
    return;
  }
  if (window.fbq) return;

  const fbq = function (...args: unknown[]) {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const f = fbq as any;
    if (f.callMethod) {
      f.callMethod(...args);
    } else {
      f.queue.push(args);
    }
  };
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  (fbq as any).push = fbq;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  (fbq as any).loaded = true;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  (fbq as any).version = '2.0';
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  (fbq as any).queue = [];
  window.fbq = fbq;

  const script = document.createElement('script');
  script.async = true;
  script.src = 'https://connect.facebook.net/en_US/fbevents.js';
  document.head.appendChild(script);
  window.fbq('init', PIXEL_ID);
}

export function trackPixelEvent(
  eventName: PixelEventName,
  country: string,
  extra: Record<string, unknown> = {}
): void {
  if (typeof window === 'undefined') return;
  const payload = { ...extra, country: country || 'OT' };
  if (window.fbq) {
    const standardEvents = new Set(['PageView', 'CompleteRegistration', 'InitiateCheckout']);
    if (standardEvents.has(eventName)) {
      window.fbq('track', eventName, payload);
    } else {
      window.fbq('trackCustom', eventName, payload);
    }
  }
}

export function captureFirstVisitUtm(): Record<string, string> {
  if (typeof window === 'undefined') return {};
  const params = new URLSearchParams(window.location.search);
  const captured: Record<string, string> = {};
  const keys = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term', 'fbclid', 'ref'];
  for (const key of keys) {
    const value = params.get(key);
    if (value) captured[key] = value;
  }
  return captured;
}

export function appendUtmToCheckoutUrl(baseUrl: string, utm: Record<string, string>, country: string): string {
  try {
    const url = new URL(baseUrl);
    Object.entries(utm).forEach(([k, v]) => {
      if (v) url.searchParams.set(k, v);
    });
    url.searchParams.set('country', country);
    return url.toString();
  } catch {
    return baseUrl;
  }
}
