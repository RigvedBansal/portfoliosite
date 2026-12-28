'use client'
import { useState, type ReactNode } from 'react'
import { Entry } from './Motion'

const filters = ['All work', 'Consulting', 'Products'] as const
type Filter = (typeof filters)[number]

export function Work({
  items,
}: {
  items: { slug: string; group: Exclude<Filter, 'All work'>; card: ReactNode }[]
}) {
  const [choice, select] = useState<Filter>('All work')
  const displayed = choice === 'All work' ? items : items.filter((item) => item.group === choice)
  return (
    <>
      <div className="filters" role="group" aria-label="Filter projects">
        {filters.map((label) => (
          <button
            type="button"
            key={label}
            aria-pressed={label === choice}
            aria-controls="work-list"
            onClick={() => select(label)}
          >
            {label}
          </button>
        ))}
      </div>
      <span role="status" className="sr-only">
        {displayed.length} projects shown
      </span>
      <div className="cards" id="work-list">
        {displayed.map((item, i) => (
          <Entry key={item.slug} delay={Math.min(i, 2) * 55}>
            {item.card}
          </Entry>
        ))}
      </div>
    </>
  )
}
