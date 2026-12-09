import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { getSet, type Size, type SwimSet } from '@/data/sets'

export type BagLine = { slug: string; size: Size; qty: number }
type BagItem = BagLine & { set: SwimSet }

type BagCtx = {
  items: BagItem[]
  count: number
  subtotal: number
  add: (slug: string, size: Size) => void
  setQty: (slug: string, size: Size, qty: number) => void
  remove: (slug: string, size: Size) => void
}

const KEY = 'solae-bag'
const Ctx = createContext<BagCtx | null>(null)

function load(): BagLine[] {
  try {
    const raw = JSON.parse(localStorage.getItem(KEY) ?? '[]') as BagLine[]
    return Array.isArray(raw) ? raw.filter((l) => getSet(l.slug) && l.qty > 0) : []
  } catch {
    return []
  }
}

/** A front-end bag. TODO: hand it to the real checkout (e.g. Shopify) at launch. */
export function BagProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<BagLine[]>(load)

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(lines))
    } catch {
      /* storage unavailable */
    }
  }, [lines])

  const add = useCallback((slug: string, size: Size) => {
    setLines((ls) => {
      const hit = ls.find((l) => l.slug === slug && l.size === size)
      if (hit) return ls.map((l) => (l === hit ? { ...l, qty: Math.min(9, l.qty + 1) } : l))
      return [...ls, { slug, size, qty: 1 }]
    })
  }, [])

  const setQty = useCallback((slug: string, size: Size, qty: number) => {
    setLines((ls) =>
      ls
        .map((l) => (l.slug === slug && l.size === size ? { ...l, qty: Math.max(0, Math.min(9, qty)) } : l))
        .filter((l) => l.qty > 0),
    )
  }, [])

  const remove = useCallback((slug: string, size: Size) => {
    setLines((ls) => ls.filter((l) => !(l.slug === slug && l.size === size)))
  }, [])

  const value = useMemo<BagCtx>(() => {
    const items = lines.map((l) => ({ ...l, set: getSet(l.slug)! }))
    return {
      items,
      count: items.reduce((n, i) => n + i.qty, 0),
      subtotal: items.reduce((n, i) => n + i.qty * i.set.price, 0),
      add,
      setQty,
      remove,
    }
  }, [lines, add, setQty, remove])

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

export function useBag() {
  const c = useContext(Ctx)
  if (!c) throw new Error('useBag outside BagProvider')
  return c
}
