import { ImageResponse } from 'next/og'

// iOS needs a PNG home-screen icon: the same spark as icon.svg, drawn at build time
export const size = { width: 180, height: 180 }
export const contentType = 'image/png'

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#21192c' }}>
        <svg width="120" height="120" viewBox="0 0 32 32" fill="none" stroke="#e5c282" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
          <path d="M16 2c1 9 5 13 14 14-9 1-13 5-14 14C15 21 11 17 2 16 11 15 15 11 16 2Z" />
          <path d="M6 4v5M3.5 6.5h5M26 23v6m-3-3h6" />
        </svg>
      </div>
    ),
    size,
  )
}
