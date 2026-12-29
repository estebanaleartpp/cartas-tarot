// SEO check on the prerendered output: run `npx next build && node scripts/check-seo.mjs`. Exits 1 on any failure.
import { readFileSync } from 'node:fs'
import { LEGAL } from '../src/data/legal.js'
import { PAGES } from '../src/data/pages.js'
import { SITE_URL as SITE } from '../src/lib/site.js'

const OUT = new URL('../.next/server/app/', import.meta.url)
const read = (file) => readFileSync(new URL(file, OUT), 'utf8')

const errors = []
const fail = (where, msg) => errors.push(`${where}: ${msg}`)
const count = (html, regex) => (html.match(regex) || []).length
const meta = (html, attr, name) => html.match(new RegExp(`<meta ${attr}="${name}" content="([^"]*)"`))?.[1]

// [path, prerendered file, needs FAQ JSON-LD]; legal pages have no FAQs
const routes = [
  ['/', 'index.html', true],
  ...Object.keys(PAGES).map((slug) => [`/${slug}`, `${slug}.html`, true]),
  ...Object.keys(LEGAL).map((slug) => [`/${slug}`, `${slug}.html`, false]),
]

for (const [path, file, needsFaq] of routes) {
  const html = read(file)
  if (count(html, /<h1[\s>]/g) !== 1) fail(path, `${count(html, /<h1[\s>]/g)} <h1> (need 1)`)
  if (!/<title>[^<]{10,60}<\/title>/.test(html)) fail(path, 'title missing or over 60 chars')
  if (!meta(html, 'name', 'description')) fail(path, 'meta description missing')
  const canonical = html.match(/<link rel="canonical" href="([^"]*)"/)?.[1]
  const expected = path === '/' ? SITE : `${SITE}${path}`
  if (canonical !== expected) fail(path, `canonical ${canonical} (expected ${expected})`)
  for (const name of ['og:title', 'og:description', 'og:url', 'og:image', 'og:locale', 'og:site_name']) {
    if (!meta(html, 'property', name)) fail(path, `${name} missing`)
  }
  if (meta(html, 'name', 'twitter:card') !== 'summary_large_image') fail(path, 'twitter:card missing')
  const blocks = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)]
  if (!blocks.length) fail(path, 'no JSON-LD')
  for (const [, json] of blocks) {
    try {
      const types = [JSON.parse(json)].flat().map((item) => item['@type'])
      const want = needsFaq ? 'FAQPage' : 'BreadcrumbList'
      if (!types.includes(want)) fail(path, `JSON-LD without ${want} (${types.join(', ')})`)
    } catch {
      fail(path, 'JSON-LD does not parse')
    }
  }
  const noAlt = count(html, /<img(?![^>]*\balt="[^"]+")[^>]*>/g)
  if (noAlt) fail(path, `${noAlt} <img> without alt text`)
  const description = meta(html, 'name', 'description') || ''
  if (description.length < 120 || description.length > 160) fail(path, `meta description ${description.length} chars (120-160)`)
}

const sitemap = read('sitemap.xml.body')
for (const [path] of routes) {
  const url = path === '/' ? SITE : `${SITE}${path}`
  if (!sitemap.includes(`<loc>${url}</loc>`)) fail('sitemap', `missing ${url}`)
}
// lastmod is the last deploy on every URL (Esteban 2026-12-20): one value, a full timestamp
const lastmods = new Set(sitemap.match(/<lastmod>[^<]*<\/lastmod>/g))
if (lastmods.size !== 1 || ![...lastmods][0].includes('T')) fail('sitemap', `lastmod is not the deploy time (${[...lastmods].join(', ')})`)
const robots = read('robots.txt.body')
if (!robots.includes(`Sitemap: ${SITE}/sitemap.xml`)) fail('robots', 'no sitemap line')
if (/^host:/im.test(robots)) fail('robots', 'Host is not a Google directive')

if (errors.length) {
  console.error(errors.join('\n'))
  process.exit(1)
}
console.log(`SEO OK: ${routes.length} pages, sitemap and robots`)
