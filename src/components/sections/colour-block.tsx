import type { ReactNode } from 'react'
import { Badge } from '@/components/brand/badge'
import { cn } from '@/lib/utils'

type Props = {
  tone: 'apricot' | 'coral' | 'seafoam' | 'berry'
  eyebrow: string
  title: ReactNode
  text: string
  action: ReactNode
  image: string
  alt: string
  flip?: boolean
  badge?: string
}

/** Half flat colour, half photo, with a turning stamp on the seam (after the Kava reference) */
export function ColourBlock({ tone, eyebrow, title, text, action, image, alt, flip, badge = 'modest · modern · made for the sun · ' }: Props) {
  return (
    <section className={cn('cblock', `cblock--${tone}`, flip && 'cblock--flip')}>
      <div className="cblock__copy">
        <p className="eyebrow" data-reveal>
          {eyebrow}
        </p>
        <h2 className="cblock__title" data-split>
          {title}
        </h2>
        <p className="cblock__text" data-reveal>
          {text}
        </p>
        <div data-reveal>{action}</div>
      </div>
      <div className="cblock__media">
        <div className="cblock__img">
          <img src={image} alt={alt} loading="lazy" decoding="async" data-zoom />
        </div>
        <Badge text={badge} className="cblock__badge" />
      </div>
    </section>
  )
}
