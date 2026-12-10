import { useRef } from 'react'
import water from '@/assets/photos/water.webp'
import { TransitionLink } from '@/app/transition'
import { useUI } from '@/app/ui'
import { INSTAGRAM } from '@/components/brand/logo'
import { Lockup } from '@/components/sections/closing'
import { CURRENCY, SETS } from '@/data/sets'
import { gsap, reduceMotion, useGSAP } from '@/lib/gsap'

/**
 * Footer: the pool from above, the brand line and the sun lockup over it,
 * then three columns of small spaced capitals and a quiet base row.
 * As it rises into view the water settles and the sun turns into place.
 */
export function SiteFooter() {
  const { openSheet } = useUI()
  const ref = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      if (reduceMotion) return
      const q = gsap.utils.selector(ref)
      gsap
        .timeline({
          scrollTrigger: { trigger: ref.current, start: 'top bottom', end: 'bottom bottom', scrub: 0.6 },
          defaults: { ease: 'none' },
        })
        .fromTo(q('.footer__media img'), { scale: 1.25 }, { scale: 1, duration: 1 }, 0)
        .fromTo(q('.lockup__sun'), { rotate: -90 }, { rotate: 0, duration: 1 }, 0)
        .fromTo(q('.footer__lines'), { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.3 }, 0.35)
    },
    { scope: ref },
  )

  return (
    <footer className="footer" id="footer" ref={ref}>
      <div className="footer__media" aria-hidden="true">
        <img src={water} alt="" loading="lazy" decoding="async" />
      </div>

      <p className="footer__lines">
        A swim label for teen girls across Saudi Arabia and the Gulf. Every set is two pieces made to be worn together,
        designed for comfort and made for confidence.
      </p>

      <Lockup className="footer__lockup lockup" />

      <div className="footer__cols wrap">
        <div>
          <p className="footer__title">Collection 01</p>
          <ul>
            <li>
              <TransitionLink to="/sets">All sets</TransitionLink>
            </li>
            {SETS.map((s) => (
              <li key={s.slug}>
                <TransitionLink to={`/sets/${s.slug}`}>The {s.name} set</TransitionLink>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="footer__title">Info</p>
          <ul>
            <li>
              <TransitionLink to="/story">Our story</TransitionLink>
            </li>
            <li>
              <button type="button" onClick={() => openSheet('size')}>
                Size guide
              </button>
            </li>
            <li>
              <TransitionLink to="/bag">Your bag</TransitionLink>
            </li>
          </ul>
        </div>
        <div>
          <p className="footer__title">Stay close</p>
          <ul>
            <li>
              <button type="button" onClick={() => openSheet('waitlist')}>
                Join the waitlist
              </button>
            </li>
            <li>
              <a href={INSTAGRAM.url} target="_blank" rel="noopener">
                Instagram
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="footer__base wrap">
        <div className="footer__base-l">
          <span>{CURRENCY}</span>
          <button type="button" onClick={() => openSheet('size')}>
            Size guide
          </button>
          <button type="button" onClick={() => window.dispatchEvent(new Event('solae:top'))}>
            Back to top
          </button>
        </div>
        <span>© {new Date().getFullYear()} Solae</span>
        <span className="footer__base-r">Modest swim sets for teen girls</span>
      </div>
    </footer>
  )
}
