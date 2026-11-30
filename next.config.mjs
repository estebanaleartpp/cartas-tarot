// ponytail: the cards are already small WebP files; skip Vercel image optimization (Hobby quota)
// The canonical host is www: the bare domain answers 301 to it. www.cartas-tarot.com must be added to the Vercel
// project first, or this redirect sends visitors to a host without a certificate.
const nextConfig = {
  images: { unoptimized: true },
  async redirects() {
    return [
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'cartas-tarot.com' }],
        destination: 'https://www.cartas-tarot.com/:path*',
        statusCode: 301,
      },
    ]
  },
}

export default nextConfig
