import { useState } from 'react'
import { Plus } from 'lucide-react'
import { toast } from 'sonner'
import { useBag } from '@/app/bag'
import { TransitionLink } from '@/app/transition'
import { useUI } from '@/app/ui'
import { formatPrice, SETS, SIZES, type Size, type SwimSet } from '@/data/sets'
import { cn } from '@/lib/utils'

/** Adds a set to the bag and says so, with a way to open it */
export function useAddToBag() {
  const { add } = useBag()
  const { openSheet } = useUI()
  return (set: SwimSet, size: Size) => {
    add(set.slug, size)
    toast(`The ${set.name} set, size ${size}`, {
      description: 'Added to your bag',
      action: { label: 'View bag', onClick: () => openSheet('bag') },
    })
  }
}

/**
 * Product tile, kept quiet (after John Hardy): the set laid flat on linen, the
 * same set out in the sun on hover, name and price beneath, quick-add sizes.
 */
export function ProductCard({ set, eager }: { set: SwimSet; eager?: boolean }) {
  const addToBag = useAddToBag()
  const [quick, setQuick] = useState(false)
  const href = `/sets/${set.slug}`

  return (
    <article className={cn('pcard', quick && 'is-quick')} data-reveal onMouseLeave={() => setQuick(false)}>
      <div className="pcard__media">
        <TransitionLink to={href} className="absolute inset-0" aria-label={`The ${set.name} set`}>
          <img
            className="pcard__img"
            src={set.photo.src}
            alt={set.photo.alt}
            loading={eager ? 'eager' : 'lazy'}
            decoding="async"
          />
          <img className="pcard__img pcard__img--alt" src={set.scene.src} alt="" loading="lazy" decoding="async" />
        </TransitionLink>
        <span className="pcard__tag">New</span>
        <div className="pcard__quick" role="group" aria-label={`Quick add the ${set.name} set`}>
          <span>Quick add</span>
          {SIZES.map((sz) => (
            <button
              key={sz}
              type="button"
              aria-label={`Add size ${sz} to bag`}
              onClick={() => {
                addToBag(set, sz)
                setQuick(false)
              }}
            >
              {sz}
            </button>
          ))}
        </div>
        <button
          type="button"
          className="pcard__plus"
          aria-label={`Quick add the ${set.name} set`}
          aria-expanded={quick}
          onClick={() => setQuick((q) => !q)}
        >
          <Plus strokeWidth={1.5} />
        </button>
      </div>
      <div className="pcard__info">
        <TransitionLink to={href} className="pcard__name">
          The {set.name} set
        </TransitionLink>
        <span className="pcard__price">{formatPrice(set.price)}</span>
        <p className="pcard__meta">One-piece and matching shorts</p>
        <div className="dots" aria-label="Colourways">
          {SETS.map((s) => (
            <TransitionLink
              key={s.slug}
              to={`/sets/${s.slug}`}
              className={cn(s.slug === set.slug && 'is-on')}
              style={{ background: s.color }}
              aria-label={s.name}
            />
          ))}
        </div>
      </div>
    </article>
  )
}
