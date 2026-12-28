export function Arrow({ angle = 0 }: { angle?: number }) {
  return (
    <svg
      className="arrow"
      width="20"
      height="20"
      viewBox="0 0 24 24"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      style={{ rotate: angle + 'deg' }}
    >
      <path d="M5 19 19 5M5 5h14v14" />
    </svg>
  )
}
