/**
 * Route transitions: a porcelain veil fades over the page with the Solae sun
 * turning at its centre, the route changes underneath, then the veil lifts.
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
import { gsap, ScrollTrigger, nextFrame, reduceMotion } from '@/lib/gsap'
import { cn } from '@/lib/utils'
import { Sun } from '@/components/brand/sun'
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
  const sun = useRef<SVGSVGElement>(null)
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
      root.current.classList.add('is-active')

      gsap.fromTo(sun.current, { opacity: 0, scale: 0.6, rotate: -60 }, { opacity: 1, scale: 1, rotate: 0, duration: 0.6 })
      await gsap.fromTo(el, { opacity: 0 }, { opacity: 1, duration: 0.36, ease: 'power2.out' }).then()

      lenis()?.scrollTo(0, { immediate: true, force: true })
      window.scrollTo(0, 0)
      setEnterDelay(0.12)
      navigate(path, { state: { section } })

      await nextFrame()
      await nextFrame()
      await new Promise((r) => setTimeout(r, 60))
      ScrollTrigger.refresh()
      if (section) scrollTo(section, { immediate: true })

      gsap.to(sun.current, { opacity: 0, scale: 0.8, rotate: 60, duration: 0.45, ease: 'power2.in' })
      gsap.to(el, {
        opacity: 0,
        delay: 0.1,
        duration: 0.5,
        ease: 'power2.inOut',
        onComplete: () => {
          root.current?.classList.remove('is-active')
          gsap.set([el, sun.current], { clearProps: 'all' })
          busy.current = false
          window.setTimeout(() => setEnterDelay(0), 400)
        },
      })
    },
    [navigate, scrollTo, lenis, setEnterDelay, setMenuOpen, closeSheet],
  )

  const value = useMemo(() => ({ go }), [go])

  return (
    <Ctx.Provider value={value}>
      {children}
      <div className="pt" ref={root} aria-hidden="true">
        <div className="pt__panel" ref={panel} />
        <Sun className="pt__sun" ref={sun} />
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
