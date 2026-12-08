import { useRef, type CSSProperties } from 'react'
import { Icon } from '@/components/brand/icon'
import { SetGrid } from '@/components/sections/collection'
import { Waitlist } from '@/components/sections/waitlist'
import { useDocumentTitle } from '@/hooks/use-document-title'
import { useReveals } from '@/hooks/use-reveals'
import { COLORS } from '@/lib/brand'

export function CollectionPage() {
  const ref = useRef<HTMLDivElement>(null)
  useDocumentTitle('Collection 01')
  useReveals(ref)
  return (
    <div ref={ref}>
      <section className="page-hero">
        <div className="wrap">
          <p className="eyebrow" data-reveal>
            Collection 01 · April 2027
          </p>
          <div className="page-hero__row">
            <h1 className="page-hero__title" data-split>
              The <em>launch</em>
            </h1>
            <div className="page-hero__aside" data-reveal>
              <p>
                Four sets to start. Each one is a modest one-piece with matching shorts, in colours taken straight from
                a Gulf sunset.
              </p>
              <div className="page-hero__chips" aria-hidden="true">
                <span className="chip bg-coral"><Icon name="crab" /></span>
                <span className="chip bg-seafoam"><Icon name="stingray" /></span>
                <span className="chip bg-apricot"><Icon name="palm" /></span>
                <span className="chip bg-berry [&_svg]:fill-apricot"><Icon name="sun" /></span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="pb-[clamp(90px,11vw,160px)]">
        <div className="wrap">
          <SetGrid large />
        </div>
      </section>

      <section className="inset">
        <div className="wrap inset__grid">
          <p className="inset__eq" data-reveal>
            Every set,
            <br />
            two pieces.
          </p>
          <div className="inset__piece" data-reveal>
            <svg viewBox="0 0 300 400" style={{ '--suit': COLORS.coral, '--stitch': COLORS.berry } as CSSProperties} aria-hidden="true">
              <g filter="url(#soft-shadow)"><use href="#suit-shape" className="fill-suit" /></g>
              <use href="#suit-details" className="stitch" />
            </svg>
            <h3>The one-piece</h3>
            <p>Modest coverage, cut for swimming, splashing and everything in between.</p>
          </div>
          <div className="inset__piece" data-reveal>
            <svg viewBox="0 0 300 260" style={{ '--suit': COLORS.coral, '--stitch': COLORS.berry } as CSSProperties} aria-hidden="true">
              <g filter="url(#soft-shadow)">
                <use href="#shorts-shape" fill="url(#pat-coral)" />
                <use href="#shorts-waist" className="fill-suit" />
              </g>
              <use href="#shorts-details" className="stitch stitch--solid" />
            </svg>
            <h3>The shorts</h3>
            <p>Matching shorts go over the top, made for long days at the beach and the pool.</p>
          </div>
        </div>
      </section>

      <Waitlist />
    </div>
  )
}
