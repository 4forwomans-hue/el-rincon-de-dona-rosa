import * as Astronomy from 'astronomy-engine';
import type { ElementType } from '../types/app';

export interface ZodiacSignInfo {
  name: string;
  element: ElementType;
  symbol: string;
  luckyColor: string;
}

const ZODIAC_LIST: ZodiacSignInfo[] = [
  { name: 'Aries', element: 'Fuego', symbol: '♈', luckyColor: 'Rojo granada' },
  { name: 'Tauro', element: 'Tierra', symbol: '♉', luckyColor: 'Verde jade' },
  { name: 'Géminis', element: 'Aire', symbol: '♊', luckyColor: 'Amarillo cempasúchil' },
  { name: 'Cáncer', element: 'Agua', symbol: '♋', luckyColor: 'Blanco perla' },
  { name: 'Leo', element: 'Fuego', symbol: '♌', luckyColor: 'Dorado solar' },
  { name: 'Virgo', element: 'Tierra', symbol: '♍', luckyColor: 'Crema natural' },
  { name: 'Libra', element: 'Aire', symbol: '♎', luckyColor: 'Rosa mexicano' },
  { name: 'Escorpio', element: 'Agua', symbol: '♏', luckyColor: 'Vino profundo' },
  { name: 'Sagitario', element: 'Fuego', symbol: '♐', luckyColor: 'Morado ciruela' },
  { name: 'Capricornio', element: 'Tierra', symbol: '♑', luckyColor: 'Azul cobalto' },
  { name: 'Acuario', element: 'Aire', symbol: '♒', luckyColor: 'Turquesa' },
  { name: 'Piscis', element: 'Agua', symbol: '♓', luckyColor: 'Lila suave' },
];

export function getZodiacByMonthDay(month: number, day: number): ZodiacSignInfo {
  const md = month * 100 + day;
  if (md >= 321 && md <= 419) return ZODIAC_LIST[0]; // Aries
  if (md >= 420 && md <= 520) return ZODIAC_LIST[1]; // Tauro
  if (md >= 521 && md <= 620) return ZODIAC_LIST[2]; // Géminis
  if (md >= 621 && md <= 722) return ZODIAC_LIST[3]; // Cáncer
  if (md >= 723 && md <= 822) return ZODIAC_LIST[4]; // Leo
  if (md >= 823 && md <= 922) return ZODIAC_LIST[5]; // Virgo
  if (md >= 923 && md <= 1022) return ZODIAC_LIST[6]; // Libra
  if (md >= 1023 && md <= 1121) return ZODIAC_LIST[7]; // Escorpio
  if (md >= 1122 && md <= 1221) return ZODIAC_LIST[8]; // Sagitario
  if (md >= 1222 || md <= 119) return ZODIAC_LIST[9]; // Capricornio
  if (md >= 120 && md <= 218) return ZODIAC_LIST[10]; // Acuario
  return ZODIAC_LIST[11]; // Piscis
}

export function getZodiacFromBirthDate(birthDate: string): ZodiacSignInfo {
  const parts = birthDate.split('-').map(Number);
  if (parts.length !== 3 || parts.some(Number.isNaN)) return ZODIAC_LIST[0];
  return getZodiacByMonthDay(parts[1], parts[2]);
}

export function getZodiacFromLongitude(deg: number): ZodiacSignInfo {
  const normalized = ((deg % 360) + 360) % 360;
  return ZODIAC_LIST[Math.floor(normalized / 30)];
}

export function getMoonPhaseInfo(date = new Date()): { angle: number; name: string; illumination: number } {
  const angle = Astronomy.MoonPhase(date);
  const illum = Astronomy.Illumination(Astronomy.Body.Moon, date).phase_fraction;
  let name = 'Luna Creciente';
  if (angle < 22 || angle >= 338) name = 'Luna Nueva';
  else if (angle < 68) name = 'Luna Creciente';
  else if (angle < 112) name = 'Cuarto Creciente';
  else if (angle < 158) name = 'Gibosa Creciente';
  else if (angle < 202) name = 'Luna Llena';
  else if (angle < 248) name = 'Gibosa Menguante';
  else if (angle < 292) name = 'Cuarto Menguante';
  else name = 'Luna Menguante';
  return { angle, name, illumination: Math.round(illum * 100) };
}

export function isMercuryRetrograde(date = new Date()): boolean {
  const today = Astronomy.GeoVector(Astronomy.Body.Mercury, date, true);
  const yesterday = Astronomy.GeoVector(Astronomy.Body.Mercury, new Date(date.getTime() - 86400000), true);
  const e1 = Astronomy.Ecliptic(yesterday).elon;
  const e2 = Astronomy.Ecliptic(today).elon;
  let delta = e2 - e1;
  if (delta > 180) delta -= 360;
  if (delta < -180) delta += 360;
  return delta < 0;
}

export interface SkyAlert {
  id: string;
  title: string;
  dateLabel: string;
  description: string;
  ritual: string;
}

