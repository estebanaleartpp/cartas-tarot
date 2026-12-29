import { notFound } from 'next/navigation'
import CardImage from '@/components/CardImage'
import LinkedText from '@/components/LinkedText'
import JermarProfile from '@/components/JermarProfile'
import JsonLd from '@/components/JsonLd'
import Faq from '@/components/home/Faq'
import PromoBand from '@/components/home/PromoBand'
import Reading from '@/components/reading/Reading'
import YesNoReading from '@/components/reading/YesNoReading'
import { slugOf } from '@/data/arcanos'
import { majors, minors, roman } from '@/data/cards'
import { PAGES } from '@/data/pages'
import { pageMetadata } from '@/lib/metadata'
import { breadcrumb, faqPage, jermarService } from '@/lib/structured-data'
import { sisterMention } from '@/lib/site'

export const dynamicParams = false

export const generateStaticParams = () => Object.keys(PAGES).map((slug) => ({ slug }))

export async function generateMetadata({ params }) {
  const { slug } = await params
  const page = PAGES[slug]
  if (!page) return {}
  return pageMetadata({ title: page.title, description: page.description, path: `/${slug}` })
}

// Card pages hang from their hub: Inicio / Arcanos menores / As de Copas en el tarot
const parentOf = (card) => (card ? (card.type === 'Arcanos mayores' ? ['Arcanos mayores', '/arcanos-mayores'] : ['Arcanos menores', '/arcanos-menores']) : null)

const structuredData = (slug, page, parent) => [
  breadcrumb([['Inicio', '/'], ...(parent ? [parent] : []), [page.h1, `/${slug}`]]),
  faqPage(page.faqs),
  ...(page.profile ? [jermarService(`/${slug}`)] : []),
]

function Tool({ page }) {
  if (page.tool === 'yes-no') return <YesNoReading />
  if (page.tool === 'reading') return <Reading initial={page.reading} title={page.readingTitle} subtitle="Mezcla el mazo, corta y revela tus cartas." />
  return null
}

// A hub's cards (the 22 majors or the 56 minors), each a link to its page. Minors share their suit's keywords, so
// those go in the small line instead of under the name.
function CardGrid({ cards }) {
  return (
    <section className="section">
      <div className="wrap library">
        {cards.map((card) => (
          <a key={card.id} href={`/${slugOf(card.name)}`} className="library-item">
            <span className="art"><CardImage card={card} /></span>
            <small>{card.type === 'Arcanos mayores' ? `Arcano ${roman(card.number)}` : card.keywords}</small>
            <strong>{card.name}</strong>
            {card.type === 'Arcanos mayores' && <span className="keywords">{card.keywords}</span>}
          </a>
        ))}
      </div>
    </section>
  )
}

export default async function TopicPage({ params }) {
  const { slug } = await params
  const page = PAGES[slug]
  if (!page) notFound()
  const card = page.card != null ? majors[page.card] : (minors.find((c) => c.id === page.minor) ?? null)
  const parent = parentOf(card)
  const seen = new Set() // each in-text link once per page
  const linked = (text) => <LinkedText text={text} seen={seen} self={`/${slug}`} />
  const mention = sisterMention(slug, card)

  return (
    <main>
      <JsonLd data={structuredData(slug, page, parent)} />
      <section className={card ? 'page-hero with-card' : 'page-hero'}>
        <div className="wrap">
          <div>
          <nav className="breadcrumb" aria-label="Ruta de navegación">
            <a href="/">Inicio</a> <span aria-hidden="true">/</span>{' '}
            {parent && <><a href={parent[1]}>{parent[0]}</a> <span aria-hidden="true">/</span>{' '}</>}
            <span>{page.h1}</span>
          </nav>
          <span className="eyebrow">{page.eyebrow}</span>
          <h1>{page.h1}</h1>
          {page.intro.map((text) => <p key={text}>{linked(text)}</p>)}
          </div>
          {card && <figure className="page-hero-card"><CardImage card={card} priority /></figure>}
        </div>
      </section>
      {page.grid && <CardGrid cards={page.grid === 'minors' ? minors : majors} />}
      <Tool page={page} />
      {page.profile && <JermarProfile origin={`page_${slug.replaceAll('-', '_')}`} />}
      <article className="section page-body">
        <div className="wrap">
          <div className="prose">
            {page.sections.map((section) => (
              <section key={section.title}>
                <h2>{section.title}</h2>
                {section.paragraphs.map((text) => <p key={text}>{linked(text)}</p>)}
              </section>
            ))}
            {mention && (
              <p className="sister-note">
                Si lees desde Latinoamérica, en tiradadecartas.com.ar, nuestro sitio hermano, tienes <a href={mention.href}>{mention.label}</a>.
              </p>
            )}
          </div>
        </div>
      </article>
      <PromoBand />
      <Faq items={page.faqs} subtitle="Lo que más se pregunta antes de empezar." />
    </main>
  )
}
