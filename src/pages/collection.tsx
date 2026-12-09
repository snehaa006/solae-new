import { useMemo, useRef, useState, type CSSProperties } from 'react'
import pool from '@/assets/photos/pool.webp'
import { TransitionLink } from '@/app/transition'
import { useUI } from '@/app/ui'
import { Stage } from '@/components/brand/stage'
import { Sun } from '@/components/brand/sun'
import { ProductCard } from '@/components/sections/product-card'
import { Button, Roll } from '@/components/ui/button'
import { SETS } from '@/data/sets'
import { useDocumentTitle } from '@/hooks/use-document-title'
import { useReveals } from '@/hooks/use-reveals'
import { cn } from '@/lib/utils'

/** Faded serif colour names around the set they name; the whole room takes on its colour */
function Explorer() {
  const [active, setActive] = useState(0)
  const set = SETS[active]
  const left = [0, 2]
  const right = [1, 3]
  const word = (i: number) => {
    const s = SETS[i]
    return (
      <button
        key={s.slug}
        type="button"
        className={cn('explore__word', active === i && 'is-on')}
        aria-pressed={active === i}
        onMouseEnter={() => setActive(i)}
        onFocus={() => setActive(i)}
        onClick={() => setActive(i)}
      >
        <sup>({s.no})</sup>
        {s.name.toLowerCase()}
      </button>
    )
  }
  return (
    <section
      id="colourways"
      className="explore"
      style={{ '--wash': set.tint } as CSSProperties}
      aria-label="Colourways"
      data-reveal
    >
      <Sun className="explore__sun sun-spin" />
      <div className="explore__stage">
        <div className="explore__col explore__col--l">{left.map(word)}</div>
        <TransitionLink to={`/sets/${set.slug}`} className="explore__center" aria-label={`See the ${set.name} set`}>
          {SETS.map((s, i) => (
            <Stage key={s.slug} set={s} className={cn(i === active && 'is-on')} alt={i === active ? `The ${s.name} set` : ''} />
          ))}
        </TransitionLink>
        <div className="explore__col explore__col--r">{right.map(word)}</div>
      </div>
      <div className="explore__foot">
        <div>
          <p className="eyebrow">find your colour</p>
          <p className="h3 mt-2">
            {set.name.toLowerCase()}, <em>{set.mood}</em>
          </p>
        </div>
        <TransitionLink to={`/sets/${set.slug}`} className="link">
          view the set 
        </TransitionLink>
      </div>
    </section>
  )
}

export function CollectionPage() {
  const ref = useRef<HTMLDivElement>(null)
  const { openSheet } = useUI()
  const [filter, setFilter] = useState<string | null>(null)
  const shown = useMemo(() => (filter ? SETS.filter((s) => s.slug === filter) : SETS), [filter])
  useDocumentTitle('Shop · Collection 01')
  useReveals(ref)

  return (
    <div ref={ref} className="page">
      <div className="wrap">
        <nav className="crumbs" aria-label="Breadcrumb">
          <TransitionLink to="/">home</TransitionLink>
          <span aria-hidden="true">/</span>
          <span aria-current="page">shop</span>
        </nav>
        <header className="page-head">
          <div>
            <h1 className="display" data-split>
              collection <em>01</em>
              <sup>({String(SETS.length).padStart(2, '0')})</sup>
            </h1>
            <p className="lede page-head__sub" data-reveal>
              Four colourways to start. Each set is a modest one-piece with matching shorts that go over the top.
            </p>
          </div>
          <p className="eyebrow" data-reveal>
            arrives april 2027
          </p>
        </header>

        <Explorer />

        <div className="filters" data-reveal>
          <div className="filters__chips" role="group" aria-label="Filter by colourway">
            <button type="button" className="chip-f" aria-pressed={filter === null} onClick={() => setFilter(null)}>
              all sets
            </button>
            {SETS.map((s) => (
              <button
                key={s.slug}
                type="button"
                className="chip-f"
                aria-pressed={filter === s.slug}
                onClick={() => setFilter(filter === s.slug ? null : s.slug)}
              >
                <i style={{ background: s.color }} />
                {s.name.toLowerCase()}
              </button>
            ))}
          </div>
          <p className="eyebrow">
            showing {shown.length} of {SETS.length}
          </p>
        </div>

        <div className="grid grid--stack">
          {shown.map((s, i) => (
            <ProductCard key={s.slug} set={s} eager={i < 2} />
          ))}
        </div>

        <section className="banner" data-float-hide>
          <div className="banner__img">
            <img src={pool} alt="Clear pool water under palm shadows" loading="lazy" decoding="async" data-zoom />
          </div>
          <div className="banner__copy" data-reveal>
            <p className="eyebrow">every set, two pieces</p>
            <h2 className="h2">
              modest, stylish and <em>completely your own.</em>
            </h2>
            <p className="lede">Wear them together and you are set, or mix colours across the collection.</p>
            <Button onClick={() => openSheet('waitlist')}>
              <Roll>join the waitlist</Roll>
            </Button>
          </div>
        </section>
      </div>
    </div>
  )
}