export function getCurrentSkyAlerts(now = new Date()): SkyAlert[] {
  const alerts: SkyAlert[] = [];
  const moon = getMoonPhaseInfo(now);

  if (moon.name === 'Luna Llena') {
    alerts.push({
      id: 'full_moon',
      title: 'Luna Llena en lo alto',
      dateLabel: `Iluminación ${moon.illumination}%`,
      description: 'Tiempo de agradecer, soltar lo que ya pesó y cerrar pendientes con ternura.',
      ritual: 'Enciende una vela blanca, escribe en un papel lo que agradeces y guarda el papel bajo un vaso con agua durante la noche.',
    });
  } else if (moon.name === 'Luna Nueva') {
    alerts.push({
      id: 'new_moon',
      title: 'Luna Nueva: ciclo de siembra',
      dateLabel: `Iluminación ${moon.illumination}%`,
      description: 'La noche oscura invita al silencio y a sembrar tres intenciones sencillas.',
      ritual: 'Respira profundo frente a tu vela y escribe tres deseos para cuidar con constancia este mes.',
    });
  }

  if (isMercuryRetrograde(now)) {
    alerts.push({
      id: 'mercury_rx',
      title: 'Mercurio retrógrado',
      dateLabel: 'Cielo actual',
      description: 'Invita a releer, pausar antes de responder y revisar con cariño lo que quedó pendiente.',
      ritual: 'Antes de enviar un mensaje importante hoy, respira tres veces y reléelo en voz baja.',
    });
  }

  try {
    const nextLunar = Astronomy.SearchLunarEclipse(now);
    const daysToLunar = (nextLunar.peak.date.getTime() - now.getTime()) / 86400000;
    if (daysToLunar >= -1 && daysToLunar <= 14) {
      alerts.push({
        id: 'lunar_eclipse',
        title: 'Eclipse lunar próximo',
        dateLabel: nextLunar.peak.date.toLocaleDateString('es-MX', { day: 'numeric', month: 'long' }),
        description: 'Los eclipses invitan a observar cambios internos con serenidad, sin apuros.',
        ritual: 'Dedica 5 minutos de calma esta noche, agradece tu camino y bebe un vaso de agua limpia.',
      });
    }
  } catch {
    // ignore eclipse edge cases
  }

  if (alerts.length === 0) {
    // Show upcoming New or Full moon alert as gentle sky update
    const nextFull = Astronomy.SearchMoonPhase(180, now, 35);
    const nextNew = Astronomy.SearchMoonPhase(0, now, 35);
    const useFull =
      nextFull && nextNew
        ? nextFull.date.getTime() < nextNew.date.getTime()
        : Boolean(nextFull);
    const target = useFull ? nextFull : nextNew;
    if (target) {
      const label = target.date.toLocaleDateString('es-MX', { day: 'numeric', month: 'long' });
      alerts.push({
        id: useFull ? 'next_full' : 'next_new',
        title: useFull ? 'Próxima Luna Llena' : 'Próxima Luna Nueva',
        dateLabel: `${label} · Hoy: ${moon.name}`,
        description: useFull
          ? 'Se acerca una luna ideal para agradecer lo vivido y soltar cansancios.'
          : 'Se acerca una luna propicia para el descanso y las nuevas intenciones.',
        ritual: 'Prepara una hoja de papel y tu vela favorita para recibir la lunación con calma.',
      });
    }
  }

  return alerts;
}

export interface LunarCalendarEvent {
  phase: string;
  date: Date;
  dateLabel: string;
  ritual: string;
}

export function getUpcomingLunarCalendar(now = new Date()): LunarCalendarEvent[] {
  const targets: Array<{ deg: number; phase: string; ritual: string }> = [
    { deg: 0, phase: 'Luna Nueva', ritual: 'Escribe 3 intenciones sencillas en presente y enciende tu vela.' },
    { deg: 90, phase: 'Cuarto Creciente', ritual: 'Elige un solo paso pequeño y concreto hacia tu intención.' },
    { deg: 180, phase: 'Luna Llena', ritual: 'Agradece en voz baja lo que floreció y suelta un pendiente.' },
    { deg: 270, phase: 'Cuarto Menguante', ritual: 'Ordena un cajón o rincón de tu casa para liberar energía.' },
  ];

  const events: LunarCalendarEvent[] = [];
  for (const t of targets) {
    const found = Astronomy.SearchMoonPhase(t.deg, now, 35);
    if (found) {
      events.push({
        phase: t.phase,
        date: found.date,
        dateLabel: found.date.toLocaleDateString('es-MX', { weekday: 'short', day: 'numeric', month: 'long' }),
        ritual: t.ritual,
      });
    }
  }
  return events.sort((a, b) => a.date.getTime() - b.date.getTime());
}

export function computeNatalSnapshot(birthDate: string, birthTime?: string): {
  sunSign: string;
  moonSign: string;
  ascendantApprox: string;
} {
  const [y, m, d] = birthDate.split('-').map(Number);
  const [hh, mm] = (birthTime || '12:00').split(':').map(Number);
  const safeDate = new Date(Date.UTC(y || 1990, (m || 1) - 1, d || 1, hh || 12, mm || 0));

  const sunEcl = Astronomy.SunPosition(safeDate).elon;
  const moonVec = Astronomy.GeoVector(Astronomy.Body.Moon, safeDate, true);
  const moonEcl = Astronomy.Ecliptic(moonVec).elon;

  // Gentle approximate ascendant shift based on local birth hour (every 2 hours shifts 1 sign from Sun)
  const hourOffset = (((hh || 12) + (mm || 0) / 60) - 6) * 15;
  const ascLon = (sunEcl + hourOffset + 360) % 360;

  return {
    sunSign: getZodiacFromLongitude(sunEcl).name,
    moonSign: getZodiacFromLongitude(moonEcl).name,
    ascendantApprox: birthTime ? getZodiacFromLongitude(ascLon).name : 'Requiere hora de nacimiento',
  };
}
