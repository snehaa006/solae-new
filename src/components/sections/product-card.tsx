import { useState } from 'react'
import { X } from 'lucide-react'
import { useBag } from '@/app/bag'
import { TransitionLink } from '@/app/transition'
import { useUI } from '@/app/ui'
import { formatPrice, SIZES, type Size, type SwimSet } from '@/data/sets'
import { cn } from '@/lib/utils'

/** Puts a set in the bag and opens the bag drawer to show it (after Acme Cups) */
export function useAddToBag() {
  const { add } = useBag()
  const { openSheet } = useUI()
  return (set: SwimSet, size: Size, qty = 1) => {
    add(set.slug, size, qty)
    openSheet('bag')
  }
}

type CardProps = { set: SwimSet; eager?: boolean; dim?: boolean; className?: string }

/**
 * Product cell (after Acme Cups): name and colour at the top, the set on
 * linen in the middle (out in the sun on hover), and an outlined
 * "Add to bag | price" bar at the foot that opens into the five sizes.
 */
export function ProductCard({ set, eager, dim, className }: CardProps) {
  const addToBag = useAddToBag()
  const [picking, setPicking] = useState(false)
  const href = `/sets/${set.slug}`

  return (
    <article className={cn('cell', dim && 'is-dim', className)} onMouseLeave={() => setPicking(false)}>
      <TransitionLink to={href} className="cell__head">
        <h3 className="cell__name">The {set.name} set</h3>
        <p className="cell__sub">
          <span>
            {set.name}, with {set.inkName.toLowerCase()} print
          </span>
          <span className="cell__kind">One-piece and shorts</span>
        </p>
      </TransitionLink>
      <TransitionLink to={href} className="cell__media" tabIndex={-1} aria-hidden="true">
        <img className="cell__img" src={set.photo.src} alt="" loading={eager ? 'eager' : 'lazy'} decoding="async" />
        <img className="cell__img cell__img--alt" src={set.scene.src} alt="" loading="lazy" decoding="async" />
      </TransitionLink>
      <div className={cn('cell__bar', picking && 'is-picking')}>
        <button
          type="button"
          className="cell__add"
          aria-expanded={picking}
          aria-label={`Add the ${set.name} set to your bag, ${formatPrice(set.price)}`}
          onClick={() => setPicking(true)}
        >
          <span>Add to bag</span>
          <span>{formatPrice(set.price)}</span>
        </button>
        <div className="cell__sizes" role="group" aria-label={`Choose a size for the ${set.name} set`}>
          {SIZES.map((sz) => (
            <button
              key={sz}
              type="button"
              tabIndex={picking ? 0 : -1}
              aria-label={`Size ${sz}`}
              onClick={() => {
                addToBag(set, sz)
                setPicking(false)
              }}
            >
              {sz}
            </button>
          ))}
          <button type="button" className="cell__x" tabIndex={picking ? 0 : -1} aria-label="Close sizes" onClick={() => setPicking(false)}>
            <X strokeWidth={1.4} />
          </button>
        </div>
      </div>
    </article>
  )
}

/** A bordered grid of cells, lines between them like Acme's shop */
export function Cells({ sets, cols = 4, eager, dim }: { sets: SwimSet[]; cols?: 3 | 4; eager?: boolean; dim?: (s: SwimSet) => boolean }) {
  return (
    <div className={cn('cells', cols === 3 && 'cells--3')}>
      {sets.map((s, i) => (
        <ProductCard key={s.slug} set={s} eager={eager && i < 4} dim={dim?.(s)} />
      ))}
    </div>
  )
}
