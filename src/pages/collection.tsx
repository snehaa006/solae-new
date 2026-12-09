import { useEffect, useMemo, useRef, useState } from 'react'
import { ChevronDownIcon, ChevronRightIcon } from 'lucide-react'
import { useSearchParams } from 'react-router'
import { TransitionLink } from '@/app/transition'
import { formatPrice, SETS, type SwimSet } from '@/data/sets'
import { useDocumentTitle } from '@/hooks/use-document-title'
import { cn } from '@/lib/utils'

type Sort = 'featured' | 'az' | 'za'
const SORTS: { id: Sort; label: string }[] = [
  { id: 'featured', label: 'Featured' },
  { id: 'az', label: 'Name: A to Z' },
  { id: 'za', label: 'Name: Z to A' },
]
const PRINTS = [...new Set(SETS.map((s) => s.inkName))]

const ALL_TEXT =
  'Collection 01: a modest one-piece and matching shorts that go over the top, in four colours to start. Every set arrives folded in its own Solae swim pouch, ready for the beach bag.'
const blurb = (s: SwimSet) => `${s.lede} Modest by design, with short sleeves and a longer line, ${s.mood}.`

const toggleIn = (list: string[], v: string) => (list.includes(v) ? list.filter((x) => x !== v) : [...list, v])

/**
 * The shop, after AOI's collection page: a title and a few lines beside a
 * strip of tall colourway pictures, a bar that stays under the header with
 * filters, the colourway tabs and sorting, then the sets three to a row.
 * The chosen colourways live in the address (?colour=berry), so a filtered
 * view can be shared.
 */
export function CollectionPage() {
  const [params, setParams] = useSearchParams()
  const colours = useMemo(
    () => (params.get('colour') ?? '').split(',').filter((c) => SETS.some((s) => s.slug === c)),
    [params],
  )
  const [prints, setPrints] = useState<string[]>([])
  const [sort, setSort] = useState<Sort>('featured')

  const setColours = (next: string[]) =>
    setParams(next.length ? { colour: next.join(',') } : {}, { replace: true, state: { keepScroll: true } })

  const one = colours.length === 1 ? SETS.find((s) => s.slug === colours[0]) : undefined
  const title = one ? one.name : colours.length > 1 ? colours.map((c) => SETS.find((s) => s.slug === c)!.name).join(' + ') : 'All'
  useDocumentTitle(one ? `The ${one.name} set · Shop` : 'Shop · Collection 01')

  const shown = useMemo(() => {
    const list = SETS.filter(
      (s) => (!colours.length || colours.includes(s.slug)) && (!prints.length || prints.includes(s.inkName)),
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
      <section className="cat-head" id="colourways">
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
      />

      <section className="cat-body" aria-label="Swim sets">
        {shown.length ? (
          <ul className="cat-grid">
            {shown.map((s, i) => (
              <CatCard key={s.slug} set={s} eager={i < 3} />
            ))}
          </ul>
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

/** Tall pictures, one per colourway, that pick it; an arrow appears when there are more than fit */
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
        {SETS.map((s) => {
          const on = active.length === 1 && active[0] === s.slug
          return (
            <button
              key={s.slug}
              type="button"
              className={cn('cat-tile', on && 'is-on')}
              aria-pressed={on}
              onClick={() => onPick(s.slug)}
            >
              <img src={s.scene.src} alt="" decoding="async" />
              <span>{s.name}</span>
            </button>
          )
        })}
      </div>
      {more && (
        <button
          type="button"
          className="cat-strip__next"
          aria-label="More colourways"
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
}

/** Filters on the left, colourway tabs in the middle (a menu on a phone), sorting on the right */
function Bar({ colours, setColours, prints, setPrints, sort, setSort, title }: BarProps) {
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

        <div className="cat-tabs" role="group" aria-label="Colourways">
          <button type="button" aria-pressed={!colours.length} onClick={() => setColours([])}>
            All
          </button>
          {SETS.map((s) => (
            <button key={s.slug} type="button" aria-pressed={tab === s.slug} onClick={() => setColours([s.slug])}>
              {s.name}
            </button>
          ))}
        </div>

        <label className="cat-select">
          <span className="sr-only">Colourway</span>
          <span className="cat-select__now" aria-hidden="true">
            {title}
          </span>
          <select value={tab} onChange={(e) => setColours(e.target.value ? [e.target.value] : [])}>
            <option value="">All</option>
            {SETS.map((s) => (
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

      {open === 'filters' && (
        <div className="cat-filters" id="cat-filters">
          <div className="cat-group" role="group" aria-labelledby="cat-g-colour">
            <p className="cat-group__label" id="cat-g-colour">
              Colour
            </p>
            <div className="cat-group__list">
              {SETS.map((s) => (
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
              Print
            </p>
            <div className="cat-group__list">
              {PRINTS.map((p) => (
                <label key={p} className="cat-opt">
                  <input type="checkbox" checked={prints.includes(p)} onChange={() => setPrints(toggleIn(prints, p))} />
                  <i aria-hidden="true" />
                  <span>{p} print</span>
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

/**
 * A set as AOI shows a piece: a large picture that changes to the next on
 * hover (on a phone, swipe through them), its name and a line in italics,
 * and the price on the right.
 */
function CatCard({ set, eager }: { set: SwimSet; eager: boolean }) {
  const pics = [set.photo, set.scene, ...(set.detail ? [set.detail] : [])]
  return (
    <li className="pcard">
      <TransitionLink to={`/sets/${set.slug}`} className="pcard__link">
        <div className="pcard__media">
          {pics.map((p, i) => (
            <img
              key={p.src}
              className={cn('pcard__img', i === 1 && 'pcard__img--alt', i > 1 && 'pcard__img--more')}
              src={p.src}
              alt={i === 0 ? p.alt : ''}
              loading={eager && i === 0 ? 'eager' : 'lazy'}
              decoding="async"
            />
          ))}
        </div>
        <div className="pcard__cap">
          <div className="pcard__words">
            <h2 className="pcard__name">The {set.name} set</h2>
            <p className="pcard__sub">
              {set.name}, with {set.inkName.toLowerCase()} print
            </p>
          </div>
          <p className="pcard__price">{formatPrice(set.price)}</p>
        </div>
      </TransitionLink>
    </li>
  )
}
