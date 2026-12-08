import { useRef } from 'react'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import ladder from '@/assets/photos/ladder.webp'
import pouch from '@/assets/photos/pouch.webp'
import tote from '@/assets/photos/tote.webp'
import beach from '@/assets/photos/beach.webp'
import hero from '@/assets/photos/hero.webp'
import { Frame } from '@/components/brand/frame'
import { INSTAGRAM } from '@/components/brand/logo'
import { Sun } from '@/components/brand/sun'
import { COLORS, motifPatternUrl } from '@/lib/brand'

const PATTERN = { '--pattern': `${motifPatternUrl(COLORS.paper)} 0 0 / 300px auto` } as React.CSSProperties

const SHOTS = [
  { src: pouch, cap: 'the swim pouch', alt: 'A berry swim pouch, sunglasses and sunscreen on a striped towel', shape: 'oval' as const },
  { src: tote, cap: 'beach days', alt: 'A straw tote on the sand holding seafoam printed shorts', shape: 'arch' as const },
  { src: hero, cap: 'the berry set', alt: 'The berry set laid flat on cream linen with a straw hat', shape: 'oval' as const },
  { src: ladder, cap: 'pool days', alt: 'A pool ladder leading into clear mint water', shape: 'arch' as const },
  { src: beach, cap: 'golden hour', alt: 'Palm trees over a quiet beach at golden hour', shape: 'oval' as const },
]

/** Seafoam field, words either side of the sun, framed photos with italic captions (after the Pinterest reference) */
export function Trend() {
  const row = useRef<HTMLDivElement>(null)
  const nudge = (d: number) => {
    const el = row.current
    const card = el?.querySelector('figure')
    el?.scrollBy({ left: d * ((card?.clientWidth ?? 280) + 28), behavior: 'smooth' })
  }
  return (
    <section className="trend" style={PATTERN}>
      <div className="wrap trend__head" data-reveal>
        <p className="trend__word">see you</p>
        <Sun className="trend__sun" />
        <p className="trend__word">in the sun</p>
      </div>
      <div className="trend__wrap">
        <button type="button" className="trend__arrow trend__arrow--l" onClick={() => nudge(-1)} aria-label="Previous photos">
          <ArrowLeft />
        </button>
        <div className="trend__row" ref={row} tabIndex={0} aria-label="Photos from Solae">
          {SHOTS.map((s) => (
            <figure key={s.cap} className="trend__item" data-reveal>
              <Frame shape={s.shape}>
                <img src={s.src} alt={s.alt} loading="lazy" decoding="async" />
              </Frame>
              <figcaption>{s.cap}</figcaption>
            </figure>
          ))}
        </div>
        <button type="button" className="trend__arrow trend__arrow--r" onClick={() => nudge(1)} aria-label="Next photos">
          <ArrowRight />
        </button>
      </div>
      <div className="wrap trend__foot" data-reveal>
        <a href={INSTAGRAM.url} target="_blank" rel="noopener">
          follow <em>{INSTAGRAM.handle}</em>
        </a>
        <i />
      </div>
    </section>
  )
}
