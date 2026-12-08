import { useEffect, useLayoutEffect, useRef } from 'react'
import { useLocation } from 'react-router'
import { useSmoothScroll } from '@/app/smooth-scroll'
import { ScrollTrigger } from '@/lib/gsap'

/**
 * Rendered before <main> so its layout effect runs before the page's:
 * every new route starts at the top, then ScrollTrigger re-measures.
 */
export function ScrollManager() {
  const location = useLocation()
  const { lenis, scrollTo } = useSmoothScroll()
  const first = useRef(true)

  useLayoutEffect(() => {
    if (first.current) {
      first.current = false
      return
    }
    if ((location.state as { keepScroll?: boolean } | null)?.keepScroll) return
    lenis()?.scrollTo(0, { immediate: true, force: true })
    window.scrollTo(0, 0)
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.key, lenis])

  useEffect(() => {
    const section = (location.state as { section?: string } | null)?.section
    const id = requestAnimationFrame(() => {
      ScrollTrigger.refresh()
      if (section) scrollTo(section, { immediate: true })
    })
    return () => cancelAnimationFrame(id)
  }, [location.key, location.state, scrollTo])

  useEffect(() => {
    const top = () => scrollTo(0)
    window.addEventListener('solae:top', top)
    return () => window.removeEventListener('solae:top', top)
  }, [scrollTo])

  return null
}
