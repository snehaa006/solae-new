import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { getSet, type Size, type SwimSet } from '@/data/sets'
import { sfx } from '@/lib/sfx'

export type BagLine = { slug: string; size: Size; qty: number }
type BagItem = BagLine & { set: SwimSet }

type BagCtx = {
  items: BagItem[]
  count: number
  subtotal: number
  add: (slug: string, size: Size, qty?: number) => void
  setQty: (slug: string, size: Size, qty: number) => void
  remove: (slug: string, size: Size) => void
  /** the size most recently added, to suggest for the next set */
  lastSize: Size | null
  note: string
  setNote: (note: string) => void
}

const KEY = 'solae-bag'
const NOTE_KEY = 'solae-bag-note'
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
  const [lastSize, setLastSize] = useState<Size | null>(() => load().at(-1)?.size ?? null)
  const [note, setNote] = useState<string>(() => {
    try {
      return localStorage.getItem(NOTE_KEY) ?? ''
    } catch {
      return ''
    }
  })

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(lines))
      localStorage.setItem(NOTE_KEY, note)
    } catch {
      /* storage unavailable */
    }
  }, [lines, note])

  const add = useCallback((slug: string, size: Size, qty = 1) => {
    sfx('celebration', 0.5)
    setLastSize(size)
    setLines((ls) => {
      const hit = ls.find((l) => l.slug === slug && l.size === size)
      if (hit) return ls.map((l) => (l === hit ? { ...l, qty: Math.min(9, l.qty + qty) } : l))
      return [...ls, { slug, size, qty: Math.min(9, qty) }]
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
      lastSize,
      note,
      setNote,
    }
  }, [lines, add, setQty, remove, lastSize, note])

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

export function useBag() {
  const c = useContext(Ctx)
  if (!c) throw new Error('useBag outside BagProvider')
  return c
}
