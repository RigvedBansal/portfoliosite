'use client'

import Link from 'next/link'
import { useEffect, useRef, type CSSProperties } from 'react'
import { deck, pages } from '@/data/deck'
import { Arrow } from './Arrow'

export function DeckReader({
  index,
  go,
  close,
}: {
  index: number
  go: (i: number) => void
  close: () => void
}) {
  const { chapter, chapterIndex, page, number } = pages[index]
  const paper = useRef<HTMLDivElement>(null)
  const nav = useRef<HTMLDivElement>(null)
  const previous = useRef(index)
  const direction = index >= previous.current ? 1 : -1
  useEffect(() => {
    previous.current = index
    if (paper.current) paper.current.scrollTop = 0
    const active = nav.current?.querySelector('button[aria-current]') as
      HTMLButtonElement | undefined
    if (active && nav.current)
      nav.current.scrollLeft =
        active.offsetLeft - (nav.current.clientWidth - active.offsetWidth) / 2
  }, [chapterIndex, index])
  return (
    <div className="reading-room" role="region" aria-label="Open cards">
      <div
        className="paper-stack"
        style={
          {
            '--paint': chapter.color,
            '--writing': chapter.light ? '#fffbed' : '#341e0a',
            '--side': direction,
          } as CSSProperties
        }
      >
        <article className="sheet" key={index} aria-live="polite" aria-atomic="true">
          <div className="ribbon">
            <b>{chapter.title}</b>
            <span>
              {number + 1} of {chapter.pages.length}
            </span>
          </div>
          <div ref={paper} tabIndex={0} className="sheet-copy">
            <h2>{page.title}</h2>
            {page.subtitle && <h3>{page.subtitle}</h3>}
            {page.body && <p>{page.body}</p>}
            {page.rows && (
              <dl>
                {page.rows.map(([key, value]) => (
                  <div key={key}>
                    <dt>{key}</dt>
                    <dd>{value}</dd>
                  </div>
                ))}
              </dl>
            )}
            {page.bullets && (
              <ul>
                {page.bullets.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            )}
            {page.links && (
              <div className="paper-links">
                {page.links.map(([label, url]) => (
                  <Link href={url} key={label}>
                    {label}
                    <Arrow />
                  </Link>
                ))}
              </div>
            )}
          </div>
        </article>
      </div>
      <div className="reader-bar">
        <button className="all-cards" onClick={close}>
          All cards
        </button>
        <div ref={nav} className="reader-tabs">
          {deck.map((item, i) => (
            <button
              key={item.id}
              aria-current={i === chapterIndex ? 'page' : undefined}
              onClick={() => go(pages.findIndex((p) => p.chapterIndex === i))}
            >
              {item.short}
            </button>
          ))}
        </div>
        <div className="page-controls">
          <button disabled={index === 0} onClick={() => go(index - 1)}>
            Back
          </button>
          <span>
            {index + 1} of {pages.length}
          </span>
          <button onClick={() => (index + 1 === pages.length ? close() : go(index + 1))}>
            {index + 1 === pages.length ? 'Done' : 'Next'}
          </button>
        </div>
      </div>
    </div>
  )
}
