// Copy check for cartas-tarot.com: run `node scripts/check-copy.mjs` before committing copy. Exits 1 on any failure.
import { JERMAR_PROFILE } from '../src/data/jermar.js'
import { LEGAL } from '../src/data/legal.js'
import { majors } from '../src/data/cards.js'
import { PAGES } from '../src/data/pages.js'
import { YES_NO } from '../src/data/yes-no.js'
import { CONSENT_COPY, PAID_NOTICE } from '../src/lib/site.js'

// Whole-word match that also works with accented letters (\b treats "é" as a word boundary)
const word = (alternatives) => new RegExp(`(?<!\\p{L})(${alternatives})(?!\\p{L})`, 'iu')

const RULES = [
  ['em/en dash', /[—–]/],
  ['voseo', word('vos|sos|tenés|podés|querés|sabés|sentís|decís|hacé|mirá|escribí|elegí|contá|pensá|probá|fijate|andá|vení|dale')],
  ['argentinismo', word('che|laburo|plata|boludo|pibe|acá|celular')],
  ['price', /[$€]|(?<!\p{L})(euros?|usd|pesos|dólares)(?!\p{L})/iu],
  ['guarantee', word('garantiz\\p{L}*|sin falta')],
]

// Self-check of the rules (fails loudly if a regex stops matching what it should)
for (const [sample, rule] of [['Hacé tu tirada', 'voseo'], ['mirá esto', 'voseo'], ['¿Tenés dudas?', 'voseo'], ['vale 20 €', 'price'], ['te lo garantizamos', 'guarantee'], ['ven acá', 'argentinismo']]) {
  if (!RULES.find(([name]) => name === rule)[1].test(sample)) throw new Error(`rule ${rule} misses "${sample}"`)
}
for (const sample of ['Elige una carta', 'Lo que sientes', 'Acuerdan el horario', 'cosas']) {
  for (const [name, regex] of RULES) if (regex.test(sample)) throw new Error(`rule ${name} wrongly matches "${sample}"`)
}

const errors = []
const fail = (where, msg) => errors.push(`${where}: ${msg}`)
const words = (text) => text.trim().split(/\s+/).length

// Every string in a nested object, with its path
const strings = (value, path) =>
  typeof value === 'string' ? [[path, value]] : value && typeof value === 'object' ? Object.entries(value).flatMap(([k, v]) => strings(v, `${path}.${k}`)) : []

for (const [path, text] of strings({ PAGES, JERMAR_PROFILE, YES_NO, PAID_NOTICE, CONSENT_COPY, LEGAL }, 'copy')) {
  for (const [name, regex] of RULES) if (regex.test(text)) fail(path, `${name}: "${text.match(regex)[0]}"`)
}

for (const [slug, page] of Object.entries(PAGES)) {
  if (page.title.length > 60) fail(slug, `title ${page.title.length} chars (max 60)`)
  if (page.description.length < 70 || page.description.length > 160) fail(slug, `description ${page.description.length} chars (70-160)`)
  const introWords = words(page.intro.join(' '))
  if (introWords < 120 || introWords > 180) fail(slug, `intro ${introWords} words (120-180)`)
  if (page.faqs.length !== 6) fail(slug, `${page.faqs.length} FAQs (need 6)`)
  if (page.tool === 'reading' && !page.reading) fail(slug, 'reading tool without preset')
}

// Each arcana page answers yes/no the same way as the one-card reading
const OPENING = { si: 'Sí', no: 'No', quiza: 'Quizá' }
for (const [slug, page] of Object.entries(PAGES)) {
  if (page.card == null) continue
  const section = page.sections.find((x) => x.title.endsWith('como respuesta de sí o no'))
  const want = OPENING[YES_NO[page.card].answer]
  if (!section?.paragraphs[0].startsWith(want)) fail(slug, `yes/no section should open with "${want}"`)
}

// The yes/no page names cards as examples: they must match the YES_NO table
if (YES_NO.length !== majors.length) fail('YES_NO', `${YES_NO.length} entries for ${majors.length} majors`)
const answerOf = (name) => YES_NO[majors.findIndex((card) => card.name === name)]?.answer
const claims = { si: ['El Sol', 'La Estrella', 'El Mundo', 'La Fuerza', 'El Mago'], no: ['La Torre', 'La Luna'], quiza: ['La Justicia', 'El Colgado'] }
for (const [answer, names] of Object.entries(claims)) {
  for (const name of names) if (answerOf(name) !== answer) fail('tarot-si-o-no', `${name} is "${answerOf(name)}", the copy says "${answer}"`)
}

if (errors.length) {
  console.error(errors.join('\n'))
  process.exit(1)
}
console.log(`copy OK: ${Object.keys(PAGES).length} pages, profile, ${YES_NO.length} yes/no cards`)
