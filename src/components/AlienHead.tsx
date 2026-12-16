// Alien head with eyes that blink. The blink animation lives in index.css (.alien-eye).
export function AlienHead({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 56"
      fill="none"
      aria-hidden="true"
      className={className}
      style={{ filter: 'drop-shadow(0 0 6px var(--glow))' }}
    >
      <path
        d="M24 3C10 3 3 14 4 25c1 11 10 17 16 27q4 4 8 0c6-10 15-16 16-27C45 14 38 3 24 3Z"
        className="fill-surface stroke-current"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <g className="alien-eye" style={{ transformOrigin: '15px 26px' }}>
        <ellipse cx="15" cy="26" rx="7.5" ry="4" transform="rotate(22 15 26)" fill="currentColor" />
        <circle cx="13" cy="25" r="1.1" className="fill-surface" />
      </g>
      <g className="alien-eye" style={{ transformOrigin: '33px 26px' }}>
        <ellipse cx="33" cy="26" rx="7.5" ry="4" transform="rotate(-22 33 26)" fill="currentColor" />
        <circle cx="31" cy="25" r="1.1" className="fill-surface" />
      </g>
      <path d="M22 41h4" className="stroke-current" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  )
}
