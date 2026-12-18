import { useEffect, useMemo, useRef, useState } from 'react'
import { ChevronDownIcon, ChevronRightIcon } from 'lucide-react'
import { useSearchParams } from 'react-router'
import { ShopGrid } from '@/components/sections/shop-card'
import { ALL_SETS, type SwimSet } from '@/data/sets'
import { useDocumentTitle } from '@/hooks/use-document-title'
import { cn } from '@/lib/utils'

type Sort = 'featured' | 'az' | 'za'
const SORTS: { id: Sort; label: string }[] = [
  { id: 'featured', label: 'Featured' },
  { id: 'az', label: 'Name: A to Z' },
  { id: 'za', label: 'Name: Z to A' },
]
/** the shorts come plain or in the one-piece's print */
const kind = (s: SwimSet) => (s.shorts.includes('print') ? 'Printed' : 'Plain')
const PRINTS = [...new Set(ALL_SETS.map(kind))]
type Cols = 3 | 4 | 6
const VIEWS: Cols[] = [3, 4, 6]

const ALL_TEXT =
  'Collection 01: three of Ghalia\'s designs, each a one-piece with shorts to wear over it. Every set arrives folded in its own Solae swim pouch, ready for the beach bag.'
const blurb = (s: SwimSet) => s.lede

const toggleIn = (list: string[], v: string) => (list.includes(v) ? list.filter((x) => x !== v) : [...list, v])

/**
 * The shop, after AOI's collection page: a title and a few lines beside a
 * strip of tall pictures, one per design, a bar that stays under the header with
 * filters, a tab per design and sorting, then the sets three to a row.
 * The chosen designs live in the address (?colour=turtle), so a filtered
 * view can be shared.
 */
export function CollectionPage() {
  const [params, setParams] = useSearchParams()
  const colours = useMemo(
    () => (params.get('colour') ?? '').split(',').filter((c) => ALL_SETS.some((s) => s.slug === c)),
    [params],
  )
  const [prints, setPrints] = useState<string[]>([])
  const [sort, setSort] = useState<Sort>('featured')
  const [cols, setCols] = useState<Cols>(3)

  const setColours = (next: string[]) =>
    setParams(next.length ? { colour: next.join(',') } : {}, { replace: true, state: { keepScroll: true } })

  const one = colours.length === 1 ? ALL_SETS.find((s) => s.slug === colours[0]) : undefined
  const title = one ? one.name : colours.length > 1 ? colours.map((c) => ALL_SETS.find((s) => s.slug === c)!.name).join(' + ') : 'All'
  useDocumentTitle(one ? `The ${one.name} set · Shop` : 'Shop · Collection 01')

  const shown = useMemo(() => {
    const list = ALL_SETS.filter(
      (s) => (!colours.length || colours.includes(s.slug)) && (!prints.length || prints.includes(kind(s))),
    )
    if (sort === 'az') return [...list].sort((a, b) => a.name.localeCompare(b.name))
    if (sort === 'za') return [...list].sort((a, b) => b.name.localeCompare(a.name))
    return list
  }, [colours, prints, sort])

  const clearAll = () => {
    setPrints([])
    setColours([])
  }

  return (
    <div className="page page--cat">
      <section className="cat-head" id="designs">
        <div className="cat-head__copy">
          <h1 className="cat-head__title">
            {title}
            <span className="sr-only"> swim sets</span>
          </h1>
          <p className="cat-head__text">{one ? blurb(one) : ALL_TEXT}</p>
        </div>
        <Strip active={colours} onPick={(slug) => setColours(colours.length === 1 && colours[0] === slug ? [] : [slug])} />
      </section>

      <Bar
        colours={colours}
        setColours={setColours}
        prints={prints}
        setPrints={setPrints}
        sort={sort}
        setSort={setSort}
        title={title}
        cols={cols}
        setCols={setCols}
      />

      <section className="cat-body" aria-label="Swim sets">
        {shown.length ? (
          <ShopGrid sets={shown} cols={cols} eager />
        ) : (
          <div className="cat-empty">
            <p className="copy">No sets match those filters.</p>
            <button type="button" className="pill" onClick={clearAll}>
              Clear filters
            </button>
          </div>
        )}
      </section>
    </div>
  )
}

/** Tall pictures, one per design, that pick it; an arrow appears when there are more than fit */
function Strip({ active, onPick }: { active: string[]; onPick: (slug: string) => void }) {
  const track = useRef<HTMLDivElement>(null)
  const [more, setMore] = useState(false)

  useEffect(() => {
    const el = track.current
    if (!el) return
    const check = () => setMore(el.scrollWidth - el.clientWidth - el.scrollLeft > 4)
    check()
    el.addEventListener('scroll', check, { passive: true })
    window.addEventListener('resize', check)
    return () => {
      el.removeEventListener('scroll', check)
      window.removeEventListener('resize', check)
    }
  }, [])

  return (
    <div className="cat-strip">
      <div className="cat-strip__track" ref={track}>
        {ALL_SETS.map((s) => {
          const on = active.length === 1 && active[0] === s.slug
          return (
            <button
              key={s.slug}
              type="button"
              className={cn('cat-tile', on && 'is-on')}
              aria-pressed={on}
              onClick={() => onPick(s.slug)}
            >
              <img src={s.photo.src} alt="" decoding="async" />
              <span>{s.name}</span>
            </button>
          )
        })}
      </div>
      {more && (
        <button
          type="button"
          className="cat-strip__next"
          aria-label="More designs"
          onClick={() => track.current?.scrollBy({ left: track.current.clientWidth * 0.6, behavior: 'smooth' })}
        >
          <ChevronRightIcon aria-hidden="true" />
        </button>
      )}
    </div>
  )
}

