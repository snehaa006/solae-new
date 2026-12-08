/**
 * Route transitions: a cream panel rises over the page with a small sun,
 * the route changes underneath, then the panel lifts away.
 */
import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useRef,
  type MouseEvent,
  type ReactNode,
} from 'react'
import { Link, useLocation, useNavigate, type LinkProps } from 'react-router'
import { Sun } from '@/components/brand/sun'
import { gsap, ScrollTrigger, nextFrame, reduceMotion } from '@/lib/gsap'
import { cn } from '@/lib/utils'
import { useIntro } from './intro'
import { useSmoothScroll } from './smooth-scroll'
import { useUI } from './ui'

type TransitionCtx = { go: (to: string) => void }

const Ctx = createContext<TransitionCtx | null>(null)

const split = (to: string) => {
  const [path, section] = to.split('#')
  return { path: path || '/', section: section || undefined }
}

export function TransitionProvider({ children }: { children: ReactNode }) {
  const navigate = useNavigate()
  const location = useLocation()
  const { scrollTo, lenis } = useSmoothScroll()
  const { setEnterDelay } = useIntro()
  const { setMenuOpen, closeSheet } = useUI()
  const root = useRef<HTMLDivElement>(null)
  const panel = useRef<HTMLDivElement>(null)
  const busy = useRef(false)
  const pathRef = useRef(location.pathname)
  pathRef.current = location.pathname

  const go = useCallback(
    async (to: string) => {
      const { path, section } = split(to)
      setMenuOpen(false)
      closeSheet()

      if (path === pathRef.current) {
        scrollTo(section ?? 0)
        return
      }
      if (busy.current) return
      if (reduceMotion || !panel.current || !root.current) {
        navigate(path, { state: { section } })
        return
      }

      busy.current = true
      const el = panel.current
      const sun = el.querySelector('.pt__sun')
      root.current.classList.add('is-active')

      await gsap
        .timeline()
        .fromTo(el, { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.75, ease: 'expo.inOut' })
        .fromTo(sun, { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.6 }, 0.35)
        .then()

      lenis()?.scrollTo(0, { immediate: true, force: true })
      window.scrollTo(0, 0)
      setEnterDelay(0.35)
      navigate(path, { state: { section } })

      await nextFrame()
      await nextFrame()
      await new Promise((r) => setTimeout(r, 90))
      ScrollTrigger.refresh()
      if (section) scrollTo(section, { immediate: true })

      gsap
        .timeline({
          onComplete: () => {
            root.current?.classList.remove('is-active')
            gsap.set(el, { clearProps: 'all' })
            busy.current = false
            window.setTimeout(() => setEnterDelay(0), 600)
          },
        })
        .to(sun, { opacity: 0, y: -14, duration: 0.45, ease: 'power2.in' }, 0)
        .to(el, { clipPath: 'inset(0% 0% 100% 0%)', duration: 0.85, ease: 'expo.inOut' }, 0.1)
    },
    [navigate, scrollTo, lenis, setEnterDelay, setMenuOpen, closeSheet],
  )

  const value = useMemo(() => ({ go }), [go])

  return (
    <Ctx.Provider value={value}>
      {children}
      <div className="pt" ref={root} aria-hidden="true">
        <div className="pt__panel" ref={panel}>
          <Sun className="pt__sun" />
        </div>
      </div>
    </Ctx.Provider>
  )
}

export function useGo() {
  const c = useContext(Ctx)
  if (!c) throw new Error('useGo outside TransitionProvider')
  return c.go
}

type TLinkProps = Omit<LinkProps, 'to'> & { to: string }

/** <Link> that plays the route transition (and handles /#section links) */
export function TransitionLink({ to, onClick, className, children, ...rest }: TLinkProps) {
  const go = useGo()
  const { path } = split(to)
  const location = useLocation()
  const handle = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e)
    if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return
    e.preventDefault()
    go(to)
  }
  const current = location.pathname === path && !to.includes('#')
  return (
    <Link
      to={to.includes('#') ? path : to}
      onClick={handle}
      className={cn(className)}
      aria-current={current ? 'page' : undefined}
      {...rest}
    >
      {children}
    </Link>
  )
}
