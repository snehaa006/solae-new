import { useRef } from 'react'
import { PalmLight } from '@/components/art/palm-light'
import { SetCard } from '@/components/sections/set-card'
import { Waitlist } from '@/components/sections/waitlist'
import { SETS } from '@/data/sets'
import { useDocumentTitle } from '@/hooks/use-document-title'
import { useReveals } from '@/hooks/use-reveals'

export function CollectionPage() {
  const ref = useRef<HTMLDivElement>(null)
  useDocumentTitle('Collection 01')
  useReveals(ref)
  return (
    <div ref={ref}>
      <section className="page-hero wrap">
        <p className="label label--dash" data-reveal>
          Collection 01 · April 2027
        </p>
        <div className="page-hero__grid">
          <h1 className="display" data-split>
            The <em>sets.</em>
          </h1>
          <p className="lede" data-reveal>
            Four colourways to start. Each set is a modest one-piece with matching shorts that go over the top.
          </p>
        </div>
      </section>

      <section className="wrap grid-sets" aria-label="Collection 01">
        {SETS.map((s) => (
          <SetCard key={s.slug} set={s} />
        ))}
      </section>

      <section className="band">
        <PalmLight tone="shell" seed={5} />
        <div>
          <p className="label" data-reveal>
            Every set, two pieces
          </p>
          <h2 className="h2" data-split>
            Modest, stylish and <em>completely your own.</em>
          </h2>
          <p className="lede" data-reveal>
            Wear them together and you are set, or mix colours across the collection.
          </p>
        </div>
      </section>

      <Waitlist />
    </div>
  )
}
