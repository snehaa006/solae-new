import { useState, type CSSProperties } from 'react'
import { TransitionLink } from '@/app/transition'
import { Sketch } from '@/components/art/sketch'
import { Button } from '@/components/ui/button'
import { SETS } from '@/data/sets'
import { COLORS, motifPatternUrl } from '@/lib/brand'

/** The four colourways as a serif index; the arched window shows the one you are on */
export function ColourIndex() {
  const [on, setOn] = useState(0)
  const set = SETS[on]
  return (
    <section className="index on-dark" id="colours">
      <div className="wrap index__grid">
        <div>
          <p className="label" data-reveal>
            Collection 01 · Four colourways
          </p>
          <h2 className="h2" data-split>
            Choose your <em>colour.</em>
          </h2>
          <ul className="index__list">
            {SETS.map((s, i) => (
              <li key={s.slug} data-reveal>
                <TransitionLink
                  to={`/sets/${s.slug}`}
                  className={`index__row${i === on ? ' is-on' : ''}`}
                  onMouseEnter={() => setOn(i)}
                  onFocus={() => setOn(i)}
                >
                  <span className="num">{s.no}</span>
                  <span className="index__name">{s.name}</span>
                  <span className="index__dot" style={{ background: s.color }} aria-hidden="true" />
                </TransitionLink>
              </li>
            ))}
          </ul>
          <Button variant="coral" asChild className="index__cta" data-reveal>
            <TransitionLink to="/sets">Shop the sets</TransitionLink>
          </Button>
        </div>
        <div className="index__stage">
          <div className="arch index__arch" style={{ '--tint': set.tint } as CSSProperties} data-arch>
            {SETS.map((s, i) => (
              <div key={s.slug} className={`index__fig${i === on ? ' is-on' : ''}`} aria-hidden={i !== on}>
                <Sketch piece="set" color={s.color} print={s.print} ink={COLORS.berry} detail={s.ink} weight={1.1} />
              </div>
            ))}
            <span
              className="print-swatch index__swatch"
              style={{ '--print-bg': set.printBg, '--print': motifPatternUrl(set.printInk) } as CSSProperties}
              aria-hidden="true"
            />
          </div>
          <p className="index__view" aria-live="polite">
            <span>Set {set.no}</span>
            <span>{set.name}</span>
          </p>
        </div>
      </div>
    </section>
  )
}
