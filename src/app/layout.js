import Analytics from '@/components/consent/Analytics'
import ConsentBanner from '@/components/consent/ConsentBanner'
import Footer from '@/components/Footer'
import Header from '@/components/Header'
import IconSprite from '@/components/icons/IconSprite'
import { OG_LOCALE } from '@/lib/metadata'
import { SITE_NAME, SITE_URL } from '@/lib/site'
import './globals.css'

// Defaults for any route without its own metadata; pages set title, description, canonical and OG via pageMetadata
export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: SITE_NAME, template: `%s | ${SITE_NAME}` },
  description: 'Tarot online: tiradas gratis de 1, 3 y 5 cartas y lecturas personales con Jermar por WhatsApp o videollamada.',
  applicationName: SITE_NAME,
  openGraph: { type: 'website', siteName: SITE_NAME, locale: OG_LOCALE },
  twitter: { card: 'summary_large_image' },
  robots: { index: true, follow: true },
  formatDetection: { telephone: false },
}

export const viewport = { themeColor: '#201a2c' }

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body>
        <IconSprite />
        <Header />
        {children}
        <Footer />
        <ConsentBanner />
        <Analytics />
      </body>
    </html>
  )
}
