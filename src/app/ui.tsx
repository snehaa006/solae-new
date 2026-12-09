import { createContext, useContext, useMemo, useState, type ReactNode } from 'react'

export type SheetName = 'size' | 'bag' | 'waitlist' | 'quick'

type UICtx = {
  sheet: SheetName | null
  openSheet: (s: SheetName) => void
  closeSheet: () => void
  /** the set shown in the quick view drawer */
  quickSlug: string | null
  openQuick: (slug: string) => void
  menuOpen: boolean
  setMenuOpen: (v: boolean) => void
  anyOverlay: boolean
}

const Ctx = createContext<UICtx | null>(null)

export function UIProvider({ children }: { children: ReactNode }) {
  const [sheet, setSheet] = useState<SheetName | null>(null)
  const [menuOpen, setMenuOpen] = useState(false)
  const [quickSlug, setQuickSlug] = useState<string | null>(null)

  const value = useMemo<UICtx>(
    () => ({
      sheet,
      openSheet: (s) => {
        setMenuOpen(false)
        setSheet(s)
      },
      closeSheet: () => setSheet(null),
      quickSlug,
      openQuick: (slug) => {
        setMenuOpen(false)
        setQuickSlug(slug)
        setSheet('quick')
      },
      menuOpen,
      setMenuOpen,
      anyOverlay: !!sheet || menuOpen,
    }),
    [sheet, menuOpen, quickSlug],
  )
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

export function useUI() {
  const c = useContext(Ctx)
  if (!c) throw new Error('useUI outside UIProvider')
  return c
}
