'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { profile } from '@/data/profile'
import { Arrow } from './Arrow'

const hints = [
  ['Look inside Skills on the board or deck.', '/#top'],
  ['Open the solar relic in About.', '/#about'],
  ['Ask the terminal for spice.', '#contact'],
] as const

export function Secrets() {
  const [found, setFound] = useState<number[]>([])
  const [eclipse, setEclipse] = useState(false)
  const panel = useRef<HTMLDetailsElement>(null)
  useEffect(() => {
    const menu = panel.current!
    const unlock = (event: Event) => {
      const id = (event as CustomEvent<number>).detail
      setFound((old) => (old.includes(id) ? old : [...old, id]))
    }
    function dismiss(e: Event) {
      if (!menu.contains(e.target as Node)) menu.open = false
    }
    function escape(e: KeyboardEvent) {
      if (menu.open && e.key === 'Escape') {
        menu.open = false
        menu.querySelector('summary')?.focus()
      }
    }
    window.addEventListener('discover', unlock)
    document.addEventListener('keydown', escape)
    document.addEventListener('pointerdown', dismiss)
    document.addEventListener('focusin', dismiss)
    return () => {
      window.removeEventListener('discover', unlock)
      document.removeEventListener('keydown', escape)
      document.removeEventListener('pointerdown', dismiss)
      document.removeEventListener('focusin', dismiss)
    }
  }, [])
  function toggle() {
    document.documentElement.classList.toggle('eclipse', !eclipse)
    if (!eclipse) window.dispatchEvent(new Event('eclipse'))
    setEclipse(!eclipse)
  }
  return (
    <details className="secrets" ref={panel}>
      <summary aria-label={found.length + ' of 3 desert secrets found'}>
        <svg
          viewBox="0 0 24 24"
          width="19"
          height="19"
          stroke="currentColor"
          strokeWidth="1.4"
          fill="none"
          aria-hidden="true"
        >
          <path d="M12 2 21 12 12 22 3 12Z" />
          <path d="m12 8 3 4-3 4-3-4Z" fill="currentColor" />
        </svg>
        <span>{found.length}/3</span>
      </summary>
      <div className="hints">
        <strong>Desert secrets</strong>
        <p>Find all three to bring on the eclipse.</p>
        {hints.map(([text, href], i) => (
          <Link
            key={text}
            href={href}
            onClick={() => {
              if (panel.current) panel.current.open = false
            }}
          >
            <span>{found.includes(i) ? '✓' : '◇'}</span>
            {text}
          </Link>
        ))}
        {found.length === 3 && (
          <button className="pill" onClick={toggle} aria-pressed={eclipse}>
            {eclipse ? 'Restore the sun' : 'Start the eclipse'}
          </button>
        )}
      </div>
    </details>
  )
}

const replies = {
  help: 'Try work, email, github, linkedin, spice or movie.',
  movie: 'You want me to pick? I built an entire website to get out of this.',
  dune: 'Excellent choice. Now convince the group chat.',
  water: 'On this planet? In this economy?',
  spice: 'The spice must flow. So must the cash.',
  email: profile.email,
  work: 'Five projects, from HoardSpace to Flicksy.',
  github: 'RigvedBansal on GitHub',
  linkedin: 'Rigved Kamlesh Bansal on LinkedIn',
}
const destinations: Partial<Record<string, string>> = {
  movie: 'https://flicksy-wheat.vercel.app',
  dune: 'https://flicksy-wheat.vercel.app',
  email: 'mailto:' + profile.email,
  work: '/#work',
  github: profile.socials[0][1],
  linkedin: profile.socials[1][1],
}
export function Terminal() {
  const [command, change] = useState('help')
  const valid = Object.hasOwn(replies, command)
  const label = valid
    ? replies[command as keyof typeof replies]
    : 'My powers of foresight end here. Try help.'
  const href = valid ? destinations[command] : undefined
  return (
    <form
      className="terminal"
      onSubmit={(e) => {
        e.preventDefault()
        const field = e.currentTarget.elements.namedItem('command') as HTMLInputElement
        const key = field.value.trim().toLowerCase()
        if (key === 'spice') window.dispatchEvent(new CustomEvent('discover', { detail: 2 }))
        change(key || 'help')
        field.value = ''
      }}
    >
      <div className="small">Desert terminal</div>
      <div className="response" aria-live="polite">
        {href ? (
          <Link href={href}>
            {label} <Arrow />
          </Link>
        ) : (
          label
        )}
      </div>
      <div className="prompt">
        <span aria-hidden="true">›</span>
        <input
          aria-label="Terminal command"
          name="command"
          autoComplete="off"
          spellCheck={false}
          maxLength={35}
          placeholder="Type a command"
        />
        <button type="submit" aria-label="Run command">
          <Arrow angle={45} />
        </button>
      </div>
    </form>
  )
}
