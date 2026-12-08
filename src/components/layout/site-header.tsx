import { useEffect, useRef } from 'react'
import { useLocation } from 'react-router'
import { Menu, ShoppingBag } from 'lucide-react'
import { TransitionLink } from '@/app/transition'
import { useUI } from '@/app/ui'
import { InstagramIcon, INSTAGRAM, Logo } from '@/components/brand/logo'

/** Rounded announcement pill: scrolls away with the page */
export function Announcement() {
  const { openSheet } = useUI()
  return (
    <div className="announce">
      <p>
        collection 01 arrives april 2027 <span aria-hidden="true">·</span>{' '}
        <button type="button" onClick={() => openSheet('waitlist')}>
          join the waitlist
        </button>
      </p>
    </div>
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
      el.classList.toggle('is-stuck', y > 60)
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
        <a href={INSTAGRAM.url} className="nav__icon nav__ig" target="_blank" rel="noopener" aria-label="Solae on Instagram">
          <InstagramIcon />
        </a>
        <button type="button" className="nav__icon" onClick={() => openSheet('bag')} aria-label="Bag, 0 items">
          <ShoppingBag strokeWidth={1.6} />
          <span className="nav__count">0</span>
        </button>
      </div>
    </header>
  )
}
