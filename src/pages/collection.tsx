import { useRef, useState } from 'react'
import poolside from '@/assets/photos/poolside.webp'
import { TransitionLink } from '@/app/transition'
import { useUI } from '@/app/ui'
import { ProductCard } from '@/components/sections/product-card'
import { ColourBlock } from '@/components/sections/colour-block'
import { Button } from '@/components/ui/button'
import { SETS } from '@/data/sets'
import { useDocumentTitle } from '@/hooks/use-document-title'
import { useReveals } from '@/hooks/use-reveals'
import { cn } from '@/lib/utils'

/** Faded serif colour names around the set they name (after ma:nyo's category cloud) */
function ColourCloud() {
  const [active, setActive] = useState(SETS[0].slug)
  const left = SETS.filter((_, i) => i % 2 === 0)
  const right = SETS.filter((_, i) => i % 2 === 1)
  const word = (s: (typeof SETS)[number]) => (
    <li key={s.slug}>
      <TransitionLink
        to={`/sets/${s.slug}`}
        className={cn('cloud__word', active === s.slug && 'is-on')}
        onMouseEnter={() => setActive(s.slug)}
        onFocus={() => setActive(s.slug)}
      >
        <sup>({s.no})</sup>
        {s.name.toLowerCase()}
      </TransitionLink>
    </li>
  )
  return (
    <section className="cloud wrap" aria-label="Colourways">
      <p className="eyebrow cloud__label" data-reveal>
        colourways
      </p>
      <div className="cloud__stage" data-reveal>
        <ul className="cloud__col cloud__col--l">{left.map(word)}</ul>
        <div className="cloud__img">
          {SETS.map((s) => (
            <img
              key={s.slug}
              src={s.photo}
              alt={active === s.slug ? `${s.name} swim set` : ''}
              aria-hidden={active !== s.slug}
              className={cn(active === s.slug && 'is-on')}
              style={{ background: s.tint }}
              width={900}
              height={1125}
            />
          ))}
        </div>
        <ul className="cloud__col cloud__col--r">{right.map(word)}</ul>
      </div>
    </section>
  )
}

export function CollectionPage() {
  const ref = useRef<HTMLDivElement>(null)
  const { openSheet } = useUI()
  useDocumentTitle('Collection 01')
  useReveals(ref)
  return (
    <div ref={ref}>
      <section className="page-head wrap">
        <p className="eyebrow" data-reveal>
          collection 01 · april 2027
        </p>
        <h1 className="display" data-split>
          the <em>sets</em>
        </h1>
        <p className="page-head__sub" data-reveal>
          Four colourways to start. Each set is a modest one-piece with matching shorts that go over the top.
        </p>
      </section>

      <ColourCloud />

      <section className="card-sec">
        <div className="wrap">
          <div className="card-sec__card">
            <p className="card-sec__title" data-reveal>
              modest, modern swim sets for teen girls
            </p>
            <div className="card-sec__grid">
              {SETS.map((s) => (
                <ProductCard key={s.slug} set={s} />
              ))}
            </div>
            <Button variant="coral" className="card-sec__cta" onClick={() => openSheet('waitlist')} data-reveal>
              join the waitlist for april
            </Button>
          </div>
        </div>
      </section>

      <ColourBlock
        tone="seafoam"
        flip
        eyebrow="every set, two pieces"
        title={
          <>
            modest, stylish and <em>completely your own.</em>
          </>
        }
        text="Wear them together and you are set, or mix colours across the collection."
        action={<Button onClick={() => openSheet('waitlist')}>join the waitlist</Button>}
        image={poolside}
        alt="The coral pink set folded on a white towel at the edge of a pool"
        badge="two pieces · one set · collection 01 · "
      />
    </div>
  )
}
