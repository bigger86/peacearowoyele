import { useEffect, useRef, useState } from 'react'

// Adds a one-time "in" class once the element scrolls into view.
// Falls back to immediately-revealed if IntersectionObserver is
// unavailable or the user prefers reduced motion.
export function useRevealOnScroll(options) {
  const ref = useRef(null)
  const [revealed, setRevealed] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    if (
      typeof IntersectionObserver === 'undefined' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      setRevealed(true)
      return
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setRevealed(true)
          observer.disconnect()
        }
      },
      { rootMargin: '0px 0px -15% 0px', threshold: 0, ...options }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return [ref, revealed]
}
