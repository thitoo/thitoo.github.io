import { useEffect, useRef, useState } from 'react'

/**
 * Tracks whether an element's content is taller than the element (so it scrolls itself). Scrollable
 * regions must be keyboard focusable (WCAG, axe `scrollable-region-focusable`), so callers set
 * `tabIndex={0}` only while this is true.
 */
export function useScrollable<T extends HTMLElement>() {
  const ref = useRef<T>(null)
  const [scrollable, setScrollable] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const check = () => setScrollable(el.scrollHeight > el.clientHeight + 1)
    check()
    const observer = new ResizeObserver(check)
    observer.observe(el)
    Array.from(el.children).forEach((child) => observer.observe(child))
    return () => observer.disconnect()
  }, [])

  return { ref, scrollable }
}
