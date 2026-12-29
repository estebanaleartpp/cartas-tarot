import { LEGAL } from '@/data/legal'
import { PAGES } from '@/data/pages'
import { DEPLOY_DATE } from '@/lib/deploy'
import { SITE_URL } from '@/lib/site'

// Built from the page data: a new entry in PAGES or LEGAL shows up here without touching this file.
// lastmod is the last deploy on every URL (Esteban 2026-12-20).
export default function sitemap() {
  const lastModified = DEPLOY_DATE
  return [
    { url: SITE_URL, lastModified, changeFrequency: 'weekly', priority: 1 },
    ...Object.keys(PAGES).map((slug) => ({ url: `${SITE_URL}/${slug}`, lastModified, changeFrequency: 'monthly', priority: 0.8 })),
    ...Object.keys(LEGAL).map((slug) => ({ url: `${SITE_URL}/${slug}`, lastModified, changeFrequency: 'yearly', priority: 0.2 })),
  ]
}
