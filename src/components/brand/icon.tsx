import type { SVGProps } from 'react'
import { LETTERS, MOTIFS, type MotifName } from '@/lib/brand'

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

/** The wordmark as five live letters, so each can be animated on its own (`.wl`) */
export function WordmarkLetters({ className, title }: { className?: string; title?: string }) {
  return (
    <svg
      viewBox="0 0 1243 415"
      fill="currentColor"
      className={className}
      role={title ? 'img' : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      overflow="visible"
    >
      {(['S', 'O', 'L', 'A', 'E'] as const).map((l) => (
        <g key={l} className="wl">
          <path d={LETTERS[l]} />
        </g>
      ))}
    </svg>
  )
}
