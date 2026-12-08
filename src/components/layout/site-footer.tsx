import { useRef } from 'react'
import { TransitionLink } from '@/app/transition'
import { useUI } from '@/app/ui'
import { Wordmark } from '@/components/brand/icon'
import { Sun } from '@/components/brand/sun'
import { COLORS, SUN } from '@/lib/brand'
import { gsap, reduceMotion, useGSAP } from '@/lib/gsap'

/** Sunset: the sun sinks behind the wordmark as the page ends */
export function SiteFooter() {
  const ref = useRef<HTMLElement>(null)
  const { openSheet } = useUI()

  useGSAP(
    () => {
      const wrap = '.footer__sunwrap'
      if (reduceMotion) {
        gsap.set(wrap, { yPercent: 30 })
        return
      }
      const st = { trigger: ref.current, start: 'top bottom', end: 'bottom bottom', scrub: true }
      gsap.fromTo(wrap, { yPercent: -18 }, { yPercent: 38, ease: 'none', scrollTrigger: st })
      gsap.fromTo('.footer__sun .sun-g', { rotation: -60 }, { rotation: 40, svgOrigin: SUN.origin, ease: 'none', scrollTrigger: st })
      gsap.fromTo(
        '.footer__sun',
        { fill: COLORS.apricot },
        { fill: COLORS.coral, ease: 'none', scrollTrigger: { ...st, start: 'top 60%' } },
      )
    },
    { scope: ref },
  )

  return (
    <footer className="footer" ref={ref}>
      <div className="wrap footer__top">
        <p className="footer__tag">
          Modest swim sets
          <br />
          for teen girls.
        </p>
        <nav className="footer__nav" aria-label="Footer">
          <TransitionLink to="/sets" label="Collection 01" className="u-link">Shop</TransitionLink>
          <TransitionLink to="/story" label="Our story" className="u-link">Our story</TransitionLink>
          <button type="button" className="u-link" onClick={() => openSheet('size')}>Size guide</button>
          <TransitionLink to="/#waitlist" label="Join the waitlist" className="u-link">Waitlist</TransitionLink>
          {/* TODO: swap in the real Instagram handle */}
          <a href="https://www.instagram.com/" className="u-link" rel="noopener" target="_blank">Instagram</a>
        </nav>
        <button type="button" className="footer__top-link" onClick={() => window.dispatchEvent(new Event('solae:top'))}>
          Back to sunrise <span aria-hidden="true">↑</span>
        </button>
      </div>
      <div className="footer__sunset" aria-hidden="true">
        <div className="footer__sunwrap">
          <Sun className="footer__sun" />
        </div>
        <Wordmark className="footer__word" />
      </div>
      <div className="wrap footer__base">
        <p>© {new Date().getFullYear()} Solae</p>
        <p>Collection 01 · April 2027</p>
      </div>
    </footer>
  )
}
