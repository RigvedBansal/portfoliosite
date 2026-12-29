'use client'
import { useState } from 'react'

const quips = [
  'Walk without rhythm. Scroll however you like.',
  'I was promised spice. This is a spreadsheet.',
  'Have you tried turning the sun off? Find the three diamonds.',
  'One more roll and I’m eating the die.',
]

export function SandGuest() {
  const [quip, setQuip] = useState(-1)
  return (
    <button
      type="button"
      className="guest"
      aria-label="Poke the sand"
      onBlur={() => setQuip(-1)}
      onKeyDown={(event) => {
        if (event.key === 'Escape') setQuip(-1)
      }}
      onClick={() => setQuip((n) => (n === quips.length - 1 ? -1 : n + 1))}
    >
      <svg aria-hidden="true" viewBox="0 0 84 58" width="84" height="58">
        <ellipse cx="42" cy="51" rx="39" ry="4.5" fill="#4c2114" />
        <clipPath id="burrow">
          <path d="M1 0H83V49Q42 58 1 49Z" />
        </clipPath>
        <g clipPath="url(#burrow)">
          <g className="critter">
            <path d="M12 65Q10 4 40 4T70 65" fill="#562913" />
            <path
              d="M17 45Q40 51 68 45M17 51Q40 57 68 51"
              stroke="#bc6931"
              strokeWidth="2"
              fill="none"
            />
            {[30, 51].map((x) => (
              <g key={x}>
                <ellipse cx={x} cy="23" rx="10" ry="13" fill="#ffedcb" />
                <circle cx={x + 3} cy="20" r="5.4" fill="#2c150a" />
                <circle cx={x + 5} cy="18" r="1.7" fill="white" />
              </g>
            ))}
            <path
              d="M37 39q5 4 11 -1"
              stroke="#ffcb82"
              strokeWidth="2.5"
              strokeLinecap="round"
              fill="none"
            />
          </g>
        </g>
      </svg>
      <span role="status">{quips[quip]}</span>
    </button>
  )
}
