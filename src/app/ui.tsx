import { createContext, useContext, useMemo, useState, type ReactNode } from 'react'

export type SheetName = 'size' | 'bag' | 'waitlist'

type UICtx = {
  sheet: SheetName | null
  openSheet: (s: SheetName) => void
  closeSheet: () => void
  menuOpen: boolean
  setMenuOpen: (v: boolean) => void
  anyOverlay: boolean
}

const Ctx = createContext<UICtx | null>(null)

export function UIProvider({ children }: { children: ReactNode }) {
  const [sheet, setSheet] = useState<SheetName | null>(null)
  const [menuOpen, setMenuOpen] = useState(false)

  const value = useMemo<UICtx>(
    () => ({
      sheet,
      openSheet: (s) => {
        setMenuOpen(false)
        setSheet(s)
      },
      closeSheet: () => setSheet(null),
      menuOpen,
      setMenuOpen,
      anyOverlay: !!sheet || menuOpen,
    }),
    [sheet, menuOpen],
  )
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

export function useUI() {
  const c = useContext(Ctx)
  if (!c) throw new Error('useUI outside UIProvider')
  return c
}
