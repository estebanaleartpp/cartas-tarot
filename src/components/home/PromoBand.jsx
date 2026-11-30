import ChatGPTButton from '@/components/ChatGPTButton'
import PaidNotice from '@/components/PaidNotice'
import WhatsAppButton from '@/components/WhatsAppButton'
import { JERMAR } from '@/lib/site'

// The two conversions of the site: a paid reading with Jermar, and the TiradaCruz app inside ChatGPT
export default function PromoBand() {
  return (
    <section className="promo-section">
      <div className="wrap promo-grid">
        <div className="promo dark">
          <span className="eyebrow">Lectura personal</span>
          <h3>Habla con Jermar</h3>
          <p>Una lectura de tarot uno a uno, por WhatsApp o videollamada, centrada en tu pregunta.</p>
          <WhatsAppButton origin="promo">Escribirle a Jermar</WhatsAppButton>
          <span className="promo-phone">WhatsApp {JERMAR.whatsappDisplay}</span>
          <PaidNotice />
        </div>
        <div className="promo">
          <span className="eyebrow">Tarot en ChatGPT</span>
          <h3>Tu tirada dentro de ChatGPT</h3>
          <p>Con la app de TiradaCruz mezclas, cortas y revelas las cartas en la conversación, y la lectura sigue ahí mismo.</p>
          <ChatGPTButton origin="promo" />
        </div>
      </div>
    </section>
  )
}
