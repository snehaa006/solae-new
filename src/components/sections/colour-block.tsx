import type { ReactNode } from 'react'
import { Badge } from '@/components/brand/badge'
import { Stage } from '@/components/brand/stage'
import type { SwimSet } from '@/data/sets'

type Props = {
  eyebrow: string
  title: ReactNode
  text: string
  action: ReactNode
  set: SwimSet
  badge?: string
}

/** Copy on sand beside a set on its studio set, a turning stamp on the seam (after the Kava reference) */
export function ColourBlock({ eyebrow, title, text, action, set, badge = 'modest · modern · made for the sun · ' }: Props) {
  return (
    <section className="wrap">
      <div className="cblock">
        <div className="cblock__copy">
          <p className="eyebrow" data-reveal>
            {eyebrow}
          </p>
          <h2 className="h2" data-split>
            {title}
          </h2>
          <p className="lede max-w-[38ch]" data-reveal>
            {text}
          </p>
          <div data-reveal>{action}</div>
        </div>
        <div className="cblock__media">
          <Stage set={set} />
          <Badge text={badge} className="cblock__badge" />
        </div>
      </div>
    </section>
  )
}
