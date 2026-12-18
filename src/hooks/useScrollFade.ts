import { useEffect, useRef, type RefObject } from 'react'

/**
 * Fades an element out as `section` scrolls up out of view, and back in when the
 * section returns. Returns the ref to attach to the element that should fade.
 * Opacity follows the scroll position directly, so it fades as fast or as slowly
 * as the user scrolls. `distance` is the fraction of the section's height over
 * which the fade happens (0.4 = fully gone after 40%).
 */
export function useScrollFade<T extends HTMLElement>(
  section: RefObject<HTMLElement | null>,
  distance = 0.4,
  scroller?: RefObject<HTMLElement | null>,
) {
  const target = useRef<T>(null)

  useEffect(() => {
    const sectionEl = section.current
    const targetEl = target.current
    if (!sectionEl || !targetEl) return

    let frame = 0

    const update = () => {
      frame = 0
      const { top, height } = sectionEl.getBoundingClientRect()
      const progress = Math.min(1, Math.max(0, -top / (height * distance)))
      targetEl.style.opacity = String(1 - progress)
      // Once invisible, also take it out of the tab order and pointer events.
      targetEl.style.visibility = progress >= 1 ? 'hidden' : 'visible'
    }

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }

    const scrollTarget: HTMLElement | Window = scroller?.current ?? window
    update()
    scrollTarget.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      scrollTarget.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [section, distance, scroller])

  return target
}
