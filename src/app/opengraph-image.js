import { ImageResponse } from 'next/og'
import { SITE_NAME } from '@/lib/site'

// One share image for every route (Next inherits it down the tree), drawn at build time with the hero colors
export const alt = 'Cartas Tarot: tarot online y lecturas con Jermar'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          padding: '0 90px',
          background: 'radial-gradient(ellipse at 75% 40%, #4c334f 0%, #30223e 35%, #21192c 75%)',
          color: '#f8f1e5',
        }}
      >
        <div style={{ display: 'flex', fontSize: 26, letterSpacing: 6, color: '#e5c282', textTransform: 'uppercase' }}>
          Tarot online
        </div>
        <div style={{ display: 'flex', fontSize: 110, marginTop: 20 }}>{SITE_NAME}</div>
        <div style={{ display: 'flex', fontSize: 38, marginTop: 18, color: '#ded0df' }}>
          Tiradas gratis y lecturas personales con Jermar
        </div>
      </div>
    ),
    size,
  )
}
