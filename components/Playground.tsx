'use client'

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type PointerEvent,
  type CSSProperties,
} from 'react'
import Image from 'next/image'
import { Flight } from './Flight'
import { Arrow } from './Arrow'
import { Collection } from './Collection'
import { chapters } from '@/data/chapters'
import { profile } from '@/data/profile'
import { Magnet } from './Motion'

const faces = [[5], [1, 9], [1, 5, 9], [1, 3, 7, 9], [1, 3, 5, 7, 9], [1, 3, 4, 6, 7, 9]]
// Place the rolled value on the upper face of the die.
const turns = [
  [90, 0],
  [90, -90],
  [0, 0],
  [180, 0],
  [90, 90],
  [90, 180],
]
const facing = (i: number, turnsAround = 0) => {
  const [x, y] = turns[i]
  return 'rotateX(' + (x + turnsAround * 360) + 'deg) rotateY(' + (y + turnsAround * 360) + 'deg)'
}
// Tile centre offsets as percentages of the orthographic tray render.
const locations = [
  [-15.08, -24.31],
  [15.08, -24.31],
  [30.17, 0],
  [15.08, 24.31],
  [-15.08, 24.31],
  [-30.17, 0],
]

function Desert() {
  return (
    <div className="horizon" aria-hidden="true">
      <div className="twin-suns" />
      <svg viewBox="0 0 1600 280" preserveAspectRatio="none">
        <path
          fill="#efad64"
          d="M0 14 Q230 120 355 130T720 160 Q910 151 1120 130 Q1290 112 1600 0V280H0Z"
        />
        <path fill="#e7954c" d="M0 30 Q134 48 195 99 Q234 124 472 170 L1309 218 L1600 280H0Z" />
        <path fill="#d47434" d="M0 82 Q160 82 314 148 Q414 190 510 192L1000 271H0Z" />
        <path
          fill="#df863c"
          d="M1600 30 Q1317 130 1110 144 T660 190 Q423 190 219 233 L0 280H1600Z"
        />
        <path
          fill="#b05025"
          d="M1600 69 C1418 69 1329 155 1135 170 Q729 228 437 241 L1345 277H1600Z"
        />
        <path fill="#85371d" d="M1600 71 C1494 96 1496 146 1310 168 Q1167 185 1009 260 H1600Z" />
        <path fill="#9f4321" d="M0 105 Q271 176 549 206 Q793 248 1278 242 L1600 231V280H0Z" />
        <path fill="#5d291a" d="M0 107 Q127 177 433 202 T1040 245L0 280Z" />
        <path fill="#311a14" d="M0 192 C245 169 589 247 837 240 S1460 164 1600 164 V280H0Z" />
        <path fill="#11100e" d="M0 216 C287 178 481 269 811 240 S1290 246 1600 201 V281H0Z" />
      </svg>
    </div>
  )
}

