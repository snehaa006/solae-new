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

  useEffect(() => {
    let last = window.scrollY
    const onScroll = () => {
      const y = window.scrollY
      const el = head.current
      if (!el) return
      el.classList.toggle('is-scrolled', y > 24)
      if (y > last + 2 && y > 520) el.classList.add('is-hidden')
      if (y < last - 2 || y < 520) el.classList.remove('is-hidden')
      last = y
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => head.current?.classList.remove('is-hidden'), [pathname])

  const shopActive = pathname.startsWith('/sets')

  return (
    <div className="site-head" ref={head}>
      <div className="announce">
        <p>
          <Sun /> Collection 01 lands April 2027 <span aria-hidden="true">·</span>{' '}
          <TransitionLink to="/#waitlist" label="Join the waitlist">
            Join the waitlist
          </TransitionLink>
        </p>
      </div>
      <header className="nav">
        <TransitionLink to="/" label="Good morning" className="nav__logo" aria-label="Solae, home">
          <Sun className="nav__sun" />
          <Wordmark className="nav__word" />
        </TransitionLink>
        <nav className="nav__links" aria-label="Main">
          <TransitionLink to="/sets" label="Collection 01" className="u-link" aria-current={shopActive ? 'page' : undefined}>
            Shop
          </TransitionLink>
          <TransitionLink to="/story" label="Our story" className="u-link">
            Our story
          </TransitionLink>
          <button type="button" className="u-link" onClick={() => openSheet('size')}>
            Size guide
          </button>
          <button type="button" className="u-link" onClick={() => openSheet('bag')}>
            Bag (0)
          </button>
        </nav>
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
