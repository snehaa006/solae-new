import tissue from '@/assets/img/tissue.webp'
import hangTag from '@/assets/img/hang-tag.webp'
import wovenLabel from '@/assets/img/woven-label.webp'
import swimPouch from '@/assets/img/swim-pouch.webp'
import { COLORS } from '@/lib/brand'

const ITEMS = [
  { src: swimPouch, name: 'the swim pouch', tint: '#E3F1EA', w: 694, h: 577 },
  { src: hangTag, name: 'hang tags', tint: '#F6EDE2', w: 1044, h: 954 },
  { src: tissue, name: 'printed tissue', tint: COLORS.shell, w: 1078, h: 798 },
  { src: wovenLabel, name: 'woven label', tint: '#F3E9DC', w: 739, h: 282 },
]

/** The little things from the brand kit, on soft tiles */
export function Details() {
  return (
    <section className="wrap extras" aria-labelledby="extras-title">
      <div className="shop__head" data-reveal>
        <div>
          <p className="eyebrow">in the box</p>
          <h2 className="h2" id="extras-title">
            the little <em>details</em>
          </h2>
        </div>
      </div>
      <div className="extras__grid">
        {ITEMS.map((it) => (
          <figure key={it.name} className="extra" data-reveal>
            <div className="extra__tile" style={{ background: it.tint }}>
              <img src={it.src} alt={`Solae ${it.name}`} width={it.w} height={it.h} loading="lazy" decoding="async" />
            </div>
            <figcaption>
              <p>{it.name}</p>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  )
}