export function Playground() {
  const [mode, setMode] = useState('fly')
  const deck = mode === 'deck',
    flight = mode === 'fly'
  useEffect(() => {
    const mobile = matchMedia('(max-width: 759px), (pointer: coarse) and (max-width: 1024px)')
    function sync() {
      const hash = location.hash.slice(1)
      const next = mobile.matches ? (hash === 'board' ? 'board' : 'deck') : 'fly'
      setMode(next)
      if (['fly', 'board', 'deck'].includes(hash)) window.scrollTo(0, 0)
    }
    sync()
    mobile.addEventListener('change', sync)
    window.addEventListener('hashchange', sync)
    return () => {
      mobile.removeEventListener('change', sync)
      window.removeEventListener('hashchange', sync)
    }
  }, [])
  const arrive = useCallback((n: number) => {
    setRolled(false)
    setSelected(n)
  }, [])
  const [reset, setReset] = useState(0)
  const [selected, setSelected] = useState<number | null>(null)
  const [rolled, setRolled] = useState(false)
  const [busy, setBusy] = useState(false)
  const [face, setFace] = useState(2)
  const modal = useRef<HTMLDialogElement>(null)
  const cube = useRef<HTMLSpanElement>(null)
  const thrower = useRef<HTMLSpanElement>(null)
  const start = useRef<{ x: number; y: number } | null>(null)
  const pending = useRef<Animation[]>([])

  const destination = chapters[selected ?? 0]

  useEffect(() => {
    const animations = pending.current
    return () => animations.forEach((a) => a.cancel())
  }, [])
  useEffect(() => {
    modal.current?.close()
    pending.current.forEach((a) => a.cancel())
    setBusy(false)
    start.current = null
  }, [mode])
  useEffect(() => {
    if (selected !== null && !modal.current?.open) modal.current?.showModal()
  }, [selected])

  function showTile(n: number, random = false) {
    setRolled(random)
    setSelected(n)
  }
  function toss(dx = 0, dy = 0) {
    const el = thrower.current,
      frame = cube.current
    if (!el || !frame || busy) return
    const n = Math.floor(Math.random() * 6)
    if (matchMedia('(prefers-reduced-motion: reduce)').matches || !el.animate) {
      setFace(n)
      showTile(n, true)
      return
    }
    modal.current?.close()
    setBusy(true)
    const travel = Math.max(-1.65, Math.min(1.65, dx / el.offsetWidth))
    const height = Math.max(-1.45, Math.min(1.45, dy / el.offsetWidth))
    const move = (x: number, y: number, k = 1) =>
      'translate(' + x * 100 + '%,' + y * 100 + '%) scale(' + k + ')'
    const timing = { duration: 920, easing: 'linear' }
    const flight = el.animate(
      [
        { transform: move(travel, height), easing: 'cubic-bezier(.15,.7,.38,1)', offset: 0 },
        {
          transform: move(travel * 0.34 + (n % 2 ? 0.31 : -0.31), -1.58, 1.24),
          easing: 'ease-in',
          offset: 0.32,
        },
        { transform: move(0.04, 0.05, 0.96), easing: 'ease-out', offset: 0.63 },
        { transform: move(-0.02, -0.31, 1.05), easing: 'ease-in', offset: 0.78 },
        { transform: move(0, 0.02, 0.98), offset: 0.93 },
        { transform: move(0, 0), offset: 1 },
      ],
      timing,
    )
    const spin = frame.animate([{ transform: facing(face) }, { transform: facing(n, 2) }], {
      ...timing,
      easing: 'cubic-bezier(.22,.45,.36,1)',
    })
    setFace(n)
    pending.current.splice(0, Infinity, spin, flight)
    flight.onfinish = () => {
      setBusy(false)
      if (el.getBoundingClientRect().bottom > 0) showTile(n, true)
    }
  }
  function end(e: PointerEvent<HTMLButtonElement>) {
    const pos = start.current
    if (!pos || !e.isPrimary) return
    start.current = null
    if (thrower.current) thrower.current.style.translate = ''
    if (e.type === 'pointerup') toss(e.clientX - pos.x, e.clientY - pos.y)
  }
  function changeMode(next: string) {
    if (busy) return
    if (next === 'deck' && deck) setReset((n) => n + 1)
    setMode(next)
    history.replaceState(history.state, '', '#' + next)
  }
  return (
    <section
      aria-label="Explore the portfolio"
      className={'hero playground ' + (deck ? 'deck-view' : flight ? 'flight-view' : 'board-view')}
    >
      {!flight && (
        <div className="mode-picker" role="group" aria-label="Explore by">
          <button
            aria-pressed={mode === 'board'}
            onClick={() => changeMode('board')}
            disabled={busy}
          >
            <svg
              width="17"
              height="17"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
            >
              <path d="m12 2 9 5v10l-9 5-9-5V7l9-5ZM3 7l9 5 9-5m-9 5v10" />
            </svg>
            Board
          </button>
          <button aria-pressed={deck} onClick={() => changeMode('deck')} disabled={busy}>
            <svg
              width="17"
              height="17"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
            >
              <rect x="10" y="4" width="11" height="16" rx="2" />
              <path d="M6 19 2 6l5-2" />
            </svg>
            Deck
          </button>
        </div>
      )}
      {flight ? (
        <Flight open={arrive} />
      ) : deck ? (
        <Collection key={reset} />
      ) : (
        <>
          <Desert />
          <div className="wrap hero-inner">
            <div className="hero-copy board-copy">
              <div className="location small">BITS Pilani ’30 · Mumbai, India</div>
              <h1>
                Rigved <br />
                Bansal<span>.</span>
              </h1>
              <p>{profile.intro}</p>
              <div className="calls">
                <button
                  className="roll-now"
                  aria-haspopup="dialog"
                  onClick={() => toss()}
                  disabled={busy}
                >
                  <svg
                    viewBox="0 0 24 24"
                    width="21"
                    height="21"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <g transform="rotate(-14 12 12)">
                      <rect
                        x="3"
                        y="3"
                        width="18"
                        height="18"
                        rx="4"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                      />
                      <circle cx="8" cy="8" r="1.5" />
                      <circle cx="16" cy="16" r="1.5" />
                      <circle cx="12" cy="12" r="1.5" />
                    </g>
                  </svg>
                  {busy ? 'Rolling…' : 'Roll the die'}
                </button>
                <Magnet href="#work" className="quiet">
                  See my work <Arrow angle={90} />
                </Magnet>
              </div>
              <div className="throw-tip">Pick a tile or throw the die yourself.</div>
            </div>
            <div className="board-shell">
              <div className="game-table" role="group" aria-label="Six places to explore">
                <Image
                  src="/table/tray.webp"
                  fetchPriority="high"
                  loading="eager"
                  alt=""
                  width={1440}
                  height={1176}
                  unoptimized
                  className="wood"
                />
                {chapters.map(({ tile, id }, i) => (
                  <div
                    className="station"
                    key={id}
                    style={
                      {
                        '--x': locations[i][0] + '%',
                        '--y': locations[i][1] + '%',
                        '--d': i * 45 + 'ms',
                      } as CSSProperties
                    }
                  >
                    <Image
                      src={'/table/' + i + '.webp'}
                      alt=""
                      width={490}
                      height={629}
                      loading="eager"
                      unoptimized
                      draggable={false}
                    />
                    <button
                      disabled={busy}
                      onClick={() => showTile(i)}
                      aria-label={'Explore ' + tile}
                      aria-haspopup="dialog"
                    >
                      <span>{tile}</span>
                    </button>
                  </div>
                ))}
                <button
                  className="die"
                  aria-label="Throw the die"
                  aria-haspopup="dialog"
                  disabled={busy}
                  onPointerDown={(e) => {
                    if (e.button || busy || !e.isPrimary) return
                    e.currentTarget.setPointerCapture(e.pointerId)
                    start.current = { x: e.clientX, y: e.clientY }
                  }}
                  onPointerMove={(e) => {
                    if (!start.current || !thrower.current || !e.isPrimary) return
                    const m = e.currentTarget.offsetWidth * 1.5
                    const cap = (x: number) => Math.min(m, Math.max(-m, x))
                    thrower.current.style.translate =
                      cap(e.clientX - start.current.x) +
                      'px ' +
                      cap(e.clientY - start.current.y) +
                      'px'
                  }}
                  onPointerUp={end}
                  onPointerCancel={end}
                  onLostPointerCapture={end}
                  onClick={(e) => {
                    if (!e.detail) toss()
                  }}
                >
                  <span className="flight" ref={thrower}>
                    <span className="die-angle">
                      <span className="cube" style={{ transform: facing(face) }} ref={cube}>
                        {faces.map((dots, k) => (
                          <span className={'die-face face-' + k} key={k}>
                            {dots.map((j) => (
                              <i
                                key={j}
                                style={{ gridColumn: 1 + ((j - 1) % 3), gridRow: Math.ceil(j / 3) }}
                              />
                            ))}
                          </span>
                        ))}
                      </span>
                    </span>
                  </span>
                </button>
              </div>
            </div>
          </div>

          <a className="scroll-link small" href="#about">
            <Arrow angle={135} />
            Just scrolling? That works too.
          </a>
        </>
      )}
      <dialog
        ref={modal}
        aria-labelledby="tile-title"
        className="postcard"
        onClose={() => {
          if (!modal.current?.open) setSelected(null)
        }}
        onClick={(e) => {
          if (e.target === e.currentTarget) modal.current?.close()
        }}
      >
        <div className="postcard-inner">
          <button
            className="close-card"
            aria-label="Close card"
            onClick={() => modal.current?.close()}
          >
            ×
          </button>
          <div className={'card-scene art-' + destination.plate} aria-hidden="true" />
          <div className="story">
            <div className="small">
              {flight
                ? 'Landed'
                : rolled
                  ? 'You rolled a ' + ((selected ?? 0) + 1)
                  : 'Tile 0' + ((selected ?? 0) + 1)}{' '}
              · {destination.title}
            </div>
            <h2 id="tile-title">
              {selected === 5 && !rolled && !flight ? 'No dice required.' : destination.line}
            </h2>
            <p>{destination.note}</p>
            <div className="calls">
              <a
                className="pill"
                href={'#' + destination.id}
                onClick={() => modal.current?.close()}
              >
                {destination.action} <Arrow angle={90} />
              </a>
              <button className="quiet" onClick={() => (flight ? modal.current?.close() : toss())}>
                {flight ? 'Back to ship' : rolled ? 'Roll again' : 'Roll the die'}
              </button>
            </div>
          </div>
        </div>
      </dialog>
    </section>
  )
}
