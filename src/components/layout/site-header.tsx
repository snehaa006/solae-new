import { useEffect, useRef } from 'react'
import { useLocation } from 'react-router'
import { TransitionLink } from '@/app/transition'
import { useUI } from '@/app/ui'
import { Wordmark } from '@/components/brand/icon'
import { Sun } from '@/components/brand/sun'

export function SiteHeader() {
  const head = useRef<HTMLDivElement>(null)
  const { openSheet, menuOpen, setMenuOpen } = useUI()
  const { pathname } = useLocation()

  // tucks away while reading down, returns as soon as you scroll up
  useEffect(() => {
    let last = window.scrollY
    const onScroll = () => {
      const y = window.scrollY
      const el = head.current
      if (!el) return
      if (y > last + 4 && y > 640) el.classList.add('is-hidden')
      if (y < last - 4 || y < 640) el.classList.remove('is-hidden')
      last = y
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => head.current?.classList.remove('is-hidden'), [pathname])

  return (
    <div className="site-head" ref={head}>
      <div className="announce">
        <p>
          Collection 01 arrives April 2027 <span aria-hidden="true">·</span>{' '}
          <TransitionLink to="/#waitlist">Join the waitlist</TransitionLink>
        </p>
      </div>
      <header className="nav">
        <nav className="nav__links" aria-label="Main">
          <TransitionLink to="/sets" className="u-link" aria-current={pathname.startsWith('/sets') ? 'page' : undefined}>
            Shop
          </TransitionLink>
          <TransitionLink to="/story" className="u-link">
            Our story
          </TransitionLink>
          <TransitionLink to="/#details" className="u-link">
            The details
          </TransitionLink>
        </nav>
        <TransitionLink to="/" className="nav__logo" aria-label="Solae, home">
          <Sun className="nav__sun" />
          <Wordmark className="nav__word" />
        </TransitionLink>
        <div className="nav__links nav__links--end">
          <button type="button" className="u-link" onClick={() => openSheet('size')}>
            Size guide
          </button>
          <button type="button" className="u-link" onClick={() => openSheet('bag')}>
            Bag (0)
          </button>
        </div>
        <button
          className="nav__burger"
          type="button"
          aria-expanded={menuOpen}
          aria-controls="menu"
          onClick={() => setMenuOpen(true)}
        >
          <span className="sr-only">Open menu</span>
          <i />
          <i />
        </button>
      </header>
    </div>
  )
}
