// =====================================================================
// CONSTANTES EDITABLES — El Rincón de Doña Rosa
// Edita aquí links de checkout (Cakto), códigos, precios, câmbio e IDs.
// =====================================================================

export const ADMIN_PIN = '2027';
export const PIXEL_ID = '000000000000000'; // Reemplazar con Meta Pixel ID real
export const CONTACT_EMAIL = '4forwomans@gmail.com';
export const BRAND_HANDLE = 'elrincondedonarosa';

// Interruptor inicial de promoción de lanzamiento (editable también en /admin)
export const PROMO_ON = true;
// Solo mostrar "antes US$ 30" cuando el precio lleno realmente haya sido practicado
export const SHOW_STRIKETHROUGH_BEFORE_PRICE = false;

export const CHAT_FREE_QUESTIONS = 2;
export const CHAT_MONTHLY_CAP = 300; // Teto técnico invisible para la usuaria

// Recompensas de pétalos (nunca vendidos por dinero)
export const PETALS_DAILY_CANDLE = 10;
export const PETALS_SHARE_CARD = 10;
export const PETALS_INVITE_FRIEND = 50;
export const PETALS_ALEBRIJE_FEED = 5;
export const PETALS_ALEBRIJE_WATER = 5;

// Costos en la Tienda (pétalos)
export const SHOP_ITEMS = [
  {
    id: 'candle_grace',
    titleKey: 'shop.item.candleGrace',
    descKey: 'shop.item.candleGraceDesc',
    cost: 50,
    kind: 'consumable' as const,
  },
  {
    id: 'spread_3_credit',
    titleKey: 'shop.item.spread3',
    descKey: 'shop.item.spread3Desc',
    cost: 100,
    kind: 'consumable' as const,
  },
  {
    id: 'candado_week',
    titleKey: 'shop.item.candadoWeek',
    descKey: 'shop.item.candadoWeekDesc',
    cost: 300,
    kind: 'unlock_week' as const,
  },
  {
    id: 'pase_month',
    titleKey: 'shop.item.paseMonth',
    descKey: 'shop.item.paseMonthDesc',
    cost: 900,
    kind: 'pase_30' as const,
  },
];

// Adornos para el alebrije (solo con pétalos o cofres, nunca dinero)
export const ALEBRIJE_ORNAMENTS = [
  { id: 'corona_flores', name: 'Corona de flores', desc: 'Cempasúchil y rosas de Oaxaca', cost: 40 },
  { id: 'collar_petalos', name: 'Collar de pétalos', desc: 'Tejido con pétalos dorados', cost: 55 },
  { id: 'papel_picado', name: 'Papel picado', desc: 'Acentos festivos de colores', cost: 75 },
  { id: 'aura_vela', name: 'Aura de vela', desc: 'Resplandor cálido protector', cost: 110 },
  { id: 'estrellas', name: 'Lluvia de estrellas', desc: 'Chispas celestes alrededor', cost: 150 },
] as const;

export type CountryCode = 'MX' | 'AR' | 'CO' | 'CL' | 'PE' | 'EC' | 'GT' | 'OT';

export interface CountryInfo {
  code: CountryCode;
  name: string;
  currency: 'MXN' | 'ARS' | 'COP' | 'CLP' | 'PEN' | 'USD';
  symbol: string;
  crisisLine: string;
}

export const COUNTRIES: CountryInfo[] = [
  { code: 'MX', name: 'México', currency: 'MXN', symbol: 'MX$', crisisLine: 'Línea de la Vida 800 911 2000' },
  { code: 'AR', name: 'Argentina', currency: 'ARS', symbol: 'AR$', crisisLine: '135 (CABA/GBA) o 0800 345 1435' },
  { code: 'CO', name: 'Colombia', currency: 'COP', symbol: 'CO$', crisisLine: 'Línea 192, opción 4' },
  { code: 'CL', name: 'Chile', currency: 'CLP', symbol: 'CL$', crisisLine: '*4141' },
  { code: 'PE', name: 'Perú', currency: 'PEN', symbol: 'S/', crisisLine: 'Línea 113, opción 5' },
  { code: 'EC', name: 'Ecuador', currency: 'USD', symbol: 'US$', crisisLine: '911' },
  { code: 'GT', name: 'Guatemala', currency: 'USD', symbol: 'US$', crisisLine: '110 / 122' },
  { code: 'OT', name: 'Otro país', currency: 'USD', symbol: 'US$', crisisLine: 'Emergencias local (911)' },
];

