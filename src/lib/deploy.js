// Date of the last deploy, fixed at build by next.config: sitemap lastmod, JSON-LD dateModified and the visible
// "Actualizado" in the footer (Esteban 2026-12-20: a fresh date is a freshness signal for search and AI answers).
export const DEPLOY_DATE = process.env.DEPLOY_DATE || new Date().toISOString()

export const deployLabel = new Date(DEPLOY_DATE).toLocaleDateString('es-ES', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Europe/Madrid' })
