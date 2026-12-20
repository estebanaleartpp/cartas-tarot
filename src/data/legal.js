// Legal pages, adapted from tiradadecartas.com.ar (same owner and contact: PairProgramming, Argentina, contact form)
// to what this site really does: no accounts, no forms, no payments, Google Analytics only with consent.
// Spain/EU additions: legal basis, GDPR rights and the AEPD. Checked by scripts/check-copy.mjs.
export const UPDATED = 'Última actualización: noviembre de 2026'
export const LEGAL_DATE = '2026-11-30' // sitemap lastmod; change it with UPDATED

export const LEGAL = {
  'aviso-legal': {
    title: 'Aviso legal | Cartas Tarot',
    description: 'Quién está detrás de Cartas Tarot, qué ofrece el sitio, cómo funcionan las lecturas con Jermar, propiedad intelectual y contacto.',
    h1: 'Aviso legal',
    sections: [
      {
        title: '1. Identificación',
        paragraphs: ['Cartas Tarot es una plataforma digital accesible desde cartas-tarot.com. Su desarrollo y soporte técnico están a cargo de PairProgramming, proyecto con actividad en la República Argentina. El canal de contacto vigente es el formulario disponible en pairprogramming.com.ar.'],
      },
      {
        title: '2. Finalidad y gratuidad',
        paragraphs: [
          'La plataforma ofrece tiradas digitales de tarot y baraja española y presenta la app de TiradaCruz en ChatGPT. Las tiradas son gratuitas y tienen finalidad recreativa: el sitio no vende planes ni suscripciones, no cobra por sus funciones y no procesa ni intermedia pagos.',
          'El sitio publica el contacto de Jermar, tarotista que ofrece lecturas personales de tarot. Esas sesiones son un servicio de pago que se contrata directamente con ella: el precio, la forma de pago y el horario se acuerdan entre la persona interesada y Jermar, sin intervención de este sitio.',
        ],
      },
      {
        title: '3. Sin asesoramiento profesional',
        paragraphs: ['Las cartas y sus significados no sustituyen diagnóstico, tratamiento ni asesoramiento médico, psicológico, legal o financiero. Las menciones a futuro, relaciones, salud o dinero son simbólicas y no constituyen una promesa de resultado.'],
      },
      {
        title: '4. Propiedad intelectual',
        paragraphs: ['Los textos, el código, el diseño, los logotipos, la estructura y los activos propios están protegidos por la normativa de propiedad intelectual aplicable. Los elementos de terceros mantienen la titularidad y las condiciones de sus respectivos propietarios. No se autoriza la extracción o reproducción masiva de los contenidos ni de la interfaz.'],
      },
      {
        title: '5. Disponibilidad y terceros',
        paragraphs: ['Cartas Tarot depende de servicios de infraestructura y analítica, y de plataformas como WhatsApp y ChatGPT. No podemos asegurar una disponibilidad continua ni controlamos las políticas o el funcionamiento de servicios externos.'],
      },
      {
        title: '6. Responsabilidad',
        paragraphs: ['Cada persona es responsable del uso que haga de una lectura. En la máxima medida permitida por la ley, no respondemos por decisiones tomadas a partir de contenido recreativo ni por interrupciones ajenas a nuestro control. Nada en este aviso limita los derechos irrenunciables de las personas consumidoras.'],
      },
      {
        title: '7. Legislación y contacto',
        paragraphs: ['Se aplica la legislación de la República Argentina, sin perjuicio de la normativa obligatoria que corresponda por el domicilio de la persona usuaria, incluida la de la Unión Europea para quienes residen en ella. Para cuestiones legales o de privacidad, usa el formulario de contacto de PairProgramming.'],
      },
    ],
  },

  'politica-de-privacidad': {
    title: 'Política de privacidad | Cartas Tarot',
    description: 'Qué datos personales trata Cartas Tarot, para qué los usa, con qué proveedores, cuánto tiempo los guarda y cómo ejercer tus derechos según el RGPD.',
    h1: 'Política de privacidad',
    sections: [
      {
        title: '1. Alcance y responsable',
        paragraphs: [
          'Esta política explica el tratamiento de datos en Cartas Tarot, disponible en cartas-tarot.com. El responsable del sitio es PairProgramming, proyecto con actividad en la República Argentina, y el canal de contacto es el formulario de pairprogramming.com.ar.',
          'Cartas Tarot no tiene cuentas ni formularios y no procesa pagos. Las sesiones con Jermar se contratan directamente con ella por WhatsApp: lo que compartas en esa conversación queda entre tú, Jermar y WhatsApp, fuera de este sitio.',
        ],
      },
      {
        title: '2. Datos que tratamos',
        items: [
          ['Tiradas', 'la pregunta que escribes y las cartas que salen se procesan en tu navegador y no se envían a nuestros servidores. La carta del día guarda su selección en el almacenamiento local de tu navegador.'],
          ['Preferencia de cookies', 'tu elección se guarda en el almacenamiento local de tu navegador.'],
          ['Uso y dispositivo, solo si aceptas la analítica', 'páginas visitadas, clics en botones como el de WhatsApp o el de ChatGPT, página de referencia, tipo de dispositivo y país o ciudad aproximados, mediante Google Tag Manager y Google Analytics. No enviamos a la analítica el texto de tu pregunta.'],
          ['Registros técnicos del alojamiento', 'el proveedor de hosting puede registrar datos técnicos, como la dirección IP y el navegador, para servir el sitio y protegerlo.'],
        ],
      },
      {
        title: '3. Finalidades y base legal',
        items: [
          ['Mostrar el sitio y protegerlo frente a abusos', 'interés legítimo en que el servicio funcione y sea seguro.'],
          ['Medir el uso para mejorar el sitio', 'tu consentimiento, que das al pulsar «Aceptar» y puedes retirar cuando quieras desde «Preferencias de cookies».'],
        ],
      },
      {
        title: '4. Proveedores y transferencias',
        items: [
          ['Vercel', 'alojamiento del sitio, seguridad y registros técnicos de infraestructura.'],
          ['Google (Tag Manager y Analytics)', 'medición de uso, solo con tu consentimiento.'],
          ['WhatsApp', 'solo si eliges escribirle a Jermar: la conversación ocurre en WhatsApp y se rige por su política.'],
          ['OpenAI (ChatGPT)', 'solo si abres la app de TiradaCruz en ChatGPT: desde ahí rige la política de OpenAI.'],
        ],
        paragraphs: ['Estos proveedores pueden tratar datos fuera del Espacio Económico Europeo y de Argentina. En esos casos se apoyan en los mecanismos que prevé el RGPD, como las cláusulas contractuales tipo de la Comisión Europea o el Marco de Privacidad de Datos entre la UE y EE. UU., según el proveedor.'],
      },
      {
        title: '5. Conservación',
        items: [
          ['Preferencia de cookies y carta del día', 'quedan en tu navegador hasta que borres sus datos.'],
          ['Analítica', 'se revisa con un objetivo de conservación de hasta 12 meses, además de los períodos que configura cada proveedor.'],
          ['Registros técnicos', 'se conservan el tiempo que fija el proveedor de alojamiento para operar y proteger el servicio.'],
        ],
      },
      {
        title: '6. Seguridad',
        paragraphs: ['Aplicamos medidas razonables para limitar los datos a lo necesario y proteger el sitio. Ningún sistema es infalible; si detectamos un incidente relevante, actuaremos según corresponda.'],
      },
      {
        title: '7. Tus derechos',
        paragraphs: [
          'Puedes solicitar el acceso, la rectificación o la supresión de tus datos, oponerte a su tratamiento o pedir su limitación o portabilidad, y retirar tu consentimiento en cualquier momento. Para ejercer estos derechos, usa el formulario de contacto de PairProgramming.',
          'Si estás en España, también puedes presentar una reclamación ante la Agencia Española de Protección de Datos (aepd.es).',
        ],
      },
      {
        title: '8. Menores y cambios',
        paragraphs: ['El servicio no está dirigido a menores de 18 años. Podemos actualizar esta política cuando cambien las funciones o los proveedores; publicaremos la nueva fecha en esta página.'],
      },
    ],
  },

  'politica-de-cookies': {
    title: 'Política de cookies | Cartas Tarot',
    description: 'Qué guarda Cartas Tarot en tu navegador, qué cookies usa Google Analytics solo si las aceptas y cómo cambiar o retirar tu decisión cuando quieras.',
    h1: 'Política de cookies',
    sections: [
      {
        title: '1. Qué usamos',
        items: [
          ['Almacenamiento técnico propio', 'tu elección sobre las cookies y la carta del día se guardan en el almacenamiento local de tu navegador, no en cookies. Son necesarios para que el sitio funcione como esperas y quedan ahí hasta que borres los datos del navegador.'],
          ['Analítica de Google, solo si aceptas', 'Google Tag Manager carga Google Analytics, que usa las cookies _ga y _ga_ seguida de un identificador para contar visitas y clics. Según la configuración de Google, pueden durar hasta 2 años.'],
        ],
      },
      {
        title: '2. Cómo cambiar tu decisión',
        paragraphs: [
          'Puedes aceptar o rechazar la analítica en el aviso que aparece en tu primera visita, y cambiar tu decisión cuando quieras desde «Preferencias de cookies», en el pie de página. Si rechazas después de haber aceptado, borramos las cookies de Google Analytics de este sitio.',
          'También puedes bloquear o borrar cookies desde la configuración de tu navegador.',
        ],
      },
      {
        title: '3. Más información',
        paragraphs: ['El tratamiento de datos que hace Google se rige por su política de privacidad (policies.google.com/privacy). Para el resto de tus datos, consulta nuestra política de privacidad.'],
      },
    ],
  },
}
