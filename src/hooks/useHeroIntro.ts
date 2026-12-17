import { useLayoutEffect, useState, type RefObject } from 'react'
import { flushSync } from 'react-dom'

/**
 * Hero intro sequence:
 *  walk -> the baby alien fades in at the left edge and walks across the viewport. The greeting
 *          is unveiled behind it, left to right, as it passes. It stops with its centre on the
 *          right viewport edge, so only half of it shows.
 *  peek -> it stays there like Mr. Bean watching from a door, now and then ducking further out
 *          of sight and back.
 *  return -> it turns around and walks back across the viewport to the left edge.
 *  peekLeft -> it parks with its centre on the left edge and peeks the same way from there.
 *  done -> its head flies to the scroll-cue head (shared element transition)
 *
 * The peek -> done step runs inside a View Transition when supported, so the two elements
 * that share the same `view-transition-name` morph into each other.
 * With `prefers-reduced-motion` the intro is skipped and we start at `done`.
 */
export type IntroPhase = 'walk' | 'peek' | 'return' | 'peekLeft' | 'done'

const EDGE_MARGIN = 24 // px from the viewport's left edge where the baby appears
const WALK_SPEED = 280 // px per second
const PEEK_MS = 4800 // how long it peeks at each edge (right, then left)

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
    let back: Animation | undefined
    let peekLeft: Animation | undefined
    let peekTimer: number | undefined
    let backFallback: number | undefined
    let walked = false
    let returned = false
    let finished = false

    // Hold, duck further out of sight (`out` is the direction), hold, then lean back in.
    // `translate` is its own property, so it stacks on the walk's `transform`.
    const peekFrames = (out: string): Keyframe[] => [
      { translate: '0 0', offset: 0 },
      { translate: '0 0', offset: 0.3 },
      { translate: out, offset: 0.5 },
      { translate: out, offset: 0.65 },
      { translate: '0 0', offset: 0.9 },
      { translate: '0 0', offset: 1 },
    ]
    const peekTiming: KeyframeAnimationOptions = { duration: 2400, easing: 'ease-in-out', iterations: Infinity }

    const finish = () => {
      if (finished) return
      finished = true
      window.clearTimeout(peekTimer)
      window.clearTimeout(backFallback)
      peekLeft?.cancel() // the shared head starts from the parked position
      back?.cancel()
      babyEl.style.scale = '' // face front again; the head is symmetric, so the swap is invisible
      handoff(setPhase)
    }

    // Left edge: parked with its centre on the viewport's left edge, peeking from there.
    const startPeekLeft = () => {
      if (finished || peekLeft) return
      window.clearTimeout(backFallback)
      setPhase('peekLeft')
      peekLeft = babyEl.animate(peekFrames('-38% 0'), peekTiming)
      peekTimer = window.setTimeout(finish, PEEK_MS)
    }

    // Turn around and walk back to the left edge at the same pace.
    const startReturn = () => {
      if (finished || returned) return
      returned = true
      window.clearTimeout(peekTimer)
      peek?.cancel()
      babyEl.style.scale = '-1 1' // mirror it so it faces the way it walks; scales around its centre
      setPhase('return')
      const backDuration = Math.min(9000, Math.max(4000, (endX / WALK_SPEED) * 1000))
      back = babyEl.animate(
        // `transform` is applied inside the mirrored `scale`, so its x axis is flipped: these values are
        // the negation of the real displacement (endX -> -centre).
        [{ transform: `translateX(${-endX}px)` }, { transform: `translateX(${centre}px)` }],
        { duration: backDuration, easing: 'linear', fill: 'both' },
      )
      walk.cancel() // `back` now owns the position
      backFallback = window.setTimeout(startPeekLeft, backDuration + 300)
      back.finished.then(startPeekLeft, () => {}) // rejects when cancelled
    }

    const startPeek = () => {
      if (walked) return
      walked = true
      window.clearTimeout(walkFallback)
      unveil.cancel() // no clipping left behind
      setPhase('peek')
      peek = babyEl.animate(peekFrames('38% 0'), peekTiming)
      peekTimer = window.setTimeout(startReturn, PEEK_MS)
    }

    // Timer fallback: animation events can be late or missing (background tab, throttling).
    const walkFallback = window.setTimeout(startPeek, duration + 300)
    walk.finished.then(startPeek, () => {}) // rejects when cancelled

    return () => {
      walked = true
      returned = true
      finished = true
      window.clearTimeout(walkFallback)
      window.clearTimeout(peekTimer)
      window.clearTimeout(backFallback)
      walk.cancel()
      unveil.cancel()
      peek?.cancel()
      back?.cancel()
      peekLeft?.cancel()
      babyEl.style.scale = ''
    }
  }, [message, baby])

  return phase
}
