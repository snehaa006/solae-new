import type { CSSProperties } from 'react'
import { motifPatternUrl } from '@/lib/brand'

/** The crab, stingray and palm print as a living swatch */
export function PrintSwatch({ ink, bg, label = 'the print', size = 200 }: { ink: string; bg: string; label?: string; size?: number }) {
  const style = { background: `${motifPatternUrl(ink)} 0 0 / ${size}px auto, ${bg}` } as CSSProperties
  return (
    <div className="print" style={style} role="img" aria-label="The Solae print: crabs, stingrays and palms">
      {label && <span className="print__label">{label}</span>}
    </div>
  )
}
