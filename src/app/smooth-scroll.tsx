import Lenis from 'lenis'
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, type ReactNode } from 'react'
import { gsap, ScrollTrigger, reduceMotion } from '@/lib/gsap'
import { useUI } from './ui'
import { useIntro } from './intro'

type ScrollCtx = {
  lenis: () => Lenis | null
  scrollTo: (target: string | number | HTMLElement, opts?: { immediate?: boolean }) => void
  velocity: () => number
}

const Ctx = createContext<ScrollCtx | null>(null)

const navOffset = () => -((document.querySelector('.nav') as HTMLElement | null)?.offsetHeight ?? 70) - 8

export function SmoothScrollProvider({ children }: { children: ReactNode }) {
  const ref = useRef<Lenis | null>(null)
  const { anyOverlay } = useUI()
  const { ready } = useIntro()

  useEffect(() => {
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual'
    if (reduceMotion) return
    const lenis = new Lenis({
      lerp: 0.095,
      smoothWheel: true,
      prevent: (node) => !!(node as HTMLElement).closest?.('[data-lenis-prevent]'),
    })
    lenis.on('scroll', ScrollTrigger.update)
    const tick = (t: number) => lenis.raf(t * 1000)
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)
    ref.current = lenis
    return () => {
      gsap.ticker.remove(tick)
      lenis.destroy()
      ref.current = null
    }
  }, [])

  // freeze the page while the loader, menu or a sheet is up
  useEffect(() => {
    const l = ref.current
    if (!l) return
    if (anyOverlay || !ready) l.stop()
    else l.start()
  }, [anyOverlay, ready])

  const scrollTo = useCallback<ScrollCtx['scrollTo']>((target, opts = {}) => {
    const el =
      typeof target === 'string' ? document.getElementById(target.replace(/^#/, '')) : target
    if (el === null) return
    const isTop = typeof el === 'number' || (el instanceof HTMLElement && el.dataset.top !== undefined)
    const offset = isTop ? 0 : navOffset()
    const l = ref.current
    if (l) {
      l.resize() // the page may have just changed height (new route)
      l.scrollTo(el, { offset, immediate: opts.immediate, force: true, duration: 1.6 })
    } else {
      const y = typeof el === 'number' ? el : el.getBoundingClientRect().top + window.scrollY + offset
      window.scrollTo({ top: y, behavior: opts.immediate || reduceMotion ? 'auto' : 'smooth' })
    }
  }, [])

  const value = useMemo<ScrollCtx>(
    () => ({ lenis: () => ref.current, scrollTo, velocity: () => ref.current?.velocity ?? 0 }),
    [scrollTo],
  )
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

export function useSmoothScroll() {
  const c = useContext(Ctx)
  if (!c) throw new Error('useSmoothScroll outside SmoothScrollProvider')
  return c
}
