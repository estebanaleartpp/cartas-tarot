import { minors } from './cards.js'
import { slugOf } from './arcanos.js'
import copas from './menores/copas.js'
import espadas from './menores/espadas.js'
import bastos from './menores/bastos.js'
import oros from './menores/oros.js'
import hub from './menores/hub.js'

// The 56 minor arcana pages and their hub, in the PAGES format (src/data/pages.js). Copy written for this site by
// local agents (Esteban 2026-12-29), never taken from TiradaCruz. minor: the card id, for the hero image.
const toSections = (sections) => sections.map(([title, ...paragraphs]) => ({ title, paragraphs }))
const byId = Object.fromEntries(minors.map((card) => [card.id, card]))

const page = ({ id, title, description, intro, sections, faqs }) => {
  const { name } = byId[id]
  const suit = name.split(' de ').pop()
  return [slugOf(name), { title, description, eyebrow: `Arcano menor · Palo de ${suit}`, h1: `${name} en el tarot`, intro, minor: id, tool: null, profile: false, sections: toSections(sections), faqs }]
}

// grid: 'minors' shows the 56 cards under the intro, each linking to its page
const HUB = { ...hub, grid: 'minors', tool: null, profile: false, sections: toSections(hub.sections) }

export const MENORES = { 'arcanos-menores': HUB, ...Object.fromEntries([...copas, ...espadas, ...bastos, ...oros].map(page)) }
