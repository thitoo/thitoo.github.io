import { useCallback, useEffect, useRef, useState } from 'react'
import { prefersReducedMotion } from '@/lib/motion'

const WHEEL_LOCK_MS = 900
const MIN_WHEEL_DELTA = 6
const ACTIVE_LINE = 0.45 // a page is active once its top passes 45% of the viewport height
const VISIBLE_MIN = 0.04 // a page counts as visible above 4% of the viewport height

/**
 * One full-viewport scroller that moves one page at a time. Pages are the `[data-sec]` children of
 * the scroller. Touch and keyboard rely on native scroll snapping; only the mouse wheel is paged by
 * hand so that a single gesture never skips a page.
 *
 *  - `active`: the last page whose top is at or above 45% of the viewport
 *  - `seen`: pages with more than 4% on screen (drives the rise-in animation)
 *  - `go(i)`: scroll to page `i` (instant under prefers-reduced-motion)
 *
 * While `locked` (the Baby Alien intro is playing) nothing can leave page 1: `go` and the wheel do
 * nothing, the scroller gets `data-scroll-locked` (CSS `overflow-y: hidden` stops touch, keyboard and
 * scrollbar scrolling) and every other page is `inert` so Tab cannot jump into it.
 */
export function usePager(locked = false) {
  const scrollerRef = useRef<HTMLElement>(null)
  const [active, setActive] = useState(0)
  const [seen, setSeen] = useState<number[]>([])
  const activeRef = useRef(0)
  const lockedRef = useRef(locked)

  const go = useCallback((index: number) => {
    const scroller = scrollerRef.current
    if (!scroller || lockedRef.current) return
    const pages = scroller.querySelectorAll<HTMLElement>('[data-sec]')
    const target = pages[Math.max(0, Math.min(pages.length - 1, index))]
    if (target) scroller.scrollTo({ top: target.offsetTop, behavior: prefersReducedMotion() ? 'auto' : 'smooth' })
  }, [])

  useEffect(() => {
    lockedRef.current = locked
    const scroller = scrollerRef.current
    if (!scroller || !locked) return
    const others = Array.from(scroller.querySelectorAll<HTMLElement>('[data-sec]:not([data-hero])'))
    scroller.dataset.scrollLocked = ''
    scroller.scrollTo({ top: 0, behavior: 'instant' })
    others.forEach((el) => el.setAttribute('inert', ''))
    return () => {
      delete scroller.dataset.scrollLocked
      others.forEach((el) => el.removeAttribute('inert'))
    }
  }, [locked])

  useEffect(() => {
    const scroller = scrollerRef.current
    if (!scroller) return
    const pages = () => Array.from(scroller.querySelectorAll<HTMLElement>('[data-sec]'))

    let frame = 0
    let locked = false
    let lockTimer: number | undefined

    const measure = () => {
      frame = 0
      const top = scroller.scrollTop
      const height = scroller.clientHeight
      let nextActive = 0
      const nextSeen: number[] = []
      pages().forEach((page, i) => {
        const start = page.offsetTop
        const end = start + page.offsetHeight
        if (Math.min(end, top + height) - Math.max(start, top) > height * VISIBLE_MIN) nextSeen.push(i)
        if (start <= top + height * ACTIVE_LINE) nextActive = i
      })
      activeRef.current = nextActive
      setActive(nextActive)
      setSeen((prev) => (prev.join() === nextSeen.join() ? prev : nextSeen))
    }

    const onScroll = () => {
      if (lockedRef.current && scroller.scrollTop !== 0) scroller.scrollTo({ top: 0, behavior: 'instant' }) // last line of defence
      if (!frame) frame = requestAnimationFrame(measure)
    }

    const onWheel = (e: WheelEvent) => {
      if (e.ctrlKey) return
      if (lockedRef.current) return e.preventDefault()
      if (Math.abs(e.deltaY) < MIN_WHEEL_DELTA) return
      const page = pages()[activeRef.current]
      if (!page) return
      const dir = e.deltaY > 0 ? 1 : -1
      const top = page.offsetTop
      const bottom = top + page.offsetHeight
      // A page taller than the viewport scrolls natively until its edge, then pages.
      if (dir > 0 && scroller.scrollTop + scroller.clientHeight < bottom - 8) return
      if (dir < 0 && scroller.scrollTop > top + 8) return
      e.preventDefault()
      if (locked) return
      locked = true
      lockTimer = window.setTimeout(() => (locked = false), WHEEL_LOCK_MS)
      go(activeRef.current + dir)
    }

    scroller.addEventListener('scroll', onScroll, { passive: true })
    scroller.addEventListener('wheel', onWheel, { passive: false })
    window.addEventListener('resize', onScroll)
    measure()
    return () => {
      scroller.removeEventListener('scroll', onScroll)
      scroller.removeEventListener('wheel', onWheel)
      window.removeEventListener('resize', onScroll)
      if (frame) cancelAnimationFrame(frame)
      window.clearTimeout(lockTimer)
    }
  }, [go])

  return { scrollerRef, active, seen, go }
}
