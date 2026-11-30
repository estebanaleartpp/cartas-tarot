'use client'

import { useEffect, useState } from 'react'
import { CONSENT_OPEN, readConsent, saveConsent } from '@/lib/consent'
import { CONSENT_COPY } from '@/lib/site'

// Shown until the visitor decides, and again from the footer button. Both buttons look the same: rejecting has to be
// as easy as accepting (AEPD cookie guide).
export default function ConsentBanner() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    setOpen(readConsent() === null)
    const onOpen = () => setOpen(true)
    window.addEventListener(CONSENT_OPEN, onOpen)
    return () => window.removeEventListener(CONSENT_OPEN, onOpen)
  }, [])

  if (!open) return null

  const choose = (value) => {
    saveConsent(value)
    setOpen(false)
  }

  return (
    <div className="consent" role="dialog" aria-label="Preferencias de cookies">
      <p>
        <strong>{CONSENT_COPY.title}</strong> {CONSENT_COPY.text} <a href="/politica-de-cookies">Política de cookies</a>
      </p>
      <div className="consent-actions">
        <button type="button" className="btn btn-primary" onClick={() => choose('denied')}>{CONSENT_COPY.reject}</button>
        <button type="button" className="btn btn-primary" onClick={() => choose('granted')}>{CONSENT_COPY.accept}</button>
      </div>
    </div>
  )
}
