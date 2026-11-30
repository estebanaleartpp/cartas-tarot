import CardImage from '@/components/CardImage'
import PaidNotice from '@/components/PaidNotice'
import WhatsAppButton from '@/components/WhatsAppButton'
import { majors } from '@/data/cards'
import { JERMAR_PROFILE } from '@/data/jermar'
import { JERMAR } from '@/lib/site'

// La Sacerdotisa, La Luna y La Estrella: the quiet, intuitive side of the deck
const ART = [majors[2], majors[18], majors[17]]

export default function JermarProfile({ origin }) {
  return (
    <section className="jermar" id="jermar">
      <div className="wrap jermar-grid">
        <div className="jermar-art" aria-hidden="true">
          <div className="orbit" />
          {ART.map((card, i) => (
            <div key={card.id} className={`jermar-card c${i}`}><CardImage card={card} alt="" /></div>
          ))}
        </div>
        <div className="jermar-copy">
          <span className="eyebrow">{JERMAR_PROFILE.eyebrow}</span>
          <h2>{JERMAR_PROFILE.title}</h2>
          {JERMAR_PROFILE.paragraphs.map((text) => <p key={text}>{text}</p>)}
          <h3>{JERMAR_PROFILE.stepsTitle}</h3>
          <ol className="jermar-steps">
            {JERMAR_PROFILE.steps.map(([title, text]) => (
              <li key={title}><strong>{title}</strong><span>{text}</span></li>
            ))}
          </ol>
          <div className="jermar-cta">
            <WhatsAppButton origin={origin}>Escribirle a {JERMAR.name}</WhatsAppButton>
            <span>WhatsApp {JERMAR.whatsappDisplay}</span>
          </div>
          <PaidNotice />
        </div>
      </div>
    </section>
  )
}