// Tabla fija de tipo de cambio aproximado respecto a USD
export const FX_RATES: Record<string, number> = {
  USD: 1,
  MXN: 20,
  ARS: 1200,
  COP: 4300,
  CLP: 980,
  PEN: 3.75,
};

// Precios individuales en USD
export const PRICES_USD: Record<string, number> = {
  tirada_3: 3,
  cruz_celta: 5,
  tema_amor: 3,
  tema_trabajo: 3,
  tema_dinero: 3,
  tema_familia: 3,
  tema_decision: 3,
  mapa_astral_2027: 5,
  prevision_cumpleanos: 4,
  compatibilidad: 5,
  alma_gemela: 4,
  constelacion_familiar: 5,
  matriz_destino: 5,
  ano_personal_2027: 3,
  numeros_repetidos: 3,
  angel_guarda: 3,
  numeros_biblia: 3,
  registros_akashicos: 5,
  rituales_especiales: 3,
  horoscopo_semanal_mensual: 3,
  calendario_lunar: 3,
  pack_chat_5: 3,
  pase_30_full: 30,
  pase_30_promo: 15,
  pase_1_ano: 80,
};

// Enlaces de checkout (reemplazar por los links reales de Cakto)
export const CHECKOUT_URLS: Record<string, string> = {
  tirada_3: 'https://pay.cakto.com.br/placeholder-tirada-3',
  cruz_celta: 'https://pay.cakto.com.br/placeholder-cruz-celta',
  tema_amor: 'https://pay.cakto.com.br/placeholder-tema-amor',
  tema_trabajo: 'https://pay.cakto.com.br/placeholder-tema-trabajo',
  tema_dinero: 'https://pay.cakto.com.br/placeholder-tema-dinero',
  tema_familia: 'https://pay.cakto.com.br/placeholder-tema-familia',
  tema_decision: 'https://pay.cakto.com.br/placeholder-tema-decision',
  mapa_astral_2027: 'https://pay.cakto.com.br/placeholder-mapa-astral-2027',
  prevision_cumpleanos: 'https://pay.cakto.com.br/placeholder-prevision-cumple',
  compatibilidad: 'https://pay.cakto.com.br/placeholder-compatibilidad',
  alma_gemela: 'https://pay.cakto.com.br/placeholder-alma-gemela',
  constelacion_familiar: 'https://pay.cakto.com.br/placeholder-constelacion',
  matriz_destino: 'https://pay.cakto.com.br/placeholder-matriz-destino',
  ano_personal_2027: 'https://pay.cakto.com.br/placeholder-ano-personal-2027',
  numeros_repetidos: 'https://pay.cakto.com.br/placeholder-numeros-repetidos',
  angel_guarda: 'https://pay.cakto.com.br/placeholder-angel-guarda',
  numeros_biblia: 'https://pay.cakto.com.br/placeholder-numeros-biblia',
  registros_akashicos: 'https://pay.cakto.com.br/placeholder-registros-akashicos',
  rituales_especiales: 'https://pay.cakto.com.br/placeholder-rituales',
  horoscopo_semanal_mensual: 'https://pay.cakto.com.br/placeholder-horoscopo-ext',
  calendario_lunar: 'https://pay.cakto.com.br/placeholder-calendario-lunar',
  pack_chat_5: 'https://pay.cakto.com.br/placeholder-chat-5',
  pase_30: 'https://pay.cakto.com.br/placeholder-pase-30',
  pase_1_ano: 'https://pay.cakto.com.br/placeholder-pase-1-ano',
};

