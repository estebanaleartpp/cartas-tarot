// Copy of the SEO pages, written for cartas-tarot.com (neutral Spanish, tú). Checked by scripts/check-copy.mjs.
// tool: 'reading' (preset of the free reading), 'yes-no' (one card) or null; profile: show Jermar's block.
// The major arcana pages (arcanos.js) and the minor ones (menores.js), each with its hub, join PAGES at the end of this file.
import { ARCANOS } from './arcanos.js'
import { MENORES } from './menores.js'

const TOPICS = {
  'lectura-de-tarot-online': {
    title: 'Lectura de tarot online con Jermar por WhatsApp',
    description: 'Lectura de tarot online con Jermar, tarotista en Rosario: le escribes por WhatsApp, acuerdan el horario y la sesión es por chat o videollamada.',
    eyebrow: 'Con Jermar, por WhatsApp o videollamada',
    h1: 'Lectura de tarot online',
    intro: [
      'Una lectura de tarot online es una consulta con una tarotista a distancia: tú cuentas qué te preocupa, ella baraja, tira las cartas y te explica qué muestran sobre tu situación. Aquí la hace Jermar, por WhatsApp o por videollamada, y la sesión es solo para ti.',
      'La diferencia con una tirada automática está en la conversación. Una web te da el significado general de cada carta; una tarotista mira cómo se relacionan entre sí, te pregunta, matiza y vuelve sobre lo que no quedó claro. Por eso conviene llegar con una pregunta concreta, aunque sea pequeña: qué hago con esta relación, si es momento de cambiar de trabajo, qué me está frenando. Si antes quieres probar cómo funciona, puedes hacer una tirada gratis en la portada y escribirle después con tus cartas.',
    ],
    tool: null,
    profile: true,
    sections: [
      {
        title: 'Cómo es una consulta con Jermar',
        paragraphs: [
          'Le escribes por WhatsApp y le cuentas, en pocas líneas, qué quieres consultar. Ella te responde con el precio, la forma de pago y los horarios disponibles: todo se acuerda directamente con ella, este sitio no cobra ni intermedia. En el horario acordado hacen la sesión por chat o por videollamada, como prefieras.',
          'Jermar vive en Rosario, Argentina. Si escribes desde España o desde otro país de Europa, ten en cuenta la diferencia horaria al elegir el momento de la sesión.',
        ],
      },
      {
        title: 'Qué puedes preguntarle al tarot',
        paragraphs: [
          'Las preguntas abiertas funcionan mejor que las de sí o no: en lugar de «¿volverá?», prueba «¿qué necesito entender de esta relación?». Los temas más habituales son el amor y los vínculos, el trabajo y los cambios de rumbo, las decisiones que llevas tiempo postergando y los momentos en que todo parece estancado.',
          'El tarot no sustituye a un médico, a un abogado ni a un asesor financiero. Si tu consulta toca la salud, un juicio o una inversión, la lectura puede ayudarte a ordenar lo que sientes, pero la decisión técnica es de un profesional.',
        ],
      },
      {
        title: 'Antes de escribirle',
        paragraphs: [
          'Piensa en una sola pregunta principal y en el contexto mínimo para entenderla. No hace falta que des nombres ni datos personales. Si ya hiciste una tirada gratis en la web, puedes contarle qué cartas te salieron: es un buen punto de partida para la conversación.',
        ],
      },
    ],
    faqs: [
      ['¿Cuánto cuesta una lectura con Jermar?', 'El precio lo acuerdas directamente con ella por WhatsApp, junto con la forma de pago y el horario. Este sitio no publica precios ni cobra nada.'],
      ['¿La lectura es por WhatsApp o por videollamada?', 'Puede ser de las dos maneras. Lo eliges al acordar el horario con Jermar.'],
      ['¿Puedo consultar desde España o desde otro país?', 'Sí. La sesión es a distancia, así que puedes escribirle desde cualquier país. Jermar está en Rosario, Argentina: tenlo en cuenta por la diferencia horaria.'],
      ['¿Qué cartas usa Jermar?', 'Jermar lee solo con cartas de tarot. No trabaja con baraja española, oráculos ni numerología.'],
      ['¿El tarot puede predecir el futuro?', 'No hay evidencia de que las cartas predigan hechos. Una lectura usa sus símbolos para mirar tu situación desde otro ángulo y ayudarte a pensar tus próximos pasos.'],
      ['¿Lo que le cuento es privado?', 'La conversación es entre tú y Jermar, por WhatsApp o videollamada. Este sitio no recibe ni guarda lo que le cuentas.'],
    ],
  },

  'tarot-del-amor': {
    title: 'Tarot del amor: tirada gratis de tres cartas',
    description: 'Haz una tirada de tarot del amor gratis con tres cartas: pasado, presente y futuro de tu relación. Y si quieres ir más lejos, consulta con Jermar.',
    eyebrow: 'Tirada gratis de tres cartas',
    h1: 'Tarot del amor',
    intro: [
      'El tarot del amor es una tirada pensada para preguntas sobre vínculos: una relación que empieza, una que se enfría, alguien que no termina de irse de tu cabeza. Aquí puedes hacerla gratis con tres cartas de los arcanos mayores, que se leen como pasado, presente y futuro de esa historia.',
      'Las cartas no te dirán si alguien te quiere. Lo que sí hacen bien es ponerle imagen a lo que sientes: Los Enamorados hablan de una elección, La Luna de dudas y fantasías, La Torre de algo que se rompe para dejar espacio. Leídas juntas, te ayudan a ver qué parte del vínculo depende de ti y cuál no. Mezcla, corta y revela tus cartas; al final tienes el significado de cada una en su posición.',
    ],
    tool: 'reading',
    reading: { deck: 'major', count: 3, question: '¿Qué necesito entender de esta relación?' },
    readingTitle: 'Tu tirada del amor',
    profile: false,
    sections: [
      {
        title: 'Cómo leer una tirada del amor de tres cartas',
        paragraphs: [
          'La primera carta habla del pasado: lo que trajo la relación hasta aquí o una experiencia anterior que todavía pesa. La segunda muestra el presente, el clima del vínculo hoy. La tercera no es una sentencia: es hacia dónde va la historia si nada cambia.',
          'Fíjate en cómo se conectan. Si el pasado trae La Torre y el presente La Estrella, la lectura habla de reconstrucción. Si las tres cartas repiten un mismo tema, como el control o la espera, ese es probablemente el centro de tu pregunta.',
        ],
      },
      {
        title: 'Preguntas que funcionan mejor',
        paragraphs: [
          '«¿Me quiere?» deja poco margen, porque la respuesta depende de otra persona. Prueba con preguntas sobre ti: «¿qué busco en esta relación?», «¿qué me cuesta soltar?», «¿qué puedo hacer distinto?». Dan tiradas más útiles y menos ansiosas.',
        ],
      },
      {
        title: 'Cuando la tirada no alcanza',
        paragraphs: [
          'Hay historias que piden más que tres cartas. Si la tirada te dejó con más preguntas que respuestas, Jermar puede leer tu situación completa contigo, por WhatsApp o videollamada, y detenerse en lo que una tirada automática no puede ver.',
        ],
      },
    ],
    faqs: [
      ['¿El tarot del amor es gratis?', 'Sí. La tirada de tres cartas es gratis y no necesitas registrarte. Solo la lectura personal con Jermar es un servicio de pago.'],
      ['¿Puedo preguntar por una persona en concreto?', 'Puedes, pero la tirada habla mejor de ti que de la otra persona. Formula la pregunta desde tu lado del vínculo: qué sientes, qué esperas, qué te frena.'],
      ['¿Qué significa sacar La Torre en una tirada del amor?', 'La Torre habla de algo que se rompe o cambia de golpe. En el amor puede señalar una crisis, pero también el fin de una idea que ya no te servía. No anuncia una ruptura de forma literal.'],
      ['¿Cuántas veces puedo repetir la tirada?', 'Las que quieras, pero repetirla con la misma pregunta suele confundir más. Si una tirada te inquieta, deja pasar un tiempo o consúltala con Jermar.'],
      ['¿Las cartas salen invertidas?', 'En esta tirada las cartas salen siempre al derecho, así que se lee su significado principal. Los matices de tu caso se trabajan mejor en una lectura personal.'],
      ['¿El tarot del amor predice si vamos a volver?', 'No. Ninguna tirada puede anticipar lo que hará otra persona. Te ayuda a entender lo que sientes y a decidir qué hacer con eso.'],
    ],
  },

  'tarot-del-trabajo': {
    title: 'Tarot del trabajo: tirada gratis para tu carrera',
    description: 'Tirada de tarot del trabajo gratis: tres cartas para pensar un cambio de empleo, un proyecto o una decisión profesional. Lectura personal con Jermar.',
    eyebrow: 'Tirada gratis de tres cartas',
    h1: 'Tarot del trabajo',
    intro: [
      'El tarot del trabajo es una tirada para preguntas sobre tu vida profesional: si es momento de cambiar de empleo, cómo encarar un proyecto, qué hacer con un jefe o un socio difícil. Aquí la haces gratis con tres cartas que se leen como pasado, presente y futuro de tu situación laboral.',
      'No te va a decir qué oferta aceptar ni cuánto vas a ganar. Sirve para otra cosa: mirar la decisión desde fuera. El Carro habla de dirección y voluntad, El Ermitaño de detenerse a pensar, La Rueda de la Fortuna de ciclos que cambian sin pedir permiso. Cuando las tres cartas se leen juntas, suele aparecer lo que estabas evitando mirar. Mezcla el mazo con tu pregunta en mente y revela las cartas una por una.',
    ],
    tool: 'reading',
    reading: { deck: 'major', count: 3, question: '¿Qué puedo observar en mi camino profesional?' },
    readingTitle: 'Tu tirada del trabajo',
    profile: false,
    sections: [
      {
        title: 'Cómo leer la tirada del trabajo',
        paragraphs: [
          'La carta del pasado muestra de dónde viene tu situación: una decisión anterior, un esfuerzo que todavía no dio fruto. La del presente describe el clima actual en tu trabajo. La del futuro marca una tendencia, no un destino: lo que puede pasar si sigues por el mismo camino.',
          'Si aparecen varias cartas de movimiento, como El Carro o La Rueda de la Fortuna, la tirada empuja hacia el cambio. Si predominan cartas de pausa, como El Colgado o El Ermitaño, quizá convenga esperar y observar antes de decidir.',
        ],
      },
      {
        title: 'Preguntas para el tarot del trabajo',
        paragraphs: [
          'Las mejores preguntas son abiertas y dependen de ti: «¿qué me frena para pedir el cambio?», «¿qué necesito para que este proyecto avance?», «¿qué estoy pasando por alto en esta oferta?». Evita dejar en manos de las cartas decisiones que necesitan datos: un contrato, un sueldo o una inversión se analizan con números.',
        ],
      },
      {
        title: 'Una mirada personal',
        paragraphs: [
          'Si la decisión es grande, una tirada de tres cartas puede quedarse corta. Jermar puede acompañarte en una lectura personal por WhatsApp o videollamada, con tiempo para volver sobre cada carta y sobre tu contexto.',
        ],
      },
    ],
    faqs: [
      ['¿El tarot del trabajo es gratis?', 'Sí, la tirada es gratis y sin registro. La lectura personal con Jermar es un servicio de pago que acuerdas con ella.'],
      ['¿Puede el tarot decirme si me van a contratar?', 'No. Una tirada no conoce las decisiones de otras personas. Te ayuda a pensar cómo llegas a esa entrevista o a esa espera.'],
      ['¿Qué carta es buena para un cambio de trabajo?', 'No hay cartas buenas o malas por sí solas. El Carro o La Estrella suelen leerse como impulso y confianza, pero el sentido final depende de la posición y de las otras cartas.'],
      ['¿Sirve para emprender un negocio?', 'Puede ayudarte a ordenar motivaciones y miedos antes de empezar. Las cuentas, los permisos y el plan del negocio necesitan información real y, si hace falta, un profesional.'],
      ['¿Puedo usar el mazo completo de 78 cartas?', 'Sí. En la tirada puedes elegir los 22 arcanos mayores o el tarot completo. Los arcanos menores de oros y espadas aportan muchos matices en temas de trabajo y dinero.'],
      ['¿Cada cuánto conviene hacer una tirada del trabajo?', 'Cuando haya una pregunta nueva o un cambio real. Repetirla cada día con la misma duda no aporta más información.'],
    ],
  },

  'tarot-si-o-no': {
    title: 'Tarot sí o no: una carta para tu pregunta',
    description: 'Tarot sí o no gratis: piensa en tu pregunta, saca una carta de los arcanos mayores y descubre si responde sí, no o quizá, y por qué.',
    eyebrow: 'Una carta, una respuesta',
    h1: 'Tarot sí o no',
    intro: [
      'El tarot sí o no es la tirada más directa: piensas en una pregunta concreta, sacas una sola carta de los arcanos mayores y la carta responde sí, no o quizá. Es útil para dudas puntuales, cuando necesitas una primera intuición antes de pensar algo con más calma.',
      'Cada arcano tiene una tendencia. El Sol, La Estrella o El Mundo se leen como un sí claro; La Torre o La Luna, como un no o como una señal de esperar; otras cartas, como La Justicia o El Colgado, dejan la respuesta abierta y piden mirar mejor la situación. Junto al sí o el no vas a ver por qué la carta responde así, que es lo más interesante. Formula la pregunta de manera que la respuesta dependa en parte de ti y no la repitas hasta que salga lo que esperabas.',
    ],
    tool: 'yes-no',
    profile: false,
    sections: [
      {
        title: 'Cómo hacer una buena pregunta de sí o no',
        paragraphs: [
          'Cuanto más concreta, mejor: «¿es buen momento para hablar con mi pareja de esto?» funciona mejor que «¿me irá bien?». Evita las preguntas dobles, del tipo «¿me quedo o me voy?», porque la carta solo puede responder a una de las dos.',
        ],
      },
      {
        title: 'Qué significa un quizá',
        paragraphs: [
          'Cuando sale una carta de respuesta abierta, el tarot no se niega a contestar: te dice que la situación todavía se está definiendo o que depende de algo que no está en la pregunta. Es un buen momento para una tirada de tres cartas o para conversarlo con Jermar.',
        ],
      },
      {
        title: 'Cuándo no usar el sí o no',
        paragraphs: [
          'No uses una carta para decidir sobre tu salud, tu dinero o asuntos legales. El sí o no sirve para tomarle el pulso a una intuición, no para reemplazar información fiable.',
        ],
      },
    ],
    faqs: [
      ['¿El tarot sí o no es fiable?', 'Es una herramienta simbólica para reflexionar, no una predicción. Úsalo como una primera intuición, no como la respuesta definitiva.'],
      ['¿Por qué solo se usan los arcanos mayores?', 'Porque sus imágenes son más claras para una respuesta corta. Los arcanos menores dan matices que encajan mejor en tiradas de varias cartas.'],
      ['¿Qué hago si sale quizá?', 'Mira la explicación de la carta: suele indicar qué falta definir. Si quieres profundizar, haz una tirada de tres cartas o consulta con Jermar.'],
      ['¿Puedo repetir la pregunta?', 'Mejor no. Si repites la tirada hasta que salga el sí, la carta deja de decirte algo. Espera a que cambie la situación.'],
      ['¿Qué cartas responden que sí?', 'Entre las más claras están El Sol, La Estrella, El Mundo, La Fuerza y El Mago. El sentido final depende de tu pregunta.'],
      ['¿Jermar hace lecturas de sí o no?', 'Jermar hace lecturas personales de tarot por WhatsApp o videollamada. Puedes llevarle una pregunta de sí o no y mirarla con más contexto que una sola carta.'],
    ],
  },
}

export const PAGES = { ...TOPICS, ...ARCANOS, ...MENORES }
