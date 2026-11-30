import CardImage from '@/components/CardImage'
import PresetButton from '@/components/PresetButton'
import { spanish } from '@/data/cards'

const ACES = spanish.filter((card) => card.number === 1)

export default function SpanishBanner() {
  return (
    <section id="baraja">
      <div className="wrap">
        <div className="spanish-banner">
          <div>
            <span className="eyebrow">También puedes explorar</span>
            <h2>El encanto de la baraja española.</h2>
            <p>40 cartas, cuatro palos y una tradición propia. Descubre otra manera de interpretar los símbolos de oros, copas, espadas y bastos.</p>
            <PresetButton className="btn btn-primary" preset={{ deck: 'spanish', count: 3 }}>Hacer una tirada española →</PresetButton>
          </div>
          <div className="spanish-art" aria-hidden="true">
            {ACES.map((card) => (
              <div key={card.id} className="mini"><CardImage card={card} alt="" /></div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
