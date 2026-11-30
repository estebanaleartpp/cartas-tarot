// Buttons outside the reading table (hero, topics, Spanish deck) configure it through this event and scroll to it
export const PRESET_EVENT = 'reading:preset'

export const presetReading = (preset) => {
  window.dispatchEvent(new CustomEvent(PRESET_EVENT, { detail: preset }))
  document.getElementById('tirada')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}
