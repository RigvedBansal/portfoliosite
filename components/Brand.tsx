import Link from 'next/link'
export function Brand() {
  return (
    <Link href="/" className="brand" aria-label="Rigved Bansal, home">
      <svg width="44" height="44" viewBox="0 0 44 44" aria-hidden="true">
        <path d="M4 23a18 18 0 0 1 36 0" fill="none" stroke="currentColor" strokeWidth="1.7" />
        <circle cx="22" cy="15" r="5" fill="currentColor" />
        <path d="M1 32 15 17l7 8.5L29 17l14 15-14-9-7 9-7-9Z" fill="currentColor" />
        <path d="M6 34h32M13 38h18" stroke="currentColor" strokeWidth="1.5" />
      </svg>
      <span>Rigved Bansal</span>
    </Link>
  )
}
