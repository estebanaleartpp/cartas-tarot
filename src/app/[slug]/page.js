import { notFound } from 'next/navigation'
import JermarProfile from '@/components/JermarProfile'
import Faq from '@/components/home/Faq'
import PromoBand from '@/components/home/PromoBand'
import Reading from '@/components/reading/Reading'
import YesNoReading from '@/components/reading/YesNoReading'
import { PAGES } from '@/data/pages'

export const dynamicParams = false

export const generateStaticParams = () => Object.keys(PAGES).map((slug) => ({ slug }))

export async function generateMetadata({ params }) {
  const { slug } = await params
  const page = PAGES[slug]
  if (!page) return {}
  return {
    title: { absolute: page.title },
    description: page.description,
    alternates: { canonical: `/${slug}` },
  }
}

function Tool({ page }) {
  if (page.tool === 'yes-no') return <YesNoReading />
  if (page.tool === 'reading') return <Reading initial={page.reading} title={page.readingTitle} subtitle="Mezcla el mazo, corta y revela tus cartas." />
  return null
}

export default async function TopicPage({ params }) {
  const { slug } = await params
  const page = PAGES[slug]
  if (!page) notFound()

  return (
    <main>
      <section className="page-hero">
        <div className="wrap">
          <nav className="breadcrumb" aria-label="Ruta de navegación">
            <a href="/">Inicio</a> <span aria-hidden="true">/</span> <span>{page.h1}</span>
          </nav>
          <span className="eyebrow">{page.eyebrow}</span>
          <h1>{page.h1}</h1>
          {page.intro.map((text) => <p key={text}>{text}</p>)}
        </div>
      </section>
      <Tool page={page} />
      {page.profile && <JermarProfile origin={`page_${slug.replaceAll('-', '_')}`} />}
      <article className="section page-body">
        <div className="wrap">
          <div className="prose">
            {page.sections.map((section) => (
              <section key={section.title}>
                <h2>{section.title}</h2>
                {section.paragraphs.map((text) => <p key={text}>{text}</p>)}
              </section>
            ))}
          </div>
        </div>
      </article>
      <PromoBand />
      <Faq items={page.faqs} subtitle="Lo que más se pregunta antes de empezar." />
    </main>
  )
}
