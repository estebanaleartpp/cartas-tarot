// Single source for the domain, Jermar's contact, the paid-service notice and the outbound links.
// Readings are a paid service Jermar agrees directly with each person; the site never charges or shows prices.

export const SITE_URL = 'https://cartas-tarot.com'
export const SITE_NAME = 'Cartas Tarot'

const JERMAR_WHATSAPP = '5493416040882'
const DEFAULT_MESSAGE = 'Hola Jermar! Te escribo desde cartas-tarot.com. Quiero consultar precio y horario para una lectura de tarot.'

export const JERMAR = { name: 'Jermar', whatsappDisplay: '+54 9 341 604-0882' }

export const whatsappUrl = (message = DEFAULT_MESSAGE) =>
  `https://wa.me/${JERMAR_WHATSAPP}?text=${encodeURIComponent(message)}`

export const PAID_NOTICE = {
  label: 'Servicio de pago.',
  text: 'El precio, la forma de pago y el horario se acuerdan directamente con Jermar. Este sitio no cobra ni intermedia pagos.',
}

export const CHATGPT_APP_URL = 'https://chatgpt.com/plugins/plugin_asdk_app_6aae98d6eb4c819184f316e096e24ade'

export const SISTER_SITE = {
  name: 'tiradadecartas.com.ar',
  url: 'https://tiradadecartas.com.ar/?utm_source=cartas-tarot&utm_medium=referral&utm_campaign=footer',
}

// One short in-text mention of the sister site per page, deep-linking to its matching page (Esteban 2026-12-29:
// "mini menciones"). Clean URLs, no UTM: the referrer already says where the visit came from.
const TDC = 'https://tiradadecartas.com.ar'
const TDC_ARCANA = { 'El Hierofante': 'el-papa', 'Los Enamorados': 'los-amantes', 'Seis de Bastos': 'seis-of-bastos' } // names that differ there
const TDC_TOPICS = {
  'lectura-de-tarot-online': ['/', 'tiradas de tarot gratis para cada ciudad'],
  'tarot-del-amor': ['/tirada-de-tarot/amor', 'una tirada de tarot del amor'],
  'tarot-del-trabajo': ['/tirada-de-tarot/trabajo', 'una tirada de tarot del trabajo'],
  'tarot-si-o-no': ['/tirada-tres-cartas', 'la tirada de tres cartas'],
  'arcanos-mayores': ['/significados', 'el significado de las 78 cartas y de la baraja española'],
  'arcanos-menores': ['/significados', 'el significado de las 78 cartas y de la baraja española'],
}
const tdcSlug = (name) => TDC_ARCANA[name] || name.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replaceAll(' ', '-').replace(/^caballo-/, 'caballero-')

/** { href, label } for a page's sister-site mention, or null. card: the arcana the page is about, if any. */
export const sisterMention = (slug, card) => {
  if (card) {
    const route = card.type === 'Arcanos mayores' ? 'arcano' : 'carta-tarot'
    return { href: `${TDC}/${route}/${tdcSlug(card.name)}`, label: `${card.name} con lecturas para cada ciudad` }
  }
  const topic = TDC_TOPICS[slug]
  return topic ? { href: `${TDC}${topic[0]}`, label: topic[1] } : null
}

// Google Tag Manager container (public ID, it ships in the page). Loads only after the visitor accepts.
export const GTM_ID = 'GTM-KBLWPLDS'

export const CONSENT_COPY = {
  title: 'Cookies y medición.',
  text: 'Usamos almacenamiento propio para recordar tu elección y, solo si aceptas, Google Analytics para saber qué páginas se visitan y qué botones se usan. Puedes cambiar tu decisión cuando quieras desde el pie de página.',
  accept: 'Aceptar',
  reject: 'Rechazar',
}

export const POWERED_BY = [
  { name: 'PairProgramming', url: 'https://www.pairprogramming.com.ar' },
  { name: 'SEO Programático', url: 'https://seo-programatico.com' },
]
