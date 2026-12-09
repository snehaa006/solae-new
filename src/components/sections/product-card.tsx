import { useState } from 'react'
import { Plus } from 'lucide-react'
import { toast } from 'sonner'
import { useBag } from '@/app/bag'
import { TransitionLink } from '@/app/transition'
import { useUI } from '@/app/ui'
import { Stage } from '@/components/brand/stage'
import { formatPrice, SETS, SIZES, type Size, type SwimSet } from '@/data/sets'
import { cn } from '@/lib/utils'

/** Adds a set to the bag and says so, with a way to open it */
export function useAddToBag() {
  const { add } = useBag()
  const { openSheet } = useUI()
  return (set: SwimSet, size: Size) => {
    add(set.slug, size)
    toast(`the ${set.name.toLowerCase()} set, size ${size}`, {
      description: 'added to your bag',
      action: { label: 'view bag', onClick: () => openSheet('bag') },
    })
  }
}

/**
 * Product tile: the set on its own studio set; on hover a close crop of the
 * print fades in and a quick-add bar of sizes slides up.
 */
export function ProductCard({ set, eager }: { set: SwimSet; eager?: boolean }) {
  const addToBag = useAddToBag()
  const [quick, setQuick] = useState(false)
  const href = `/sets/${set.slug}`

  return (
    <article className={cn('pcard', quick && 'is-quick')} data-reveal onMouseLeave={() => setQuick(false)}>
      <div className="pcard__media">
        <TransitionLink to={href} className="absolute inset-0" aria-label={`The ${set.name} set`}>
          <Stage set={set} eager={eager} />
          <div className="pcard__detail" aria-hidden="true">
            <Stage set={set} crop="shorts" bare alt="" />
          </div>
        </TransitionLink>
        <span className="pcard__tag">new</span>
        <div className="pcard__quick" role="group" aria-label={`Quick add the ${set.name} set`}>
          <span>quick add</span>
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
          the <em>{set.name.toLowerCase()}</em> set
        </TransitionLink>
        <span className="pcard__price">{formatPrice(set.price)}</span>
        <p className="pcard__meta">one-piece + matching shorts</p>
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
