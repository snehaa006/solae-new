import hangTag from '@/assets/img/hang-tag.webp'
import swimPouch from '@/assets/img/swim-pouch.webp'
import tissue from '@/assets/img/tissue.webp'
import wovenLabel from '@/assets/img/woven-label.webp'
import { TransitionLink } from '@/app/transition'

const DETAILS = [
  { src: swimPouch, name: 'The swim pouch', w: 694, h: 577 },
  { src: hangTag, name: 'Hang tags', w: 1044, h: 954 },
  { src: tissue, name: 'Printed tissue', w: 1078, h: 798 },
  { src: wovenLabel, name: 'Woven label', w: 739, h: 282 },
]

/** After AOI's "1 of 1": a column of words, then the little things in a row that scrolls sideways */
export function DetailsRow() {
  return (
    <section className="drow" aria-labelledby="drow-title">
      <div className="drow__copy" data-reveal>
        <p className="drow__kicker">
          <em>In the box</em>
        </p>
        <h2 className="caps-h" id="drow-title">
          Every set arrives folded in its own Solae swim pouch
        </h2>
        <p className="copy">
          With printed tissue, a hang tag and our woven label: the little things that make opening it feel like the
          first day of summer.
        </p>
        <TransitionLink to="/story" className="pill">
          Our story
        </TransitionLink>
      </div>
      <div className="drow__row">
        {DETAILS.map((d) => (
          <figure key={d.name} className="drow__item" data-reveal>
            <div className="drow__tile">
              <img src={d.src} alt={`Solae ${d.name.toLowerCase()}`} width={d.w} height={d.h} loading="lazy" decoding="async" />
            </div>
            <figcaption>{d.name}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  )
}
