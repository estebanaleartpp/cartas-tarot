import JsonLd from '@/components/JsonLd'
import { LEGAL, UPDATED } from '@/data/legal'
import { pageMetadata } from '@/lib/metadata'
import { breadcrumb } from '@/lib/structured-data'

const CONTACT_URL = 'https://www.pairprogramming.com.ar'

// Metadata and page component for one legal route (app/<slug>/page.js re-exports both)
export const legalRoute = (slug) => {
  const doc = LEGAL[slug]
  return {
    metadata: pageMetadata({ title: doc.title, description: doc.description, path: `/${slug}` }),
    Page: () => <LegalPage doc={doc} slug={slug} />,
  }
}

// Shared layout of the three legal pages: same hero and prose as the topic pages
export default function LegalPage({ doc, slug }) {
  return (
    <main>
      <JsonLd data={breadcrumb([['Inicio', '/'], [doc.h1, `/${slug}`]])} />
      <section className="page-hero">
        <div className="wrap">
          <nav className="breadcrumb" aria-label="Ruta de navegación">
            <a href="/">Inicio</a> <span aria-hidden="true">/</span> <span>{doc.h1}</span>
          </nav>
          <span className="eyebrow">Legal</span>
          <h1>{doc.h1}</h1>
          <p>{UPDATED}</p>
        </div>
      </section>
      <article className="section page-body">
        <div className="wrap">
          <div className="prose legal">
            {doc.sections.map((section) => (
              <section key={section.title}>
                <h2>{section.title}</h2>
                {section.items && (
                  <ul>
                    {section.items.map(([label, text]) => (
                      <li key={label}><strong>{label}:</strong> {text}</li>
                    ))}
                  </ul>
                )}
                {section.paragraphs?.map((text) => <p key={text}>{text}</p>)}
              </section>
            ))}
            <p className="legal-contact">
              Contacto: <a href={CONTACT_URL} target="_blank" rel="noopener noreferrer">formulario de PairProgramming</a>
            </p>
          </div>
        </div>
      </article>
    </main>
  )
}
