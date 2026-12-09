import type { CSSProperties, ReactNode } from 'react'
import type { SwimSet } from '@/data/sets'
import { cn } from '@/lib/utils'

export const stageVars = (set: SwimSet) =>
  ({
    '--wall': set.stage.wall,
    '--floor': set.stage.floor,
    '--arch': set.stage.arch,
    '--deep': set.stage.deep,
  }) as CSSProperties

type Props = {
  set: SwimSet
  className?: string
  /** framing: the whole set, or a close crop of the one-piece or the printed shorts */
  crop?: 'full' | 'top' | 'shorts'
  alt?: string
  eager?: boolean
  /** hide the arch (for tight crops) */
  bare?: boolean
  /** product-tile mode: flat wall and a contact shadow only, no arch, floor or light */
  quiet?: boolean
  children?: ReactNode
}

/**
 * A swim set on a soft studio set, the way skincare is shot: seamless wall,
 * plaster arch, a floor line, a contact shadow and palm-frond shadow over it all.
 * Built in CSS around a cut-out, so every colourway gets its own light.
 */
export function Stage({ set, className, crop = 'full', alt, eager, bare, quiet, children }: Props) {
  return (
    <div className={cn('stage', `stage--${crop}`, quiet && 'stage--quiet', className)} style={stageVars(set)}>
      {!bare && !quiet && <span className="stage__arch" aria-hidden="true" />}
      <span className="stage__floor" aria-hidden="true" />
      <span className="stage__ground" aria-hidden="true" />
      <img
        className="stage__set"
        src={set.cutout}
        alt={alt ?? `${set.name} swim set: a modest one-piece with matching printed shorts`}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        draggable={false}
      />
      <span className="stage__shade" aria-hidden="true" />
      <span className="stage__glow" aria-hidden="true" />
      {children}
    </div>
  )
}
