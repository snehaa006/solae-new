import { TransitionLink } from '@/app/transition'
import { useUI } from '@/app/ui'
import { Wordmark } from '@/components/brand/icon'
import { InstagramIcon, INSTAGRAM } from '@/components/brand/logo'
import { WaitlistForm } from '@/components/sections/waitlist'
import { SETS } from '@/data/sets'

/** Berry footer with the wordmark set huge across the bottom (after the Sage reference) */
export function SiteFooter() {
  const { openSheet } = useUI()
  return (
    <footer className="footer" id="footer">
      <div className="checks checks--soft" aria-hidden="true" />
      <div className="wrap footer__top">
        <div className="footer__signup">
          <p className="footer__title">
            first to <em>know</em>
          </p>
          <p className="footer__text">Join the waitlist for launch news and first pick of Collection 01.</p>
          <WaitlistForm id="ft-email" idle="No spam, just the sun." dark />
        </div>
        <div className="footer__cols">
          <div>
            <p className="eyebrow">shop</p>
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
            <p className="eyebrow">solae</p>
            <ul>
              <li><TransitionLink to="/story">our story</TransitionLink></li>
              <li><button type="button" onClick={() => openSheet('size')}>size guide</button></li>
              <li><button type="button" onClick={() => openSheet('bag')}>bag</button></li>
              <li>
                <a href={INSTAGRAM.url} target="_blank" rel="noopener" className="inline-flex items-center gap-2">
                  <InstagramIcon className="size-4" /> instagram
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
      <div className="wrap footer__legal">
        <span>© {new Date().getFullYear()} solae · modest swim sets for teen girls</span>
        <button type="button" onClick={() => window.dispatchEvent(new Event('solae:top'))}>
          back to top
        </button>
      </div>
      <div className="footer__giant" aria-hidden="true">
        <Wordmark />
      </div>
    </footer>
  )
}
