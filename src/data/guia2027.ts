// Fichas de la guía "Tu 2027 en Cartas" (contenido de compra: se muestra solo con la guía desbloqueada).
// id = número de imagen de la carta (0–21 mayores, 22–35 Bastos, 36–49 Copas, 50–63 Espadas, 64–77 Oros).
export interface FichaGuia {
  id: number;
  grupo: string;
  nombre: string;
  claves: string;
  mira: string;
  idea: string;
  amor: string;
  trabajo: string;
  invertida: string;
  pregunta: string;
}

export const GUIA_GRUPOS = ['Arcanos mayores', 'Bastos', 'Copas', 'Espadas', 'Oros'] as const;

export const FICHAS_GUIA: FichaGuia[] = [
 {
  "id": 0,
  "grupo": "Arcanos mayores",
  "nombre": "El Loco",
  "claves": "Inicio, confianza, salto",
  "mira": "Alguien camina hacia el borde de un precipicio con un atado al hombro y una rosa blanca. Su perro salta a su lado.",
  "idea": "Empezar sin tener todo resuelto. Trae poco equipaje y muchas ganas.",
  "amor": "Un vínculo ligero, con curiosidad y sin etiquetas apresuradas.",
  "trabajo": "Un proyecto nuevo o un cambio de rumbo en el que todavía eres principiante.",
  "invertida": "Prisa sin mirar el suelo, o miedo que te deja en la orilla.",
  "pregunta": "¿Qué empezarías en 2027 si no tuvieras que hacerlo perfecto?"
 },
 {
  "id": 1,
  "grupo": "Arcanos mayores",
  "nombre": "El Mago",
  "claves": "Recursos, voluntad, acción",
  "mira": "Una persona alza una vara y señala la tierra con la otra mano. En su mesa están la copa, la espada, el oro y el basto.",
  "idea": "Ya tienes con qué trabajar. Falta decidir y poner manos a la obra.",
  "amor": "Decir lo que quieres con claridad en lugar de esperar que lo adivinen.",
  "trabajo": "Momento de usar una habilidad que tienes guardada o de presentar una idea.",
  "invertida": "Mucho discurso y poca acción, o una habilidad usada para aparentar.",
  "pregunta": "¿Qué recurso tuyo sigue sobre la mesa sin usarse?"
 },
 {
  "id": 2,
  "grupo": "Arcanos mayores",
  "nombre": "La Suma Sacerdotisa",
  "claves": "Intuición, silencio, secreto",
  "mira": "Una mujer sentada entre una columna negra y una blanca guarda un pergamino a medio cubrir. La luna descansa a sus pies.",
  "idea": "Hay algo que ya sabes y aún no dices. Pide calma antes de actuar.",
  "amor": "Escucha lo que no se dice. No todo tiene que hablarse hoy.",
  "trabajo": "Reúne información y observa antes de opinar o firmar.",
  "invertida": "Ruido alrededor que tapa tu propia voz, o un secreto que pesa.",
  "pregunta": "¿Qué te dice tu intuición cuando apagas el ruido?"
 },
 {
  "id": 3,
  "grupo": "Arcanos mayores",
  "nombre": "La Emperatriz",
  "claves": "Cuidado, creación, abundancia",
  "mira": "Una mujer coronada de estrellas descansa entre cojines, con trigo a sus pies y un bosque detrás.",
  "idea": "Lo que se cuida, crece. Habla de cuerpo, placer y creación.",
  "amor": "Ternura que se demuestra con gestos concretos.",
  "trabajo": "Ideas fértiles que necesitan tiempo y buenas condiciones.",
  "invertida": "Cuidar a todo el mundo y dejarte al final, o frenar tu lado creativo.",
  "pregunta": "¿Qué quieres ver crecer y qué cuidado necesita cada semana?"
 },
 {
  "id": 4,
  "grupo": "Arcanos mayores",
  "nombre": "El Emperador",
  "claves": "Orden, límite, estructura",
  "mira": "Un rey con armadura ocupa un trono de piedra tallado con cabezas de carnero. Detrás solo hay montañas.",
  "idea": "Poner estructura. Un límite claro también es una forma de cuidado.",
  "amor": "Compromiso, acuerdos firmes y presencia constante.",
  "trabajo": "Planear, asumir el mando y definir reglas del juego.",
  "invertida": "Control excesivo o, al contrario, falta total de orden.",
  "pregunta": "¿Qué regla sencilla pondría orden en tu 2027?"
 },
 {
  "id": 5,
  "grupo": "Arcanos mayores",
  "nombre": "El Hierofante",
  "claves": "Enseñanza, tradición, guía",
  "mira": "Una figura religiosa bendice a dos personas arrodilladas. A sus pies hay dos llaves cruzadas.",
  "idea": "Aprender de quien ya recorrió el camino y elegir qué tradición conservas.",
  "amor": "Valores compartidos, familia y formas de compromiso.",
  "trabajo": "Estudiar, buscar mentoría o seguir un método probado.",
  "invertida": "Reglas que obedeces por costumbre y ya no te representan.",
  "pregunta": "¿De quién quieres aprender y qué enseñanza ya puedes soltar?"
 },
 {
  "id": 6,
  "grupo": "Arcanos mayores",
  "nombre": "Los Enamorados",
  "claves": "Elección, valores, unión",
  "mira": "Dos personas se tienden la mano bajo un ángel y un gran sol. Detrás de ellas hay un árbol con fruta y otro en llamas.",
  "idea": "Elegir de acuerdo con lo que valoras. El amor es solo una parte de la carta.",
  "amor": "Un vínculo honesto, donde ambas personas eligen estar.",
  "trabajo": "Decidir entre dos caminos según tus valores, no solo tu conveniencia.",
  "invertida": "Duda, o una decisión tomada para agradar.",
  "pregunta": "¿Qué elección te haría sentir en paz contigo?"
 },
 {
  "id": 7,
  "grupo": "Arcanos mayores",
  "nombre": "El Carro Dirección, avance,",
  "claves": "determinación",
  "mira": "Un guerrero conduce un carro tirado por dos esfinges, una negra y una blanca. No lleva riendas.",
  "idea": "Avanzar con fuerzas opuestas jalando a la vez. La dirección la pones tú.",
  "amor": "Decidir hacia dónde van y avanzar al mismo ritmo.",
  "trabajo": "Una meta clara, disciplina y capacidad de sostener el impulso.",
  "invertida": "Empujar sin rumbo o querer controlar cada detalle del camino.",
  "pregunta": "¿Hacia dónde quieres avanzar y qué te está jalando al lado contrario?"
 },
 {
  "id": 8,
  "grupo": "Arcanos mayores",
  "nombre": "La Fuerza",
  "claves": "Calma, valor, paciencia",
  "mira": "Una mujer cierra con suavidad el hocico de un león. Sobre su cabeza flota el signo del infinito.",
  "idea": "La firmeza tranquila llega más lejos que el golpe en la mesa.",
  "amor": "Paciencia, ternura y poder hablar de lo difícil sin herir.",
  "trabajo": "Constancia frente a una situación que pone a prueba tu carácter.",
  "invertida": "Dudar de tu capacidad o explotar por aguantar demasiado.",
  "pregunta": "¿Qué parte de ti necesita paciencia en lugar de regaños?"
 },
 {
  "id": 9,
  "grupo": "Arcanos mayores",
  "nombre": "El Ermitaño",
  "claves": "Pausa, búsqueda, claridad",
  "mira": "Un anciano en la cima nevada sostiene una linterna con una estrella adentro y se apoya en un bastón.",
  "idea": "Apartarte un momento para escuchar tu propia respuesta.",
  "amor": "Espacio personal que no significa falta de amor.",
  "trabajo": "Investigar, especializarte o trabajar con menos ruido.",
  "invertida": "Aislarte de más o rechazar una ayuda que te haría bien.",
  "pregunta": "¿Para qué necesitas un rato a solas este año?"
 },
 {
  "id": 10,
  "grupo": "Arcanos mayores",
  "nombre": "La Rueda de la Fortuna",
  "claves": "Cambio, ciclo, giro",
  "mira": "Una rueda con símbolos gira entre nubes. Una esfinge está arriba y en las esquinas leen cuatro criaturas aladas.",
  "idea": "Todo se mueve. Puedes elegir cómo te acomodas cuando gira.",
  "amor": "Una etapa distinta en la relación o un encuentro que cambia el ritmo.",
  "trabajo": "Oportunidades y cambios que no estaban en el plan.",
  "invertida": "Resistirte a un cambio que ya empezó o repetir el mismo ciclo.",
  "pregunta": "¿Qué ciclo reconoces y qué harías distinto esta vez?"
 },
 {
  "id": 11,
  "grupo": "Arcanos mayores",
  "nombre": "La Justicia Verdad, equilibrio,",
  "claves": "consecuencia",
  "mira": "Una figura coronada mira de frente. Lleva una espada en alto y una balanza en la otra mano.",
  "idea": "Mirar los hechos completos y hacerte cargo de tu parte.",
  "amor": "Dar y recibir en equilibrio, con conversaciones honestas.",
  "trabajo": "Contratos, acuerdos y decisiones que conviene revisar con cuidado.",
  "invertida": "Una versión incompleta de la historia o una culpa que no te toca.",
  "pregunta": "¿Qué necesitas poner en la balanza con total honestidad?"
 },
 {
  "id": 12,
  "grupo": "Arcanos mayores",
  "nombre": "El Colgado",
  "claves": "Pausa, otra mirada, entrega",
  "mira": "Un hombre cuelga de un pie con rostro sereno. Una luz rodea su cabeza.",
  "idea": "Dejar de forzar y mirar la situación al revés.",
  "amor": "Entender el punto de vista de la otra persona antes de responder.",
  "trabajo": "Una espera que sirve para replantear el proyecto.",
  "invertida": "Quedarte en pausa por miedo o sacrificarte sin que nadie lo pidiera.",
  "pregunta": "¿Qué verías distinto si dejaras de empujar por un momento?"
 },
 {
  "id": 13,
  "grupo": "Arcanos mayores",
  "nombre": "La Muerte Cierre, transformación,",
  "claves": "espacio",
  "mira": "Un esqueleto con armadura avanza en un caballo blanco. Al fondo, el sol asoma entre dos torres.",
  "idea": "Algo termina y deja lugar. Casi nunca habla de una muerte literal.",
  "amor": "Cerrar una forma de relacionarte que ya cumplió su tiempo.",
  "trabajo": "El final de una etapa, un puesto o una manera de trabajar.",
  "invertida": "Sostener lo que ya terminó por miedo al vacío.",
  "pregunta": "¿Qué necesita terminar para que entre algo nuevo en 2027?"
 },
 {
  "id": 14,
  "grupo": "Arcanos mayores",
  "nombre": "La Templanza",
  "claves": "Equilibrio, mezcla, paciencia",
  "mira": "Un ángel pasa agua de una copa a otra, con un pie en la tierra y otro en el estanque.",
  "idea": "Encontrar la medida justa, poco a poco y sin extremos.",
  "amor": "Dos ritmos distintos que aprenden a mezclarse.",
  "trabajo": "Combinar talentos, ajustar horarios y avanzar sin desgastarte.",
  "invertida": "Excesos, impaciencia o una agenda que no deja respirar.",
  "pregunta": "¿Qué parte de tu vida pide un punto medio?"
 },
 {
  "id": 15,
  "grupo": "Arcanos mayores",
  "nombre": "El Diablo",
  "claves": "Apego, hábito, tentación",
  "mira": "Una figura con cuernos vigila a dos personas encadenadas. Las cadenas les quedan flojas en el cuello.",
  "idea": "Ver aquello que te ata y notar que la cadena puede aflojarse.",
  "amor": "Atracción intensa, celos o dependencia que conviene nombrar.",
  "trabajo": "Un ambiente o hábito que te da algo a cambio de demasiado.",
  "invertida": "Empezar a soltar un hábito o reconocer por fin la atadura.",
  "pregunta": "¿Qué costumbre te cuesta más de lo que te da?"
 },
 {
  "id": 16,
  "grupo": "Arcanos mayores",
  "nombre": "La Torre Sacudida, verdad,",
  "claves": "reconstrucción",
  "mira": "Un rayo golpea una torre en llamas y dos personas caen. La corona de la cima sale volando.",
  "idea": "Cae lo que estaba mal construido. Después se puede edificar mejor.",
  "amor": "Una verdad que cambia la conversación y pide honestidad.",
  "trabajo": "Cambio repentino de planes que obliga a revisar la base.",
  "invertida": "Postergar un cambio necesario o vivir esperando el desastre.",
  "pregunta": "¿Qué base vale la pena reconstruir mejor?"
 },
 {
  "id": 17,
  "grupo": "Arcanos mayores",
  "nombre": "La Estrella",
  "claves": "Esperanza, calma, renovación",
  "mira": "Una mujer arrodillada vierte agua en un estanque y en la tierra. Sobre ella brilla una gran estrella con otras siete.",
  "idea": "Recuperar la confianza después de un tramo difícil.",
  "amor": "Mostrarte sin armadura y permitir un vínculo más sincero.",
  "trabajo": "Una visión a largo plazo que vuelve a darte ganas.",
  "invertida": "Desánimo, o una esperanza que no pasa a la acción.",
  "pregunta": "¿Qué te devuelve la confianza cuando la pierdes?"
 },
 {
  "id": 18,
  "grupo": "Arcanos mayores",
  "nombre": "La Luna",
  "claves": "Duda, sueño, emoción",
  "mira": "Un perro y un lobo aúllan a la luna. Un cangrejo sale del agua y un camino se pierde entre dos torres.",
  "idea": "No todo está claro todavía. Camina despacio y no des todo por hecho.",
  "amor": "Inseguridades o suposiciones que se aclaran preguntando.",
  "trabajo": "Falta información. Conviene esperar antes de decidir.",
  "invertida": "La niebla empieza a levantarse y ves lo que imaginabas de más.",
  "pregunta": "¿Qué parte es un hecho y qué parte es tu miedo?"
 },
 {
  "id": 19,
  "grupo": "Arcanos mayores",
  "nombre": "El Sol",
  "claves": "Alegría, claridad, vitalidad",
  "mira": "Un niño monta un caballo blanco con una bandera roja. Detrás hay girasoles y un sol enorme.",
  "idea": "Las cosas se ven con claridad y se disfrutan sin complicarlas.",
  "amor": "Cariño a la vista, juego y confianza.",
  "trabajo": "Reconocimiento, buena energía y resultados que se notan.",
  "invertida": "Alegría que no te permites o entusiasmo que tapa un problema.",
  "pregunta": "¿Qué te hace sentir bien sin tener que demostrar nada?"
 },
 {
  "id": 20,
  "grupo": "Arcanos mayores",
  "nombre": "El Juicio",
  "claves": "Llamado, balance, despertar",
  "mira": "Un ángel toca la trompeta entre las nubes. Abajo, varias personas se levantan con los brazos abiertos.",
  "idea": "Hacer balance y responder a un llamado que ya no puedes ignorar.",
  "amor": "Perdonar, retomar o cerrar con conciencia.",
  "trabajo": "Reconocer lo aprendido y dar el paso a otra vocación o nivel.",
  "invertida": "Juzgarte con dureza o hacer como que no escuchas.",
  "pregunta": "¿Qué llamado llevas tiempo dejando para después?"
 },
 {
  "id": 21,
  "grupo": "Arcanos mayores",
  "nombre": "El Mundo",
  "claves": "Logro, integración, cierre",
  "mira": "Una figura baila dentro de una corona de laurel, con dos varas en las manos. Cuatro criaturas la acompañan.",
  "idea": "Completar una etapa y reconocer todo lo que caminaste.",
  "amor": "Sentirte en plenitud, con o sin pareja, y celebrar lo construido.",
  "trabajo": "Terminar un proyecto importante y cerrar bien cada detalle.",
  "invertida": "Un cierre pendiente o un logro que no te detuviste a celebrar.",
  "pregunta": "¿Qué etapa quieres completar y celebrar en 2027?"
 },
 {
  "id": 22,
  "grupo": "Bastos",
  "nombre": "As de Bastos",
  "claves": "Chispa, impulso, idea",
  "mira": "Una mano sale de una nube y ofrece una vara con hojas nuevas.",
  "idea": "Una chispa que pide movimiento antes de enfriarse.",
  "amor": "Atracción nueva o ganas renovadas en la pareja.",
  "trabajo": "Una idea que vale la pena probar en pequeño.",
  "invertida": "Ganas que se apagan por esperar el momento ideal.",
  "pregunta": "¿Qué idea te enciende y cuál es su primer paso?"
 },
 {
  "id": 23,
  "grupo": "Bastos",
  "nombre": "Dos de Bastos",
  "claves": "Visión, plan, decisión",
  "mira": "Un hombre sostiene un globo terráqueo y mira el horizonte desde la muralla de su castillo.",
  "idea": "Comparar la comodidad conocida con un horizonte más amplio.",
  "amor": "Hablar de planes y ver si apuntan al mismo lugar.",
  "trabajo": "Elegir entre crecer donde estás o explorar otra opción.",
  "invertida": "Quedarte en el plan por miedo a salir del castillo.",
  "pregunta": "¿Qué horizonte miras desde hace tiempo sin moverte?"
 },
 {
  "id": 24,
  "grupo": "Bastos",
  "nombre": "Tres de Bastos",
  "claves": "Expansión, espera, perspectiva",
  "mira": "Una persona de espaldas mira unos barcos desde lo alto, junto a tres varas clavadas.",
  "idea": "Lo que enviaste al mundo está en camino. Mira más lejos.",
  "amor": "Una relación que se abre a planes más grandes.",
  "trabajo": "Primeros avances, alianzas o contacto con otros lugares.",
  "invertida": "Retrasos que piden ajustar expectativas, no abandonar.",
  "pregunta": "¿Qué ya pusiste en marcha y merece un poco más de tiempo?"
 },
 {
  "id": 25,
  "grupo": "Bastos",
  "nombre": "Cuatro de Bastos",
  "claves": "Celebración, hogar, base",
  "mira": "Cuatro varas sostienen una guirnalda. Dos personas levantan ramos frente a un castillo.",
  "idea": "Festejar una base firme y a quienes la hicieron posible.",
  "amor": "Pasos que dan hogar: convivir, presentar, celebrar.",
  "trabajo": "Una meta cumplida y un equipo que merece reconocimiento.",
  "invertida": "Tensión en casa o un logro que pasó sin festejo.",
  "pregunta": "¿Qué logro tuyo todavía no celebras?"
 },
 {
  "id": 26,
  "grupo": "Bastos",
  "nombre": "Cinco de Bastos",
  "claves": "Roce, competencia, energía",
  "mira": "Cinco jóvenes chocan sus varas. No queda claro si pelean o entrenan.",
  "idea": "Muchas voces a la vez. El roce puede ordenar o desgastar.",
  "amor": "Discusiones por ver quién tiene razón.",
  "trabajo": "Competencia o ideas distintas que necesitan reglas.",
  "invertida": "Evitar el conflicto hasta que crece, o cansancio de pelear.",
  "pregunta": "¿Qué discusión vale tu energía y cuál no?"
 },
 {
  "id": 27,
  "grupo": "Bastos",
  "nombre": "Seis de Bastos Reconocimiento, avance,",
  "claves": "orgullo",
  "mira": "Un jinete con corona de laurel pasa entre la gente. Su vara también lleva una corona.",
  "idea": "Tu esfuerzo se nota. Permítete recibir el aplauso.",
  "amor": "Sentir orgullo mutuo y decirlo en voz alta.",
  "trabajo": "Un resultado visible, una buena evaluación o más confianza.",
  "invertida": "Depender de la aprobación ajena para sentir que vales.",
  "pregunta": "¿Qué avance quieres que se reconozca, empezando por ti?"
 },
 {
  "id": 28,
  "grupo": "Bastos",
  "nombre": "Siete de Bastos",
  "claves": "Defensa, postura, firmeza",
  "mira": "Un hombre en lo alto se defiende de seis varas que vienen de abajo.",
  "idea": "Sostener tu lugar cuando llegan opiniones de todos lados.",
  "amor": "Defender un límite sin convertirlo en guerra.",
  "trabajo": "Mantener tu propuesta con argumentos y calma.",
  "invertida": "Cansancio por estar siempre a la defensiva.",
  "pregunta": "¿Qué postura quieres sostener aunque incomode?"
 },
 {
  "id": 29,
  "grupo": "Bastos",
  "nombre": "Ocho de Bastos",
  "claves": "Rapidez, mensaje, movimiento",
  "mira": "Ocho varas cruzan el cielo en la misma dirección sobre un paisaje abierto.",
  "idea": "Todo se acelera. Los mensajes y las decisiones llegan juntos.",
  "amor": "Conversaciones que avanzan rápido o una respuesta esperada.",
  "trabajo": "Días con mucho movimiento. Prioriza y contesta claro.",
  "invertida": "Prisa, malentendidos o una respuesta que se demora.",
  "pregunta": "¿Qué puedes resolver hoy si dejas de darle vueltas?"
 },
 {
  "id": 30,
  "grupo": "Bastos",
  "nombre": "Nueve de Bastos",
  "claves": "Resistencia, cautela, límite",
  "mira": "Un hombre con la cabeza vendada se apoya en su vara. Detrás hay otras ocho en fila.",
  "idea": "Te falta poco. Descansa la guardia sin abandonar.",
  "amor": "Heridas anteriores que te vuelven más cauteloso o cautelosa.",
  "trabajo": "El último tramo de un esfuerzo largo.",
  "invertida": "Seguir por orgullo cuando ya necesitas ayuda.",
  "pregunta": "¿Qué te ayudaría a terminar sin agotarte?"
 },
 {
  "id": 31,
  "grupo": "Bastos",
  "nombre": "Diez de Bastos",
  "claves": "Carga, exceso, responsabilidad",
  "mira": "Una persona avanza hacia el pueblo abrazando diez varas que le tapan la vista.",
  "idea": "Cargas demasiado y ya no ves el camino. Reparte.",
  "amor": "Llevar la relación casi por tu cuenta.",
  "trabajo": "Tareas acumuladas. Algo puede esperar o delegarse.",
  "invertida": "Empezar a soltar peso, o negarte a hacerlo.",
  "pregunta": "¿Qué carga puedes devolver, delegar o dejar?"
 },
 {
  "id": 32,
  "grupo": "Bastos",
  "nombre": "Sota de Bastos Curiosidad, entusiasmo,",
  "claves": "noticia",
  "mira": "Una persona joven observa con atención la punta de su vara en medio del desierto.",
  "idea": "Curiosidad de principiante y ganas de contar una idea.",
  "amor": "Coqueteo juguetón y mensajes con chispa.",
  "trabajo": "Un curso, una prueba o una idea fresca.",
  "invertida": "Entusiasmo que cambia de tema cada semana.",
  "pregunta": "¿Qué quieres explorar solo porque te da curiosidad?"
 },
 {
  "id": 33,
  "grupo": "Bastos",
  "nombre": "Caballero de Bastos",
  "claves": "Pasión, aventura, impulso",
  "mira": "Un jinete con plumas rojas sostiene su vara mientras el caballo se levanta en dos patas.",
  "idea": "Salir con energía. La pasión arranca rápido y necesita rumbo.",
  "amor": "Un romance intenso, con más impulso que promesas.",
  "trabajo": "Acción audaz, viajes o cambios rápidos.",
  "invertida": "Arrancar mucho y terminar poco, o actuar con enojo.",
  "pregunta": "¿Dónde te conviene acelerar y dónde respirar primero?"
 },
 {
  "id": 34,
  "grupo": "Bastos",
  "nombre": "Reina de Bastos",
  "claves": "Calidez, confianza, presencia",
  "mira": "Una reina sostiene un girasol y una vara. Un gato negro se sienta frente a ella.",
  "idea": "Ocupar tu lugar con calidez y sin pedir permiso.",
  "amor": "Cariño seguro, humor y atracción sin juegos.",
  "trabajo": "Liderar con cercanía y contagiar ánimo.",
  "invertida": "Celos, comparación o seguridad fingida.",
  "pregunta": "¿Cómo entrarías a ese lugar si confiaras en ti?"
 },
 {
  "id": 35,
  "grupo": "Bastos",
  "nombre": "Rey de Bastos",
  "claves": "Visión, liderazgo, audacia",
  "mira": "Un rey sostiene una vara con hojas nuevas. Su trono está decorado con salamandras y leones.",
  "idea": "Ver el panorama grande y animar a otros a seguirlo.",
  "amor": "Una presencia apasionada que también cumple lo que dice.",
  "trabajo": "Emprender, dirigir o tomar la decisión final.",
  "invertida": "Impaciencia, o mandar sin escuchar.",
  "pregunta": "¿Qué visión tuya merece que alguien más la conozca?"
 },
 {
  "id": 36,
  "grupo": "Copas",
  "nombre": "As de Copas",
  "claves": "Emoción, apertura, comienzo",
  "mira": "Una mano ofrece una copa que se desborda. Una paloma baja hacia ella.",
  "idea": "El corazón se abre. Permite que entre algo nuevo.",
  "amor": "Un comienzo sincero o una ternura que regresa.",
  "trabajo": "Un proyecto que te importa de verdad.",
  "invertida": "Emociones guardadas o dar cuando tienes la copa vacía.",
  "pregunta": "¿Qué emoción quieres dejar entrar en 2027?"
 },
 {
  "id": 37,
  "grupo": "Copas",
  "nombre": "Dos de Copas Encuentro, acuerdo,",
  "claves": "reciprocidad",
  "mira": "Dos personas se miran e intercambian copas. Sobre ellas hay una cabeza de león con alas.",
  "idea": "Un encuentro entre iguales, donde ambas partes dan.",
  "amor": "Atracción correspondida o una reconciliación con acuerdos.",
  "trabajo": "Una buena sociedad o una conversación que une.",
  "invertida": "Desequilibrio: una parte da y la otra solo recibe.",
  "pregunta": "¿Con quién quieres construir algo más recíproco?"
 },
 {
  "id": 38,
  "grupo": "Copas",
  "nombre": "Tres de Copas",
  "claves": "Amistad, festejo, apoyo",
  "mira": "Tres mujeres bailan y levantan sus copas, rodeadas de frutos.",
  "idea": "Compartir la alegría y dejarte acompañar.",
  "amor": "Una relación que convive bien con amistades y familia.",
  "trabajo": "Trabajo en equipo y motivos para celebrar.",
  "invertida": "Chismes, excesos o sentir que quedas fuera.",
  "pregunta": "¿Con quién quieres brindar más seguido?"
 },
 {
  "id": 39,
  "grupo": "Copas",
  "nombre": "Cuatro de Copas",
  "claves": "Apatía, pausa, oferta",
  "mira": "Un joven con los brazos cruzados mira tres copas y no nota la cuarta que le ofrece una nube.",
  "idea": "El aburrimiento te hace pasar por alto una opción.",
  "amor": "Distancia o costumbre que pide volver a mirar.",
  "trabajo": "Desmotivación. Revisa qué oferta no estás viendo.",
  "invertida": "Recuperar las ganas y levantar la vista.",
  "pregunta": "¿Qué te están ofreciendo que no has querido ver?"
 },
 {
  "id": 40,
  "grupo": "Copas",
  "nombre": "Cinco de Copas",
  "claves": "Tristeza, pérdida, lo que queda",
  "mira": "Una figura de capa negra mira tres copas derramadas. Detrás de ella quedan dos en pie.",
  "idea": "Honrar lo que se perdió y, a tu tiempo, voltear a lo que queda.",
  "amor": "Un duelo amoroso o una decepción que necesita espacio.",
  "trabajo": "Algo no salió. Rescata lo aprendido.",
  "invertida": "Empezar a aceptar y cruzar el puente del fondo.",
  "pregunta": "¿Qué sigue en pie aunque hoy mires lo que se cayó?"
 },
 {
  "id": 41,
  "grupo": "Copas",
  "nombre": "Seis de Copas",
  "claves": "Recuerdo, ternura, infancia",
  "mira": "En un jardín antiguo, un niño entrega una copa llena de flores a una niña.",
  "idea": "Un recuerdo dulce que explica algo de tu presente.",
  "amor": "Reaparece alguien del pasado o un gesto inocente.",
  "trabajo": "Retomar un gusto antiguo o ayudar a alguien que empieza.",
  "invertida": "Idealizar el pasado y perderte lo de hoy.",
  "pregunta": "¿Qué parte de tu infancia te haría bien recuperar?"
 },
 {
  "id": 42,
  "grupo": "Copas",
  "nombre": "Siete de Copas",
  "claves": "Opciones, fantasía, elección",
  "mira": "Una silueta mira siete copas entre nubes. Dentro hay joyas, un castillo, un dragón y otras imágenes.",
  "idea": "Muchas opciones brillan. No todas son reales.",
  "amor": "Enamorarte de la idea más que de la persona.",
  "trabajo": "Demasiados planes. Elige uno y aterrízalo.",
  "invertida": "La fantasía se aclara y por fin puedes elegir.",
  "pregunta": "¿Qué opción seguiría gustándote sin el brillo?"
 },
 {
  "id": 43,
  "grupo": "Copas",
  "nombre": "Ocho de Copas",
  "claves": "Partida, búsqueda, honestidad",
  "mira": "Bajo la luna, alguien se aleja hacia las montañas y deja ocho copas acomodadas.",
  "idea": "Irte de algo que ya no te llena, aunque no esté roto.",
  "amor": "Reconocer que falta algo y hablarlo con honestidad.",
  "trabajo": "Dejar un puesto o meta que perdió sentido.",
  "invertida": "Quedarte por costumbre o irte sin despedirte.",
  "pregunta": "¿Qué dejaste de disfrutar aunque desde fuera se vea bien?"
 },
 {
  "id": 44,
  "grupo": "Copas",
  "nombre": "Nueve de Copas",
  "claves": "Gusto, satisfacción, deseo",
  "mira": "Un hombre sonríe con los brazos cruzados. Nueve copas forman un arco sobre él.",
  "idea": "Disfrutar lo que tienes y reconocer lo que sí se cumplió.",
  "amor": "Placer, buen humor y ganas de consentirse.",
  "trabajo": "Satisfacción con un resultado que te costó.",
  "invertida": "Tenerlo todo en la lista y aun así sentir que falta algo.",
  "pregunta": "¿Qué deseo tuyo ya se cumplió sin que lo notaras?"
 },
 {
  "id": 45,
  "grupo": "Copas",
  "nombre": "Diez de Copas",
  "claves": "Armonía, familia, pertenencia",
  "mira": "Una pareja abraza el paisaje bajo un arcoíris de copas mientras dos niños bailan.",
  "idea": "La felicidad compartida, con su forma propia e imperfecta.",
  "amor": "Proyecto en común y sensación de hogar.",
  "trabajo": "Un ambiente sano y equilibrio con tu vida personal.",
  "invertida": "La imagen de familia ideal pesa más que la real.",
  "pregunta": "¿Cómo se ve un hogar feliz según tú, no según otros?"
 },
 {
  "id": 46,
  "grupo": "Copas",
  "nombre": "Sota de Copas Sensibilidad, mensaje,",
  "claves": "sorpresa",
  "mira": "Una persona joven mira con sorpresa un pez que asoma de su copa.",
  "idea": "Una emoción inesperada que conviene recibir con curiosidad.",
  "amor": "Un mensaje tierno o una confesión tímida.",
  "trabajo": "Una idea creativa que parece rara y puede servir.",
  "invertida": "Tomarte todo a pecho o esconder lo que sientes.",
  "pregunta": "¿Qué sentimiento te sorprendió últimamente?"
 },
 {
  "id": 47,
  "grupo": "Copas",
  "nombre": "Caballero de Copas",
  "claves": "Romance, propuesta, ideal",
  "mira": "Un jinete avanza despacio y ofrece una copa. Su casco lleva pequeñas alas.",
  "idea": "Seguir al corazón con delicadeza y sin prisa.",
  "amor": "Una invitación o un gesto romántico.",
  "trabajo": "Una propuesta atractiva. Pide los detalles por escrito.",
  "invertida": "Promesas bonitas que no llegan a los hechos.",
  "pregunta": "¿Qué propuesta te late y qué necesitas confirmar?"
 },
 {
  "id": 48,
  "grupo": "Copas",
  "nombre": "Reina de Copas",
  "claves": "Empatía, escucha, intuición",
  "mira": "Una reina junto al mar observa una copa cerrada y muy adornada.",
  "idea": "Sentir profundo y cuidar sin perderte en la otra persona.",
  "amor": "Escucha amorosa y comprensión.",
  "trabajo": "Un trato humano que mejora el ambiente.",
  "invertida": "Absorber problemas ajenos o ahogarte en la emoción.",
  "pregunta": "¿Cómo puedes escucharte con la ternura que das a otros?"
 },
 {
  "id": 49,
  "grupo": "Copas",
  "nombre": "Rey de Copas",
  "claves": "Madurez, calma, compasión",
  "mira": "Un rey sostiene su copa en un trono rodeado de mar agitado.",
  "idea": "Sentir la ola sin dejar que decida por ti.",
  "amor": "Afecto estable y conversaciones maduras.",
  "trabajo": "Mediar con calma en un asunto delicado.",
  "invertida": "Guardar todo hasta estallar o manipular con el afecto.",
  "pregunta": "¿Qué emoción puedes expresar con calma esta semana?"
 },
 {
  "id": 50,
  "grupo": "Espadas",
  "nombre": "As de Espadas",
  "claves": "Claridad, verdad, idea",
  "mira": "Una mano sale de una nube con una espada que atraviesa una corona.",
  "idea": "Una idea corta la confusión. Dila con claridad.",
  "amor": "Una conversación honesta que aclara dónde están.",
  "trabajo": "Una decisión, un contrato o una idea precisa.",
  "invertida": "Palabras que hieren o una idea todavía confusa.",
  "pregunta": "¿Qué verdad te daría claridad si la dijeras?"
 },
 {
  "id": 51,
  "grupo": "Espadas",
  "nombre": "Dos de Espadas",
  "claves": "Duda, bloqueo, decisión",
  "mira": "Una mujer con los ojos vendados cruza dos espadas sobre el pecho, de espaldas al mar.",
  "idea": "Evitar elegir también es una elección.",
  "amor": "Un tema que ambas partes evitan mirar.",
  "trabajo": "Dos opciones parejas. Falta quitarse la venda.",
  "invertida": "La decisión ya no puede esperar o llega nueva información.",
  "pregunta": "¿Qué dato necesitas para quitarte la venda?"
 },
 {
  "id": 52,
  "grupo": "Espadas",
  "nombre": "Tres de Espadas",
  "claves": "Dolor, verdad, desahogo",
  "mira": "Tres espadas atraviesan un corazón rojo bajo la lluvia.",
  "idea": "Algo duele y necesita nombre, no disimulo.",
  "amor": "Decepción, distancia o palabras que lastimaron.",
  "trabajo": "Una crítica o noticia difícil de recibir.",
  "invertida": "El dolor empieza a aflojar, o sigue porque no se habla.",
  "pregunta": "¿Qué dolor necesita que lo escuches sin apurarlo?"
 },
 {
  "id": 53,
  "grupo": "Espadas",
  "nombre": "Cuatro de Espadas Descanso, silencio,",
  "claves": "recuperación",
  "mira": "La figura de un caballero yace con las manos juntas, bajo un vitral.",
  "idea": "Parar antes de que el cuerpo te obligue.",
  "amor": "Un respiro para volver a hablar con calma.",
  "trabajo": "Una pausa real, sin pendientes a escondidas.",
  "invertida": "Descanso que se pospone o regreso después de una pausa.",
  "pregunta": "¿Qué descanso llevas semanas aplazando?"
 },
 {
  "id": 54,
  "grupo": "Espadas",
  "nombre": "Cinco de Espadas",
  "claves": "Disputa, ego, costo",
  "mira": "Un hombre sonríe con tres espadas en las manos. Otros dos se alejan bajo un cielo revuelto.",
  "idea": "Ganar la discusión puede salir más caro que perderla.",
  "amor": "Peleas donde importa más tener razón que entenderse.",
  "trabajo": "Rivalidad o juego sucio. Elige tus batallas.",
  "invertida": "Ganas de reparar o un rencor que sigue abierto.",
  "pregunta": "¿Qué te costaría ganar esa discusión?"
 },
 {
  "id": 55,
  "grupo": "Espadas",
  "nombre": "Seis de Espadas",
  "claves": "Transición, alivio, distancia",
  "mira": "Un barquero lleva a una mujer y a un niño a la otra orilla. Seis espadas viajan de pie en la barca.",
  "idea": "Alejarte de lo difícil, aunque todavía lleves algo contigo.",
  "amor": "Pasar a una etapa más tranquila.",
  "trabajo": "Un cambio gradual hacia un mejor ambiente.",
  "invertida": "Querer irte y no soltar la orilla.",
  "pregunta": "¿Hacia qué orilla más tranquila quieres remar?"
 },
 {
  "id": 56,
  "grupo": "Espadas",
  "nombre": "Siete de Espadas",
  "claves": "Estrategia, secreto, evasión",
  "mira": "Un hombre se aleja de puntitas con cinco espadas y deja dos clavadas.",
  "idea": "Alguien evita decir algo. Revisa si eres tú.",
  "amor": "Medias verdades o temas que se esquivan.",
  "trabajo": "Estrategia y discreción, sin cruzar tus principios.",
  "invertida": "Sale a la luz lo oculto o decides hablar claro.",
  "pregunta": "¿Qué conversación estás esquivando?"
 },
 {
  "id": 57,
  "grupo": "Espadas",
  "nombre": "Ocho de Espadas",
  "claves": "Encierro, miedo, salida",
  "mira": "Una mujer vendada y atada está entre ocho espadas. El cerco tiene huecos.",
  "idea": "Te sientes sin opciones, pero hay una salida que no ves.",
  "amor": "Callar por miedo a la reacción de la otra persona.",
  "trabajo": "Un límite que quizá solo está en tu cabeza.",
  "invertida": "Empezar a quitarte la venda y recuperar tu voz.",
  "pregunta": "¿Qué opción descartaste sin probarla?"
 },
 {
  "id": 58,
  "grupo": "Espadas",
  "nombre": "Nueve de Espadas Angustia, desvelo,",
  "claves": "preocupación",
  "mira": "Una persona sentada en la cama se cubre el rostro. Nueve espadas cuelgan en la pared oscura.",
  "idea": "De noche los pensamientos crecen. Compártelos con alguien.",
  "amor": "Imaginar lo peor en lugar de preguntar.",
  "trabajo": "Preocupación por pendientes que conviene escribir y ordenar.",
  "invertida": "La angustia baja cuando la hablas y pides apoyo.",
  "pregunta": "¿Con quién puedes hablar de lo que te quita el sueño?"
 },
 {
  "id": 59,
  "grupo": "Espadas",
  "nombre": "Diez de Espadas",
  "claves": "Final, agotamiento, amanecer",
  "mira": "Una persona yace bajo un manto rojo. Detrás hay diez espadas en fila y en el horizonte amanece.",
  "idea": "Llegaste al límite de algo. Lo que sigue ya es distinto.",
  "amor": "El final claro de una dinámica dolorosa.",
  "trabajo": "Un ciclo agotado que no conviene alargar.",
  "invertida": "Levantarte poco a poco o repetir la misma historia.",
  "pregunta": "¿Qué ya terminó y sigues intentando sostener?"
 },
 {
  "id": 60,
  "grupo": "Espadas",
  "nombre": "Sota de Espadas Curiosidad, vigilancia,",
  "claves": "pregunta",
  "mira": "Una persona joven levanta su espada con ambas manos mientras el viento mueve las nubes.",
  "idea": "Preguntar, investigar y pensar antes de hablar.",
  "amor": "Mensajes directos y ganas de aclarar.",
  "trabajo": "Estudiar, revisar datos y hacer buenas preguntas.",
  "invertida": "Chismes o responder sin tener la información.",
  "pregunta": "¿Qué pregunta directa te ahorraría suposiciones?"
 },
 {
  "id": 61,
  "grupo": "Espadas",
  "nombre": "Caballero de Espadas",
  "claves": "Rapidez, franqueza, empuje",
  "mira": "Un jinete carga a toda velocidad con la espada en alto contra el viento.",
  "idea": "Ir directo al punto. Cuida lo que dejas a tu paso.",
  "amor": "Decir las cosas de golpe, sin medir el tono.",
  "trabajo": "Decisión rápida y energía para resolver.",
  "invertida": "Impulsividad o discutir por discutir.",
  "pregunta": "¿Qué cambiaría si bajaras un poco la velocidad?"
 },
 {
  "id": 62,
  "grupo": "Espadas",
  "nombre": "Reina de Espadas",
  "claves": "Criterio, límite, honestidad",
  "mira": "Una reina de perfil sostiene la espada en alto y extiende la otra mano.",
  "idea": "Claridad que nace de la experiencia. Un no a tiempo.",
  "amor": "Límites sanos y palabras sin adornos.",
  "trabajo": "Buen criterio para negociar y escribir.",
  "invertida": "Frialdad para protegerte o juicio demasiado duro.",
  "pregunta": "¿Qué límite puedes decir con una sola frase?"
 },
 {
  "id": 63,
  "grupo": "Espadas",
  "nombre": "Rey de Espadas",
  "claves": "Razón, justicia, autoridad",
  "mira": "Un rey mira de frente con la espada en alto. En su trono hay mariposas talladas.",
  "idea": "Decidir con hechos, principios y cabeza fría.",
  "amor": "Resolver hablando, sin castigos ni silencios.",
  "trabajo": "Asuntos legales, estrategia o asesoría experta.",
  "invertida": "Usar la inteligencia para dominar o tener siempre la razón.",
  "pregunta": "¿Qué decidirías si solo miraras los hechos?"
 },
 {
  "id": 64,
  "grupo": "Oros",
  "nombre": "As de Oros",
  "claves": "Oportunidad, semilla, base",
  "mira": "Una mano ofrece una moneda sobre un jardín con un arco de flores.",
  "idea": "Una semilla concreta. Crece si la plantas y la cuidas.",
  "amor": "Un comienzo con intenciones serias y gestos reales.",
  "trabajo": "Una oportunidad de trabajo, estudio o ahorro.",
  "invertida": "Una oportunidad sin plan o una base que falta revisar.",
  "pregunta": "¿Qué semilla concreta quieres plantar en enero?"
 },
 {
  "id": 65,
  "grupo": "Oros",
  "nombre": "Dos de Oros",
  "claves": "Malabares, ajuste, ritmo",
  "mira": "Un joven hace malabares con dos monedas unidas por una cinta. Al fondo, dos barcos suben y bajan con las olas.",
  "idea": "Equilibrar varias cosas mientras todo se mueve.",
  "amor": "Hacer espacio en la agenda para la relación.",
  "trabajo": "Dos trabajos, dos gastos o dos prioridades a la vez.",
  "invertida": "Demasiados platos en el aire. Suelta uno.",
  "pregunta": "¿Qué podrías dejar de equilibrar este mes?"
 },
 {
  "id": 66,
  "grupo": "Oros",
  "nombre": "Tres de Oros Colaboración, oficio,",
  "claves": "aprendizaje",
  "mira": "Un artesano trabaja en una iglesia mientras dos personas revisan los planos con él.",
  "idea": "El trabajo mejora cuando cada quien aporta lo suyo.",
  "amor": "Construir en equipo y repartir tareas.",
  "trabajo": "Buena colaboración y talento que se reconoce.",
  "invertida": "Falta de coordinación o trabajar sin escuchar.",
  "pregunta": "¿Con quién harías mejor eso que intentas sin ayuda?"
 },
 {
  "id": 67,
  "grupo": "Oros",
  "nombre": "Cuatro de Oros",
  "claves": "Control, ahorro, apego",
  "mira": "Un hombre abraza una moneda, pisa otras dos y lleva una más sobre la corona.",
  "idea": "Cuidar lo que tienes sin cerrarte por completo.",
  "amor": "Celos o miedo a mostrar lo que sientes.",
  "trabajo": "Ahorro y cautela. Revisa si ya es rigidez.",
  "invertida": "Gastar de más o empezar a soltar el control.",
  "pregunta": "¿Qué guardas por seguridad y qué guardas por miedo?"
 },
 {
  "id": 68,
  "grupo": "Oros",
  "nombre": "Cinco de Oros",
  "claves": "Carencia, apoyo, invierno",
  "mira": "Dos personas caminan en la nieve frente a un vitral iluminado.",
  "idea": "Un tramo difícil. Hay ayuda cerca, aunque cueste pedirla.",
  "amor": "Sentir soledad, incluso en compañía.",
  "trabajo": "Una etapa apretada que pide buscar apoyo y ordenar gastos.",
  "invertida": "Lo peor empieza a pasar o aceptas la ayuda.",
  "pregunta": "¿A qué puerta podrías tocar?"
 },
 {
  "id": 69,
  "grupo": "Oros",
  "nombre": "Seis de Oros",
  "claves": "Dar, recibir, equilibrio",
  "mira": "Un hombre con una balanza entrega monedas a dos personas arrodilladas.",
  "idea": "Dar y recibir de forma justa, sin deudas escondidas.",
  "amor": "Mirar si el cariño y el esfuerzo se reparten.",
  "trabajo": "Apoyo, pago justo o la oportunidad de ayudar.",
  "invertida": "Ayuda con condiciones o dar hasta quedarte sin nada.",
  "pregunta": "¿Dónde das de más y dónde te cuesta recibir?"
 },
 {
  "id": 70,
  "grupo": "Oros",
  "nombre": "Siete de Oros",
  "claves": "Paciencia, revisión, cosecha",
  "mira": "Un joven se apoya en su herramienta y mira las monedas que crecen en una planta.",
  "idea": "Parar a revisar si el esfuerzo va hacia donde quieres.",
  "amor": "Preguntarte cómo va creciendo la relación.",
  "trabajo": "Evaluar avances antes de invertir más tiempo.",
  "invertida": "Impaciencia o insistir en algo que no da fruto.",
  "pregunta": "¿Qué esfuerzo merece seguir y cuál necesita otro rumbo?"
 },
 {
  "id": 71,
  "grupo": "Oros",
  "nombre": "Ocho de Oros",
  "claves": "Práctica, oficio, constancia",
  "mira": "Un artesano talla monedas una por una. Las terminadas cuelgan a su lado.",
  "idea": "Mejorar con práctica, detalle y repetición.",
  "amor": "Cuidar la relación en lo pequeño y lo diario.",
  "trabajo": "Aprender un oficio o perfeccionar tu trabajo.",
  "invertida": "Perfeccionismo o trabajar en automático.",
  "pregunta": "¿Qué habilidad quieres practicar cada semana?"
 },
 {
  "id": 72,
  "grupo": "Oros",
  "nombre": "Nueve de Oros",
  "claves": "Independencia, disfrute, logro",
  "mira": "Una mujer con vestido elegante pasea por su viñedo con un halcón en la mano.",
  "idea": "Disfrutar lo que construiste con tus propias manos.",
  "amor": "Sentirte bien a solas y elegir compañía por gusto.",
  "trabajo": "Autonomía y frutos de la disciplina.",
  "invertida": "Trabajar tanto que no disfrutas, o aparentar.",
  "pregunta": "¿Cómo vas a disfrutar lo que ya lograste?"
 },
 {
  "id": 73,
  "grupo": "Oros",
  "nombre": "Diez de Oros",
  "claves": "Legado, familia, estabilidad",
  "mira": "Un anciano acaricia a sus perros mientras una pareja y un niño conversan bajo el arco.",
  "idea": "Construir algo que dure y se comparta entre generaciones.",
  "amor": "Planes a largo plazo y temas de familia.",
  "trabajo": "Estabilidad, patrimonio y decisiones con visión.",
  "invertida": "Tensiones familiares por dinero o por tradición.",
  "pregunta": "¿Qué quieres que siga en pie dentro de diez años?"
 },
 {
  "id": 74,
  "grupo": "Oros",
  "nombre": "Sota de Oros",
  "claves": "Estudio, práctica, propósito",
  "mira": "Una persona joven sostiene una moneda en alto y la observa con cuidado en un campo.",
  "idea": "Tomar en serio un aprendizaje y dar el primer paso.",
  "amor": "Interés sincero que avanza despacio.",
  "trabajo": "Una beca, un curso o un primer empleo.",
  "invertida": "Planear sin empezar o distraerte del objetivo.",
  "pregunta": "¿Qué quieres aprender que tenga un uso real?"
 },
 {
  "id": 75,
  "grupo": "Oros",
  "nombre": "Caballero de Oros Constancia, paciencia,",
  "claves": "cumplimiento",
  "mira": "Un jinete mira su moneda sobre un caballo negro completamente quieto.",
  "idea": "Avanzar lento, cumplir y llegar.",
  "amor": "Amor que se demuestra con hechos y puntualidad.",
  "trabajo": "Rutina, responsabilidad y trabajo bien hecho.",
  "invertida": "Rutina que aburre o avance demasiado lento.",
  "pregunta": "¿Qué pequeño hábito puedes sostener todo el año?"
 },
 {
  "id": 76,
  "grupo": "Oros",
  "nombre": "Reina de Oros",
  "claves": "Cuidado, practicidad, hogar",
  "mira": "Una reina mira la moneda en su regazo, entre flores. Un conejo aparece en una esquina.",
  "idea": "Cuidar con cosas concretas: comida, tiempo y orden.",
  "amor": "Afecto que se siente en casa y en los detalles.",
  "trabajo": "Buena administración entre trabajo y vida personal.",
  "invertida": "Descuidarte por atender a todos o preocuparte de más.",
  "pregunta": "¿Qué cuidado concreto necesitas tú esta semana?"
 },
 {
  "id": 77,
  "grupo": "Oros",
  "nombre": "Rey de Oros",
  "claves": "Estabilidad, madurez, sustento",
  "mira": "Un rey con túnica de uvas descansa en un trono con toros tallados. Detrás se ve su castillo.",
  "idea": "Administrar bien lo logrado y compartirlo con seguridad.",
  "amor": "Una presencia confiable que cumple.",
  "trabajo": "Experiencia, buen manejo y metas sólidas.",
  "invertida": "Medir todo en dinero o resistirte al cambio.",
  "pregunta": "¿Qué significa para ti tener suficiente?"
 }
];

/** Misma cuenta de la página: día + mes + 2027, y se suman los dígitos. */
export function cartaDeNacimiento(birthDate: string): number | null {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(birthDate || '');
  if (!m) return null;
  const total = Number(m[3]) + Number(m[2]) + 2027;
  const n = String(total).split('').reduce((a, b) => a + Number(b), 0);
  return n >= 0 && n <= 21 ? n : null;
}

/** Segunda carta de la página de ventas (misma cuenta): ((n-5+1+(día%12))%13)+5. */
export function segundaCarta(birthDate: string): number | null {
  const n = cartaDeNacimiento(birthDate);
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(birthDate || '');
  if (n == null || !m) return null;
  const dia = Number(m[3]);
  return ((n - 5 + 1 + (dia % 12)) % 13 + 13) % 13 + 5;
}
