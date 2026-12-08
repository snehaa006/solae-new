import { useEffect, useRef } from 'react'
import { useLocation } from 'react-router'
import { Menu } from 'lucide-react'
import { TransitionLink } from '@/app/transition'
import { useUI } from '@/app/ui'
import { Logo } from '@/components/brand/logo'
import { Sun } from '@/components/brand/sun'

const TICKER = ['collection 01 arrives april 2027', 'join the waitlist', 'modest swim sets for teen girls', 'four colourways']

/** Coral ticker along the top (after the Kava reference); opens the waitlist */
export function Announcement() {
  const { openSheet } = useUI()
  const run = (
    <span className="ticker__run">
      {[...TICKER, ...TICKER].map((t, i) => (
        <span key={i}>
          {t}
          <Sun />
        </span>
      ))}
    </span>
  )
  return (
    <button type="button" className="ticker" onClick={() => openSheet('waitlist')} aria-label="Collection 01 arrives April 2027. Join the waitlist">
      <span className="ticker__track" aria-hidden="true">
        {run}
        {run}
      </span>
    </button>
  )
}

export function SiteHeader() {
  const head = useRef<HTMLElement>(null)
  const { openSheet, menuOpen, setMenuOpen } = useUI()
  const { pathname } = useLocation()

  // tucks away while reading down, returns as soon as you scroll up
  useEffect(() => {
    let last = window.scrollY
    const onScroll = () => {
      const y = window.scrollY
      const el = head.current
      if (!el) return
      el.classList.toggle('is-stuck', y > 40)
      if (y > last + 4 && y > 520) el.classList.add('is-hidden')
      if (y < last - 4 || y < 520) el.classList.remove('is-hidden')
      last = y
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => head.current?.classList.remove('is-hidden'), [pathname])

  return (
    <header className="nav" ref={head}>
      <button
        className="nav__icon nav__burger"
        type="button"
        aria-expanded={menuOpen}
        aria-controls="menu"
        onClick={() => setMenuOpen(true)}
      >
        <Menu strokeWidth={1.6} />
        <span className="sr-only">Open menu</span>
      </button>
      <nav className="nav__links" aria-label="Main">
        <TransitionLink to="/sets" aria-current={pathname.startsWith('/sets') ? 'page' : undefined}>
          shop
        </TransitionLink>
        <TransitionLink to="/story">our story</TransitionLink>
        <button type="button" onClick={() => openSheet('size')}>
          size guide
        </button>
      </nav>
      <Logo className="nav__logo" />
      <div className="nav__end">
        <button type="button" className="nav__text" onClick={() => openSheet('waitlist')}>
          waitlist
        </button>
        <button type="button" className="nav__text nav__bag" onClick={() => openSheet('bag')} aria-label="Bag, 0 items">
          bag (0)
        </button>
      </div>
    </header>
  )
}
