import { useId, type Ref, type SVGProps } from 'react'
import { SUN } from '@/lib/brand'

/** Ghalia's sun as live paths. With `draw`, the spiral can be drawn on via `.sun-guide`. */
export function SunPaths({ draw = false }: { draw?: boolean }) {
  const id = 'm' + useId().replace(/[^a-zA-Z0-9]/g, '')
  return (
    <>
      {draw && (
        <mask id={id} maskUnits="userSpaceOnUse" x={-20} y={-20} width={704} height={704}>
          <path
            className="sun-guide"
            d={SUN.guide}
            fill="none"
            stroke="#fff"
            strokeWidth={34}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </mask>
      )}
      <path className="sun-spiral" d={SUN.spiral} mask={draw ? `url(#${id})` : undefined} />
      {SUN.rays.map((d, i) => (
        <path key={i} className="sun-ray" d={d} />
      ))}
    </>
  )
}

type SunProps = Omit<SVGProps<SVGSVGElement>, 'mask' | 'ref'> & {
  /** enables the spiral draw-on mask (animate `.sun-guide` with DrawSVG) */
  draw?: boolean
  ref?: Ref<SVGSVGElement>
}

export function Sun({ draw, ref, ...rest }: SunProps) {
  return (
    <svg ref={ref} viewBox={SUN.viewBox} fill="currentColor" aria-hidden="true" {...rest}>
      <g className="sun-g">
        <SunPaths draw={draw} />
      </g>
    </svg>
  )
}
