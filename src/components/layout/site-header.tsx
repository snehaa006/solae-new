import { useEffect, useRef } from 'react'
import { useLocation } from 'react-router'
import { useBag } from '@/app/bag'
import { TransitionLink } from '@/app/transition'
import { useUI } from '@/app/ui'
import { Logo } from '@/components/brand/logo'
import { Sun } from '@/components/brand/sun'
import { Roll } from '@/components/ui/button'

/** Thin berry bar: scrolls away with the page */
export function Announcement() {
  const { openSheet } = useUI()
  return (
    <div className="announce">
      <Sun />
      <p>
        collection 01 arrives april 2027 ·{' '}
        <button type="button" onClick={() => openSheet('waitlist')}>
          join the waitlist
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

/** Floating glass pill (after the Sage reference): links, logo, bag */
export function SiteHeader() {
  const head = useRef<HTMLElement>(null)
  const count = useRef<HTMLSpanElement>(null)
  const { openSheet, menuOpen, setMenuOpen } = useUI()
  const { count: n } = useBag()
  const { pathname } = useLocation()

  // tucks away while reading down, returns as soon as you scroll up
  useEffect(() => {
    let last = window.scrollY
    const onScroll = () => {
      const y = window.scrollY
      const el = head.current
      if (!el) return
      el.classList.toggle('is-stuck', y > 80)
      if (y > last + 4 && y > 640) el.classList.add('is-hidden')
      if (y < last - 4 || y < 640) el.classList.remove('is-hidden')
      last = y
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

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
            <Roll>shop</Roll>
          </TransitionLink>
          <TransitionLink to="/sets#colourways">
            <Roll>colourways</Roll>
          </TransitionLink>
          <TransitionLink to="/story">
            <Roll>our story</Roll>
          </TransitionLink>
        </nav>
      </div>
      <Logo className="nav__logo" />
      <div className="nav__end">
        <div className="nav__links">
          <button type="button" className="nav__size" onClick={() => openSheet('size')}>
            <Roll>size guide</Roll>
          </button>
          <button type="button" className="nav__bag" onClick={() => openSheet('bag')} aria-label={`Bag, ${n} items`}>
            <Roll>bag</Roll>
            <span className="nav__count" ref={count}>
              {n}
            </span>
          </button>
        </div>
      </div>
    </header>
  )
}
