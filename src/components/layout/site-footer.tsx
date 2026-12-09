import { useRef } from 'react'
import { TransitionLink } from '@/app/transition'
import { useUI } from '@/app/ui'
import { INSTAGRAM } from '@/components/brand/logo'
import { WordmarkLetters } from '@/components/brand/icon'
import { SETS } from '@/data/sets'
import { gsap, reduceMotion, useGSAP } from '@/lib/gsap'

/** Berry footer: link columns, then the wordmark rising letter by letter across its foot */
export function SiteFooter() {
  const { openSheet } = useUI()
  const ref = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      if (reduceMotion) return
      gsap.from('.footer__word .wl', {
        yPercent: 70,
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
      <div className="footer__cols">
        <div className="footer__intro">
          <p className="footer__title">solae</p>
          <p>modest swim sets, made for sun-filled days.</p>
        </div>
        <div>
          <p className="footer__title">shop</p>
          <ul>
            <li><TransitionLink to="/sets">all sets</TransitionLink></li>
            {SETS.map((s) => (
              <li key={s.slug}>
                <TransitionLink to={`/sets/${s.slug}`}>{s.name.toLowerCase()}</TransitionLink>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="footer__title">help</p>
          <ul>
            <li><button type="button" onClick={() => openSheet('size')}>size guide</button></li>
            <li><button type="button" onClick={() => openSheet('bag')}>your bag</button></li>
            <li><button type="button" onClick={() => openSheet('waitlist')}>join the waitlist</button></li>
          </ul>
        </div>
        <div>
          <p className="footer__title">about</p>
          <ul>
            <li><TransitionLink to="/story">our story</TransitionLink></li>
            <li>
              <a href={INSTAGRAM.url} target="_blank" rel="noopener">
                instagram
              </a>
            </li>
          </ul>
        </div>
      </div>
      <WordmarkLetters className="footer__word" title="Solae" />
      <div className="footer__base">
        <span>© {new Date().getFullYear()} solae · modest swim sets for teen girls</span>
        <button type="button" onClick={() => window.dispatchEvent(new Event('solae:top'))}>
          back to top ↑
        </button>
      </div>
    </footer>
  )
}
