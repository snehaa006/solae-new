import { useRef, useState } from 'react'
import { useLoaderData } from 'react-router'
import pouch from '@/assets/photos/pouch.webp'
import { TransitionLink } from '@/app/transition'
import { useUI } from '@/app/ui'
import { ShopRow } from '@/components/home/shop-row'
import { Details } from '@/components/sections/details'
import { useAddToBag } from '@/components/sections/product-card'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import { Button } from '@/components/ui/button'
import { formatPrice, getSet, otherSets, SETS, SIZES, type Size, type SwimSet } from '@/data/sets'
import { useDocumentTitle } from '@/hooks/use-document-title'
import { useReveals } from '@/hooks/use-reveals'

/** Route loader for /sets/:slug — unknown slugs fall through to the 404 boundary */
export function setLoader({ params }: { params: { slug?: string } }) {
  const set = getSet(params.slug)
  if (!set) throw new Response('Set not found', { status: 404, statusText: 'Not Found' })
  return set
}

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

/** Four pictures, two by two (after John Hardy): the set on linen, out in the sun, its print up close, the pouch */
function Gallery({ set }: { set: SwimSet }) {
  return (
    <div className="pdp__gallery">
      <figure className="pdp__shot">
        <img src={set.photo.src} alt={set.photo.alt} fetchPriority="high" decoding="async" />
      </figure>
      <figure className="pdp__shot">
        <img src={set.scene.src} alt={set.scene.alt} decoding="async" />
      </figure>
      <figure className="pdp__shot pdp__shot--print">
        <img src={set.photo.src} alt={`Close up of the ${set.name} shorts and their crab, stingray and palm print`} loading="lazy" decoding="async" />
      </figure>
      <figure className="pdp__shot">
        <img
          src={pouch}
          alt="A berry drawstring swim pouch on sunlit stone by the pool, with sunglasses, a towel and sunscreen"
          loading="lazy"
          decoding="async"
        />
      </figure>
    </div>
  )
}

export function SetPage() {
  const set = useLoaderData() as SwimSet
  const { openSheet } = useUI()
  const addToBag = useAddToBag()
  const ref = useRef<HTMLDivElement>(null)
  const [size, setSize] = useState<Size | null>(null)
  const [nudge, setNudge] = useState(false)
  useDocumentTitle(`The ${set.name} set`)
  useReveals(ref, [set.slug])

  const add = () => {
    if (!size) return setNudge(true)
    addToBag(set, size)
  }

  return (
    <div ref={ref} className="page" key={set.slug}>
      <section className="wrap pdp">
        <Gallery set={set} />

        <div className="pdp__info">
          <nav className="crumbs" aria-label="Breadcrumb">
            <TransitionLink to="/">Home</TransitionLink>
            <span aria-hidden="true">/</span>
            <TransitionLink to="/sets">Shop</TransitionLink>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{set.name}</span>
          </nav>
          <p className="pdp__kicker">New · Arrives April 2027</p>
          <h1 className="pdp__title">The {set.name} set</h1>
          <p className="pdp__price">
            {formatPrice(set.price)} <small>One-piece and shorts</small>
          </p>
          <p className="lede">{set.lede}</p>

          <div className="pdp__block">
            <div className="pdp__row">
              <p className="pdp__label">
                Colour: <b>{set.name}</b>
              </p>
            </div>
            <div className="swatches" role="group" aria-label="Choose a colourway">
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

          <div className="pdp__block">
            <div className="pdp__row">
              <p className="pdp__label">
                Size: <b>{size ?? 'Choose one'}</b>
              </p>
              <button type="button" className="size-link" onClick={() => openSheet('size')}>
                Size guide
              </button>
            </div>
            <div className="sizes" role="group" aria-label="Choose a size">
              {SIZES.map((s) => (
                <button
                  key={s}
                  type="button"
                  aria-pressed={size === s}
                  onClick={() => {
                    setSize(s)
                    setNudge(false)
                  }}
                >
                  {s}
                </button>
              ))}
            </div>
            <p className="text-[12.5px] text-berry/55" aria-live="polite">
              {nudge ? 'Pick a size first, then add it to your bag.' : 'Sizes are a guide until the chart arrives at launch.'}
            </p>
          </div>

          <div className="pdp__actions">
            <Button size="lg" onClick={add}>
              {size ? `Add to bag · ${formatPrice(set.price)}` : 'Add to bag'}
            </Button>
            <Button size="lg" variant="outline" onClick={() => openSheet('waitlist')}>
              Notify me at launch
            </Button>
          </div>
          <p className="pdp__note">Every set arrives folded in its own Solae swim pouch.</p>

          <div className="pdp__block">
            <p className="pdp__label">In the set</p>
            <ul className="pdp__pieces">
              <li>
                <b>The one-piece</b>
                Modest by design, with the coverage you want.
              </li>
              <li>
                <b>Matching shorts</b>
                They go over the top, printed to match.
              </li>
            </ul>
          </div>

          <Accordion type="single" collapsible className="border-t border-[var(--line)]">
            {MORE.map((f) => (
              <AccordionItem key={f.q} value={f.q} className="border-b border-[var(--line)]">
                <AccordionTrigger className="py-5 text-[14px] font-normal tracking-[-.005em] text-berry hover:no-underline">
                  {f.q}
                </AccordionTrigger>
                <AccordionContent className="pb-5 text-[14.5px] text-berry/75">
                  {f.a}{' '}
                  {f.size && (
                    <button type="button" className="font-medium underline underline-offset-4" onClick={() => openSheet('size')}>
                      Open the size guide
                    </button>
                  )}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      <Details />

      <ShopRow
        eyebrow="Complete the collection"
        title={
          <>
            You may <em>also like</em>
          </>
        }
        sets={otherSets(set.slug)}
      />
    </div>
  )
}
