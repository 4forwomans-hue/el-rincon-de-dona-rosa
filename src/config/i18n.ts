// Objeto central de traducciones (i18n).
// Preparado para agregar portugués ('pt') en el futuro sin rehacer componentes.
export type Locale = 'es';

export const TRANSLATIONS = {
  es: {
    brand: 'El Rincón de Doña Rosa',
    donaRosaTagline: 'Doña Rosa es la guía espiritual creada por El Rincón de Doña Rosa para acompañarte.',
    legalFooterNotice:
      'Las lecturas de El Rincón de Doña Rosa son para reflexión, autoconocimiento y entretenimiento. No predicen el futuro ni sustituyen la ayuda de profesionales de salud, psicología, derecho o finanzas.',
    nav: {
      inicio: 'Inicio',
      tiradas: 'Tiradas',
      chat: 'Doña Rosa',
      candados: 'Candados',
      tienda: 'Tienda',
    },
    common: {
      continue: 'Continuar',
      back: 'Volver',
      close: 'Cerrar',
      save: 'Guardar',
      cancel: 'Cancelar',
      share: 'Compartir',
      unlock: 'Desbloquear',
      haveCode: 'Tengo un código',
      gift: 'Regalar a alguien',
      approx: 'aprox.',
      priceDisclaimer: 'El precio final en tu moneda lo confirma la página de pago.',
      loading: 'Consultando con calma...',
      offlineBanner: 'Sin conexión — mostrando el contenido guardado en tu dispositivo.',
      installApp: 'Instalar app',
    },
    onboarding: {
      welcomeText: 'Bienvenida a mi rincón, mija. Aquí cada día las cartas, los astros y tu ángel tienen algo para ti.',
      startBtn: 'Entrar al rincón',
      formTitle: 'Cuéntame un poco de ti',
      formSubtitle: 'Solo lo necesario para preparar tu carta, tu ángel y tu alebrije. Tu hora y ciudad se piden únicamente si abres tu Mapa Astral.',
      nameLabel: 'Tu nombre',
      namePlaceholder: 'Ej. María o Lucía',
      birthDateLabel: 'Fecha de nacimiento',
      countryLabel: 'Tu país',
      emailLabel: 'Tu correo electrónico',
      emailHelper: 'Para guardar tus compras y recuperar tu acceso en este dispositivo.',
      consentMessages: 'Acepto recibir mensajes de Doña Rosa',
      ageConfirm: 'Confirmo que soy mayor de 18 años',
      candleTitle: 'Enciende tu primera vela',
      candleSubtitle: 'Toca la vela para iluminar tu rincón y abrir tu camino de hoy.',
      candleBtn: 'Encender mi vela',
      dailyTitle: 'Tus mensajes de hoy',
      chestTitle: 'Tu primer cofre de regalo',
      chestSubtitle: 'Este primer cofre es gratis. Ábrelo y mira qué pétalos te esperan.',
      chestBtn: 'Abrir mi cofre',
      alebrijeIntro: 'Mija, los astros te mandan a tu alebrije',
      alebrijeNamePlaceholder: 'Ponle un nombre...',
      alebrijeFeedBtn: 'Alimentarlo gratis',
      farewell: 'Mija, mañana te espera otro cofre.',
      enterHomeBtn: 'Ir a mi rincón',
    },
    home: {
      streakDays: 'días seguidos',
      petals: 'pétalas',
      keys: 'llaves',
      cardOfTheDay: 'Carta del Día',
      tapToReveal: 'Toca la carta para revelarla',
      angelOfTheDay: 'Ángel del Día',
      luckyNumber: 'Número de la Suerte',
      horoscopeTitle: 'Horóscopo del día',
      chestsTitle: 'Tus 3 cofres de hoy',
      chestsSubtitle: 'Usa tus llaves ganadas al encender tu vela.',
      chestEmpty: 'Hoy este cofre guardó silencio...',
      skyAlertsTitle: 'Alertas del cielo',
      shareRewardDone: 'Ya recibiste tus +10 pétalas de hoy por compartir.',
      shareRewardBtn: 'Compartir (+10 pétalas)',
      inviteTitle: 'Invita a una amiga',
      inviteDesc: 'Si se registra con tu enlace ganas 3 días de Pase Completo y 50 pétalas. Si compra algo, ganas 1 semana de Pase Completo.',
      inviteCopy: 'Copiar enlace',
      inviteCopied: 'Enlace copiado',
    },
    shop: {
      title: 'Tienda de pétalas',
      subtitle: 'Las pétalas, llaves y cofres nunca se venden por dinero: solo se ganan viviendo tu rincón cada día.',
      missing: 'Te faltan',
      redeem: 'Canjear',
      enough: 'Listo para canjear',
      ornamentsTitle: 'Adornos para tu alebrije',
      owned: 'Ya lo tienes',
      equip: 'Poner',
      equipped: 'Puesto',
      item: {
        candleGrace: 'Perdón de la vela',
        candleGraceDesc: 'Protege tu racha si faltas un día y ya usaste tu perdón semanal.',
        spread3: 'Tirada de 3 cartas',
        spread3Desc: 'Desbloquea un crédito para pasado, presente y consejo.',
        candadoWeek: '1 semana de un candado',
        candadoWeekDesc: 'Elige cualquier candado para disfrutarlo por 7 días.',
        paseMonth: '1 mes del Pase Completo',
        paseMonthDesc: 'Todos los candados y chat amplio durante 30 días.',
      },
    },
    alebrije: {
      title: 'Tu Alebrije',
      sadMessage: 'Tu alebrije te extraña',
      feed: 'Alimentar',
      water: 'Dar agua',
      hunger: 'Hambre',
      thirst: 'Sede',
      daysCared: 'Días bien cuidado',
      stage: 'Etapa',
      element: 'Elemento',
      bornOf: 'Espíritu',
      delSol: 'del Sol',
      deLaLuna: 'de la Luna',
    },
    legal: {
      terms: 'Términos',
      privacy: 'Privacidad',
      refunds: 'Reembolsos',
      contact: 'Contacto',
    },
  },
} as const;

export function t(path: string, locale: Locale = 'es'): string {
  const parts = path.split('.');
  let current: unknown = TRANSLATIONS[locale];
  for (const part of parts) {
    if (current && typeof current === 'object' && part in (current as Record<string, unknown>)) {
      current = (current as Record<string, unknown>)[part];
    } else {
      return path;
    }
  }
  return typeof current === 'string' ? current : path;
}
