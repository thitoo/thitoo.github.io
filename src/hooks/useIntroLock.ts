import { useEffect, useState } from 'react'
import type { IntroPhase } from '@/hooks/useHeroIntro'

const FLIGHT_MS = 1200 // the head-to-cue View Transition (~1.1s) starts when the phase turns "done"
const MAX_LOCK_MS = 20_000 // failsafe: a stuck animation must never trap the visitor on page 1

/**
 * True while the Baby Alien intro is playing (walk, peek, and the head flying to the scroll cue), so the
 * page can block scrolling and navigation. It locks once per page load and never re-locks. Under
 * prefers-reduced-motion the phase starts at "done" and there is no lock at all.
 */
export function useIntroLock(phase: IntroPhase): boolean {
  const [released, setReleased] = useState(() => phase === 'done')

  // After the phase reaches "done", wait out the head flight (only when View Transitions exist).
  useEffect(() => {
    if (released || phase !== 'done') return
    const grace = 'startViewTransition' in document ? FLIGHT_MS : 0
    const timer = window.setTimeout(() => setReleased(true), grace)
    return () => window.clearTimeout(timer)
  }, [phase, released])

  useEffect(() => {
    const failsafe = window.setTimeout(() => setReleased(true), MAX_LOCK_MS)
    return () => window.clearTimeout(failsafe)
  }, [])

  return !released
}