type BarProps = {
  colours: string[]
  setColours: (c: string[]) => void
  prints: string[]
  setPrints: (p: string[]) => void
  sort: Sort
  setSort: (s: Sort) => void
  title: string
  cols: Cols
  setCols: (c: Cols) => void
}

/** Filters on the left, a tab per design in the middle (a menu on a phone), sorting on the right */
function Bar({ colours, setColours, prints, setPrints, sort, setSort, title, cols, setCols }: BarProps) {
  const ref = useRef<HTMLDivElement>(null)
  const [open, setOpen] = useState<'filters' | 'sort' | null>(null)
  const [draft, setDraft] = useState<Sort>(sort)
  const count = colours.length + prints.length

  useEffect(() => {
    if (!open) return
    const away = (e: PointerEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(null)
    }
    const key = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(null)
    document.addEventListener('pointerdown', away)
    document.addEventListener('keydown', key)
    return () => {
      document.removeEventListener('pointerdown', away)
      document.removeEventListener('keydown', key)
    }
  }, [open])

  const toggle = (which: 'filters' | 'sort') => {
    if (which === 'sort') setDraft(sort)
    setOpen((o) => (o === which ? null : which))
  }
  const tab = colours.length === 1 ? colours[0] : colours.length ? '__mix' : ''

  return (
    <div className="cat-bar" ref={ref}>
      <div className="cat-bar__row">
        <button
          type="button"
          className="cat-bar__btn cat-bar__btn--filters"
          aria-expanded={open === 'filters'}
          aria-controls="cat-filters"
          onClick={() => toggle('filters')}
        >
          Filters{count ? ` (${count})` : ''}
          <ChevronDownIcon aria-hidden="true" />
        </button>

        <div className="cat-tabs" role="group" aria-label="Designs">
          <button type="button" aria-pressed={!colours.length} onClick={() => setColours([])}>
            All
          </button>
          {ALL_SETS.map((s) => (
            <button key={s.slug} type="button" aria-pressed={tab === s.slug} onClick={() => setColours([s.slug])}>
              {s.name}
            </button>
          ))}
        </div>

        <label className="cat-select">
          <span className="sr-only">Design</span>
          <span className="cat-select__now" aria-hidden="true">
            {title}
          </span>
          <select value={tab} onChange={(e) => setColours(e.target.value ? [e.target.value] : [])}>
            <option value="">All</option>
            {ALL_SETS.map((s) => (
              <option key={s.slug} value={s.slug}>
                {s.name}
              </option>
            ))}
            {tab === '__mix' && (
              <option value="__mix" disabled>
                {title}
              </option>
            )}
          </select>
          <ChevronDownIcon aria-hidden="true" />
        </label>

        <div className="cat-bar__end">
          <div className="cat-view" role="group" aria-label="Pictures per row">
            <span aria-hidden="true">View</span>
            {VIEWS.map((n) => (
              <button key={n} type="button" aria-pressed={cols === n} aria-label={`${n} per row`} onClick={() => setCols(n)}>
                {n}
              </button>
            ))}
          </div>
          <button
            type="button"
            className="cat-bar__btn cat-bar__btn--sort"
            aria-expanded={open === 'sort'}
            aria-controls="cat-sort"
            onClick={() => toggle('sort')}
          >
            <ChevronDownIcon aria-hidden="true" />
            Sort by
          </button>
        </div>
      </div>

      {open === 'filters' && (
        <div className="cat-filters" id="cat-filters">
          <div className="cat-group" role="group" aria-labelledby="cat-g-colour">
            <p className="cat-group__label" id="cat-g-colour">
              Design
            </p>
            <div className="cat-group__list">
              {ALL_SETS.map((s) => (
                <label key={s.slug} className="cat-opt">
                  <input
                    type="checkbox"
                    checked={colours.includes(s.slug)}
                    onChange={() => setColours(toggleIn(colours, s.slug))}
                  />
                  <i aria-hidden="true" />
                  <span>{s.name}</span>
                </label>
              ))}
            </div>
          </div>
          <div className="cat-group" role="group" aria-labelledby="cat-g-print">
            <p className="cat-group__label" id="cat-g-print">
              Shorts
            </p>
            <div className="cat-group__list">
              {PRINTS.map((p) => (
                <label key={p} className="cat-opt">
                  <input type="checkbox" checked={prints.includes(p)} onChange={() => setPrints(toggleIn(prints, p))} />
                  <i aria-hidden="true" />
                  <span>{p}</span>
                </label>
              ))}
            </div>
          </div>
          <div className="cat-filters__end">
            <button
              type="button"
              onClick={() => {
                setPrints([])
                setColours([])
              }}
              disabled={!count}
            >
              Reset
            </button>
          </div>
        </div>
      )}

      {open === 'sort' && (
        <div className="cat-sort" id="cat-sort" role="group" aria-label="Sort by">
          {SORTS.map((o) => (
            <label key={o.id} className="cat-opt">
              <input type="radio" name="cat-sort" checked={draft === o.id} onChange={() => setDraft(o.id)} />
              <i aria-hidden="true" />
              <span>{o.label}</span>
            </label>
          ))}
          <div className="cat-sort__end">
            <button
              type="button"
              onClick={() => {
                setDraft('featured')
                setSort('featured')
                setOpen(null)
              }}
            >
              Reset
            </button>
            <button
              type="button"
              onClick={() => {
                setSort(draft)
                setOpen(null)
              }}
            >
              Save
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
