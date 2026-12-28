import type { NextConfig } from 'next'

const config: NextConfig = {
  reactStrictMode: true,
  outputFileTracingRoot: process.cwd(),
  poweredByHeader: false,
  devIndicators: false,
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          {
            key: 'Permissions-Policy',
            value: 'camera=(), microphone=(), geolocation=(), payment=(), usb=()',
          },
          { key: 'Cross-Origin-Opener-Policy', value: 'same-origin' },
          {
            key: 'Content-Security-Policy',
            value:
              "base-uri 'self'; object-src 'none'; frame-ancestors 'self'; form-action 'self'; img-src 'self' data: blob:; font-src 'self' data:",
          },
        ],
      },
    ]
  },
  async redirects() {
    const previous = { source: '/work/nifty-50', destination: '/#work', permanent: true }
    if (process.env.VERCEL_ENV !== 'production') return [previous]
    return [
      {
        source: '/:path*',
        has: [{ type: 'host', value: '(?:www\\.rigvedkbansal\\.com|.+\\.vercel\\.app)' }],
        destination: 'https://rigvedkbansal.com/:path*',
        permanent: true,
      },
      previous,
    ]
  },
}
export default config
