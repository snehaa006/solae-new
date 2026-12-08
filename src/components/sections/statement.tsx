import { PalmLight } from '@/components/art/palm-light'

/** A full-bleed sunlit wall carrying one line from the brand */
export function Statement() {
  return (
    <section className="statement">
      <PalmLight tone="cream" seed={11} />
      <div>
        <p className="label" data-reveal>
          How Solae feels
        </p>
        <p className="statement__text" data-split>
          Bright, free and <em>completely your own.</em>
        </p>
      </div>
    </section>
  )
}
