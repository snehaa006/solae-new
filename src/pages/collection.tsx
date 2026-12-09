import { useRef, useState } from 'react'
import pool from '@/assets/photos/pool.webp'
import { TransitionLink } from '@/app/transition'
import { useUI } from '@/app/ui'
import { Cells } from '@/components/sections/product-card'
import { SETS } from '@/data/sets'
import { useDocumentTitle } from '@/hooks/use-document-title'
import { useReveals } from '@/hooks/use-reveals'

/** The shop, after Acme Cups: a big title with its count, a colour filter, then the sets in a ruled grid */
export function CollectionPage() {
  const ref = useRef<HTMLDivElement>(null)
  const { openSheet } = useUI()
  const [colour, setColour] = useState<string | null>(null)
  useDocumentTitle('Shop · Collection 01')
  useReveals(ref)

  const shown = colour ? SETS.filter((s) => s.slug === colour) : SETS

  return (
    <div ref={ref} className="page">
      <section className="wrap shop-head">
        <h1 className="shop-head__title">
          Swim sets<sup>[{shown.length}]</sup>
        </h1>
        <p className="copy shop-head__text">
          Collection 01: a modest one-piece and matching shorts that go over the top, in four colours to start. Every
          set arrives folded in its own swim pouch.
        </p>
      </section>

      <div className="wrap shop-bar" id="colourways">
        <nav className="crumbs" aria-label="Breadcrumb">
          <TransitionLink to="/">Home</TransitionLink>
          <span aria-hidden="true">/</span>
          <span aria-current="page">Shop</span>
        </nav>
        <div className="tabs" role="group" aria-label="Filter by colour">
          <button type="button" aria-pressed={!colour} onClick={() => setColour(null)}>
            All
          </button>
          {SETS.map((s) => (
            <button key={s.slug} type="button" aria-pressed={colour === s.slug} onClick={() => setColour(s.slug)}>
              {s.name}
            </button>
          ))}
        </div>
      </div>

      <section className="wrap" aria-label="All sets">
        <Cells sets={shown} eager />
      </section>

      <section className="wrap shop-close">
        <figure className="shop-close__media" data-reveal>
          <img
            src={pool}
            alt="The edge of a pool in sun: clear water, palm shadows, folded towels and a straw hat"
            loading="lazy"
            decoding="async"
          />
        </figure>
        <div className="shop-close__copy" data-reveal>
          <h2 className="caps-h">Every set, two pieces</h2>
          <p className="copy">
            A modest one-piece and matching shorts that go over the top. Checkout opens with Collection 01 in April
            2027. Join the waitlist for first pick.
          </p>
          <button type="button" className="pill" onClick={() => openSheet('waitlist')}>
            Join the waitlist
          </button>
        </div>
      </section>
    </div>
  )
}
