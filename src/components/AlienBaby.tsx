import type { Ref } from 'react'
import { AlienHead } from '@/components/AlienHead'

// Chubby baby alien in a star-print onesie. Body language: head tilted, cheeky smile,
// one hand on the hip and the other (left) flashing a peace sign (V), as if saying
// "hey, come take a look". The head is the shared AlienHead (blink, tilt, antennae).
// Animations live in index.css: .alien-beckon and the walk cycle (.alien-walking, .alien-head-bob).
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

type Props = {
  className?: string
  ref?: Ref<HTMLDivElement>
  /** Names the head for the View Transition so it can morph into the scroll-cue head. */
  shared?: boolean
  /** Legs and head bob while true; the baby stands still when false. */
  walking?: boolean
}

export function AlienBaby({ className, ref, shared = false, walking = false }: Props) {
  return (
    <div ref={ref} aria-hidden="true" className={`relative text-accent ${className ?? ''}`}>
      <div className={`${walking ? 'alien-head-bob ' : ''}relative z-10`} style={{ viewTransitionName: shared ? 'alien-head' : undefined }}>
        <AlienHead className="block w-full origin-bottom" />
      </div>

      <svg
        viewBox="0 -2 72 68"
        fill="none"
        className={`${walking ? 'alien-walking ' : ''}relative mx-auto -mt-[13%] block w-[74%]`}
        style={{ filter: 'drop-shadow(0 0 6px var(--glow))' }}
      >
        {/* Ground shadow */}
        <ellipse cx="36" cy="64.5" rx="24" ry="2" fill="currentColor" opacity="0.18" />

        {/* Legs and sneakers: each swings from the hip while walking */}
        <g className="alien-leg" style={{ transformOrigin: '27.5px 46px' }}>
          <g stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round">
            <rect x="22" y="44" width="11" height="14" rx="4.5" style={{ fill: SUIT }} />
            <path d="M18 60c0-4 5-5 9-5s8 1 8 5-2 4.5-8.5 4.5S18 63 18 60Z" fill="#f4fff8" />
          </g>
          <path d="M19 61.5h16" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </g>
        <g className="alien-leg alien-leg-r" style={{ transformOrigin: '44.5px 46px' }}>
          <g stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round">
            <rect x="39" y="44" width="11" height="14" rx="4.5" style={{ fill: SUIT }} />
            <path d="M37 60c0-4 4-5 8-5s9 1 9 5-1.5 4.5-8 4.5S37 63 37 60Z" fill="#f4fff8" />
          </g>
          <path d="M38 61.5h16" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </g>

        {/* Everything above the hips */}
        <g className="alien-upper">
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

          {/* Right arm: hand on hip. Outline first, then the sleeve on top. */}
          <path d="M54 12Q66 20 64 28Q62 35 55 38" stroke="currentColor" strokeWidth="10" strokeLinecap="round" />
          <path d="M54 12Q66 20 64 28Q62 35 55 38" strokeWidth="6.5" strokeLinecap="round" style={{ stroke: SUIT }} />
          <circle cx="55" cy="38" r="3.6" stroke="currentColor" strokeWidth="1.6" style={{ fill: SKIN }} />

          {/* Left arm: raised, making a peace sign (V). Pivots at the shoulder. */}
          <g className="alien-beckon" style={{ transformOrigin: '18px 13px' }}>
            <path
              d="M18 13L7 23L9 11"
              stroke="currentColor"
              strokeWidth="10"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M18 13L7 23L9 11"
              strokeWidth="6.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              style={{ stroke: SUIT }}
            />
            {/* Index and middle fingers in a V (outline first, then the skin on top) */}
            <path d="M10.5 9L13.5 2M7.5 9L4 2" stroke="currentColor" strokeWidth="4.6" strokeLinecap="round" />
            <path d="M10.5 9L13.5 2M7.5 9L4 2" strokeWidth="2.6" strokeLinecap="round" style={{ stroke: SKIN }} />
            <circle cx="9" cy="10" r="3.6" stroke="currentColor" strokeWidth="1.6" style={{ fill: SKIN }} />
          </g>
        </g>
      </svg>
    </div>
  )
}
