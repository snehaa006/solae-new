import type { CSSProperties } from 'react'
import { TransitionLink } from '@/app/transition'
import { Sketch } from '@/components/art/sketch'
import type { SwimSet } from '@/data/sets'
import { COLORS, motifPatternUrl } from '@/lib/brand'

/** Product card: arched sketch window, print swatch, name */
export function SetCard({ set }: { set: SwimSet }) {
  return (
    <TransitionLink to={`/sets/${set.slug}`} className="card" aria-label={`Set ${set.no}, ${set.name}`}>
      <div className="tile arch" style={{ '--tint': set.tint } as CSSProperties} data-arch>
        <Sketch piece="set" color={set.color} print={set.print} ink={COLORS.berry} detail={set.ink} weight={1.5} data-draw />
        <span
          className="print-swatch card__swatch"
          style={{ '--print-bg': set.printBg, '--print': motifPatternUrl(set.printInk) } as CSSProperties}
          aria-hidden="true"
        />
      </div>
      <div className="card__body">
        <div>
          <p className="card__name">{set.name}</p>
          <p className="card__meta">Set {set.no} · One-piece + shorts</p>
        </div>
        <span className="card__go" aria-hidden="true">
          View set
        </span>
      </div>
    </TransitionLink>
  )
}
