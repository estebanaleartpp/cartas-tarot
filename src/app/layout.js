import Footer from '@/components/Footer'
import Header from '@/components/Header'
import IconSprite from '@/components/icons/IconSprite'
import { SITE_NAME, SITE_URL } from '@/lib/site'
import './globals.css'

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: SITE_NAME, template: `%s | ${SITE_NAME}` },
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
      </body>
    </html>
  )
}
