import { useEffect, useState } from 'react'
import { flushSync } from 'react-dom'

/**
 * Returns false while the baby alien is peeking, then true once its head has flown to the
 * scroll-cue head. The swap runs inside a View Transition when the browser supports it, so the two
 * elements that share the same `view-transition-name` morph into each other; otherwise it just swaps.
 * With `prefers-reduced-motion` it starts at true, so there is no peek and no flight.
 */
export function useHeadHandoff(delayMs: number): boolean {
  const [landed, setLanded] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches)

  useEffect(() => {
    if (landed) return
    const timer = window.setTimeout(() => {
      const swap = () => flushSync(() => setLanded(true))
      if (typeof document.startViewTransition === 'function') document.startViewTransition(swap)
      else swap()
    }, delayMs)
    return () => window.clearTimeout(timer)
  }, [landed, delayMs])

  return landed
}
