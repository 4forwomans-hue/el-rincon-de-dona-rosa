export const DONA_ROSA_PHOTO_URL =
  'https://tu-2027-en-cartas.vercel.app/assets/cartas/dona-rosa-512.webp';

export function cardImageUrl(id: number): string {
  const safeId = Math.max(0, Math.min(77, Math.floor(id)));
  return `https://tu-2027-en-cartas.vercel.app/assets/cartas/${String(safeId).padStart(2, '0')}.webp`;
}

export interface TarotCard {
  id: number;
  name: string;
  arcana: 'mayor' | 'bastos' | 'copas' | 'espadas' | 'oros';
  roman?: string;
  num?: number;
  upright: string;
  reversed: string;
  keyword: string;
}

const MAJOR_ARCANA: Array<[string, string, string, string, string]> = [
  ['El Loco', '0', 'Nuevos comienzos, confianza y ligereza para dar el primer paso.', 'Impulsividad o duda; conviene respirar antes de saltar.', 'Apertura'],
  ['El Mago', 'I', 'Cuentas con recursos y claridad para empezar eso que sueñas.', 'Energía dispersa; enfoca tus fuerzas en una sola intención.', 'Intención'],
  ['La Sacerdotisa', 'II', 'Escucha tu voz interior antes de pedir respuestas afuera.', 'Desconexión de tu intuición o prisas que no te dejan sentir.', 'Intuición'],
  ['La Emperatriz', 'III', 'Tiempo de cuidado, creatividad y florecimiento sereno.', 'Autoexigencia excesiva; date permiso de descansar y nutrirte.', 'Abundancia'],
  ['El Emperador', 'IV', 'Orden, límites sanos y firmeza para sostener tu paz.', 'Rigidez o necesidad de control; suaviza la postura.', 'Estructura'],
  ['El Sumo Sacerdote', 'V', 'Sabiduría compartida, fe y aprendizajes que te sostienen.', 'Cuestiona costumbres heredadas que ya no te dan calma.', 'Tradición'],
  ['Los Enamorados', 'VI', 'Elecciones desde el corazón y armonía con tus valores.', 'Duda afectiva o falta de acuerdo contigo misma.', 'Elección'],
  ['El Carro', 'VII', 'Avance decidido cuando mente y corazón miran hacia el mismo lado.', 'Cansancio o falta de rumbo; detente a recalibrar.', 'Avance'],
  ['La Fuerza', 'VIII', 'Valentía serena, paciencia y dominio suave de tus emociones.', 'Desánimo pasajero; recuerda cuánta ternura te sostiene.', 'Serenidad'],
  ['El Ermitaño', 'IX', 'Pausa valiosa para reflexionar y hallar luz en el silencio.', 'Aislamiento innecesario; deja entrar una palabra amiga.', 'Sabiduría'],
  ['La Rueda de la Fortuna', 'X', 'Ciclos en movimiento; abraza el cambio con flexibilidad.', 'Resistencia a una etapa que pide renovación.', 'Ciclos'],
  ['La Justicia', 'XI', 'Equilibrio, verdad y coherencia entre lo que sientes y haces.', 'Sensación de desbalance; revisa tus acuerdos con calma.', 'Equilibrio'],
  ['El Colgado', 'XII', 'Cambiar de mirada te regala paz en medio de la espera.', 'Impaciencia por forzar lo que aún madura.', 'Perspectiva'],
  ['La Muerte', 'XIII', 'Cierre sano que abre espacio a una versión más liviana de ti.', 'Apego a lo que ya cumplió su ciclo en tu vida.', 'Renovación'],
  ['La Templanza', 'XIV', 'Moderación, calma y armonía paso a paso.', 'Excesos o prisas; busca el punto medio.', 'Armonía'],
  ['El Diablo', 'XV', 'Observa con compasión qué hábito o miedo te ata hoy.', 'Inicio de liberación al reconocer lo que ya no quieres cargar.', 'Conciencia'],
  ['La Torre', 'XVI', 'Una verdad clara derriba lo frágil para construir sobre firme.', 'Evitar un cambio necesario genera tensión acumulada.', 'Claridad'],
  ['La Estrella', 'XVII', 'Esperanza viva, alivio interior y fe en tu proceso.', 'Cansancio emocional; vuelve a las pequeñas luces del día.', 'Esperanza'],
  ['La Luna', 'XVIII', 'Emociones profundas y sueños; camina con prudencia y cariño.', 'Confusión que poco a poco se va disipando.', 'Misterio'],
  ['El Sol', 'XIX', 'Vitalidad, alegría sencilla y claridad que calienta el corazón.', 'Nubes pasajeras; recupera la gratitud por lo simple.', 'Alegría'],
  ['El Juicio', 'XX', 'Llamado a perdonarte y mirar tu camino con ojos nuevos.', 'Culpa o duda que impide abrazar tu renovación.', 'Despertar'],
  ['El Mundo', 'XXI', 'Plenitud, integración y cierre agradecido de una etapa.', 'Algo pequeño queda pendiente antes de cerrar con paz.', 'Plenitud'],
];

