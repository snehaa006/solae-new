import { useCallback, useEffect, useRef, useState, type CSSProperties, type FocusEvent, type KeyboardEvent, type PointerEvent } from 'react'
import { useLocation } from 'react-router'
import { useBag } from '@/app/bag'
import { TransitionLink } from '@/app/transition'
import { Roll } from '@/app/motion'
import { useUI } from '@/app/ui'
import { Logo } from '@/components/brand/logo'
import { MORE_SETS, SETS, type Photo } from '@/data/sets'
import { cn } from '@/lib/utils'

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

function Chevron() {
  return (
    <svg className="nav__chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden="true">
      <path d="m6 9 6 6 6-6" />
    </svg>
  )
}

type MegaItem = { id: string; name: string; to: string; text: string; pics: Photo[] }

/** What the Shop panel lists: the collection, each set, then the extra colourways */
const MEGA: MegaItem[] = [
  {
    id: 'all',
    name: 'Collection 01',
    to: '/sets',
    text: 'Four modest swim sets, each a one-piece with matching printed shorts. Arriving April 2027.',
    pics: [SETS[0].scene, SETS[1].scene],
  },
  ...SETS.map((s) => ({ id: s.slug, name: s.name, to: `/sets/${s.slug}`, text: s.lede, pics: [s.photo, s.scene] })),
  {
    id: 'new',
    name: 'The new colours',
    to: '/sets',
    text: `Four more colourways: ${MORE_SETS.map((s) => s.name).join(', ')}.`,
    pics: [MORE_SETS[0].photo, MORE_SETS[1].photo],
  },
]

// AOI's timings: hover opens after 200ms (at once if a menu closed under 300ms ago)
// and leaving closes after 150ms
const OPEN_DELAY = 200
const SKIP_DELAY = 300
const CLOSE_DELAY = 150

const parseRGBA = (c: string) => {
  const n = c.match(/[\d.]+/g)?.map(Number) ?? []
  return { r: n[0] ?? 255, g: n[1] ?? 255, b: n[2] ?? 255, a: n.length > 3 ? n[3] : 1 }
}

/** Whether a point under the header is light: photos marked `data-nav-over` and dark
 *  backgrounds are not. Null when the point can't say, e.g. the page wipe is over it. */
function lightAt(x: number, y: number): boolean | null {
  const hit = document.elementFromPoint(x, y)
  if (!hit) return null
  if (hit.closest('.pt')) return null
  if (hit.closest('[data-nav-over]')) return false
  for (let el: Element | null = hit; el && el !== document.documentElement; el = el.parentElement) {
    const { r, g, b, a } = parseRGBA(getComputedStyle(el).backgroundColor)
    if (a > 0.05) return (0.299 * r + 0.587 * g + 0.114 * b) / 255 > 0.5
  }
  return true // the page itself is light
}

/** The colour of the chapter under a point: the first full-width background behind it,
 *  so the header takes on the section it sits over (a picture inside it doesn't count). */
function groundAt(x: number, y: number): string | null {
  const hit = document.elementFromPoint(x, y)
  if (!hit || hit.closest('.pt')) return null
  for (let el: Element | null = hit; el && el !== document.documentElement; el = el.parentElement) {
    if (el.getBoundingClientRect().width < window.innerWidth * 0.9) continue
    const bg = getComputedStyle(el).backgroundColor
    if (parseRGBA(bg).a > 0.95) return bg
  }
  return null
}

/** Header after AOI: spaced capitals across the full width, logo in the middle.
 *  Like AOI it checks three points just under itself (left, middle, right) once scrolling has
 *  rested for 100ms: over a light page it fills with the colour of the chapter beneath (shell,
 *  seafoam light, cream) with berry type, over a photo or a dark band it clears to light type,
 *  fading .5s. Shop opens AOI's drop-down panel, in the same colour. */
