import type { SVGProps } from 'react'
import { MOTIFS, type MotifName } from '@/lib/brand'

type IconProps = SVGProps<SVGSVGElement> & { name: MotifName }

/** Brand motif (crab, stingray, palm, sun) from the inline sprite */
export function Icon({ name, ...rest }: IconProps) {
  return (
    <svg viewBox={MOTIFS[name].viewBox} fill="currentColor" aria-hidden="true" {...rest}>
      <use href={`#i-${name}`} />
    </svg>
  )
}

export function Wordmark(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 1243 415" fill="currentColor" aria-hidden="true" {...props}>
      <use href="#i-wordmark" />
    </svg>
  )
}
