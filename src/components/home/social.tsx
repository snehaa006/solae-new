import { useRef } from 'react'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import arch from '@/assets/photos/arch.webp'
import ladder from '@/assets/photos/ladder.webp'
import pouch from '@/assets/photos/pouch.webp'
import tote from '@/assets/photos/tote.webp'
import poolside from '@/assets/photos/poolside.webp'
import hero from '@/assets/photos/hero.webp'
import { INSTAGRAM } from '@/components/brand/logo'
import { Swoosh } from '@/components/brand/swoosh'
import { Button } from '@/components/ui/button'

const SHOTS = [
  { src: pouch, alt: 'A berry swim pouch, sunglasses and sunscreen on a striped beach towel' },
  { src: tote, alt: 'A straw tote on the sand holding seafoam printed swim shorts and a towel' },
  { src: arch, alt: 'A white arched wall with palm shadows and a potted olive tree' },
  { src: ladder, alt: 'A pool ladder leading into clear mint water' },
  { src: poolside, alt: 'A coral pink swim set folded at the edge of a pool' },
  { src: hero, alt: 'A berry swim set laid flat on cream linen' },
]

/** @handle, a line, and a row of photos at staggered heights (after K2O) */
export function Social() {
  const row = useRef<HTMLDivElement>(null)
  const nudge = (dir: number) => {
    const el = row.current
    if (!el) return
    const card = el.querySelector('figure')
    el.scrollBy({ left: dir * ((card?.clientWidth ?? 300) + 20), behavior: 'smooth' })
  }

  return (
    <section className="social">
      <div className="wrap social__head">
        <div className="social__intro" data-reveal>
          <p className="eyebrow">{INSTAGRAM.handle}</p>
          <h2 className="display social__title">see you in the sun</h2>
          <Button asChild variant="outline" size="sm">
            <a href={INSTAGRAM.url} target="_blank" rel="noopener">
              follow us
            </a>
          </Button>
        </div>
        <div className="social__arrows" data-reveal>
          <Button variant="outline" size="icon-sm" onClick={() => nudge(-1)} aria-label="Previous photos">
            <ArrowLeft />
          </Button>
          <Button variant="outline" size="icon-sm" onClick={() => nudge(1)} aria-label="Next photos">
            <ArrowRight />
          </Button>
        </div>
      </div>
      <div className="social__row" ref={row} tabIndex={0} aria-label="Photos from Solae">
        {SHOTS.map((s, i) => (
          <figure key={i} className="social__shot" data-reveal>
            <img src={s.src} alt={s.alt} loading="lazy" decoding="async" />
          </figure>
        ))}
      </div>
      <div className="wrap social__rule" aria-hidden="true">
        <Swoosh long />
      </div>
    </section>
  )
}
