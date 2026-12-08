import type { CSSProperties } from 'react'
import { TransitionLink } from '@/app/transition'
import type { SwimSet } from '@/data/sets'

/** Product tile: photo on its own colour, centred name, type and launch line */
export function ProductCard({ set, eager }: { set: SwimSet; eager?: boolean }) {
  return (
    <TransitionLink to={`/sets/${set.slug}`} className="pcard" data-reveal>
      <div className="pcard__media" style={{ background: set.tint } as CSSProperties}>
        <img
          src={set.photo}
          alt={`${set.name} swim set: one-piece and matching printed shorts`}
          width={900}
          height={1125}
          loading={eager ? 'eager' : 'lazy'}
          decoding="async"
        />
        <span className="pcard__no">set {set.no}</span>
      </div>
      <p className="pcard__name">{set.name.toLowerCase()}</p>
      <p className="pcard__meta">one-piece + shorts</p>
      <p className="pcard__when">arrives april 2027</p>
    </TransitionLink>
  )
}
