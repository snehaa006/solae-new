import { useEffect, useRef } from 'react'
import { useLocation } from 'react-router'
import { useBag } from '@/app/bag'
import { TransitionLink } from '@/app/transition'
import { useUI } from '@/app/ui'
import { Logo } from '@/components/brand/logo'

/** Thin berry line of news above the header; the home page opens full screen without it */
export function Announcement() {
  const { openSheet } = useUI()
  const { pathname } = useLocation()
  if (pathname === '/') return null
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

/** Header after AOI: spaced capitals across the full width, logo in the middle.
 *  Over a page's opening picture (marked `data-nav-over`) it stays clear, in light type. */
export function SiteHeader() {
  const head = useRef<HTMLElement>(null)
  const count = useRef<HTMLSpanElement>(null)
  const { openSheet, menuOpen, setMenuOpen } = useUI()
  const { count: n } = useBag()
  const { pathname } = useLocation()

  useEffect(() => {
    let over: HTMLElement | null = null
    const onScroll = () => {
      const el = head.current
      if (!el) return
      if (!over || !over.isConnected) over = document.querySelector<HTMLElement>('[data-nav-over]')
      const y = window.scrollY
      const foot = document.getElementById('footer')
      const onFoot = !!foot && foot.getBoundingClientRect().top < el.offsetHeight / 2
      const isOver = onFoot || (!!over && y < over.offsetTop + over.offsetHeight - el.offsetHeight)
      el.classList.toggle('is-over', isOver)
      el.classList.toggle('is-stuck', !isOver && y > 4)
    }
    onScroll()
    const id = requestAnimationFrame(onScroll) // the page may render its opening picture a frame later
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      cancelAnimationFrame(id)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [pathname])

  // a little bump when something lands in the bag
  const first = useRef(true)
  useEffect(() => {
    if (first.current) return void (first.current = false)
    const el = count.current
    if (!el) return
    el.classList.remove('is-bump')
    void el.offsetWidth
    el.classList.add('is-bump')
  }, [n])

  const here = (p: string) => (pathname === p ? 'page' : undefined)

  return (
    <header className="nav" ref={head}>
      <nav className="nav__side" aria-label="Main">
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
        <TransitionLink to="/sets" className="nav__a" aria-current={here('/sets')}>
          Shop
        </TransitionLink>
        <TransitionLink to="/sets#colourways" className="nav__a">
          Colourways
        </TransitionLink>
        <TransitionLink to="/story" className="nav__a" aria-current={here('/story')}>
          Our story
        </TransitionLink>
      </nav>
      <Logo className="nav__logo" />
      <div className="nav__side nav__side--end">
        <button type="button" className="nav__a" onClick={() => openSheet('size')}>
          Size guide
        </button>
        <button type="button" className="nav__a" onClick={() => openSheet('waitlist')}>
          Waitlist
        </button>
        <button type="button" className="nav__a nav__bag" onClick={() => openSheet('bag')} aria-label={`Bag, ${n} items`}>
          Bag
          <span className="nav__count" ref={count}>
            [ {n} ]
          </span>
        </button>
      </div>
    </header>
  )
}
