import { TransitionLink } from '@/app/transition'
import { useUI } from '@/app/ui'
import { Wordmark } from '@/components/brand/icon'
import { Sun } from '@/components/brand/sun'
import { SETS } from '@/data/sets'

export function SiteFooter() {
  const { openSheet } = useUI()
  return (
    <footer className="footer">
      <div className="wrap footer__top">
        <div className="footer__brand">
          <TransitionLink to="/" className="footer__logo" aria-label="Solae, home">
            <Sun className="nav__sun" />
            <Wordmark className="nav__word" />
          </TransitionLink>
          <p>Modest, modern swim sets for teen girls across Saudi Arabia and the Gulf.</p>
        </div>
        <div>
          <h4>Shop</h4>
          <ul>
            <li><TransitionLink to="/sets" className="u-link">All sets</TransitionLink></li>
            {SETS.map((s) => (
              <li key={s.slug}>
                <TransitionLink to={`/sets/${s.slug}`} className="u-link">{s.name}</TransitionLink>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h4>Solae</h4>
          <ul>
            <li><TransitionLink to="/story" className="u-link">Our story</TransitionLink></li>
            <li><TransitionLink to="/#details" className="u-link">The details</TransitionLink></li>
            <li><button type="button" className="u-link" onClick={() => openSheet('size')}>Size guide</button></li>
          </ul>
        </div>
        <div>
          <h4>Follow</h4>
          <ul>
            {/* TODO: swap in the real Instagram handle */}
            <li><a href="https://www.instagram.com/" className="u-link" rel="noopener" target="_blank">Instagram</a></li>
            <li><TransitionLink to="/#waitlist" className="u-link">Waitlist</TransitionLink></li>
          </ul>
        </div>
      </div>
      <div className="wrap footer__bottom">
        <p>© {new Date().getFullYear()} Solae. Collection 01 · April 2027</p>
        <button type="button" className="u-link" onClick={() => window.dispatchEvent(new Event('solae:top'))}>
          Back to top
        </button>
      </div>
    </footer>
  )
}
