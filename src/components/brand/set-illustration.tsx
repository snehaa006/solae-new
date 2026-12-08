import { forwardRef, type CSSProperties, type SVGProps } from 'react'
import type { SwimSet } from '@/data/sets'
import { cn } from '@/lib/utils'

type Props = SVGProps<SVGSVGElement> & {
  set: Pick<SwimSet, 'suit' | 'stitch' | 'pattern'>
  /** pattern actually painted on the shorts (lets the detail page flip it mid-animation) */
  pattern?: string
}

/**
 * Flat-lay swim set: a one-piece with matching shorts.
 * Placeholder illustration until product photography is ready.
 */
export const SetIllustration = forwardRef<SVGSVGElement, Props>(function SetIllustration(
  { set, pattern, className, style, ...rest },
  ref,
) {
  return (
    <svg
      ref={ref}
      viewBox="0 0 440 520"
      aria-hidden="true"
      className={cn('illo', className)}
      style={{ '--suit': set.suit, '--stitch': set.stitch, ...style } as CSSProperties}
      {...rest}
    >
      {/* outer groups carry the CSS pose, inner groups are free for GSAP */}
      <g className="illo__suit">
        <g className="illo__suit-in">
          <g filter="url(#soft-shadow)">
            <use href="#suit-shape" x="30" y="16" width="300" height="400" className="fill-suit" />
          </g>
          <use href="#suit-details" x="30" y="16" width="300" height="400" className="stitch" />
        </g>
      </g>
      <g className="illo__shorts">
        <g className="illo__shorts-in">
          <g filter="url(#soft-shadow)">
            <use href="#shorts-shape" x="140" y="250" width="300" height="260" fill={`url(#${pattern ?? set.pattern})`} />
            <use href="#shorts-waist" x="140" y="250" width="300" height="260" className="fill-suit" />
          </g>
          <use href="#shorts-details" x="140" y="250" width="300" height="260" className="stitch stitch--solid" />
        </g>
      </g>
    </svg>
  )
})
