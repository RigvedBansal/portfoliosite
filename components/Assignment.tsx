'use client'
import { useState } from 'react'
import Link from 'next/link'
import { Arrow } from './Arrow'
import type { roles } from '@/data/profile'

export function Assignment({ role, index }: { role: (typeof roles)[number]; index: number }) {
  const [show, setShow] = useState(false)
  return (
    <li className="assignment">
      <article>
        <div className="assignment-top">
          <span className="small">{role.period}</span>
          <span className={'coin glyph-' + index} aria-hidden="true">
            ◇
          </span>
        </div>
        <h3>{role.company}</h3>
        <p className="job-title">{role.title}</p>
        <div className="summary">
          <p>{role.highlight}</p>
          {role.body && (
            <p hidden={!show} id={'notes-' + index}>
              {role.body}
            </p>
          )}
        </div>
        <div className="role-links">
          {role.body && (
            <button
              type="button"
              aria-controls={'notes-' + index}
              aria-expanded={show}
              onClick={() => setShow(!show)}
            >
              {show ? 'Less' : 'Details'} <span aria-hidden="true">{show ? '−' : '+'}</span>
            </button>
          )}
          {role.work?.map(({ name, slug }) => (
            <Link key={slug} href={'/work/' + slug}>
              {name}
              <Arrow />
            </Link>
          ))}
        </div>
      </article>
    </li>
  )
}
