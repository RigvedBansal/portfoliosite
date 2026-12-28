'use client'

import { useEffect, useRef, useState } from 'react'
import { Arrow } from './Arrow'
import { chapters } from '@/data/chapters'

const length = chapters.length
const wrap = (n: number) => ((n % length) + length) % length
export function Collection() {
  const [index, setIndex] = useState(0)
  const stage = useRef<HTMLDivElement>(null)
  const start = useRef<number | null>(null)
  const swiped = useRef(false)
  const current = chapters[index]
  useEffect(() => {
    function reset() {
      setIndex(0)
    }
    window.addEventListener('eclipse', reset)
    return () => window.removeEventListener('eclipse', reset)
  }, [])
  useEffect(() => {
    if (stage.current?.contains(document.activeElement))
      stage.current
        .querySelector<HTMLAnchorElement>('[data-position="0"]')
        ?.focus({ preventScroll: true })
  }, [index])
  useEffect(() => {
    if (current.id === 'skills') window.dispatchEvent(new CustomEvent('discover', { detail: 0 }))
  }, [current])
  function move(direction: number) {
    setIndex((n) => wrap(n + direction))
  }
  useEffect(() => {
    const region = stage.current!
    let last = 0
    function wheel(e: WheelEvent) {
      if (e.ctrlKey || Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return
      e.preventDefault()
      const now = performance.now()
      if (now - last > 180) move(Math.sign(e.deltaX))
      last = now
    }
    region.addEventListener('wheel', wheel, { passive: false })
    return () => region.removeEventListener('wheel', wheel)
  }, [])
  return (
    <div
      className="collection"
      role="region"
      aria-roledescription="carousel"
      aria-label="Portfolio chapters"
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
          e.preventDefault()
          move(e.key === 'ArrowRight' ? 1 : -1)
        }
      }}
    >
      <div
        className="stage"
        ref={stage}
        onPointerDown={(e) => {
          start.current = e.clientX
          swiped.current = false
        }}
        onPointerCancel={() => {
          start.current = null
        }}
        onPointerUp={(e) => {
          if (start.current == null) return
          const dx = e.clientX - start.current
          start.current = null
          if (Math.abs(dx) > 28) {
            swiped.current = true
            move(dx < 0 ? 1 : -1)
          }
        }}
        onClickCapture={(e) => {
          if (swiped.current && e.detail) {
            e.preventDefault()
            e.stopPropagation()
            swiped.current = false
          }
        }}
      >
        {chapters.map(({ title, id, plate }, i) => {
          const position = wrap(i - index + 3) - 3
          const distance = Math.abs(position)
          return (
            <a
              key={id}
              data-position={position}
              href={'#' + id}
              className="print"
              draggable={false}
              tabIndex={distance ? -1 : 0}
              aria-hidden={distance > 0}
              aria-label={'Open ' + title}
              onClick={(e) => {
                if (distance) {
                  e.preventDefault()
                  setIndex(i)
                }
              }}
            >
              <div className={'print-art art-' + plate}>
                <div className="print-top">
                  <span>{String(i + 1).padStart(2, '0')}</span>
                  <span className="sigil">◇</span>
                </div>
                <div className="print-caption">
                  {title}
                  <Arrow />
                </div>
              </div>
            </a>
          )
        })}
      </div>
      <div className="turners">
        <button type="button" aria-label="Previous card" onClick={() => move(-1)}>
          <Arrow angle={-135} />
        </button>
        <div aria-live="polite" aria-atomic="true" className="slide-number">
          <span className="sr-only">{current.title} </span>
          {String(index + 1).padStart(2, '0')} <span>/ 06</span>
        </div>
        <button type="button" aria-label="Next card" onClick={() => move(1)}>
          <Arrow angle={45} />
        </button>
      </div>
    </div>
  )
}
