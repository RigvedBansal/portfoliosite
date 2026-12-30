import type { Metadata, Viewport } from 'next'
import localFont from 'next/font/local'
import Link from 'next/link'
import { profile } from '@/data/profile'
import { Email } from '@/components/Email'
import { Motion } from '@/components/Motion'
import { Arrow } from '@/components/Arrow'
import { Secrets, Terminal } from '@/components/Secrets'
import { Brand } from '@/components/Brand'
import './globals.css'
import './collection.css'
import './playground.css'
import './deck.css'
import './flight.css'
const anek = localFont({
  src: './fonts/anek.woff2',
  variable: '--anek',
  display: 'block',
  weight: '100 800',
})

const mono = localFont({
  src: './fonts/geist-mono.woff2',
  variable: '--font-mono',
  display: 'block',
  weight: '100 900',
})
const sans = localFont({
  src: './fonts/geist.woff2',
  variable: '--font-geist',
  display: 'block',
  weight: '100 900',
})
export const viewport: Viewport = { themeColor: '#61330c' }
export const metadata: Metadata = {
  metadataBase: new URL(profile.site),
  title: {
    default: profile.fullName + ' | ' + profile.tagline,
    template: '%s | ' + profile.fullName,
  },
  description: profile.intro,
  icons: { icon: '/favicon.svg' },
}
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={anek.variable + ' ' + mono.variable + ' ' + sans.variable}>
      <body id="top" className="font-sans antialiased">
        <Motion>
          <a className="skip" href="#main">
            Skip to content
          </a>
          <header>
            <Brand />
            <nav aria-label="Main" className="flex items-center">
              <Link href="/#about">About</Link>
              <Link href="/#experience">Experience</Link>
              <Link href="/#work">Projects</Link>
              <Secrets />
              <a href="#contact">
                Contact <Arrow />
              </a>
            </nav>
          </header>
          {children}
          <footer id="contact">
            <div className="wrap">
              <div className="contact-grid">
                <div>
                  <div className="small location">{profile.city}</div>
                  <h2>
                    Your <em>move.</em>
                  </h2>
                  <p className="invite">A project, a question, a better film than Dune?</p>
                  <Email />
                </div>
                <Terminal />
              </div>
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