export function SiteHeader() {
  const head = useRef<HTMLElement>(null)
  const count = useRef<HTMLSpanElement>(null)
  const shop = useRef<HTMLDivElement>(null)
  const mega = useRef<HTMLDivElement>(null)
  const { openSheet, menuOpen, setMenuOpen, anyOverlay } = useUI()
  const { count: n } = useBag()
  const { pathname } = useLocation()
  const [light, setLight] = useState(false)
  const [ground, setGround] = useState<string | null>(null)
  const [open, setOpen] = useState(false)
  const [primed, setPrimed] = useState(false)
  const [active, setActive] = useState(MEGA[0].id)
  const timer = useRef(0)
  const closedAt = useRef(0)

  // colour from what is under the header
  useEffect(() => {
    if (anyOverlay) return
    let t = 0
    const check = () => {
      const el = head.current
      if (!el || el.classList.contains('is-open')) return
      const g = el.getBoundingClientRect()
      const y = Math.max(g.bottom, 0) + 1
      let lit = 0
      let seen = 0
      for (const x of [g.left + 1, g.left + g.width / 2, g.right - 1]) {
        const v = lightAt(x, y)
        if (v === null) continue
        seen++
        if (v) lit++
      }
      if (seen < 3 && document.querySelector('.pt.is-active')) return later() // look again once the wipe is gone
      if (seen) setLight(lit / seen >= 0.5)
      setGround(groundAt(g.left + g.width / 2, y))
    }
    const later = () => {
      clearTimeout(t)
      t = window.setTimeout(check, 100)
    }
    check()
    const id = requestAnimationFrame(check) // the page may render its opening picture a frame later
    const io = new IntersectionObserver(later, { threshold: [0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1] })
    if (head.current) io.observe(head.current)
    window.addEventListener('scroll', later, { passive: true })
    window.addEventListener('resize', later)
    return () => {
      cancelAnimationFrame(id)
      clearTimeout(t)
      io.disconnect()
      window.removeEventListener('scroll', later)
      window.removeEventListener('resize', later)
    }
  }, [pathname, anyOverlay])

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

  // ---- the Shop panel ----
  const show = useCallback(() => {
    clearTimeout(timer.current)
    setPrimed(true)
    setOpen(true)
  }, [])
  const hide = useCallback(() => {
    clearTimeout(timer.current)
    setOpen((was) => {
      if (was) closedAt.current = performance.now()
      return false
    })
  }, [])
  const showSoon = (e: PointerEvent) => {
    if (e.pointerType !== 'mouse') return
    clearTimeout(timer.current)
    setPrimed(true) // the panel's pictures start loading during the wait
    if (open) return
    if (performance.now() - closedAt.current < SKIP_DELAY) show()
    else timer.current = window.setTimeout(show, OPEN_DELAY)
  }
  const hideSoon = (e: PointerEvent) => {
    if (e.pointerType !== 'mouse') return
    clearTimeout(timer.current)
    timer.current = window.setTimeout(hide, CLOSE_DELAY)
  }
  const stay = (e: PointerEvent) => {
    if (e.pointerType === 'mouse' && open) clearTimeout(timer.current)
  }

  useEffect(() => () => clearTimeout(timer.current), [])
  useEffect(() => hide(), [pathname, menuOpen, anyOverlay, hide])
  useEffect(() => {
    if (!open) setActive(MEGA[0].id) // like AOI, the first item shows again once it closes
  }, [open])
  useEffect(() => {
    if (!open) return
    const el = head.current
    if (el) el.style.setProperty('--nav-b', `${Math.max(el.getBoundingClientRect().bottom, 0)}px`)
    const onKey = (e: globalThis.KeyboardEvent) => {
      if (e.key !== 'Escape') return
      hide()
      shop.current?.querySelector<HTMLElement>('.nav__a')?.focus()
    }
    const onDown = (e: globalThis.PointerEvent) => {
      const t = e.target as Node
      if (!shop.current?.contains(t) && !mega.current?.contains(t)) hide()
    }
    window.addEventListener('keydown', onKey)
    window.addEventListener('pointerdown', onDown)
    return () => {
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('pointerdown', onDown)
    }
  }, [open, hide])

  const onShopKey = (e: KeyboardEvent) => {
    if (e.key !== 'ArrowDown') return
    e.preventDefault()
    show()
    requestAnimationFrame(() => mega.current?.querySelector<HTMLElement>('.mega__link')?.focus())
  }
  const onMegaBlur = (e: FocusEvent) => {
    const to = e.relatedTarget as Node | null
    if (to && (mega.current?.contains(to) || shop.current?.contains(to))) return
    hide()
  }

  const here = (p: string) => (pathname === p ? 'page' : undefined)

  return (
    <header
      className={cn('nav', light && 'is-light', open && 'is-open')}
      ref={head}
      style={light && ground ? ({ '--nav-bg': ground } as CSSProperties) : undefined}
    >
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
        <div className="nav__item" ref={shop} onPointerEnter={showSoon} onPointerLeave={hideSoon}>
          <TransitionLink
            to="/sets"
            className="nav__a nav__a--menu"
            aria-current={here('/sets')}
            aria-expanded={open}
            aria-controls="nav-mega"
            onKeyDown={onShopKey}
          >
            <Roll>Shop</Roll>
            <Chevron />
          </TransitionLink>
        </div>
        <TransitionLink to="/story" className="nav__a" aria-current={here('/story')}>
          <Roll>Our story</Roll>
        </TransitionLink>
      </nav>
      <Logo className="nav__logo" />
      <div className="nav__side nav__side--end">
        <button type="button" className="nav__a" onClick={() => openSheet('waitlist')}>
          <Roll>Waitlist</Roll>
        </button>
        <button type="button" className="nav__a nav__bag" onClick={() => openSheet('bag')} aria-label={`Bag, ${n} items`}>
          <Roll>Bag</Roll>
          <span className="nav__count" ref={count}>
            [ {n} ]
          </span>
        </button>
      </div>

      {/* AOI's drop-down: a dim layer over the page, a panel that grows down from
          behind the header, and a hairline under the header once it has opened */}
      <div className="nav__shade" aria-hidden="true" />
      <div className="mega" id="nav-mega" ref={mega} onPointerEnter={stay} onPointerLeave={hideSoon} onBlur={onMegaBlur}>
        <div className="mega__in">
          <ul className="mega__list">
            {MEGA.map((m) => (
              <li key={m.id}>
                <TransitionLink
                  to={m.to}
                  className="mega__link"
                  onMouseEnter={() => setActive(m.id)}
                  onFocus={() => setActive(m.id)}
                  onClick={() => {
                    setActive(m.id)
                    hide()
                  }}
                >
                  <Roll>{m.name}</Roll>
                </TransitionLink>
              </li>
            ))}
          </ul>
          <ul className="mega__views" aria-hidden="true">
            {MEGA.map((m) => (
              <li key={m.id} className={cn('mega__view', active === m.id && 'is-on')}>
                <div className="mega__copy">
                  <h2>{m.name}</h2>
                  <p>{m.text}</p>
                </div>
                <div className="mega__pics">
                  {primed && m.pics.map((p) => <img key={p.src} src={p.src} alt="" decoding="async" />)}
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="mega__hair" aria-hidden="true" />
    </header>
  )
}
