'use client'
import { useState, useRef, useEffect, type CSSProperties } from 'react'
import Image from 'next/image'
import { chapters } from '@/data/chapters'
import { planets } from '@/data/flight'
import { Arrow } from './Arrow'

const clamp = (n: number) => Math.max(0.035, Math.min(0.965, n))
export function Flight({ open }: { open: (i: number) => void }) {
  const field = useRef<HTMLDivElement>(null)
  const ship = useRef<HTMLDivElement>(null)
  const [visited, mark] = useState<number[]>([])
  const [landed, land] = useState(-1)
  const [target, setTarget] = useState(-1)
  const [pressed, setPressed] = useState<string[]>([])
  const fly = useRef<(id: number, x?: number, y?: number) => void>(() => {})
  useEffect(() => {
    const area = field.current!,
      rocket = ship.current!
    const reduce = matchMedia('(prefers-reduced-motion: reduce)')
    const keys = new Set<string>()
    let x = 0.5,
      y = 0.49,
      vx = 0,
      vy = 0,
      tx = x,
      ty = y,
      angle = -2.62,
      frame = 0,
      then = 0,
      goal = -1,
      auto = false,
      docked = -1
    let departed = -1
    let w = 0,
      h = 0
    let points: { x: number; y: number; r: number }[] = []
    function draw() {
      rocket.style.left = x * 100 + '%'
      rocket.style.top = y * 100 + '%'
      rocket.style.transform = 'translate(-50%,-50%) rotate(' + angle + 'rad)'
    }
    function measure() {
      const b = area.getBoundingClientRect()
      w = b.width
      h = b.height
      if (!w || !h) return
      points = Array.from(area.querySelectorAll('.orb'), (el) => {
        const rect = el.getBoundingClientRect()
        return {
          x: (rect.left + rect.width / 2 - b.left) / w,
          y: (rect.top + rect.height / 2 - b.top) / h,
          r: rect.width / 2,
        }
      })
      if (goal >= 0) {
        tx = points[goal].x
        ty = points[goal].y
      }
      if (docked >= 0) {
        x = points[docked].x
        y = points[docked].y
        draw()
      }
    }
    function nearest() {
      return points.findIndex((p) => Math.hypot((x - p.x) * w, (y - p.y) * h) < p.r + 6)
    }
    function stop(i: number) {
      vx = vy = 0
      auto = false
      goal = -1
      docked = i
      land(i)
      setTarget(-1)
      rocket.classList.remove('burn')
      if (i >= 0) {
        x = points[i].x
        y = points[i].y
        mark((old) => (old.includes(i) ? old : [...old, i]))
        keys.clear()
        highlight()
      }
      draw()
    }
    function highlight() {
      setPressed(Array.from(keys))
    }
    function start() {
      if (frame) return
      then = performance.now()
      frame = requestAnimationFrame(step)
    }
    function step(time: number) {
      frame = 0
      const dt = Math.min(0.04, (time - then) / 1000)
      then = time
      const speed = Math.min(980, Math.max(420, w * 0.83))
      const dx = auto ? (tx - x) * w : Number(keys.has('right')) - Number(keys.has('left'))
      const dy = auto ? (ty - y) * h : Number(keys.has('down')) - Number(keys.has('up'))
      const d = Math.hypot(dx, dy)
      if (auto && (d < 2 || reduce.matches)) {
        x = tx
        y = ty
        stop(goal >= 0 ? goal : nearest())
        return
      }
      const thrust = auto ? Math.min(speed, d * 7) : speed * 0.54
      const gain = 1 - Math.exp(-dt * (auto ? 15 : 12))
      vx += ((dx / (d || 1)) * thrust - vx) * gain
      vy += ((dy / (d || 1)) * thrust - vy) * gain
      if (Math.hypot(vx, vy) > 1) angle = Math.atan2(vy, vx)
      x = clamp(x + (vx * dt) / w)
      y = clamp(y + (vy * dt) / h)
      draw()
      if (!auto) {
        const hit = nearest()
        if (hit !== departed) departed = -1
        if (hit >= 0 && hit !== departed) {
          stop(hit)
          return
        }
      }
      if (!auto && !keys.size && Math.hypot(vx, vy) < 12) {
        stop(nearest())
        return
      }
      rocket.classList.toggle('burn', !reduce.matches)
      frame = requestAnimationFrame(step)
    }
    fly.current = (i, a = 0.5, b = 0.49) => {
      if (i === docked && i >= 0) {
        open(i)
        return
      }
      keys.clear()
      highlight()
      docked = -1
      land(-1)
      goal = i
      setTarget(i)
      auto = true
      tx = points[i]?.x ?? clamp(a)
      ty = points[i]?.y ?? clamp(b)
      start()
    }
    const dirs: Record<string, string> = {
      arrowup: 'up',
      arrowdown: 'down',
      arrowleft: 'left',
      arrowright: 'right',
      w: 'up',
      a: 'left',
      s: 'down',
      d: 'right',
    }
    function key(e: KeyboardEvent) {
      const dir = dirs[e.key.toLowerCase()]
      if (e.type === 'keyup') {
        keys.delete(dir)
        highlight()
        return
      }
      if (
        e.metaKey ||
        e.ctrlKey ||
        e.altKey ||
        scrollY > 5 ||
        document.querySelector('dialog[open]') ||
        e.target instanceof HTMLInputElement
      )
        return
      if (
        e.key === 'Enter' &&
        docked >= 0 &&
        !e.repeat &&
        !(e.target instanceof Element && e.target.closest('a, button'))
      ) {
        e.preventDefault()
        open(docked)
        return
      }
      if (!dir) return
      e.preventDefault()
      if (e.repeat) return
      if (e.target instanceof HTMLElement) e.target.blur()
      if (reduce.matches) {
        const backwards = ['left', 'up'].includes(dir)
        fly.current(
          ((backwards && docked < 0 ? 0 : docked) + (backwards ? -1 : 1) + planets.length) %
            planets.length,
        )
        return
      }
      if (docked >= 0) departed = docked
      keys.add(dir)
      highlight()
      auto = false
      goal = docked = -1
      land(-1)
      setTarget(-1)
      start()
    }
    function release() {
      keys.clear()
      highlight()
    }
    const watcher = new ResizeObserver(measure)
    measure()
    watcher.observe(area)
    window.addEventListener('keydown', key)
    window.addEventListener('keyup', key)
    window.addEventListener('blur', release)
    return () => {
      cancelAnimationFrame(frame)
      watcher.disconnect()
      window.removeEventListener('keydown', key)
      window.removeEventListener('keyup', key)
      window.removeEventListener('blur', release)
    }
  }, [open])
  const complete = visited.length === planets.length
  return (
    <div className="voyage">
      <div className="flight-title">
        <h1>
          Rigved Bansal<span>.</span>
        </h1>
        <p>GTM, consulting & products · BITS Pilani ’30</p>
      </div>
      <div className="survey small" aria-live="polite">
        {complete ? 'All worlds visited' : visited.length + ' / 6 explored'}
      </div>
      <div
        ref={field}
        className="star-chart"
        onClick={(e) => {
          if (e.target !== e.currentTarget) return
          const r = e.currentTarget.getBoundingClientRect()
          fly.current(-1, (e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height)
        }}
      >
        <svg aria-hidden="true" viewBox="0 0 100 100" preserveAspectRatio="none" className="routes">
          {[false, true].map((m) => (
            <polygon
              key={String(m)}
              points={planets.map((p) => (m ? p.mx + ',' + p.my : p.x + ',' + p.y)).join(' ')}
              fill="none"
              stroke="currentColor"
              strokeDasharray="3 8"
              vectorEffect="non-scaling-stroke"
            />
          ))}
        </svg>
        {planets.map((p, i) => (
          <button
            key={p.name}
            className="world"
            style={
              {
                '--x': p.x + '%',
                '--y': p.y + '%',
                '--mx': p.mx + '%',
                '--my': p.my + '%',
                '--scale': p.size,
              } as CSSProperties
            }
            aria-current={landed === i ? 'location' : undefined}
            data-goal={target === i}
            onClick={() => fly.current(i)}
          >
            <span className="orb">
              <Image
                alt=""
                src={'/flight/' + i + '.webp'}
                width={356}
                height={356}
                loading="eager"
                unoptimized
              />
            </span>
            <span className="world-label">
              {visited.includes(i) ? '✓ ' : ''}
              {p.name}
              <small>{chapters[i].title}</small>
            </span>
          </button>
        ))}
        <div className="rocket" ref={ship} aria-hidden="true">
          <svg viewBox="0 0 104 64">
            <path className="jet" fill="#ff8d3e" d="M29 22 0 32l29 10Z" />
            <path className="jet" fill="#fff1ae" d="M30 26 9 32l21 6Z" />
            <path fill="#e96a32" d="M69 25 36 4 20 3 37 32 20 61 36 60 69 39Z" />
            <path fill="#855642" d="M23 20h17v24H23z" />
            <path fill="#f9dfb4" d="M30 18Q78 10 103 32 78 54 30 46Z" />
            <path fill="#b88f6a" d="M30 32h73Q78 54 30 46Z" />
            <path fill="#fc7438" d="M85 21Q98 26 103 32 98 38 85 43Z" />
            <circle cx="66" cy="32" r="10" fill="#122337" stroke="#e67734" strokeWidth="3" />
            <circle cx="68" cy="29" r="3" fill="#a9edff" />
            <path fill="#d04921" d="M20 29h30v6H20z" />
          </svg>
        </div>
      </div>
      <div className="telemetry" aria-live="polite">
        {landed >= 0 ? (
          <>
            <span>Landed on {planets[landed].name}</span>
            <button onClick={() => open(landed)}>
              Open {chapters[landed].title} <kbd>Enter</kbd> <Arrow />
            </button>
            <button
              onClick={() =>
                fly.current(
                  [1, 2, 3, 4, 5, 6]
                    .map((d) => (landed + d) % 6)
                    .find((i) => !visited.includes(i)) ?? -1,
                )
              }
            >
              {complete ? 'Launch again' : 'Next planet'}
            </button>
          </>
        ) : target >= 0 ? (
          'Flying to ' + planets[target].name + '…'
        ) : (
          <div className="controls">
            <div className="keycaps">
              {['up', 'left', 'down', 'right'].map((dir, i) => (
                <kbd
                  className={pressed.includes(dir) ? 'pressed' : undefined}
                  data-dir={dir}
                  key={dir}
                >
                  {'WASD'[i]}
                </kbd>
              ))}
            </div>
            <span>
              Fly with WASD <small>or click a planet to land</small>
            </span>
          </div>
        )}
      </div>
    </div>
  )
}
