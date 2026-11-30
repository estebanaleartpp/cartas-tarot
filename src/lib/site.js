// Single source for the domain, Jermar's contact, the paid-service notice and the outbound links.
// Readings are a paid service Jermar agrees directly with each person; the site never charges or shows prices.

export const SITE_URL = 'https://www.cartas-tarot.com'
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

export const POWERED_BY = [
  { name: 'PairProgramming', url: 'https://www.pairprogramming.com.ar' },
  { name: 'SEO Programático', url: 'https://seo-programatico.com' },
]
