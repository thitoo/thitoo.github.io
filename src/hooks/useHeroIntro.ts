import { useLayoutEffect, useState, type RefObject } from 'react'
import { flushSync } from 'react-dom'

/**
 * Hero intro sequence:
 *  walk -> the baby alien fades in at the left edge and walks across the viewport. The greeting
 *          is unveiled behind it, left to right, as it passes. It stops with its centre on the
 *          right viewport edge, so only half of it shows.
 *  peek -> it stays there like Mr. Bean watching from a door, now and then ducking further out
 *          of sight and back.
 *  done -> its head flies to the scroll-cue head (shared element transition)
 *
 * The peek -> done step runs inside a View Transition when supported, so the two elements
 * that share the same `view-transition-name` morph into each other.
 * With `prefers-reduced-motion` the intro is skipped and we start at `done`.
 */
export type IntroPhase = 'walk' | 'peek' | 'done'

const EDGE_MARGIN = 24 // px from the viewport's left edge where the baby appears
const WALK_SPEED = 280 // px per second
const PEEK_MS = 4800 // how long it peeks before its head flies to the scroll cue

// Fully clipped / fully shown. The generous negative insets keep glows and shadows from being cut.
const HIDDEN = 'inset(-50px 100% -50px -50px)'
const SHOWN = 'inset(-50px -50px -50px -50px)'

const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

/** Swap to the final state, morphing the shared elements when the browser supports it. */
function handoff(setPhase: (phase: IntroPhase) => void) {
  const swap = () => flushSync(() => setPhase('done'))
  if (typeof document.startViewTransition === 'function') document.startViewTransition(swap)
  else swap()
}

/**
 * `baby` walks across the viewport. `message` is clipped and unveiled in step with the
 * baby's position, so it looks like the baby uncovers the greeting as it walks by.
 */
export function useHeroIntro(message: RefObject<HTMLElement | null>, baby: RefObject<HTMLElement | null>): IntroPhase {
  const [phase, setPhase] = useState<IntroPhase>(() => (prefersReducedMotion() ? 'done' : 'walk'))

  // Runs once, before paint, so nothing flashes in its final state. The walk animation must
  // outlive the walk -> peek state change (the baby stays parked at the edge), so the effect
  // drives all phases itself instead of re-running on every phase change.
  useLayoutEffect(() => {
    if (prefersReducedMotion()) return
    const messageEl = message.current
    const babyEl = baby.current

    // Missing element or no Web Animations support: skip ahead so content is never stuck hidden.
    if (!messageEl || !babyEl || typeof babyEl.animate !== 'function') {
      const skip = window.setTimeout(() => setPhase('done'), 0)
      return () => window.clearTimeout(skip)
    }

    const m = messageEl.getBoundingClientRect()
    const b = babyEl.getBoundingClientRect()
    const centre = b.left + b.width / 2
    const startX = EDGE_MARGIN - b.left
    const endX = window.innerWidth - centre // centre lands on the right viewport edge
    const span = endX - startX
    const duration = Math.min(9000, Math.max(4000, (span / WALK_SPEED) * 1000))

    // Progress (0..1) at which the baby's centre reaches a given page x.
    const at = (x: number) => Math.min(1, Math.max(0, (x - centre - startX) / span))

    const timing: KeyframeAnimationOptions = { duration, easing: 'linear', fill: 'both' }
    const walk = babyEl.animate(
      [
        { transform: `translateX(${startX}px)`, opacity: 0, offset: 0 },
        { opacity: 1, offset: 0.04 },
        { transform: `translateX(${endX}px)`, opacity: 1, offset: 1 },
      ],
      timing,
    )
    const unveil = messageEl.animate(
      [
        { clipPath: HIDDEN, offset: 0 },
        { clipPath: HIDDEN, offset: at(m.left) },
        { clipPath: SHOWN, offset: at(m.right) },
        { clipPath: SHOWN, offset: 1 },
      ],
      timing,
    )

    let peek: Animation | undefined
    let peekTimer: number | undefined
    let walked = false
    let finished = false

    const finish = () => {
      if (finished) return
      finished = true
      window.clearTimeout(peekTimer)
      peek?.cancel() // the shared head starts from the parked position
      handoff(setPhase)
    }

    const startPeek = () => {
      if (walked) return
      walked = true
      window.clearTimeout(walkFallback)
      unveil.cancel() // no clipping left behind
      setPhase('peek')
      // `translate` is its own property, so it stacks on the walk's `transform`.
      // Hold, duck further out of sight, hold, then lean back in.
      peek = babyEl.animate(
        [
          { translate: '0 0', offset: 0 },
          { translate: '0 0', offset: 0.3 },
          { translate: '38% 0', offset: 0.5 },
          { translate: '38% 0', offset: 0.65 },
          { translate: '0 0', offset: 0.9 },
          { translate: '0 0', offset: 1 },
        ],
        { duration: 2400, easing: 'ease-in-out', iterations: Infinity },
      )
      peekTimer = window.setTimeout(finish, PEEK_MS)
    }

    // Timer fallback: animation events can be late or missing (background tab, throttling).
    const walkFallback = window.setTimeout(startPeek, duration + 300)
    walk.finished.then(startPeek, () => {}) // rejects when cancelled

    return () => {
      walked = true
      finished = true
      window.clearTimeout(walkFallback)
      window.clearTimeout(peekTimer)
      walk.cancel()
      unveil.cancel()
      peek?.cancel()
    }
  }, [message, baby])

  return phase
}
