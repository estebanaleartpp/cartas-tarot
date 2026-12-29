// ponytail: the cards are already small WebP files; skip Vercel image optimization (Hobby quota)
// The canonical host is the bare domain: www.cartas-tarot.com answers 301 to it from the Vercel domain settings.
// No host redirect here: one in the app pointing the other way would loop.
// DEPLOY_DATE: build time, inlined into every page (src/lib/deploy.js)
const nextConfig = { images: { unoptimized: true }, env: { DEPLOY_DATE: new Date().toISOString() } }

export default nextConfig
