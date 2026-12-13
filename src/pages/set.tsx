import { useRef, useState } from 'react'
import { useLoaderData } from 'react-router'
import gift from '@/assets/photos/gift.webp'
import { TransitionLink } from '@/app/transition'
import { useUI } from '@/app/ui'
import { QtyBox } from '@/components/sections/bag-view'
import { Cells, useAddToBag } from '@/components/sections/product-card'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import { formatPrice, getSet, otherSets, SETS, SIZES, type Size, type SwimSet } from '@/data/sets'
import { useDocumentTitle } from '@/hooks/use-document-title'
import { useReveals } from '@/hooks/use-reveals'
import { cn } from '@/lib/utils'

/** Route loader for /sets/:slug — unknown slugs fall through to the 404 boundary */
export function setLoader({ params }: { params: { slug?: string } }) {
  const set = getSet(params.slug)
  if (!set) throw new Response('Set not found', { status: 404, statusText: 'Not Found' })
  return set
}

const GOOD_FOR = ['Pool days', 'The beach', 'Holidays']

const MORE = [
  {
    q: 'Details',
    a: 'A modest one-piece with short sleeves and a longer line, paired with matching shorts that go over the top. The shorts carry our crab, stingray and palm print.',
  },
  {
    q: 'Fit',
    a: 'Made to move in, with room to swim, splash and stay out all day. The full size chart and fit notes arrive with Collection 01.',
    size: true,
  },
  { q: 'Care', a: 'Rinse in cool fresh water after every swim and dry in the shade. Care details arrive with the final fabric.' },
  {
    q: 'Delivery',
    a: 'Solae is made for teen girls across Saudi Arabia and the Gulf. Delivery details and returns arrive with the launch in April 2027.',
  },
]

/** Colour pairs (after Acme's "Colour pairs we love"): each set's one-piece beside its print colour */
function ColourPairs({ current }: { current: string }) {
  return (
    <section className="pairs" aria-labelledby="pairs-title">
      <div className="pairs__intro" data-reveal>
        <h2 className="pairs__title" id="pairs-title">
          Colour pairs
        </h2>
        <p className="copy">
          Every set pairs two colours: the one-piece, and the crab, stingray and palm print on its shorts. Here are all
          four, side by side.
        </p>
      </div>
      {SETS.map((s) => (
        <TransitionLink
          key={s.slug}
          to={`/sets/${s.slug}`}
          className={cn('pairs__cell', s.slug === current && 'is-on')}
          data-reveal
        >
          <span className="pairs__chips">
            <span>{s.name}</span>
            <span aria-hidden="true">+</span>
            <span>{s.inkName}</span>
          </span>
          <span
            className="pairs__dot"
            style={{ background: `linear-gradient(90deg, ${s.color} 50%, ${s.ink} 50%)` }}
            aria-hidden="true"
          />
        </TransitionLink>
      ))}
    </section>
  )
}

/** Fixed bar along the foot of the page (after Acme Cups): name, colour, size with its guide, quantity, add */
function AddBar({ set }: { set: SwimSet }) {
  const addToBag = useAddToBag()
  const { openSheet } = useUI()
  const [size, setSize] = useState<Size | null>(null)
  const [qty, setQty] = useState(1)
  const [nudge, setNudge] = useState(0)

  const add = () => {
    if (!size) return setNudge((n) => n + 1)
    addToBag(set, size, qty)
    setQty(1)
  }

  return (
    <div className="atc" role="region" aria-label="Add to bag">
      <p className="atc__name">The {set.name} set</p>
      <div className="atc__colour">
        <span className="atc__label">{set.name}</span>
        <div className="atc__sw" role="group" aria-label="Colourway">
          {SETS.map((s) => (
            <TransitionLink
              key={s.slug}
              to={`/sets/${s.slug}`}
              style={{ background: s.color }}
              aria-label={s.name}
              aria-current={s.slug === set.slug ? 'true' : undefined}
            />
          ))}
        </div>
      </div>
      <div className="atc__size">
        <span className="atc__label" aria-live="polite">
          {nudge && !size ? 'Choose a size' : size ? `Size ${size}` : 'Size'}
        </span>
        <div key={nudge} className={cn('atc__sizes', nudge > 0 && !size && 'is-nudge')} role="group" aria-label="Size">
          {SIZES.map((s) => (
            <button key={s} type="button" aria-pressed={size === s} onClick={() => setSize(s)}>
              {s}
            </button>
          ))}
        </div>
        <button type="button" className="atc__guide" onClick={() => openSheet('size')}>
          Size guide
        </button>
      </div>
      <QtyBox value={qty} onChange={(n) => setQty(Math.max(1, Math.min(9, n)))} label="Quantity" />
      <button type="button" className="atc__add" onClick={add}>
        <span>Add to bag</span>
        <span>{formatPrice(set.price * qty)}</span>
      </button>
    </div>
  )
}

