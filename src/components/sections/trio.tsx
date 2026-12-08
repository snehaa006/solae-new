import type { CSSProperties } from 'react'
import { Sketch } from '@/components/art/sketch'
import { COLORS } from '@/lib/brand'

const tint = (c: string) => ({ '--tint': c }) as CSSProperties

/** One-piece + shorts = the set, as three arched sketches */
export function Trio() {
  return (
    <section className="trio wrap">
      <div className="trio__head">
        <div>
          <p className="label" data-reveal>
            The set
          </p>
          <h2 className="h2" data-split>
            One-piece. Shorts. <em>One set.</em>
          </h2>
        </div>
        <p data-reveal>
          Every Solae set pairs a modest one-piece with matching shorts that go over the top. Wear them together, or mix
          colours across the collection.
        </p>
      </div>
      <div className="trio__grid">
        <figure className="trio__item">
          <div className="tile arch" style={tint(COLORS.shell)} data-arch>
            <Sketch piece="suit" data-draw />
          </div>
          <figcaption className="caption">
            <b>The one-piece</b>
            <span>Coverage</span>
          </figcaption>
        </figure>
        <figure className="trio__item">
          <div className="tile arch" style={tint(COLORS.seafoamLight)} data-arch>
            <Sketch piece="shorts" data-draw />
          </div>
          <figcaption className="caption">
            <b>The shorts</b>
            <span>Comfort</span>
          </figcaption>
        </figure>
        <figure className="trio__item">
          <div className="tile arch" style={tint(COLORS.creamDeep)} data-arch>
            <Sketch piece="set" color={COLORS.coral} print="pat-coral" data-draw />
          </div>
          <figcaption className="caption">
            <b>The set</b>
            <span>Confidence</span>
          </figcaption>
        </figure>
      </div>
    </section>
  )
}
