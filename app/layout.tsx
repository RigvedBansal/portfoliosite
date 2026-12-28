import type { Metadata, Viewport } from 'next'
import localFont from 'next/font/local'
import Link from 'next/link'
import { profile } from '@/data/profile'
import { Email } from '@/components/Email'
import { Motion } from '@/components/Motion'
import { Arrow } from '@/components/Arrow'
import './globals.css'

const serif = localFont({
  src: [
    { path: './fonts/newsreader.woff2', weight: '400' },
    { path: './fonts/newsreader-italic.woff2', weight: '400', style: 'italic' },
  ],
  variable: '--font-news',
  display: 'block',
  adjustFontFallback: 'Times New Roman',
})
const sans = localFont({
  src: './fonts/geist.woff2',
  variable: '--font-geist',
  display: 'block',
  weight: '100 900',
})
export const viewport: Viewport = { themeColor: '#0c0b09' }
export const metadata: Metadata = {
  metadataBase: new URL(profile.site),
  title: {
    default: 'Rigved Bansal — Finance, Strategy & Technology',
    template: '%s — Rigved Bansal',
  },
  description: profile.intro,
  icons: { icon: '/favicon.svg' },
}
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={serif.variable + ' ' + sans.variable}>
      <body id="top" className="font-sans antialiased">
        <Motion>
          <a className="skip" href="#main">
            Skip to content
          </a>
          <header>
            <nav aria-label="Main" className="flex justify-between">
              <Link href="/#about">About</Link>
              <Link href="/#experience">Experience</Link>
              <Link href="/#work">Projects</Link>
              <a href="#contact">
                Contact <Arrow />
              </a>
            </nav>
          </header>
          {children}
          <footer id="contact">
            <div className="wrap">
              <div className="small location">{profile.city}</div>
              <h2>
                Get in <em>touch</em>
              </h2>
              <Email />
              <div className="foot-links flex gap-7 items-center border-t border-white/30 mt-16 py-8">
                {profile.socials.map(([label, url]) => (
                  <a key={label} href={url}>
                    {label} <Arrow />
                  </a>
                ))}
                <a className="ml-auto" href="#top">
                  Back to top <Arrow angle={-45} />
                </a>
              </div>
            </div>
          </footer>
        </Motion>
      </body>
    </html>
  )
}