// Códigos de desbloqueo por producto (fáciles de cambiar; en fase 2 se validan en servidor)
export const UNLOCK_CODES: Record<string, string[]> = {
  tirada_3: ['ROSA-3C-2027', 'GUIA-PRIMERA-TIRADA'], // Incluye extra del guía "Tu 2027 en Cartas"
  cruz_celta: ['ROSA-CELTA-2027'],
  tema_amor: ['ROSA-AMOR-2027'],
  tema_trabajo: ['ROSA-TRAB-2027'],
  tema_dinero: ['ROSA-DINE-2027'],
  tema_familia: ['ROSA-FAMI-2027'],
  tema_decision: ['ROSA-DECI-2027'],
  mapa_astral_2027: ['ROSA-MAPA-2027', 'GUIA-MAPA-2027'], // Incluye extra del guía "Tu 2027 en Cartas"
  prevision_cumpleanos: ['ROSA-CUMPLE-2027'],
  compatibilidad: ['ROSA-COMPAT-2027'],
  alma_gemela: ['ROSA-ALMA-2027'],
  constelacion_familiar: ['ROSA-CONST-2027'],
  matriz_destino: ['ROSA-MATRIZ-2027'],
  ano_personal_2027: ['ROSA-ANO-2027'],
  numeros_repetidos: ['ROSA-NUMS-2027'],
  angel_guarda: ['ROSA-ANGEL-2027'],
  numeros_biblia: ['ROSA-BIBLIA-2027'],
  registros_akashicos: ['ROSA-AKASH-2027'],
  rituales_especiales: ['ROSA-RITUAL-2027'],
  horoscopo_semanal_mensual: ['ROSA-HORO-2027'],
  calendario_lunar: ['ROSA-LUNA-2027'],
  pack_chat_5: ['ROSA-CHAT5-2027'],
  pase_7_regalo: ['GUIA-DOBLE-7DIAS'], // 3er código para compradoras de los 2 extras de "Tu 2027 en Cartas"
  pase_30: ['ROSA-PASE30-2027'],
  pase_1_ano: ['ROSA-PASEANO-2027'],
};

export interface CandadoDefinition {
  id: string;
  title: string;
  desc: string;
  category: 'Tarot' | 'Astrología' | 'Numerología' | 'Espiritualidad' | 'Chat';
  previewLines: string[];
  lockedPreviewLines: string[];
  needsBirthTime?: boolean;
  needsPartner?: boolean;
  needsNumberInput?: boolean;
}

