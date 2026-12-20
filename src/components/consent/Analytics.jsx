'use client'

import { useEffect } from 'react'
import { CONSENT_CHANGE, readConsent } from '@/lib/consent'
import { GTM_ID } from '@/lib/site'

// Google Tag Manager's own snippet plus SEO Programático's tracker (dataLayer, gtag, the gtm.js start event and the container), run only after consent
const loadGtm = () => {
  if (window.__gtmLoaded) return
  window.__gtmLoaded = true
  window.dataLayer = window.dataLayer || []
  window.gtag = function gtag() {
    window.dataLayer.push(arguments)
  }
  window.gtag('js', new Date())
  window.dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' })
  const script = document.createElement('script')
  script.async = true
  script.src = `https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`
  document.head.appendChild(script)
  // SEO Programático's tracker, under the same consent; data-site is the domain it is onboarded with
  const seo = document.createElement('script')
  seo.defer = true
  seo.src = 'https://app.seo-programatico.com/an.js'
  seo.dataset.site = 'cartas-tarot.com'
  document.head.appendChild(seo)
}

// On "Rechazar" after having accepted: drop Google's cookies on this host and the bare domain
const clearGoogleCookies = () => {
  const names = document.cookie.split(';').map((c) => c.split('=')[0].trim()).filter((name) => /^_g(a|id|at)/.test(name))
  const domain = location.hostname.replace(/^www\./, '')
  for (const name of names) {
    document.cookie = `${name}=; max-age=0; path=/`
    document.cookie = `${name}=; max-age=0; path=/; domain=.${domain}`
  }
}

// Every CTA click is its own dataLayer event: whatsapp_click for Jermar, cta_click for the rest (ChatGPT app)
const onClick = (event) => {
  const link = event.target.closest?.('a[data-cta]')
  if (!link || !window.__gtmLoaded) return
  window.dataLayer.push({
    event: link.href.includes('wa.me/') ? 'whatsapp_click' : 'cta_click',
    cta: link.dataset.cta,
    link_url: link.href,
  })
}

export default function Analytics() {
  useEffect(() => {
    if (readConsent() === 'granted') loadGtm()
    const onChange = ({ detail }) => (detail === 'granted' ? loadGtm() : clearGoogleCookies())
    window.addEventListener(CONSENT_CHANGE, onChange)
    document.addEventListener('click', onClick)
    return () => {
      window.removeEventListener(CONSENT_CHANGE, onChange)
      document.removeEventListener('click', onClick)
    }
  }, [])

  return null
}
