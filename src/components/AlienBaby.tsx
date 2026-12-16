import { AlienHead } from '@/components/AlienHead'

// Chubby baby alien in a star-print onesie. Body language: head tilted, cheeky smile,
// one hand on the hip and the other beckoning with a pointed finger, as if saying
// "hey, come take a look". The head is the shared AlienHead (blink, tilt, antennae).
// The beckoning arm animates via .alien-beckon in index.css.
const SKIN = 'color-mix(in srgb, var(--accent) 22%, var(--surface))'
const SUIT = 'color-mix(in srgb, var(--accent) 45%, var(--surface))'

const STAR = 'M0-2 .7-.7 2 0 .7.7 0 2-.7.7-2 0-.7-.7Z'
const STARS = [
  [26, 14],
  [47, 15],
  [24, 33],
  [49, 34],
  [36, 40],
]

export function AlienBaby({ className }: { className?: string }) {
  return (
    <div className={`relative text-accent ${className ?? ''}`}>
      <AlienHead className="relative z-10 block w-full origin-bottom" />

      <svg
        viewBox="0 -2 72 68"
        fill="none"
        aria-hidden="true"
        className="relative mx-auto -mt-[13%] block w-[74%] text-accent"
        style={{ filter: 'drop-shadow(0 0 6px var(--glow))' }}
      >
        {/* Ground shadow */}
        <ellipse cx="36" cy="64.5" rx="24" ry="2" fill="currentColor" opacity="0.18" />

        {/* Legs and sneakers */}
        <g stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round">
          <rect x="22" y="44" width="11" height="14" rx="4.5" style={{ fill: SUIT }} />
          <rect x="39" y="44" width="11" height="14" rx="4.5" style={{ fill: SUIT }} />
          <path d="M18 60c0-4 5-5 9-5s8 1 8 5-2 4.5-8.5 4.5S18 63 18 60Z" fill="#f4fff8" />
          <path d="M37 60c0-4 4-5 8-5s9 1 9 5-1.5 4.5-8 4.5S37 63 37 60Z" fill="#f4fff8" />
        </g>
        <path d="M19 61.5h16M38 61.5h16" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />

        {/* Torso */}
        <path
          d="M20 6Q36 1 52 6Q58 28 56 42Q55 50 46 50H26Q17 50 16 42Q14 28 20 6Z"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinejoin="round"
          style={{ fill: SUIT }}
        />
        {/* Collar */}
        <path d="M24 6.5Q36 12 48 6.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />

        {/* Star print */}
        {STARS.map(([x, y]) => (
          <path key={`${x}-${y}`} d={STAR} transform={`translate(${x} ${y})`} fill="currentColor" opacity="0.55" />
        ))}

        {/* Planet badge */}
        <circle cx="36" cy="24" r="5" fill="currentColor" />
        <ellipse
          cx="36"
          cy="24"
          rx="8"
          ry="2.4"
          transform="rotate(-20 36 24)"
          stroke="var(--surface)"
          strokeWidth="1.3"
        />

        {/* Left arm: hand on hip. Outline first, then the sleeve on top. */}
        <path d="M18 12Q6 20 8 28Q10 35 17 38" stroke="currentColor" strokeWidth="10" strokeLinecap="round" />
        <path d="M18 12Q6 20 8 28Q10 35 17 38" strokeWidth="6.5" strokeLinecap="round" style={{ stroke: SUIT }} />
        <circle cx="17" cy="38" r="3.6" stroke="currentColor" strokeWidth="1.6" style={{ fill: SKIN }} />

        {/* Right arm: beckoning, pointing finger up. Pivots at the shoulder. */}
        <g className="alien-beckon" style={{ transformOrigin: '54px 13px' }}>
          <path
            d="M54 13L65 23L63 11"
            stroke="currentColor"
            strokeWidth="10"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M54 13L65 23L63 11"
            strokeWidth="6.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            style={{ stroke: SUIT }}
          />
          <path d="M63 9V2" stroke="currentColor" strokeWidth="4.6" strokeLinecap="round" />
          <path d="M63 9V2" strokeWidth="2.6" strokeLinecap="round" style={{ stroke: SKIN }} />
          <circle cx="63" cy="10" r="3.6" stroke="currentColor" strokeWidth="1.6" style={{ fill: SKIN }} />
        </g>
      </svg>
    </div>
  )
}
