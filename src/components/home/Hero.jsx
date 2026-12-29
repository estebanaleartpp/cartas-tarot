import CardImage from '@/components/CardImage'
import PresetButton from '@/components/PresetButton'
import { majors } from '@/data/cards'

export default function Hero() {
  return (
    <section className="hero">
      <div className="wrap hero-inner">
        <div className="hero-copy">
          {/* The eyebrow lives inside the h1 so the heading names the main search ("tarot online gratis") without changing the design. */}
          <h1><span className="eyebrow">Tarot online gratis · Sin registro</span>Las cartas,<br />una nueva <em>mirada.</em></h1>
          <p>Explora lo que sientes, lo que te preocupa y los caminos que tienes por delante. Elige una tirada de tarot y encuentra un espacio para reflexionar.</p>
          <div className="hero-actions">
            <a className="btn btn-gold" href="#tirada">Hacer mi tirada de tarot <span aria-hidden="true">→</span></a>
            <PresetButton className="btn btn-ghost" preset={{ count: 1, deck: 'major', daily: true }}>
              Carta del día <span aria-hidden="true">☉</span>
            </PresetButton>
          </div>
          <div className="hero-meta">
            <span>78 cartas del tarot</span>
            <span>Lectura instantánea</span>
            <span>Sin registro</span>
          </div>
        </div>
        <div className="hero-art">
          <div className="orbit" />
          <span className="hero-star one" aria-hidden="true">✧</span>
          <span className="hero-star two" aria-hidden="true">✦</span>
          <span className="hero-star three" aria-hidden="true">✧</span>
          <div className="hero-card left"><CardImage card={majors[19]} /></div>
          <div className="hero-card right"><CardImage card={majors[17]} /></div>
          <div className="hero-card middle"><CardImage card={majors[18]} priority /></div>
          <span className="art-caption">El sol · La luna · La estrella</span>
        </div>
      </div>
    </section>
  )
}
