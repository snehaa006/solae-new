import pool from '@/assets/photos/pool.webp'
import poolside from '@/assets/photos/poolside.webp'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'

const PIECES = [
  {
    id: 'one-piece',
    tab: 'the one-piece',
    eyebrow: 'coverage meets',
    title: 'comfort',
    items: [
      { t: 'Modest by design', d: 'A one-piece that gives you the coverage you want.' },
      { t: 'Made for the water', d: 'For swimming, splashing and long days in the sun.' },
      { t: 'Four colourways', d: 'Berry, coral pink, seafoam and apricot.' },
    ],
  },
  {
    id: 'shorts',
    tab: 'the shorts',
    eyebrow: 'wear them together',
    title: 'and you are set',
    items: [
      { t: 'Over the top', d: 'Matching shorts that go over the one-piece.' },
      { t: 'Printed to match', d: 'Crabs, stingrays and palms in every colourway.' },
      { t: 'Beach to pool', d: 'Made for long days at the beach and the pool.' },
    ],
  },
]

/** Full-bleed water, a polaroid, and a white card with pill tabs (after K2O) */
export function Feature() {
  return (
    <section className="feature">
      <div className="feature__bg">
        <img src={pool} alt="" loading="lazy" decoding="async" data-zoom />
      </div>
      <div className="wrap feature__inner">
        <figure className="polaroid feature__photo" data-reveal>
          <img
            src={poolside}
            alt="A coral pink swim set folded on a white towel at the edge of a pool, beside a straw hat"
            width={900}
            height={1125}
            loading="lazy"
            decoding="async"
          />
        </figure>
        <div className="feature__card" data-reveal>
          <Tabs defaultValue="one-piece">
            <TabsList aria-label="Pieces in a set">
              {PIECES.map((p) => (
                <TabsTrigger key={p.id} value={p.id}>
                  {p.tab}
                </TabsTrigger>
              ))}
            </TabsList>
            {PIECES.map((p) => (
              <TabsContent key={p.id} value={p.id} className="feature__panel">
                <p className="eyebrow">{p.eyebrow}</p>
                <h2 className="h2 feature__title">{p.title}</h2>
                <dl className="feature__list">
                  {p.items.map((it) => (
                    <div key={it.t}>
                      <dt>{it.t}</dt>
                      <dd>{it.d}</dd>
                    </div>
                  ))}
                </dl>
              </TabsContent>
            ))}
          </Tabs>
        </div>
      </div>
    </section>
  )
}
