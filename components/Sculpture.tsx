'use client'

import { transmissions } from '@/data/profile'
import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'
import type { createScene } from '@/lib/scene'

/** The first frame is a poster rendered from the live model. Load WebGL on demand. */
export function Sculpture() {
  const holder = useRef<HTMLButtonElement>(null)
  const surface = useRef<HTMLCanvasElement>(null)
  const [opened, setOpened] = useState(false)
  const [joke, setJoke] = useState(-1)
  useEffect(() => {
    const button = holder.current!
    const canvas = surface.current!
    const reduced = matchMedia('(prefers-reduced-motion: reduce)')
    const stop = new AbortController()
    const options = { signal: stop.signal }
    let scene: ReturnType<typeof createScene> | undefined
    let frame = 0,
      last = 0,
      loading = false,
      failed = false
    let x = 0,
      y = 0,
      z = 0,
      progress = 0,
      open = 0
    let px = 0,
      py = 0,
      turn = 0,
      scroll = 0,
      target = button.getAttribute('aria-pressed') === 'true' ? 1 : 0
    let pulseStart = -Infinity
    let drag: { x: number; id: number } | null = null
    let moved = false

    function tick(now: number) {
      frame = 0
      if (!scene || reduced.matches) return
      const dt = Math.min(42, now - last)
      const step = 1 - Math.exp(-dt / (drag ? 44 : 120))
      last = now
      x += (px - x) * step
      y += (py - y) * step
      z += (turn - z) * step
      progress += (scroll - progress) * step
      open += (target - open) * (1 - Math.exp(-dt / 230))
      const pulse = Math.min(1, Math.max(0, (now - pulseStart) / 1280))
      scene.render(x, y, z, progress, open, pulse)
      button.dataset.active = ''
      if (
        pulse < 1 ||
        Math.abs(px - x) +
          Math.abs(py - y) +
          Math.abs(turn - z) +
          Math.abs(scroll - progress) +
          Math.abs(target - open) >
          0.001
      )
        frame = requestAnimationFrame(tick)
    }
    function request() {
      if (stop.signal.aborted || frame || reduced.matches || failed) return
      if (scene) frame = requestAnimationFrame(tick)
      else if (!loading) {
        loading = true
        Promise.all([
          import('@/lib/scene'),
          fetch('/relic.bin', options).then((r) => {
            if (!r.ok) throw new Error('Mesh unavailable')
            return r.arrayBuffer()
          }),
        ])
          .then(([{ createScene }, data]) => {
            if (stop.signal.aborted) return
            scene = createScene(canvas, data)
            if (target) pulseStart = performance.now()
            request()
          })
          .catch(() => {
            failed = true
          })
      }
    }
    function updateScroll() {
      if (reduced.matches) return
      const bounds = button.getBoundingClientRect()
      if (bounds.top > innerHeight || bounds.bottom < 0) return
      const next = Math.min(1, Math.max(0, (innerHeight - bounds.bottom) / innerHeight))
      if (next !== scroll) {
        scroll = next
        if (next < 0.92) request()
      }
    }
    const hero = button.closest('section')!
    hero.addEventListener(
      'pointermove',
      (e) => {
        if (!e.isPrimary || reduced.matches) return
        if (drag && e.pointerId === drag.id) {
          const dx = e.clientX - drag.x
          if (!moved && Math.abs(dx) < 4) return
          moved = true
          drag.x = e.clientX
          turn += (dx * 5) / button.offsetWidth
        } else if (e.pointerType === 'mouse') {
          const b = hero.getBoundingClientRect()
          px = ((e.clientX - b.left) / b.width) * 2 - 1
          py = ((e.clientY - b.top) / b.height) * 2 - 1
        } else return
        request()
      },
      options,
    )
    hero.addEventListener(
      'pointerleave',
      () => {
        px = py = 0
        if (scene) request()
      },
      options,
    )
    button.addEventListener(
      'pointerdown',
      (e) => {
        if (!e.isPrimary || e.button) return
        button.setPointerCapture(e.pointerId)
        moved = false
        drag = { x: e.clientX, id: e.pointerId }
      },
      options,
    )
    button.addEventListener(
      'lostpointercapture',
      () => {
        drag = null
      },
      options,
    )
    button.addEventListener(
      'click',
      (e) => {
        if (e.detail && moved) return
        target = 1 - target
        setOpened(Boolean(target))
        if (target) window.dispatchEvent(new CustomEvent('discover', { detail: 1 }))
        if (target) setJoke((i) => (i + 1) % transmissions.length)
        pulseStart = performance.now()
        request()
      },
      options,
    )
    button.addEventListener(
      'keydown',
      (e) => {
        if (reduced.matches) return
        if (e.key === 'ArrowLeft') turn -= 0.35
        else if (e.key === 'ArrowRight') turn += 0.35
        else if (e.key === 'Home') turn = 0
        else return
        e.preventDefault()
        request()
      },
      options,
    )
    canvas.addEventListener(
      'webglcontextlost',
      () => {
        failed = true
        delete button.dataset.active
      },
      options,
    )
    reduced.addEventListener(
      'change',
      () => {
        if (reduced.matches) {
          delete button.dataset.active
          cancelAnimationFrame(frame)
          frame = 0
        } else request()
      },
      options,
    )
    window.addEventListener('scroll', updateScroll, { passive: true, ...options })
    window.addEventListener(
      'resize',
      () => {
        if (scene) request()
      },
      options,
    )
    updateScroll()
    return () => {
      stop.abort()
      cancelAnimationFrame(frame)
      scene?.dispose()
      delete button.dataset.active
    }
  }, [])
  return (
    <button
      ref={holder}
      type="button"
      className="solar-button"
      aria-label={opened ? 'Close solar relic' : 'Open solar relic'}
      aria-pressed={opened}
      aria-describedby="instructions"
    >
      <span className="sun" aria-hidden="true" />
      <Image
        loading="lazy"
        fetchPriority="low"
        unoptimized
        src={opened ? '/open.webp' : '/relic.webp'}
        draggable={false}
        width={1240}
        height={1240}
        alt="Two floating stone pyramids enclosed by bronze orbital rings"
      />
      <canvas ref={surface} aria-hidden="true" />
      <span className="transmission" role="status">
        {opened && transmissions[joke]}
      </span>
      <span className="relic-label small">{opened ? 'Close' : 'Open'} relic</span>
      <span id="instructions" className="sr-only">
        Select to open or close the two halves. With motion enabled drag or use left and right
        arrows to rotate.
      </span>
    </button>
  )
}
