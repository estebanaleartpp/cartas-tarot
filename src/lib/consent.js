// Analytics consent, kept in the visitor's browser (no cookie of our own). Shared by the banner, the analytics loader
// and the footer button through window events.
const STORAGE_KEY = 'cartas-tarot-consent'
export const CONSENT_CHANGE = 'consent:change'
export const CONSENT_OPEN = 'consent:open'

// 'granted' | 'denied' | null (not decided yet). Storage can throw (private mode, blocked site data): treat as undecided.
export const readConsent = () => {
  try {
    const value = localStorage.getItem(STORAGE_KEY)
    return value === 'granted' || value === 'denied' ? value : null
  } catch {
    return null
  }
}

export const saveConsent = (value) => {
  try {
    localStorage.setItem(STORAGE_KEY, value)
  } catch {
    // ponytail: without storage the choice lasts only for this page view
  }
  window.dispatchEvent(new CustomEvent(CONSENT_CHANGE, { detail: value }))
}

export const openConsent = () => window.dispatchEvent(new CustomEvent(CONSENT_OPEN))