export function SetPage() {
  const set = useLoaderData() as SwimSet
  const { openSheet } = useUI()
  const ref = useRef<HTMLDivElement>(null)
  useDocumentTitle(`The ${set.name} set`)
  useReveals(ref, [set.slug])

  return (
    <div ref={ref} className="page page--pdp" key={set.slug}>
      <section className="pdp">
        <aside className="pdp__info" data-lenis-prevent>
          <nav className="crumbs" aria-label="Breadcrumb">
            <TransitionLink to="/">Home</TransitionLink>
            <span aria-hidden="true">/</span>
            <TransitionLink to="/sets">Shop</TransitionLink>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{set.name}</span>
          </nav>
          <h1 className="pdp__title">The {set.name} set</h1>
          <p className="pdp__price">
            {formatPrice(set.price)}
            <small>One-piece and matching shorts · Arrives April 2027</small>
          </p>
          <p className="pdp__lede">
            {set.lede} Modest by design, with short sleeves and a longer line, {set.mood}.
          </p>

          <div className="pdp__good">
            <p className="pdp__label">Good for</p>
            <ul>
              {GOOD_FOR.map((g) => (
                <li key={g}>{g}</li>
              ))}
            </ul>
          </div>

          <div className="pdp__good">
            <p className="pdp__label">In the set</p>
            <ul className="pdp__pieces">
              <li>
                <b>The one-piece</b> Modest by design, with the coverage you want.
              </li>
              <li>
                <b>Matching shorts</b> They go over the top, printed to match.
              </li>
              <li>
                <b>A swim pouch</b> Every set arrives folded in its own.
              </li>
            </ul>
          </div>

          <Accordion type="single" collapsible className="pdp__more">
            {MORE.map((f) => (
              <AccordionItem key={f.q} value={f.q} className="pdp__row">
                <AccordionTrigger className="pdp__q">{f.q}</AccordionTrigger>
                <AccordionContent className="pdp__a">
                  {f.a}{' '}
                  {f.size && (
                    <button type="button" className="underline underline-offset-4" onClick={() => openSheet('size')}>
                      Open the size guide
                    </button>
                  )}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </aside>

        <div className="pdp__media">
          <figure className="pdp__panel">
            <img src={set.photo.src} alt={set.photo.alt} fetchPriority="high" decoding="async" />
            <figcaption>The {set.name} set, laid flat</figcaption>
          </figure>
          <figure className="pdp__full">
            <img src={set.scene.src} alt={set.scene.alt} decoding="async" />
          </figure>
          <div className="pdp__two">
            <figure className={cn('pdp__shot', !set.detail && 'pdp__shot--zoom')}>
              <img
                src={set.detail?.src ?? set.photo.src}
                alt={set.detail?.alt ?? `Close up of the ${set.name} shorts and their crab, stingray and palm print`}
                loading="lazy"
                decoding="async"
              />
            </figure>
            <figure className="pdp__shot">
              <img
                src={gift}
                alt="An apricot set folded on blush tissue in a cream box, with a kraft hang tag and a berry swim pouch"
                loading="lazy"
                decoding="async"
              />
            </figure>
          </div>
        </div>
      </section>

      <ColourPairs current={set.slug} />

      <section className="wrap more-sets">
        <h2 className="more-sets__title" data-reveal>
          You may also like
        </h2>
        <Cells sets={otherSets(set.slug)} cols={3} />
      </section>

      <AddBar set={set} key={set.slug} />
    </div>
  )
}
