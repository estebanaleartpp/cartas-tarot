import JermarProfile from '@/components/JermarProfile'
import Faq from '@/components/home/Faq'
import Guides from '@/components/home/Guides'
import Hero from '@/components/home/Hero'
import Library from '@/components/home/Library'
import PromoBand from '@/components/home/PromoBand'
import SpanishBanner from '@/components/home/SpanishBanner'
import Topics from '@/components/home/Topics'
import TrustBar from '@/components/home/TrustBar'
import Reading from '@/components/reading/Reading'

// ponytail: title and description from the design; full SEO (OG, JSON-LD, sitemap) comes in the SEO stage
export const metadata = {
  title: { absolute: 'Tarot online gratis y tiradas de cartas | Cartas Tarot' },
  description: 'Descubre el tarot online: tiradas de 1, 3 y 5 cartas, los 78 arcanos del tarot y la baraja española. Un espacio de reflexión a través de los símbolos.',
  alternates: { canonical: '/' },
}

export default function Home() {
  return (
    <main id="inicio">
      <Hero />
      <TrustBar />
      <Reading />
      <PromoBand />
      <Topics />
      <Library />
      <JermarProfile origin="home_perfil" />
      <SpanishBanner />
      <Guides />
      <Faq />
    </main>
  )
}
