import { SITE_NAME } from '@/lib/site'

export default function manifest() {
  return {
    name: SITE_NAME,
    short_name: SITE_NAME,
    description: 'Tarot online: tiradas gratis y lecturas personales con Jermar.',
    start_url: '/',
    display: 'browser',
    background_color: '#f7f3eb',
    theme_color: '#201a2c',
    lang: 'es',
    icons: [{ src: '/icon.svg', sizes: 'any', type: 'image/svg+xml' }],
  }
}
