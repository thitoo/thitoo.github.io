import { useCallback, useEffect, useRef, useState } from 'react'
import { prefersReducedMotion } from '@/lib/motion'

const WHEEL_LOCK_MS = 900
const MIN_WHEEL_DELTA = 6
const ACTIVE_LINE = 0.45 // a page is active once its top passes 45% of the viewport height
const VISIBLE_MIN = 0.04 // a page counts as visible above 4% of the viewport height
const EDGE = 8 // px of slack when deciding that a page has scrolled to its edge
const INNER_SETTLE_MS = 350 // ignore paging right after a page scrolled itself (trackpad momentum)

/**
 * One full-viewport scroller that moves one page at a time. Pages are the `[data-sec]` children of
 * the scroller, each exactly one screen tall; a page with more content scrolls inside itself first and
 * the next page only follows once its edge is reached (the hero is the only page that does not scroll
 * inside itself). Touch and keyboard rely on native scroll snapping; only the mouse wheel is paged by
 * hand so that a single gesture never skips a page.
 *
 *  - `active`: the last page whose top is at or above 45% of the viewport
 *  - `seen`: pages with more than 4% on screen (drives the rise-in animation)
 *  - `go(i)`: scroll to page `i` (instant under prefers-reduced-motion); the page starts at its top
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

  // `keepInner`: arriving from below by scrolling up keeps the page's own scroll position (it is at its end).
  const go = useCallback((index: number, keepInner = false) => {
    const scroller = scrollerRef.current
    if (!scroller || lockedRef.current) return
    const pages = scroller.querySelectorAll<HTMLElement>('[data-sec]')
    const target = pages[Math.max(0, Math.min(pages.length - 1, index))]
    if (!target) return
    if (!keepInner) target.scrollTop = 0
    scroller.scrollTo({ top: target.offsetTop, behavior: prefersReducedMotion() ? 'auto' : 'smooth' })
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
    let lastInnerScroll = 0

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

    // Scroll events do not bubble, so listen in the capture phase to notice a page scrolling itself.
    const onInnerScroll = (e: Event) => {
      if (e.target !== scroller) lastInnerScroll = performance.now()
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
      // An inner scroll box (the logs list) under the pointer takes the wheel until it reaches its end.
      for (let n = e.target as HTMLElement | null; n && n !== page && n !== scroller; n = n.parentElement) {
        const oy = getComputedStyle(n).overflowY
        if ((oy === 'auto' || oy === 'scroll') && n.scrollHeight > n.clientHeight + 1) {
          const more = dir > 0 ? n.scrollTop + n.clientHeight < n.scrollHeight - 1 : n.scrollTop > 0
          if (more) return
        }
      }
      // A page with more content than the screen scrolls inside itself first, then the pager moves on.
      const room = dir > 0 ? page.scrollHeight - page.clientHeight - page.scrollTop : page.scrollTop
      if (room > EDGE) return
      const top = page.offsetTop
      const bottom = top + page.offsetHeight
      // The hero can be taller than a very small screen: the scroller itself moves over it.
      if (dir > 0 && scroller.scrollTop + scroller.clientHeight < bottom - EDGE) return
      if (dir < 0 && scroller.scrollTop > top + EDGE) return
      if (performance.now() - lastInnerScroll < INNER_SETTLE_MS) return e.preventDefault()
      e.preventDefault()
      if (locked) return
      locked = true
      lockTimer = window.setTimeout(() => (locked = false), WHEEL_LOCK_MS)
      go(activeRef.current + dir, dir < 0)
    }

    scroller.addEventListener('scroll', onInnerScroll, { capture: true, passive: true })
    scroller.addEventListener('scroll', onScroll, { passive: true })
    scroller.addEventListener('wheel', onWheel, { passive: false })
    window.addEventListener('resize', onScroll)
    measure()
    return () => {
      scroller.removeEventListener('scroll', onInnerScroll, { capture: true })
      scroller.removeEventListener('scroll', onScroll)
      scroller.removeEventListener('wheel', onWheel)
      window.removeEventListener('resize', onScroll)
      if (frame) cancelAnimationFrame(frame)
      window.clearTimeout(lockTimer)
    }
  }, [go])

  return { scrollerRef, active, seen, go }
}
