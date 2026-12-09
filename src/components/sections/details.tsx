import tissue from '@/assets/img/tissue.webp'
import hangTag from '@/assets/img/hang-tag.webp'
import wovenLabel from '@/assets/img/woven-label.webp'
import swimPouch from '@/assets/img/swim-pouch.webp'

const ITEMS = [
  { src: swimPouch, name: 'The swim pouch', w: 694, h: 577 },
  { src: hangTag, name: 'Hang tags', w: 1044, h: 954 },
  { src: tissue, name: 'Printed tissue', w: 1078, h: 798 },
  { src: wovenLabel, name: 'Woven label', w: 739, h: 282 },
]

/** The little things from the brand kit, on plain tiles */
export function Details() {
  return (
    <section className="wrap extras" aria-labelledby="extras-title">
      <div className="shop__head" data-reveal>
        <div>
          <p className="eyebrow">In the box</p>
          <h2 className="h2" id="extras-title">
            The little <em>details</em>
          </h2>
        </div>
      </div>
      <div className="extras__grid">
        {ITEMS.map((it) => (
          <figure key={it.name} className="extra" data-reveal>
            <div className="extra__tile">
              <img src={it.src} alt={`Solae ${it.name.toLowerCase()}`} width={it.w} height={it.h} loading="lazy" decoding="async" />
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
