import { PAGES } from '@/data/pages'
import { SITE_URL } from '@/lib/site'

// Built from the page data: a new entry in PAGES shows up here without touching this file
export default function sitemap() {
  const lastModified = new Date()
  return [
    { url: SITE_URL, lastModified, changeFrequency: 'weekly', priority: 1 },
    ...Object.keys(PAGES).map((slug) => ({ url: `${SITE_URL}/${slug}`, lastModified, changeFrequency: 'monthly', priority: 0.8 })),
  ]
}
