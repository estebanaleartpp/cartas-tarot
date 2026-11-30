'use client'

import { openConsent } from '@/lib/consent'

export default function ConsentButton() {
  return (
    <button type="button" className="consent-link" onClick={openConsent}>
      Preferencias de cookies
    </button>
  )
}
