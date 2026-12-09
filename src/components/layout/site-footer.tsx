import { useRef } from 'react'
import { TransitionLink } from '@/app/transition'
import { useUI } from '@/app/ui'
import { INSTAGRAM } from '@/components/brand/logo'
import { WordmarkLetters } from '@/components/brand/icon'
import { WaitlistForm } from '@/components/sections/waitlist'
import { SETS } from '@/data/sets'
import { gsap, reduceMotion, useGSAP } from '@/lib/gsap'

/** Light footer (after Almada): mailing list, small link columns, the wordmark across its foot */
export function SiteFooter() {
  const { openSheet } = useUI()
  const ref = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      if (reduceMotion) return
      gsap.from('.footer__word .wl', {
        yPercent: 60,
        opacity: 0,
        duration: 1.4,
        stagger: 0.07,
        scrollTrigger: { trigger: '.footer__word', start: 'top 98%', once: true },
      })
    },
    { scope: ref },
  )

  return (
    <footer className="footer" id="footer" ref={ref} data-float-hide>
      <div className="footer__cols wrap">
        <div className="footer__news">
          <p className="footer__lead">
            <em>Join our mailing list</em>
          </p>
          <p className="footer__text">Launch news and first pick of Collection 01, arriving April 2027.</p>
          <WaitlistForm id="footer-email" className="footer__form" idle="No spam, just the sun." />
        </div>
        <div>
          <p className="footer__title">Shop</p>
          <ul>
            <li>
              <TransitionLink to="/sets">All sets</TransitionLink>
            </li>
            {SETS.map((s) => (
              <li key={s.slug}>
                <TransitionLink to={`/sets/${s.slug}`}>{s.name}</TransitionLink>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="footer__title">Help</p>
          <ul>
            <li>
              <button type="button" onClick={() => openSheet('size')}>
                Size guide
              </button>
            </li>
            <li>
              <button type="button" onClick={() => openSheet('bag')}>
                Your bag
              </button>
            </li>
            <li>
              <button type="button" onClick={() => openSheet('waitlist')}>
                Join the waitlist
              </button>
            </li>
          </ul>
        </div>
        <div>
          <p className="footer__title">About</p>
          <ul>
            <li>
              <TransitionLink to="/story">Our story</TransitionLink>
            </li>
            <li>
              <a href={INSTAGRAM.url} target="_blank" rel="noopener">
                Instagram
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="wrap">
        <WordmarkLetters className="footer__word" title="Solae" />
      </div>
      <div className="footer__base wrap">
        <span>© {new Date().getFullYear()} Solae · Modest swim sets for teen girls</span>
        <button type="button" onClick={() => window.dispatchEvent(new Event('solae:top'))}>
          Back to top
        </button>
      </div>
    </footer>
  )
}
