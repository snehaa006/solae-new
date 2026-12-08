import tissue from '@/assets/img/tissue.webp'
import tag from '@/assets/img/hang-tag.webp'
import label from '@/assets/img/woven-label.webp'
import pouch from '@/assets/img/swim-pouch.webp'

const ITEMS = [
  { src: tissue, w: 1078, h: 798, cap: 'Tissue paper', note: 'Sealed with a sun sticker', alt: 'Shell pink tissue paper printed with crabs, stingrays and palms, sealed with a berry sun sticker' },
  { src: tag, w: 1044, h: 954, cap: 'Hang tag', note: 'Berry, with a coral back', alt: 'Berry hang tag with the stacked Solae logo, and its coral patterned back' },
  { src: label, w: 739, h: 282, cap: 'Woven label', note: 'Cream and berry', alt: 'Cream woven label with the berry Solae logo' },
  { src: pouch, w: 694, h: 577, cap: 'Swim pouch', note: 'For the wet set after', alt: 'Seafoam swim pouch with a berry zip pull and the stacked Solae logo' },
]

/** The packaging, laid out like a still life */
export function Details() {
  return (
    <section className="details wrap" id="details">
      <div className="details__head">
        <div>
          <p className="label" data-reveal>
            The details
          </p>
          <h2 className="h2" data-split>
            Wrapped in <em>sunshine.</em>
          </h2>
        </div>
        <p data-reveal>
          From the tissue paper to the swim pouch, every piece carries the crab, the stingray and the palm, in the same
          colours as the sets.
        </p>
      </div>
      <div className="details__grid">
        {ITEMS.map((it) => (
          <figure key={it.cap} className="details__item" data-reveal>
            <div className="details__tile">
              <img src={it.src} width={it.w} height={it.h} alt={it.alt} loading="lazy" decoding="async" />
            </div>
            <figcaption className="caption">
              <b>{it.cap}</b>
              <span>{it.note}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  )
}
