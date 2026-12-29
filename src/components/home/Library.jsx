'use client'

import { useState } from 'react'
import CardImage from '@/components/CardImage'
import InfoDialog from '@/components/InfoDialog'
import { slugOf } from '@/data/arcanos'
import { majors, minors, roman } from '@/data/cards'

const FEATURED = [0, 1, 2, 17, 18, 19].map((i) => majors[i])
const MODES = { featured: FEATURED, major: majors, minor: minors }

const subtitle = (card) => (card.type === 'Arcanos mayores' ? `Arcano ${roman(card.number)}` : card.type)

export default function Library() {
  const [mode, setMode] = useState('featured')
  const [item, setItem] = useState(null)

  const toggle = (next) => setMode(mode === next ? 'featured' : next)
  const open = (card) => setItem({ title: card.name, eyebrow: card.type, text: `${card.keywords}\n\n${card.meaning}`, card, href: `/${slugOf(card.name)}` })

  return (
    <section className="section" id="cartas">
      <div className="wrap">
        <div className="section-head">
          <div>
            <span className="eyebrow">La biblioteca del tarot</span>
            <h2>Conoce el significado de las cartas</h2>
            <p>Los <a href="/arcanos-mayores">arcanos mayores</a> cuentan una historia de transformación y los <a href="/arcanos-menores">arcanos menores</a>, la vida de cada día. Descubre sus símbolos y los mensajes que representan.</p>
          </div>
          <button type="button" className="btn btn-outline" onClick={() => toggle('major')}>
            {mode === 'major' ? 'Ver selección destacada ↑' : 'Ver los 22 arcanos →'}
          </button>
        </div>
        <div className="library">
          {MODES[mode].map((card) => (
            <button key={card.id} type="button" className="library-item" onClick={() => open(card)}>
              <span className="art"><CardImage card={card} /></span>
              <small>{subtitle(card)}</small>
              <strong>{card.name}</strong>
              <span className="keywords">{card.keywords}</span>
            </button>
          ))}
        </div>
        <div className="library-more">
          <button type="button" className="btn btn-outline" onClick={() => toggle('minor')}>
            {mode === 'minor' ? 'Volver a la selección de arcanos mayores ↑' : 'Explorar los 56 arcanos menores →'}
          </button>
        </div>
      </div>
      <InfoDialog item={item} onClose={() => setItem(null)} />
    </section>
  )
}