export const CANDADOS: CandadoDefinition[] = [
  {
    id: 'tirada_3',
    title: 'Tirada de 3 cartas',
    desc: 'Pasado, presente y consejo de las cartas para tu camino.',
    category: 'Tarot',
    previewLines: [
      'Tu energía de pasado muestra aprendizajes que todavía resuenan en tus decisiones.',
      'En el presente se abre una invitación clara a escuchar tu intuición.',
    ],
    lockedPreviewLines: [
      'El consejo de Doña Rosa señala un paso concreto que puedes dar esta misma semana para soltar la duda.',
      'Al cierre recibirás una pregunta guía para reflexionar con calma frente a tu vela.',
    ],
  },
  {
    id: 'cruz_celta',
    title: 'Cruz Celta (10 cartas)',
    desc: 'Lectura profunda de diez cartas para una pregunta importante.',
    category: 'Tarot',
    previewLines: [
      'La Cruz Celta observa lo que está visible, lo que guardas en el corazón y el entorno que te acompaña.',
      'Es ideal cuando necesitas mirar una situación desde todos sus ángulos.',
    ],
    lockedPreviewLines: [
      'Recorre el cruce actual, raíces, pasado reciente, corona, futuro cercano, miedos, esperanzas y síntesis final.',
      'Incluye cierre compasivo y guía de acción en el tono de Doña Rosa.',
    ],
  },
  {
    id: 'tema_amor',
    title: 'Tirada de Amor',
    desc: 'Reflexión de cartas sobre vínculos, cariño y autocuidado afectivo.',
    category: 'Tarot',
    previewLines: [
      'El amor comienza en cómo te miras y te cuidas cuando nadie está viendo.',
      'Esta lectura observa tu disposición emocional hoy.',
    ],
    lockedPreviewLines: [
      'Explora qué patrones conviene honrar, qué heridas piden ternura y qué puedes decidir por tu paz.',
    ],
  },
  {
    id: 'tema_trabajo',
    title: 'Tirada de Trabajo',
    desc: 'Mirada simbólica sobre tu vocación, proyectos y clima laboral.',
    category: 'Tarot',
    previewLines: [
      'Tu camino laboral refleja tanto tus talentos como la energía con la que sostienes tus metas.',
    ],
    lockedPreviewLines: [
      'Descubre qué fortaleza priorizar, qué conversación pendiente aclarar y el próximo paso prudente.',
    ],
  },
  {
    id: 'tema_dinero',
    title: 'Tirada de Dinero y Abundancia',
    desc: 'Reflexión sobre tu relación con el merecimiento y el orden material.',
    category: 'Tarot',
    previewLines: [
      'La abundancia también se cultiva con claridad, gratitud y límites sanos.',
    ],
    lockedPreviewLines: [
      'Explora las creencias que hoy acompañan tus decisiones económicas desde el autoconocimiento.',
    ],
  },
  {
    id: 'tema_familia',
    title: 'Tirada de Familia',
    desc: 'Una mirada tierna hacia el hogar, tus lazos y tus raíces.',
    category: 'Tarot',
    previewLines: [
      'En la familia convivimos con memorias compartidas y también con deseos de libertad propia.',
    ],
    lockedPreviewLines: [
      'Identifica qué cuidar con dulzura y qué límite amoroso te devuelve tranquilidad.',
    ],
  },
  {
    id: 'tema_decision',
    title: 'Tirada de Una Decisión',
    desc: 'Claridad simbólica cuando estás frente a dos caminos.',
    category: 'Tarot',
    previewLines: [
      'No se trata de adivinar un futuro fijo, sino de reconocer qué camino habla con tu verdad.',
    ],
    lockedPreviewLines: [
      'Compara la energía de avanzar, esperar o transformar tu elección actual.',
    ],
  },
  {
    id: 'mapa_astral_2027',
    title: 'Tu Mapa Astral 2027',
    desc: 'Signo solar, lunar, ascendente y la guía astrológica de tu año.',
    category: 'Astrología',
    previewLines: [
      'Tu carta astral combina la luz del Sol, la sensibilidad de la Luna y el horizonte de tu Ascendente.',
      'Con tu hora y ciudad de nacimiento calculamos tu cielo base.',
    ],
    lockedPreviewLines: [
      'Incluye los tránsitos principales para tu año 2027, tus meses de introspección y tu intención guía.',
    ],
    needsBirthTime: true,
  },
  {
    id: 'prevision_cumpleanos',
    title: 'Previsión de Cumpleaños',
    desc: 'Tu año personal de cumpleaños a cumpleaños en cuatro etapas.',
    category: 'Astrología',
    previewLines: [
      'Cada vuelta al Sol abre un ciclo distinto que merece recibirse con gratitud y propósito.',
    ],
    lockedPreviewLines: [
      'Conoce los cuatro trimestres simbólicos desde tu último cumpleaños hasta el próximo.',
    ],
  },
  {
    id: 'compatibilidad',
    title: 'Compatibilidad',
    desc: 'Afinidad simbólica entre tu fecha y la de otra persona.',
    category: 'Astrología',
    previewLines: [
      'Cuando dos caminos se encuentran, sus elementos y números crean una danza única.',
    ],
    lockedPreviewLines: [
      'Lee los puntos de armonía, los retos para cuidar con paciencia y una reflexión enfocada en ti.',
    ],
    needsPartner: true,
  },
  {
    id: 'alma_gemela',
    title: 'Alma Gemela',
    desc: 'Qué tipo de vínculo atraes y qué deseas construir desde la calma.',
    category: 'Astrología',
    previewLines: [
      'Más allá de idealizaciones, tu carta habla del tipo de compañía que hace florecer tu paz.',
    ],
    lockedPreviewLines: [
      'Descubre las cualidades afectivas que hoy valoras y una invitación para abrir espacio sano.',
    ],
  },
  {
    id: 'constelacion_familiar',
    title: 'Constelación Familiar',
    desc: 'Autoconocimiento sobre lazos familiares: qué reconectar y qué soltar.',
    category: 'Espiritualidad',
    previewLines: [
      'Honrar nuestras raíces también implica elegir qué cargas ya no necesitamos llevar.',
    ],
    lockedPreviewLines: [
      'Reflexión guiada sobre lealtades invisibles, gratitud ancestral y tu lugar propio en el sistema.',
    ],
  },
  {
    id: 'matriz_destino',
    title: 'Matriz del Destino',
    desc: 'Numerología pitagórica y arcanos personales por tu fecha.',
    category: 'Numerología',
    previewLines: [
      'Tu fecha de nacimiento guarda una vibración única que se lee como un mapa simbólico.',
    ],
    lockedPreviewLines: [
      'Conoce tu número de Camino de Vida, tu don central, tu aprendizaje y tu energía de integración.',
    ],
  },
  {
    id: 'ano_personal_2027',
    title: 'Tu Año Personal 2027',
    desc: 'La vibración numerológica que te acompaña durante todo 2027.',
    category: 'Numerología',
    previewLines: [
      'Cada año del calendario activa un número personal distinto según tu día y mes.',
    ],
    lockedPreviewLines: [
      'Incluye la palabra guía de tu 2027, aprendizajes clave y un pequeño ritual de inicio.',
    ],
  },
  {
    id: 'numeros_repetidos',
    title: 'Números Repetidos',
    desc: 'Significado reflexivo de 11:11, 22:22, 333 y las horas que ves.',
    category: 'Numerología',
    previewLines: [
      'Cuando una secuencia llama tu atención, es un bonito recordatorio para detenerte y respirar.',
    ],
    lockedPreviewLines: [
      'Escribe la secuencia que estás viendo y recibe el mensaje simbólico que Doña Rosa prepara para ti.',
    ],
    needsNumberInput: true,
  },
  {
    id: 'angel_guarda',
    title: 'Tu Ángel de la Guarda',
    desc: 'Tu ángel por fecha de nacimiento, cualidades, oración y mensaje.',
    category: 'Espiritualidad',
    previewLines: [
      'La tradición de los 72 ángeles asigna un nombre y una virtud luminosa a cada fecha del año.',
    ],
    lockedPreviewLines: [
      'Recibe una oración original dedicada a tu ángel y un mensaje de consuelo y fortaleza.',
    ],
  },
  {
    id: 'numeros_biblia',
    title: 'Los Números de la Biblia',
    desc: 'Tu número personal y pasajes simbólicos que conversan con él.',
    category: 'Numerología',
    previewLines: [
      'En la tradición bíblica, los números guardan mensajes de fe, perseverancia y renovación.',
    ],
    lockedPreviewLines: [
      'Descubre el significado espiritual de tu número y reflexiones inspiradas en versículos.',
    ],
  },
  {
    id: 'registros_akashicos',
    title: 'Registros Akáshicos · Propósito del Alma',
    desc: 'Reflexión profunda sobre dones, vocación y sentido interior.',
    category: 'Espiritualidad',
    previewLines: [
      'Escuchar el propósito del alma no es descifrar un destino rígido, sino recordar qué te da vida.',
    ],
    lockedPreviewLines: [
      'Incluye preguntas contemplativas sobre tus dones, tu servicio y lo que deseas sembrar.',
    ],
  },
  {
    id: 'rituales_especiales',
    title: 'Rituales de Año Nuevo y Cumpleaños',
    desc: 'Rituales sencillos y personalizados según tu signo y número.',
    category: 'Espiritualidad',
    previewLines: [
      'Una vela, un vaso de agua limpia y un papel con intención bastan para honrar un nuevo ciclo.',
    ],
    lockedPreviewLines: [
      'Paso a paso simbólico de Año Nuevo y de Cumpleaños adaptado a tu elemento zodiacal.',
    ],
  },
  {
    id: 'horoscopo_semanal_mensual',
    title: 'Horóscopo Semanal y Mensual',
    desc: 'Días de suerte, números mágicos y colores de la abundancia.',
    category: 'Astrología',
    previewLines: [
      'Tu signo dialoga con las lunaciones de este mes marcando momentos de siembra y descanso.',
    ],
    lockedPreviewLines: [
      'Consulta tu lectura semanal y mensual ampliada con colores, días clave e intención.',
    ],
  },
  {
    id: 'calendario_lunar',
    title: 'Calendario Lunar con Rituales',
    desc: 'Las próximas fases de la luna calculadas en vivo y un ritual por fase.',
    category: 'Astrología',
    previewLines: [
      'Con astronomía real calculamos Luna Nueva, Cuarto Creciente, Luna Llena y Cuarto Menguante.',
    ],
    lockedPreviewLines: [
      'Recibe fechas exactas del mes y un ritual breve y tierno para acompañar cada fase.',
    ],
  },
  {
    id: 'pack_chat_5',
    title: 'Pack Chat 5 preguntas',
    desc: '5 preguntas adicionales para conversar con Doña Rosa.',
    category: 'Chat',
    previewLines: [
      'Conversa con calma sobre tarot, astrología, ángeles, numerología o autocuidado.',
    ],
    lockedPreviewLines: [
      'Las 5 preguntas se suman de inmediato a tu saldo del chat con Doña Rosa.',
    ],
  },
];
