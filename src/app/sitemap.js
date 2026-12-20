import { LEGAL, LEGAL_DATE } from '@/data/legal'
import { PAGES } from '@/data/pages'
import { SITE_URL } from '@/lib/site'

// Built from the page data: a new entry in PAGES or LEGAL shows up here without touching this file.
// lastmod is each page's real copy date (Google ignores it when every URL carries the build time); the home takes the newest.
export default function sitemap() {
  const pages = Object.entries(PAGES)
  const newest = pages.map(([, page]) => page.updated).sort().at(-1)
  return [
    { url: SITE_URL, lastModified: newest, changeFrequency: 'weekly', priority: 1 },
    ...pages.map(([slug, page]) => ({ url: `${SITE_URL}/${slug}`, lastModified: page.updated, changeFrequency: 'monthly', priority: 0.8 })),
    ...Object.keys(LEGAL).map((slug) => ({ url: `${SITE_URL}/${slug}`, lastModified: LEGAL_DATE, changeFrequency: 'yearly', priority: 0.2 })),
  ]
}
