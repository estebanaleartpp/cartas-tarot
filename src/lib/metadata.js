import { SITE_NAME } from '@/lib/site'

// Next merges openGraph/twitter shallowly: every page passes the full objects so siteName and locale never drop.
// A page that sets its own openGraph loses the root app/opengraph-image.js, so the image is named explicitly.
export const OG_LOCALE = 'es_ES'
const OG_IMAGE = { url: '/opengraph-image', width: 1200, height: 630, alt: 'Cartas Tarot: tarot online y lecturas con Jermar' }

export const pageMetadata = ({ title, description, path }) => ({
  title: { absolute: title },
  description,
  alternates: { canonical: path },
  openGraph: { type: 'website', siteName: SITE_NAME, locale: OG_LOCALE, url: path, title, description, images: [OG_IMAGE] },
  twitter: { card: 'summary_large_image', title, description, images: [OG_IMAGE.url] },
})
