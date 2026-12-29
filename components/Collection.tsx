'use client'
import { useEffect, useRef, useState, type CSSProperties } from 'react'
import Image from 'next/image'
import { deck, pages } from '@/data/deck'
import { DeckReader } from './DeckReader'

const wrap = (n: number) => ((n % deck.length) + deck.length) % deck.length
// Space the cards around a helix. Pull the nearest face out toward the camera.
function pose(i: number, position: number) {
  const d = wrap(i - position + 4) - 4
  const angle = (d * Math.PI) / 4
  const z = Math.min(1, d * d) * 0.5
  return {
    transform:
      'translate3d(calc(var(--radius) * ' +
      Math.sin(angle) +
      '),calc(var(--size) * ' +
      d * 0.59 +
      '),calc(var(--radius) * ' +
      (Math.cos(angle) - 1) +
      ' - var(--size) * ' +
      z +
      ')) rotateY(' +
      d * 45 +
      'deg)',
    visibility: Math.abs(d) > 3.65 ? ('hidden' as const) : ('visible' as const),
    pointerEvents: Math.abs(d) < 1.6 ? ('auto' as const) : ('none' as const),
  }
}
export function Collection() {
  const root = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(0)
  const [reader, setReader] = useState<number | null>(null)
  const current = useRef(0)
  const [origin, setOrigin] = useState(0)
  const reading = reader !== null
  const page = useRef<number | null>(null)
  const blocked = useRef(false)
  const slide = useRef<(n: number) => void>(() => {})
  function go(n: number) {
    if (n < 0 || n >= pages.length) return
    page.current = n
    current.current = pages[n].chapterIndex
    setActive(current.current)
    setOrigin(current.current)
    setReader(n)
  }
  function open(i: number) {
    go(pages.findIndex((p) => p.chapterIndex === i))
  }
  function close() {
    page.current = null
    setReader(null)
  }
  useEffect(() => {
    if (deck[active].id === 'skills')
      window.dispatchEvent(new CustomEvent('discover', { detail: 0 }))
  }, [active])
  useEffect(() => {
    const scene = root.current!
    const area = scene.closest('section')!
    const reduced = matchMedia('(prefers-reduced-motion: reduce)')
    let pos = current.current,
      target = pos,
      raf = 0,
      last = 0,
      timer = 0,
      prevWheel = -1000
    let drag: { x: number; y: number; base: number; id: number } | null = null
    function paint() {
      scene
        .querySelectorAll<HTMLElement>('.spiral-card')
        .forEach((node, i) => Object.assign(node.style, pose(i, pos)))
      const nearest = wrap(Math.round(pos))
      if (
        nearest !== current.current &&
        document.activeElement?.classList.contains('spiral-card')
      ) {
        scene
          .querySelectorAll<HTMLButtonElement>('.spiral-card')
          [nearest]?.focus({ preventScroll: true })
      }
      current.current = nearest
      setActive(nearest)
    }
    function tick(now: number) {
      const dt = Math.max(1, Math.min(60, now - last))
      last = now
      pos += (target - pos) * (1 - Math.exp(-dt / 135))
      if (Math.abs(pos - target) < 0.001 || reduced.matches) {
        pos = target
        raf = 0
      } else raf = requestAnimationFrame(tick)
      paint()
    }
    function seek(n: number) {
      target = n
      if (reduced.matches) {
        pos = target
        paint()
      } else if (!raf) {
        last = performance.now()
        raf = requestAnimationFrame(tick)
      }
    }
    slide.current = (n) => seek(Math.round(target) + n)
    function wheel(e: WheelEvent) {
      if (
        scrollY > 2 ||
        e.ctrlKey ||
        drag ||
        (e.target instanceof Element && e.target.closest('.hints'))
      )
        return
      const delta =
        (Math.abs(e.deltaY) >= Math.abs(e.deltaX) ? e.deltaY : e.deltaX) *
        (e.deltaMode === 1 ? 32 : e.deltaMode === 2 ? 500 : 1)
      if (!delta) return
      const time = performance.now(),
        gap = time - prevWheel
      prevWheel = time
      if (page.current !== null) {
        const copy = scene.querySelector('.sheet-copy')!
        if (
          e.target instanceof Element &&
          e.target.closest('.sheet-copy') &&
          (delta > 0
            ? copy.scrollHeight - copy.clientHeight - copy.scrollTop > 1
            : copy.scrollTop > 1)
        )
          return
        e.preventDefault()
        if (gap > 220) go(page.current + Math.sign(delta))
        return
      }
      e.preventDefault()
      clearTimeout(timer)
      seek(target + Math.max(-4.5, Math.min(4.5, delta / 118)))
      timer = window.setTimeout(() => seek(Math.round(target)), 135)
    }
    function key(e: KeyboardEvent) {
      if (
        scrollY > 2 ||
        e.altKey ||
        e.metaKey ||
        e.ctrlKey ||
        document.querySelector('.secrets[open]')
      )
        return
      if (e.key === 'Escape' && page.current !== null) {
        close()
        return
      }
      if (e.key === 'Enter' && document.activeElement === document.body && page.current === null) {
        go(pages.findIndex((p) => p.chapterIndex === current.current))
        return
      }
      const dir = ['ArrowRight', 'ArrowDown'].includes(e.key)
        ? 1
        : ['ArrowLeft', 'ArrowUp'].includes(e.key)
          ? -1
          : 0
      if (!dir) return
      e.preventDefault()
      if (page.current !== null) go(page.current + dir)
      else slide.current(dir)
    }
    function down(e: PointerEvent) {
      if (
        !e.isPrimary ||
        e.button ||
        !(e.target instanceof Element) ||
        e.target.closest('a,button:not(.spiral-card),.sheet-copy,.reader-tabs')
      )
        return
      blocked.current = false
      drag = { x: e.clientX, y: e.clientY, base: pos, id: e.pointerId }
    }
    function move(e: PointerEvent) {
      if (!drag || drag.id !== e.pointerId) return
      const x = drag.x - e.clientX,
        y = drag.y - e.clientY
      if (!blocked.current && Math.hypot(x, y) < 6) return
      blocked.current = true
      if (page.current !== null) return
      cancelAnimationFrame(raf)
      raf = 0
      clearTimeout(timer)
      pos = target =
        drag.base + (Math.abs(x) > Math.abs(y) ? x : y) / Math.min(230, innerWidth * 0.45)
      paint()
    }
    function up(e: PointerEvent) {
      if (!drag || drag.id !== e.pointerId) return
      const dx = drag.x - e.clientX,
        dy = drag.y - e.clientY
      const delta = Math.abs(dx) > Math.abs(dy) ? dx : dy
      if (blocked.current) {
        if (page.current !== null) {
          if (Math.abs(delta) > 45) go(page.current + Math.sign(delta))
        } else
          seek(
            Math.abs(delta) > 45 && Math.abs(target - drag.base) < 0.5
              ? Math.round(drag.base) + Math.sign(delta)
              : Math.round(target),
          )
      }
      drag = null
    }
    const controller = new AbortController()
    const options = { signal: controller.signal }
    window.addEventListener('wheel', wheel, { ...options, passive: false })
    window.addEventListener('keydown', key, options)
    area.addEventListener('pointerdown', down, options)
    window.addEventListener('pointermove', move, options)
    window.addEventListener('pointerup', up, options)
    window.addEventListener('pointercancel', up, options)
    return () => {
      controller.abort()
      cancelAnimationFrame(raf)
      clearTimeout(timer)
    }
  }, [reading])
  const item = deck[active]
  return (
    <div ref={root} className="deck-space">
      <h1 className="sr-only">Rigved Bansal</h1>
      {reader !== null ? (
        <DeckReader index={reader} go={go} close={close} />
      ) : (
        <>
          <div
            className="helix"
            role="region"
            aria-label="Portfolio deck"
            aria-roledescription="carousel"
          >
            {deck.map((c, i) => (
              <button
                type="button"
                className="spiral-card"
                key={i}
                style={
                  {
                    ...pose(i, origin),
                    '--paint': c.color,
                    '--writing': c.light ? '#fffbed' : '#321c09',
                  } as CSSProperties
                }
                tabIndex={i === active ? 0 : -1}
                aria-label={'Open ' + c.title}
                aria-current={i === active ? 'true' : undefined}
                onClick={(e) => {
                  if (!e.detail || !blocked.current) open(i)
                }}
              >
                <span className="playing-front">
                  <b>{i + 1}</b>
                  <Image
                    src={'/deck/' + c.art + '.webp'}
                    width={432}
                    height={432}
                    unoptimized
                    loading="eager"
                    draggable={false}
                    alt=""
                  />
                  <strong>{c.title}</strong>
                </span>
                <span className="playing-back" />
              </button>
            ))}
          </div>
          <div className="deck-caption">
            <div aria-live="polite" aria-atomic="true">
              <div className="deck-count">
                <b>{active + 1}</b> of {deck.length}
              </div>
              <h2>{item.title}</h2>
              <p>{item.intro}</p>
            </div>
            <button onClick={() => open(active)}>
              Open<span> this card</span>
            </button>
          </div>
          <a className="spin-hint" href="#about">
            <span>Scroll or drag to spin. Click a card to open it.</span>
            <span>Swipe to spin. Tap a card to open it.</span>
          </a>
        </>
      )}
    </div>
  )
}
