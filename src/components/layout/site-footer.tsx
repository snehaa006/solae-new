import { TransitionLink } from '@/app/transition'
import { useUI } from '@/app/ui'
import { InstagramIcon, INSTAGRAM, Logo } from '@/components/brand/logo'
import { Swoosh } from '@/components/brand/swoosh'
import { WaitlistForm } from '@/components/sections/waitlist'
import { SETS } from '@/data/sets'

export function SiteFooter() {
  const { openSheet } = useUI()
  return (
    <footer className="footer-wrap" id="footer">
      <div className="footer">
        <div className="footer__cols">
          <ul>
            <li><TransitionLink to="/sets">shop</TransitionLink></li>
            <li><TransitionLink to="/story">our story</TransitionLink></li>
            <li><button type="button" onClick={() => openSheet('size')}>size guide</button></li>
            <li><button type="button" onClick={() => openSheet('bag')}>bag</button></li>
          </ul>
          <ul>
            {SETS.map((s) => (
              <li key={s.slug}>
                <TransitionLink to={`/sets/${s.slug}`}>{s.name.toLowerCase()}</TransitionLink>
              </li>
            ))}
          </ul>
          <div className="footer__signup">
            <p className="footer__title">first to know</p>
            <p className="footer__text">Join the waitlist for launch news and first pick of Collection 01.</p>
            <WaitlistForm id="ft-email" idle="No spam, just the sun." />
          </div>
        </div>
        <div className="footer__base">
          <div className="footer__meta">
            <Logo className="footer__logo" />
            <a href={INSTAGRAM.url} className="footer__ig" target="_blank" rel="noopener" aria-label="Solae on Instagram">
              <InstagramIcon />
            </a>
            <p className="footer__legal">
              <span>© {new Date().getFullYear()} solae</span>
              <span>modest swim sets for teen girls</span>
              <button type="button" onClick={() => window.dispatchEvent(new Event('solae:top'))}>
                back to top
              </button>
            </p>
          </div>
          <Swoosh long className="footer__mark" />
        </div>
      </div>
    </footer>
  )
}
