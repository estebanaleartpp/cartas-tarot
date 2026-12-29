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
import { majors, roman } from '@/data/cards'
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

const structuredData = (slug, page) => [
  breadcrumb([['Inicio', '/'], [page.h1, `/${slug}`]]),
  faqPage(page.faqs),
  ...(page.profile ? [jermarService(`/${slug}`)] : []),
]

function Tool({ page }) {
  if (page.tool === 'yes-no') return <YesNoReading />
  if (page.tool === 'reading') return <Reading initial={page.reading} title={page.readingTitle} subtitle="Mezcla el mazo, corta y revela tus cartas." />
  return null
}

// The hub's 22 cards, each a link to its page
function MajorsGrid() {
  return (
    <section className="section">
      <div className="wrap library">
        {majors.map((card) => (
          <a key={card.id} href={`/${slugOf(card.name)}`} className="library-item">
            <span className="art"><CardImage card={card} /></span>
            <small>Arcano {roman(card.number)}</small>
            <strong>{card.name}</strong>
            <span className="keywords">{card.keywords}</span>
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
  const card = page.card == null ? null : majors[page.card]
  const seen = new Set() // each in-text link once per page
  const linked = (text) => <LinkedText text={text} seen={seen} self={`/${slug}`} />
  const mention = sisterMention(slug, card)

  return (
    <main>
      <JsonLd data={structuredData(slug, page)} />
      <section className={card ? 'page-hero with-card' : 'page-hero'}>
        <div className="wrap">
          <div>
          <nav className="breadcrumb" aria-label="Ruta de navegación">
            <a href="/">Inicio</a> <span aria-hidden="true">/</span> <span>{page.h1}</span>
          </nav>
          <span className="eyebrow">{page.eyebrow}</span>
          <h1>{page.h1}</h1>
          {page.intro.map((text) => <p key={text}>{linked(text)}</p>)}
          </div>
          {card && <figure className="page-hero-card"><CardImage card={card} priority /></figure>}
        </div>
      </section>
      {page.grid && <MajorsGrid />}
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
