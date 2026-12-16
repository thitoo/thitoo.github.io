// Baby alien: wide soft head, two antennae with ball tips, huge glossy eyes, tiny
// nose, rosy cheeks and a little smile. The eyes blink and the head tilts slowly,
// like a curious kid waiting for you. Animations live in index.css
// (.alien-eye, .alien-tilt, .alien-antenna).
const EYE = '#06150e'

export function AlienHead({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className={`alien-tilt ${className ?? ''}`}
      style={{ filter: 'drop-shadow(0 0 6px var(--glow))' }}
    >
      {/* Antennae: each sways slowly from its base on the head (.alien-antenna) */}
      <g className="alien-antenna" style={{ transformOrigin: '24px 14px' }}>
        <path d="M24 14C23 9 20 6 17 5" className="stroke-current" strokeWidth="2" strokeLinecap="round" />
        <circle cx="16" cy="4.5" r="3" fill="currentColor" />
      </g>
      <g className="alien-antenna alien-antenna-2" style={{ transformOrigin: '40px 14px' }}>
        <path d="M40 14c1-5 4-8 7-9" className="stroke-current" strokeWidth="2" strokeLinecap="round" />
        <circle cx="48" cy="4.5" r="3" fill="currentColor" />
      </g>

      {/* Head: wide forehead, soft round chin */}
      <path
        d="M32 11C14 11 5 23 5 36c0 12 11 20 27 20s27-8 27-20c0-13-9-25-27-25Z"
        className="stroke-current"
        style={{ fill: 'color-mix(in srgb, var(--accent) 22%, var(--surface))' }}
        strokeWidth="2"
        strokeLinejoin="round"
      />

      {/* Cheeks */}
      <ellipse cx="11.5" cy="45" rx="4" ry="2.4" fill="currentColor" opacity="0.3" />
      <ellipse cx="52.5" cy="45" rx="4" ry="2.4" fill="currentColor" opacity="0.3" />

      {/* Big glossy eyes */}
      <g className="alien-eye" style={{ transformOrigin: '21px 36px' }}>
        <ellipse cx="21" cy="36" rx="9" ry="10.5" transform="rotate(14 21 36)" fill={EYE} />
        <circle cx="18" cy="31.5" r="3" fill="#fff" />
        <circle cx="24" cy="41" r="1.4" fill="#fff" opacity="0.8" />
      </g>
      <g className="alien-eye" style={{ transformOrigin: '43px 36px' }}>
        <ellipse cx="43" cy="36" rx="9" ry="10.5" transform="rotate(-14 43 36)" fill={EYE} />
        <circle cx="40" cy="31.5" r="3" fill="#fff" />
        <circle cx="46" cy="41" r="1.4" fill="#fff" opacity="0.8" />
      </g>

      {/* Tiny nose and smile */}
      <path d="M30.5 44h.01M33.5 44h.01" className="stroke-current" strokeWidth="1.4" strokeLinecap="round" />
      <path d="M28 49q4 3 8 0" className="stroke-current" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  )
}
