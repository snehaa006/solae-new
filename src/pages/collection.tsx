import { useRef } from 'react'
import pool from '@/assets/photos/pool.webp'
import steps from '@/assets/photos/scene-apricot.webp'
import { TransitionLink } from '@/app/transition'
import { useUI } from '@/app/ui'
import { Cover } from '@/components/sections/cover'
import { ProductCard } from '@/components/sections/product-card'
import { SETS } from '@/data/sets'
import { useDocumentTitle } from '@/hooks/use-document-title'
import { useReveals } from '@/hooks/use-reveals'

/** The shop, after John Hardy's collection pages: a picture, a quiet bar, the sets with one large photo among them */
export function CollectionPage() {
  const ref = useRef<HTMLDivElement>(null)
  const { openSheet } = useUI()
  useDocumentTitle('Shop · Collection 01')
  useReveals(ref)

  return (
    <div ref={ref}>
      <Cover top src={pool} alt="The edge of a pool in sun: clear water, palm shadows, folded towels and a straw hat" pos="50% 60%">
        <p className="eyebrow">Collection 01</p>
        <h1 className="cover__title">
          The launch <em>sets</em>
        </h1>
      </Cover>

      <div className="wrap">
        <div className="bar">
          <nav className="crumbs" aria-label="Breadcrumb">
            <TransitionLink to="/">Home</TransitionLink>
            <span aria-hidden="true">/</span>
            <span aria-current="page">Shop</span>
          </nav>
          <p className="bar__count">{SETS.length} sets</p>
        </div>

        <section id="colourways" className="mosaic" aria-label="All sets">
          <TransitionLink to="/sets/apricot" className="mosaic__feature" data-reveal>
            <img
              src={steps}
              alt="The apricot set and sunglasses on the stone steps of a pool"
              loading="lazy"
              decoding="async"
            />
            <span className="mosaic__cap">
              <span>Poolside, in apricot</span>
              <span className="mosaic__link">Shop the set</span>
            </span>
          </TransitionLink>
          {SETS.map((s, i) => (
            <ProductCard key={s.slug} set={s} eager={i < 2} />
          ))}
        </section>

        <section className="intro-line intro-line--end">
          <p className="eyebrow" data-reveal>
            Every set, two pieces
          </p>
          <p className="intro-line__text" data-split>
            A modest one-piece and matching shorts that go over the top, <em>in four colours to start.</em>
          </p>
          <button type="button" className="link" onClick={() => openSheet('waitlist')} data-reveal>
            Join the waitlist
          </button>
        </section>
      </div>
    </div>
  )
}
