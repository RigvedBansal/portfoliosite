import type { NextConfig } from 'next'

const config: NextConfig = {
  reactStrictMode: true,
  outputFileTracingRoot: process.cwd(),
  poweredByHeader: false,
  devIndicators: false,
  async redirects() {
    if (process.env.VERCEL_ENV !== 'production') return []
    return [
      {
        source: '/:path*',
        has: [{ type: 'host', value: '(?:www\\.rigvedkbansal\\.com|.+\\.vercel\\.app)' }],
        destination: 'https://rigvedkbansal.com/:path*',
        permanent: true,
      },
    ]
  },
}
export default config
