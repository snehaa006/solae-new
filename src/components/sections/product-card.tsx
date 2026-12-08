import { TransitionLink } from '@/app/transition'
import type { SwimSet } from '@/data/sets'

/** Product tile: photo on its own colour, a swatch, the name and the launch line */
export function ProductCard({ set, eager }: { set: SwimSet; eager?: boolean }) {
  return (
    <TransitionLink to={`/sets/${set.slug}`} className="pcard" data-reveal>
      <div className="pcard__media" style={{ background: set.tint }}>
        <img
          src={set.photo}
          alt={`${set.name} swim set: one-piece and matching printed shorts`}
          width={900}
          height={1125}
          loading={eager ? 'eager' : 'lazy'}
          decoding="async"
        />
      </div>
      <p className="pcard__name">
        <span className="pcard__dot" style={{ background: set.color }} aria-hidden="true" />
        {set.name.toLowerCase()}
        <span className="pcard__no">{set.no}</span>
      </p>
      <p className="pcard__meta">one-piece + shorts · april 2027</p>
    </TransitionLink>
  )
}