const SUIT_META: Record<'bastos' | 'copas' | 'espadas' | 'oros', { label: string; domain: string; keyword: string }> = {
  bastos: { label: 'Bastos', domain: 'proyectos y vitalidad', keyword: 'Fuego' },
  copas: { label: 'Copas', domain: 'emociones y vínculos', keyword: 'Emoción' },
  espadas: { label: 'Espadas', domain: 'pensamientos y claridad', keyword: 'Verdad' },
  oros: { label: 'Oros', domain: 'cuidado material y raíces', keyword: 'Tierra' },
};

const RANK_MEANINGS: Array<{ rank: string; num: number; up: string; rev: string }> = [
  { rank: 'As', num: 1, up: 'Una semilla luminosa se abre en tu camino de', rev: 'Una oportunidad pide paciencia antes de florecer en' },
  { rank: 'Dos', num: 2, up: 'Equilibrio, pausa consciente y elección serena en', rev: 'Indecisión que se aclara escuchando tu centro en' },
  { rank: 'Tres', num: 3, up: 'Crecimiento compartido y primeros frutos en', rev: 'Ajusta expectativas y cuida la colaboración en' },
  { rank: 'Cuatro', num: 4, up: 'Estabilidad, descanso merecido y refugio en', rev: 'Momento de soltar la rutina rígida en' },
  { rank: 'Cinco', num: 5, up: 'Un reto pasajero invita a aprender flexibilidad en', rev: 'Alivio gradual después de una etapa movida en' },
  { rank: 'Seis', num: 6, up: 'Armonía, apoyo mutuo y gratitud en', rev: 'Revisa el equilibrio entre dar y recibir en' },
  { rank: 'Siete', num: 7, up: 'Perseverancia y fe en tu proceso dentro de', rev: 'Elige tus batallas y simplifica tu energía en' },
  { rank: 'Ocho', num: 8, up: 'Movimiento constante y dedicación paciente en', rev: 'Baja el ritmo y revisa los detalles en' },
  { rank: 'Nueve', num: 9, up: 'Casi llegas a una etapa de madurez y fuerza en', rev: 'No cargues todo sola; pide apoyo en' },
  { rank: 'Diez', num: 10, up: 'Cierre de ciclo y responsabilidad compartida en', rev: 'Suelta el peso innecesario que acumulas en' },
  { rank: 'Sota', num: 11, up: 'Curiosidad fresca y mente aprendiz ante', rev: 'Prisa o despiste; escucha antes de actuar en' },
  { rank: 'Caballero', num: 12, up: 'Impulso valiente y movimiento activo en', rev: 'Reorienta tu dirección con más calma en' },
  { rank: 'Reina', num: 13, up: 'Madurez cálida, empatía y cuidado sabio en', rev: 'Vuelve a priorizar tu propio bienestar en' },
  { rank: 'Rey', num: 14, up: 'Serenidad, guía firme y maestría en', rev: 'Evita imponer rigor; cultiva la escucha en' },
];

export const TAROT_DECK: TarotCard[] = [
  ...MAJOR_ARCANA.map(([name, roman, upright, reversed, keyword], idx) => ({
    id: idx,
    name,
    arcana: 'mayor' as const,
    roman,
    upright,
    reversed,
    keyword,
  })),
  ...(['bastos', 'copas', 'espadas', 'oros'] as const).flatMap((suit, sIdx) =>
    RANK_MEANINGS.map((r, rIdx) => ({
      id: 22 + sIdx * 14 + rIdx,
      name: `${r.rank} de ${SUIT_META[suit].label}`,
      arcana: suit,
      num: r.num,
      upright: `${r.up} ${SUIT_META[suit].domain}.`,
      reversed: `${r.rev} ${SUIT_META[suit].domain}.`,
      keyword: SUIT_META[suit].keyword,
    }))
  ),
];

export function getCardById(id: number): TarotCard {
  return TAROT_DECK.find((c) => c.id === id) ?? TAROT_DECK[0];
}
