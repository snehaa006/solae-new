import type { SVGProps } from 'react'
import { cn } from '@/lib/utils'

/**
 * Technical flats of the swim set, the way a designer draws them: one half,
 * mirrored. Placeholders until the Collection 01 photography exists.
 */

const SUIT_OUTLINE =
  'M160 66C180 66 193 55 196 40Q218 44 236 54C250 64 262 84 268 104L242 120L226 102C216 138 210 170 212 198C214 226 221 246 224 270C206 288 187 306 178 326L160 327' +
  'L142 326C133 306 114 288 96 270C99 246 106 226 108 198C110 170 104 138 94 102L78 120L52 104C58 84 70 64 84 54Q102 44 124 40C127 55 140 66 160 66Z'

const SUIT_HALF = [
  'M160 73C181 73 195 61 199 45', // neck binding
  'M265 97L239 113', // sleeve hem
  'M214 47C206 108 195 155 195 195C195 230 200 258 203 288', // princess seam
  'M221 278C205 294 189 310 181 320', // leg binding
]

const SHORTS_OUTLINE =
  'M70 30Q160 24 250 30L252 58C258 110 264 160 272 206L172 216C170 190 166 160 160 142C154 160 150 190 148 216L48 206C56 160 62 110 68 58Z'

const SHORTS_LINES = ['M68 58Q160 52 252 58', 'M160 58L160 142', 'M271 198L171 208', 'M49 198L149 208']

type Piece = 'suit' | 'shorts' | 'set'

type SketchProps = Omit<SVGProps<SVGSVGElement>, 'fill'> & {
  piece?: Piece
  /** one-piece colour; omit for a line drawing */
  color?: string
  /** sprite pattern id for the shorts print */
  print?: string
  /** line colour */
  ink?: string
  /** colour of the inner seams and bindings (defaults to ink); use a light one on dark fills */
  detail?: string
  weight?: number
}

function Suit({ color, detail }: { color?: string; detail?: string }) {
  return (
    <g>
      <path data-fill d={SUIT_OUTLINE} fill={color ?? 'none'} stroke="none" />
      <path data-line d={SUIT_OUTLINE} />
      <g stroke={detail}>
        <path data-line d="M124 40C140 50 180 50 196 40" />
        {SUIT_HALF.map((d) => (
          <path data-line key={d} d={d} />
        ))}
        <g transform="translate(320 0) scale(-1 1)">
          {SUIT_HALF.map((d) => (
            <path data-line key={d} d={d} />
          ))}
        </g>
      </g>
    </g>
  )
}

function Shorts({ print, weight, detail }: { print?: string; weight: number; detail?: string }) {
  return (
    <g>
      <path data-fill d={SHORTS_OUTLINE} fill={print ? `url(#${print})` : 'none'} stroke="none" />
      <path data-line d={SHORTS_OUTLINE} />
      <g stroke={detail}>
        {SHORTS_LINES.map((d) => (
          <path data-line key={d} d={d} />
        ))}
        {Array.from({ length: 22 }, (_, i) => (
          <path key={i} data-line d={`M${76 + i * 8} 34L${76 + i * 8} 54`} strokeWidth={weight * 0.6} opacity={0.55} />
        ))}
      </g>
    </g>
  )
}

export function Sketch({ piece = 'set', color, print, ink = 'currentColor', detail, weight = 1.3, className, ...rest }: SketchProps) {
  const viewBox = piece === 'suit' ? '0 0 320 360' : piece === 'shorts' ? '0 0 320 240' : '0 0 320 380'
  return (
    <svg
      viewBox={viewBox}
      className={cn('sketch', className)}
      fill="none"
      stroke={ink}
      strokeWidth={weight}
      strokeLinejoin="round"
      strokeLinecap="round"
      aria-hidden="true"
      {...rest}
    >
      {piece === 'suit' && <Suit color={color} detail={detail} />}
      {piece === 'shorts' && <Shorts print={print} weight={weight} detail={detail} />}
      {piece === 'set' && (
        <>
          <g transform="translate(0 4)">
            <Suit color={color} detail={detail} />
          </g>
          <g transform="translate(41 200) scale(.744)" strokeWidth={weight / 0.744}>
            <Shorts print={print} weight={weight / 0.744} detail={detail} />
          </g>
        </>
      )}
    </svg>
  )
}
