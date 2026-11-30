// Card names, keywords and meanings ported from the cartas-tarot.html design; images are the real WebP decks.
const TAROT_SIZE = { width: 300, height: 504 }
const SPANISH_SIZE = { width: 207, height: 319 }

export const TAROT_BACK = { name: 'Reverso del tarot', image: { src: '/tarot/reverso.webp', ...TAROT_SIZE } }
export const SPANISH_BACK = { name: 'Reverso de la baraja española', image: { src: '/cards/reverso.webp', ...SPANISH_SIZE } }

const pad = (n) => String(n).padStart(2, '0')

export const roman = (n) => {
  if (n === 0) return '0'
  let out = ''
  for (const [value, numeral] of [[10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I']]) {
    while (n >= value) {
      out += numeral
      n -= value
    }
  }
  return out
}

const MAJORS = [
  ['El Loco', 'Libertad · Comienzos', 'Una invitación a iniciar algo con curiosidad, sin confundir apertura con imprudencia.'],
  ['El Mago', 'Acción · Recursos', 'Observa qué habilidades y recursos ya tienes para convertir una intención en un paso concreto.'],
  ['La Sacerdotisa', 'Intuición · Silencio', 'Da espacio a la observación y a lo que todavía no puedes expresar con claridad.'],
  ['La Emperatriz', 'Creatividad · Cuidado', 'Reflexiona sobre lo que nutres y cómo puedes cuidar aquello que deseas ver crecer.'],
  ['El Emperador', 'Estructura · Límites', 'Considera qué límites, hábitos y responsabilidades aportan estabilidad a tu situación.'],
  ['El Hierofante', 'Tradición · Aprendizaje', 'Explora las enseñanzas, valores y convenciones que influyen en tus decisiones.'],
  ['Los Enamorados', 'Vínculo · Elección', 'Pregúntate si tus elecciones están alineadas con lo que valoras y con tus relaciones.'],
  ['El Carro', 'Dirección · Voluntad', 'Revisa cómo orientar tu energía hacia una meta sin perder el equilibrio.'],
  ['La Fuerza', 'Paciencia · Coraje', 'Considera la fortaleza tranquila, la compasión y el dominio de tus impulsos.'],
  ['El Ermitaño', 'Búsqueda · Introspección', 'Reserva un momento para escuchar tu propio criterio antes de buscar respuestas externas.'],
  ['La Rueda de la Fortuna', 'Ciclos · Cambio', 'Distingue lo que está bajo tu control de los cambios que debes aprender a gestionar.'],
  ['La Justicia', 'Equilibrio · Responsabilidad', 'Examina los hechos y las consecuencias de tus decisiones con honestidad.'],
  ['El Colgado', 'Pausa · Perspectiva', 'Explora la posibilidad de mirar la situación desde un punto de vista distinto.'],
  ['La Muerte', 'Cierre · Transformación', 'Identifica qué etapa o hábito necesita terminar para dejar espacio a un cambio. No representa una muerte literal.'],
  ['La Templanza', 'Armonía · Moderación', 'Busca una forma de integrar necesidades distintas sin precipitarte hacia los extremos.'],
  ['El Diablo', 'Apego · Deseo', 'Observa qué deseos, dependencias o hábitos limitan tu libertad de elección.'],
  ['La Torre', 'Cambio · Ruptura', 'Reflexiona sobre las estructuras que han dejado de servirte y cómo reconstruirlas.'],
  ['La Estrella', 'Esperanza · Inspiración', 'Permítete reconocer posibilidades, recuperar confianza y orientar tus esfuerzos.'],
  ['La Luna', 'Intuición · Incertidumbre', 'Distingue entre emociones, temores y hechos comprobables antes de sacar conclusiones.'],
  ['El Sol', 'Claridad · Vitalidad', 'Explora aquello que aporta alegría, confianza y una comprensión más clara de tu situación.'],
  ['El Juicio', 'Revisión · Renovación', 'Revisa tus experiencias y decide qué aprendizajes quieres llevar a una nueva etapa.'],
  ['El Mundo', 'Integración · Plenitud', 'Reconoce el camino recorrido, lo que has completado y aquello que aún quieres desarrollar.'],
]

// tarot: file prefix of the RWS minors; spanish: file suffix of the Spanish deck
const SUITS = [
  { name: 'Copas', tarot: 'cu', spanish: 'copas', keywords: 'Emociones · Vínculos', domain: 'tus emociones, afectos y relaciones' },
  { name: 'Espadas', tarot: 'sw', spanish: 'espadas', keywords: 'Ideas · Decisiones', domain: 'tus pensamientos, decisiones y comunicación' },
  { name: 'Bastos', tarot: 'wa', spanish: 'bastos', keywords: 'Energía · Creatividad', domain: 'tu iniciativa, motivación y proyectos' },
  { name: 'Oros', tarot: 'pe', spanish: 'oros', keywords: 'Recursos · Estabilidad', domain: 'tus recursos, hábitos y seguridad material' },
]

// spanish: card value in the 40-card deck (null = not in it)
const RANKS = [
  { name: 'As', meaning: 'un comienzo', tarot: 'ac', spanish: 1 },
  { name: 'Dos', meaning: 'una elección', tarot: '02', spanish: 2 },
  { name: 'Tres', meaning: 'una colaboración', tarot: '03', spanish: 3 },
  { name: 'Cuatro', meaning: 'una estructura', tarot: '04', spanish: 4 },
  { name: 'Cinco', meaning: 'una tensión', tarot: '05', spanish: 5 },
  { name: 'Seis', meaning: 'una transición', tarot: '06', spanish: 6 },
  { name: 'Siete', meaning: 'una evaluación', tarot: '07', spanish: 7 },
  { name: 'Ocho', meaning: 'un esfuerzo', tarot: '08', spanish: null },
  { name: 'Nueve', meaning: 'un resultado en desarrollo', tarot: '09', spanish: null },
  { name: 'Diez', meaning: 'un cierre de ciclo', tarot: '10', spanish: null },
  { name: 'Sota', meaning: 'una actitud de aprendizaje', tarot: 'pa', spanish: 10 },
  { name: 'Caballo', meaning: 'una iniciativa', tarot: 'kn', spanish: 11 },
  { name: 'Reina', meaning: 'una forma de cuidado y madurez', tarot: 'qu', spanish: null },
  { name: 'Rey', meaning: 'una responsabilidad', tarot: 'ki', spanish: 12 },
]

export const majors = MAJORS.map(([name, keywords, meaning], number) => ({
  id: `ar${pad(number)}`,
  name,
  keywords,
  meaning,
  number,
  type: 'Arcanos mayores',
  image: { src: `/tarot/ar${pad(number)}.webp`, ...TAROT_SIZE },
}))

export const minors = SUITS.flatMap((suit) =>
  RANKS.map((rank, i) => ({
    id: `${suit.tarot}${rank.tarot}`,
    name: `${rank.name} de ${suit.name}`,
    keywords: suit.keywords,
    meaning: `Esta carta invita a explorar ${rank.meaning} en relación con ${suit.domain}. Observa qué aspecto de esa situación necesita tu atención.`,
    number: i + 1,
    type: 'Arcanos menores',
    image: { src: `/tarot/${suit.tarot}${rank.tarot}.webp`, ...TAROT_SIZE },
  })),
)

export const spanish = SUITS.flatMap((suit) =>
  RANKS.filter((rank) => rank.spanish).map((rank) => ({
    id: `${pad(rank.spanish)}-${suit.spanish}`,
    name: `${rank.name} de ${suit.name}`,
    keywords: suit.keywords,
    meaning: `En esta lectura simbólica, considera ${rank.meaning} en relación con ${suit.domain}. ¿Qué puedes observar o reconsiderar?`,
    number: rank.spanish,
    type: 'Baraja española',
    image: { src: `/cards/${pad(rank.spanish)}-${suit.spanish}.webp`, ...SPANISH_SIZE },
  })),
)
