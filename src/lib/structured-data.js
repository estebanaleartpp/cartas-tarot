import { DEPLOY_DATE } from '@/lib/deploy'
import { SITE_NAME, SITE_URL } from '@/lib/site'

// schema.org builders for the JSON-LD of each page. No prices or ratings: the site publishes neither.
const absolute = (path) => new URL(path, SITE_URL).toString()

export const website = () => ({
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: SITE_NAME,
  url: SITE_URL,
  inLanguage: 'es',
  dateModified: DEPLOY_DATE,
})

export const faqPage = (faqs) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  dateModified: DEPLOY_DATE,
  mainEntity: faqs.map(([question, answer]) => ({
    '@type': 'Question',
    name: question,
    acceptedAnswer: { '@type': 'Answer', text: answer },
  })),
})

export const breadcrumb = (items) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: items.map(([name, path], i) => ({ '@type': 'ListItem', position: i + 1, name, item: absolute(path) })),
})

// Jermar's paid reading: the person, where she is and who it is for (Spain and Europe, at a distance)
export const jermarService = (path) => ({
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'Lectura de tarot online con Jermar',
  serviceType: 'Lectura de tarot',
  url: absolute(path),
  provider: {
    '@type': 'Person',
    name: 'Jermar',
    jobTitle: 'Tarotista',
    address: { '@type': 'PostalAddress', addressLocality: 'Rosario', addressCountry: 'AR' },
  },
  areaServed: [{ '@type': 'Country', name: 'España' }, { '@type': 'Place', name: 'Europa' }],
  availableChannel: { '@type': 'ServiceChannel', name: 'WhatsApp o videollamada' },
})
