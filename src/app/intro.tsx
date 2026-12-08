import { createContext, useCallback, useContext, useMemo, useRef, useState, type ReactNode } from 'react'

type IntroCtx = {
  /** true once the loader has finished (first visit) */
  ready: boolean
  markReady: () => void
  /** seconds a page should wait before its entrance (loader wipe / route transition) */
  enterDelay: () => number
  setEnterDelay: (s: number) => void
}

const Ctx = createContext<IntroCtx | null>(null)

export function IntroProvider({ children }: { children: ReactNode }) {
  const [ready, setReady] = useState(false)
  const delay = useRef(0)

  const markReady = useCallback(() => {
    document.body.classList.remove('is-loading')
    delay.current = 0.5
    setReady(true)
    window.setTimeout(() => (delay.current = 0), 1600)
  }, [])

  const value = useMemo<IntroCtx>(
    () => ({
      ready,
      markReady,
      enterDelay: () => delay.current,
      setEnterDelay: (s) => (delay.current = s),
    }),
    [ready, markReady],
  )
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

export function useIntro() {
  const c = useContext(Ctx)
  if (!c) throw new Error('useIntro outside IntroProvider')
  return c
}
