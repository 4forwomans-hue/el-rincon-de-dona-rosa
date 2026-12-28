export interface AngelInfo {
  id: number;
  name: string;
  quality: string;
  prayer: string;
}

const ANGEL_ENTRIES: Array<[string, string, string]> = [
  ['Vehuiah', 'Valentía para empezar', 'Ángel Vehuiah, enciende en mí un corazón dispuesto y sereno. Ayúdame a dar el primer paso con fe y sin miedo. Que mi intención sea clara y bondadosa hoy.'],
  ['Jeliel', 'Paz y ternura', 'Ángel Jeliel, envuelve mis palabras de dulzura y calma. Que donde haya tensión pueda sembrar escucha. Guarda la armonía en mi casa y en mi corazón.'],
  ['Sitael', 'Gratitud y constancia', 'Ángel Sitael, enséñame a construir paso a paso con gratitud. Fortalece mi paciencia cuando el camino parece largo. Bendice el esfuerzo sincero de mis manos.'],
  ['Elemiah', 'Claridad en los viajes', 'Ángel Elemiah, acompáñame en los cambios y caminos nuevos. Aparta la inquietud y muéstrame señales de serenidad. Que sepa reconocer el bien en cada encuentro.'],
  ['Mahasiah', 'Reconciliación interior', 'Ángel Mahasiah, regálame humildad para aprender de mis errores. Llena de paz los recuerdos que hoy pesan. Enséñame a vivir en sencillez y perdón.'],
  ['Lelahel', 'Luz y descanso', 'Ángel Lelahel, ilumina mis pensamientos con claridad tranquila. Ayúdame a cuidar mi cuerpo y mi descanso con amor. Que la esperanza renazca en este día.'],
  ['Achaiah', 'Paciencia sabia', 'Ángel Achaiah, regálame calma para comprender lo que hoy no entiendo. Acompaña mi aprendizaje con mente serena. Que la prisa no robe mi alegría.'],
  ['Cahetel', 'Abundancia agradecida', 'Ángel Cahetel, bendice mi trabajo y el sustento de mi mesa. Recuérdame agradecer cada pequeño fruto recibido. Que siempre sepa compartir con el corazón abierto.'],
  ['Haziel', 'Perdón y compasión', 'Ángel Haziel, ablanda mi mirada hacia mí y hacia los demás. Enséñame a soltar rencores antiguos con amor. Llena mi camino de misericordia sincera.'],
  ['Aladiah', 'Renovación suave', 'Ángel Aladiah, acompáñame a soltar la culpa y volver a empezar. Que mi espíritu encuentre alivio y frescura hoy. Renueva mi fe en la bondad de la vida.'],
  ['Lauviah', 'Serenidad del alma', 'Ángel Lauviah, calma el ruido de mis pensamientos. Concédeme una noche tranquila y un despertar agradecido. Que mi corazón encuentre refugio en la paz.'],
  ['Hahaiah', 'Refugio y discreción', 'Ángel Hahaiah, sé abrigo en los días de incertidumbre. Enséñame a guardar en silencio lo que aún está floreciendo. Protege mi calma interior con ternura.'],
  ['Iezalel', 'Fidelidad y unión', 'Ángel Iezalel, bendice la amistad verdadera y la palabra cumplida. Ayúdame a escuchar con atención a quienes amo. Que la lealtad comience siempre en mí misma.'],
  ['Mebahel', 'Justicia serena', 'Ángel Mebahel, guía mis pasos hacia la verdad y el respeto. Dame firmeza sin dureza para poner límites claros. Que la rectitud acompañe mis decisiones.'],
  ['Hariel', 'Pureza de intención', 'Ángel Hariel, limpia mis pensamientos de dudas innecesarias. Despierta en mí el deseo de hacer las cosas con cariño. Que mi día refleje luz y sencillez.'],
  ['Hakamiah', 'Honor y lealtad', 'Ángel Hakamiah, fortalece mi palabra y mi integridad. Ayúdame a mantener el ánimo cuando algo cuesta. Que actúe siempre con nobleza de corazón.'],
  ['Lauviah II', 'Intuición despierta', 'Ángel Lauviah, afina mi sensibilidad para escuchar lo verdadero. Acompaña mis sueños y reflexiones de hoy. Que el descanso traiga respuestas claras.'],
  ['Caliel', 'Verdad y consuelo', 'Ángel Caliel, tráeme serenidad cuando siento injusticia o duda. Ilumina lo que hoy parece confuso. Sostén mi confianza en que todo encuentra su orden.'],
  ['Leuviah', 'Memoria agradecida', 'Ángel Leuviah, ayúdame a recordar los aprendizajes que me hicieron fuerte. Suelta de mi mente lo que ya no sirve. Que la experiencia se vuelva dulzura.'],
  ['Pahaliah', 'Fe y propósito', 'Ángel Pahaliah, fortalece mi espíritu en momentos de prueba. Recuérdame el valor de caminar con honestidad. Que encuentre sentido en cada pequeño gesto.'],
  ['Nelchael', 'Deseo de aprender', 'Ángel Nelchael, abre mi mente a enseñanzas nuevas y luminosas. Ayúdame a soltar prejuicios y miedos antiguos. Que la sabiduría acompañe mis palabras.'],
  ['Yeiayel', 'Buen rumbo', 'Ángel Yeiayel, ilumina mis pasos en los proyectos que emprendo. Acércame a personas honestas y de buen corazón. Que la prudencia guíe mi caminar.'],
  ['Melahel', 'Cuidado y alivio', 'Ángel Melahel, inspira en mí hábitos que cuiden mi bienestar. Recuérdame beber agua, respirar y descansar con calma. Llena mi entorno de frescura.'],
  ['Haheuiah', 'Protección del hogar', 'Ángel Haheuiah, cuida mi entrada y mi salida en este día. Rodea mi casa de tranquilidad y buena voluntad. Que nunca falte el amparo en mi camino.'],
  ['Nith-Haiah', 'Sabiduría tranquila', 'Ángel Nith-Haiah, bendice mis momentos de oración y silencio. Enséñame a distinguir el consejo sabio del ruido. Que la paz hable dentro de mí.'],
  ['Haaiah', 'Prudencia en acuerdos', 'Ángel Haaiah, dame templanza antes de tomar decisiones importantes. Ayúdame a dialogar con respeto y claridad. Que la honestidad sostenga cada trato.'],
  ['Yerathel', 'Caminos despejados', 'Ángel Yerathel, aleja de mi mente el desánimo y la sospecha. Abre espacio para la confianza y la alegría compartida. Que mi luz inspire calma a otros.'],
  ['Seheiah', 'Resguardo y longevidad', 'Ángel Seheiah, enséñame a cuidarme con prudencia y amor propio. Protégeme de la prisa y el descuido. Que camine hoy con pasos firmes y atentos.'],
  ['Reiyel', 'Liberación interior', 'Ángel Reiyel, desata con suavidad los miedos que me frenan. Acompáñame a expresar mi verdad con respeto. Que el silencio se vuelva aliado de mi paz.'],
  ['Omael', 'Fecundidad de ideas', 'Ángel Omael, bendice mis proyectos pacientes y mis sueños nobles. Enséñame a esperar el tiempo justo de cada fruto. Llena mi corazón de optimismo sencillo.'],
  ['Lecabel', 'Claridad práctica', 'Ángel Lecabel, ordena mis ideas para avanzar con sencillez. Dame ingenio para resolver lo pendiente hoy. Que la constancia traiga buenos frutos.'],
  ['Vasariah', 'Palabra amable', 'Ángel Vasariah, pon prudencia y compasión en mi boca. Ayúdame a elegir acuerdos justos y tranquilos. Que la bondad sea mi primera respuesta.'],
  ['Yehuiah', 'Responsabilidad serena', 'Ángel Yehuiah, fortalece mi disciplina sin volverme dura conmigo. Ayúdame a cumplir mis promesas con alegría. Que sepa reconocer también cuándo descansar.'],
  ['Lehahiah', 'Calma ante el enojo', 'Ángel Lehahiah, apacigua cualquier impaciencia en mi pecho. Enséñame a responder con serenidad y buen ánimo. Guarda la paz entre quienes me rodean.'],
  ['Chavakiah', 'Armonía familiar', 'Ángel Chavakiah, bendice los lazos de mi familia y mis raíces. Invita al diálogo tierno donde hubo silencio. Que el agradecimiento abrace mi historia.'],
  ['Menadel', 'Trabajo digno', 'Ángel Menadel, sostén mi ánimo en el trabajo diario. Muéstrame caminos honestos para crecer con calma. Que mi esfuerzo sea valorado y bendecido.'],
  ['Aniel', 'Romper círculos', 'Ángel Aniel, dame lucidez para ver lo que hoy pide cambio. Fortalece mi voluntad para soltar hábitos que cansan. Que nazca una etapa más ligera.'],
  ['Haamiah', 'Gratitud cotidiana', 'Ángel Haamiah, enséñame a convertir lo cotidiano en un ritual de amor. Cuida la sinceridad de mis palabras y gestos. Que mi mesa siempre tenga paz.'],
  ['Rehael', 'Amor filial', 'Ángel Rehael, abraza con ternura las relaciones con padres e hijos. Inspira escucha paciente y respeto mutuo. Llena mi hogar de comprensión.'],
  ['Ieiazel', 'Consuelo en la tristeza', 'Ángel Ieiazel, acompaña mi corazón en los días nostálgicos. Recuérdame que no estoy sola en mi proceso. Siembra una esperanza nueva en mi pecho.'],
  ['Hahahel', 'Vocación y servicio', 'Ángel Hahahel, recuérdame cómo puedo sumar bien con mis dones. Sostén mi fe con sencillez y alegría. Que mis acciones hablen con cariño.'],
  ['Mikael', 'Orden y discernimiento', 'Ángel Mikael, aclara mi juicio para elegir lo que sí me cuida. Ordena mis prioridades con serenidad. Protege mi camino con sabiduría.'],
  ['Veuliah', 'Prosperidad sana', 'Ángel Veuliah, enséñame a soltar el miedo a la carencia. Inspira orden y gratitud en mi relación con el dinero. Que la abundancia circule con bien.'],
  ['Yelahiah', 'Coraje tranquilo', 'Ángel Yelahiah, dame firmeza para defender mi paz con respeto. Sostén mi ánimo en los desafíos difíciles. Que la justicia y la calma vayan juntas.'],
  ['Sehaliah', 'Ánimo renovado', 'Ángel Sehaliah, levanta mi energía cuando me siento cansada. Despierta en mí el gusto por vivir el presente. Que una buena noticia alegre mi día.'],
  ['Ariel', 'Descubrir señales', 'Ángel Ariel, abre mis ojos a la belleza sencilla del mundo. Ayúdame a reconocer oportunidades con humildad. Que la naturaleza me devuelva calma.'],
  ['Asaliah', 'Contemplación', 'Ángel Asaliah, regálame un instante de silencio para ver con claridad. Eleva mi mirada por encima del apuro. Que encuentre sosiego en lo esencial.'],
  ['Mihael', 'Amor armonioso', 'Ángel Mihael, cuida la ternura y el respeto en mis afectos. Enséñame a amar sin perder mi centro. Que la paz florezca en mis encuentros.'],
  ['Vehuel', 'Generosidad', 'Ángel Vehuel, despierta en mí gestos sinceros de bondad. Ayúdame a reconocer la grandeza en las personas sencillas. Que mi alma cante gratitud.'],
  ['Daniel', 'Comunicación clara', 'Ángel Daniel, ayúdame a decir lo que siento con tacto y verdad. Despeja malentendidos con paciencia. Que el diálogo abra puertas de paz.'],
  ['Hahasiah', 'Sabiduría del corazón', 'Ángel Hahasiah, acompáñame a cuidar mis pensamientos con ternura. Inspira claridad para servir sin agotarme. Llena de luz mi caminar.'],
  ['Imamiah', 'Humildad y libertad', 'Ángel Imamiah, enséñame a soltar cargas que ya no me corresponden. Dame humildad para pedir ayuda cuando lo necesito. Que mi paso sea ligero.'],
  ['Nanael', 'Introspección', 'Ángel Nanael, acompaña mis lecturas y momentos de reflexión. Silencia el ruido que no deja escuchar al alma. Que mi mente repose en verdad.'],
  ['Nithael', 'Alegría duradera', 'Ángel Nithael, renueva la chispa de entusiasmo en mi corazón. Ayúdame a cuidar mi risa y mi creatividad. Que nunca falte color en mis días.'],
  ['Mebahiah', 'Claridad moral', 'Ángel Mebahiah, inspira rectitud y buen ejemplo en mis actos. Fortalece mi voluntad para elegir el bien. Que mi conciencia esté siempre en paz.'],
  ['Poyel', 'Buen ánimo y apoyo', 'Ángel Poyel, regálame un corazón sencillo y agradecido. Acerca ayuda oportuna cuando más la necesito. Que la humildad sea mi fuerza.'],
  ['Nemamiah', 'Discernimiento justo', 'Ángel Nemamiah, ayúdame a liderar mi vida con serenidad. Muéstrame cuándo avanzar y cuándo esperar. Protege la claridad de mi mente.'],
  ['Yeialel', 'Fortaleza mental', 'Ángel Yeialel, seca el cansancio de mis ojos y fortalece mi ánimo. Aparta pensamientos repetitivos que me quitan paz. Lléname de calma firme.'],
  ['Harahel', 'Sabiduría doméstica', 'Ángel Harahel, bendice el orden de mi hogar y mi economía cotidiana. Inspira buenas decisiones para mi familia. Que la gratitud guíe mis manos.'],
  ['Mitzrael', 'Reparación interior', 'Ángel Mitzrael, acompaña el cierre de heridas con paciencia. Fortalece mi carácter con dulzura y firmeza. Que encuentre serenidad en mi mente.'],
  ['Umabel', 'Amistad sincera', 'Ángel Umabel, bendice los vínculos que suman alegría y respeto. Ayúdame a ser una presencia confiable para otros. Que la empatía guíe mis encuentros.'],
  ['Iah-Hel', 'Deseo de verdad', 'Ángel Iah-Hel, ilumina mis búsquedas personales con sencillez. Guarda mi espacio de descanso y estudio. Que la paz acompañe cada aprendizaje.'],
  ['Anauel', 'Ingenios y acuerdos', 'Ángel Anauel, bendice mi mente práctica y mi buen trato. Inspira acuerdos claros y justos en mi trabajo. Que la serenidad guíe mis finanzas.'],
  ['Mehiel', 'Inspiración creativa', 'Ángel Mehiel, protege mi entusiasmo y mi imaginación. Aleja el desánimo cuando intento algo nuevo. Que mis palabras lleven consuelo.'],
  ['Damabiah', 'Fluir con calma', 'Ángel Damabiah, enséñame a fluir como el agua limpia ante los cambios. Bendice mis nuevos planes con tranquilidad. Que la generosidad sea mi guía.'],
  ['Manakel', 'Paz al dormir', 'Ángel Manakel, cuida mi descanso y serena mis emociones nocturnas. Ayúdame a ver con calma lo que puedo mejorar. Que despierte con esperanza.'],
  ['Eyael', 'Consuelo espiritual', 'Ángel Eyael, transforma mi nostalgia en sabiduría serena. Recuérdame que todo proceso trae un fruto. Sostén mi espíritu en armonía.'],
  ['Habuhiah', 'Bienestar y gratitud', 'Ángel Habuhiah, bendice mi mesa, mis plantas y mi cuidado diario. Renueva la vitalidad de mi ánimo con gratitud. Que sepa honrar la vida sencilla.'],
  ['Rochel', 'Encontrar lo perdido', 'Ángel Rochel, ayúdame a recuperar la claridad y la calma extraviada. Que cada acto honesto encuentre su recompensa. Ilumina mi camino interior.'],
  ['Jabamiah', 'Transformación', 'Ángel Jabamiah, acompáñame a convertir los tropiezos en aprendizajes. Llena de nueva vida lo que hoy empieza. Que camine con confianza tranquila.'],
  ['Haiaiel', 'Valor protector', 'Ángel Haiaiel, dame discernimiento para alejarme de lo que daña mi paz. Fortalece mi valentía con serenidad. Que el bien rodee mi jornada.'],
  ['Mumiah', 'Cierre con bendición', 'Ángel Mumiah, ayúdame a cerrar ciclos con gratitud y sin prisa. Bendice los comienzos que se preparan en silencio. Llena mi corazón de luz constante.'],
];

export const ANGELS_72: AngelInfo[] = ANGEL_ENTRIES.map(([name, quality, prayer], i) => ({
  id: i + 1,
  name,
  quality,
  prayer,
}));

export function getGuardianAngelByBirthDate(birthDate: string): AngelInfo {
  const parts = birthDate.split('-').map(Number);
  if (parts.length !== 3 || parts.some(Number.isNaN)) return ANGELS_72[0];
  const [, month, day] = parts;
  const start = new Date(Date.UTC(2024, 0, 1));
  const target = new Date(Date.UTC(2024, month - 1, day));
  const dayOfYear = Math.floor((target.getTime() - start.getTime()) / 86400000);
  const index = Math.floor((dayOfYear / 366) * 72) % 72;
  return ANGELS_72[Math.max(0, Math.min(71, index))];
}

export function getAngelOfTheDay(dateStr: string): AngelInfo {
  let hash = 0;
  for (let i = 0; i < dateStr.length; i++) {
    hash = (hash * 31 + dateStr.charCodeAt(i)) % 100000;
  }
  return ANGELS_72[hash % 72];
}
