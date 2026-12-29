import { slugOf } from '@/data/arcanos'
import { majors, minors } from '@/data/cards'

// In-text internal links: the first mention of an arcana ("La Luna", "la Luna", "Tres de Copas") or a topic page in body copy links
// to its page, once per page (seen) and at most two per paragraph. The links come out of the prose, never from lists.
const TARGETS = new Map([
  ...majors.flatMap(({ name }) => [[name, `/${slugOf(name)}`], [name.replace(/^(El|La|Los) /, (a) => a.toLowerCase()), `/${slugOf(name)}`]]),
  ...minors.map(({ name }) => [name, `/${slugOf(name)}`]),
  ['arcanos mayores', '/arcanos-mayores'],
  ['arcanos menores', '/arcanos-menores'],
  ['tarot sí o no', '/tarot-si-o-no'],
  ['tarot del amor', '/tarot-del-amor'],
  ['tarot del trabajo', '/tarot-del-trabajo'],
  ['lectura de tarot online', '/lectura-de-tarot-online'],
])
const escape = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
// Longest first ("La Rueda de la Fortuna" before shorter names); letter lookarounds instead of \b, which breaks on accents
const PATTERN = new RegExp(`(?<!\\p{L})(?:${[...TARGETS.keys()].sort((a, b) => b.length - a.length).map(escape).join('|')})(?!\\p{L})`, 'gu')
const PER_PARAGRAPH = 2

export default function LinkedText({ text, seen, self }) {
  const out = []
  let last = 0
  let count = 0
  for (const match of text.matchAll(PATTERN)) {
    if (count >= PER_PARAGRAPH) break
    const href = TARGETS.get(match[0])
    if (href === self || seen.has(href)) continue
    seen.add(href)
    count++
    out.push(text.slice(last, match.index), <a key={match.index} href={href}>{match[0]}</a>)
    last = match.index + match[0].length
  }
  out.push(text.slice(last))
  return out
}
