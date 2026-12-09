import { useRef } from 'react'
import { TransitionLink } from '@/app/transition'
import { useUI } from '@/app/ui'
import { INSTAGRAM } from '@/components/brand/logo'
import { CURRENCY, SETS } from '@/data/sets'
import { gsap, reduceMotion, useGSAP } from '@/lib/gsap'

/**
 * Footer after AOI: berry ground, three columns of small spaced capitals,
 * the brand line across the full width, and a quiet base row.
 */
export function SiteFooter() {
  const { openSheet } = useUI()
  const ref = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      if (reduceMotion) return
      gsap.from('.footer__word > *', {
        yPercent: 70,
        opacity: 0,
        duration: 1.5,
        stagger: 0.08,
        scrollTrigger: { trigger: '.footer__word', start: 'top 96%', once: true },
      })
    },
    { scope: ref },
  )

  return (
    <footer className="footer" id="footer" ref={ref}>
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

      <p className="footer__word wrap" aria-label="Named for the sun">
        <span>Named</span> <em>for</em> <span>the sun</span>
      </p>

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
