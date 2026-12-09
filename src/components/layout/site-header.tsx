import { useEffect, useRef } from 'react'
import { useLocation } from 'react-router'
import { useBag } from '@/app/bag'
import { TransitionLink } from '@/app/transition'
import { useUI } from '@/app/ui'
import { Logo } from '@/components/brand/logo'

/** Thin berry line of news: scrolls away with the page */
export function Announcement() {
  const { openSheet } = useUI()
  return (
    <div className="announce">
      <p>
        Collection 01 arrives April 2027 ·{' '}
        <button type="button" onClick={() => openSheet('waitlist')}>
          Join the waitlist
        </button>
      </p>
    </div>
  )
}

function BurgerIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.4} aria-hidden="true">
      <path d="M3 9h18M3 15h12" />
    </svg>
  )
}

/** pages that open on a full-width picture: the header sits over it in light type */
const OVER = new Set(['/', '/sets', '/story'])

/** Flat bar (after John Hardy / Almada): links left, logo centred, size guide and bag right */
export function SiteHeader() {
  const head = useRef<HTMLElement>(null)
  const count = useRef<HTMLSpanElement>(null)
  const { openSheet, menuOpen, setMenuOpen } = useUI()
  const { count: n } = useBag()
  const { pathname } = useLocation()

  // tucks away while reading down, returns as soon as you scroll up;
  // over a page's opening picture it turns light, like Almada's
  useEffect(() => {
    let last = window.scrollY
    const onScroll = () => {
      const y = window.scrollY
      const el = head.current
      if (!el) return
      el.classList.toggle('is-stuck', y > 80)
      el.classList.toggle('is-over', OVER.has(pathname) && y <= 80)
      if (y > last + 4 && y > 640) el.classList.add('is-hidden')
      if (y < last - 4 || y < 640) el.classList.remove('is-hidden')
      last = y
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [pathname])

  useEffect(() => head.current?.classList.remove('is-hidden'), [pathname])

  // a little bump when something lands in the bag
  const first = useRef(true)
  useEffect(() => {
    if (first.current) return void (first.current = false)
    const el = count.current
    if (!el) return
    el.classList.remove('is-bump')
    void el.offsetWidth
    el.classList.add('is-bump')
    head.current?.classList.remove('is-hidden')
  }, [n])

  return (
    <header className="nav" ref={head}>
      <div className="flex items-center">
        <button
          className="nav__burger"
          type="button"
          aria-expanded={menuOpen}
          aria-controls="menu"
          onClick={() => setMenuOpen(true)}
        >
          <BurgerIcon />
          <span className="sr-only">Open menu</span>
        </button>
        <nav className="nav__links" aria-label="Main">
          <TransitionLink to="/sets" aria-current={pathname === '/sets' ? 'page' : undefined}>
            Shop
          </TransitionLink>
          <TransitionLink to="/sets#colourways">
            Colourways
          </TransitionLink>
          <TransitionLink to="/story">
            Our story
          </TransitionLink>
        </nav>
      </div>
      <Logo className="nav__logo" />
      <div className="nav__end">
        <div className="nav__links">
          <button type="button" className="nav__size" onClick={() => openSheet('size')}>
            Size guide
          </button>
          <button type="button" className="nav__bag" onClick={() => openSheet('bag')} aria-label={`Bag, ${n} items`}>
            <span>Bag</span>
            <span className="nav__count" ref={count}>
              {n}
            </span>
          </button>
        </div>
      </div>
    </header>
  )
}
