import { useRef, useState } from 'react'
import { useLoaderData } from 'react-router'
import hero from '@/assets/photos/hero.webp'
import pouch from '@/assets/photos/pouch.webp'
import tote from '@/assets/photos/tote.webp'
import { TransitionLink } from '@/app/transition'
import { useUI } from '@/app/ui'
import { Icon } from '@/components/brand/icon'
import { Stage } from '@/components/brand/stage'
import { Sun } from '@/components/brand/sun'
import { PrintSwatch } from '@/components/brand/print-swatch'
import { ShopRow } from '@/components/home/shop-row'
import { Details } from '@/components/sections/details'
import { useAddToBag } from '@/components/sections/product-card'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import { Button, Roll } from '@/components/ui/button'
import { formatPrice, getSet, otherSets, SETS, SIZES, type Size, type SwimSet } from '@/data/sets'
import { useDocumentTitle } from '@/hooks/use-document-title'
import { useReveals } from '@/hooks/use-reveals'

/** Route loader for /sets/:slug — unknown slugs fall through to the 404 boundary */
export function setLoader({ params }: { params: { slug?: string } }) {
  const set = getSet(params.slug)
  if (!set) throw new Response('Set not found', { status: 404, statusText: 'Not Found' })
  return set
}

/** a styled photo per set (placeholders until the campaign shoot) */
const SCENES: Record<string, { src: string; alt: string }> = {
  berry: { src: hero, alt: 'The berry set laid flat on cream linen beside a straw hat and sunglasses, in palm shadow' },
  'coral-pink': { src: pouch, alt: 'A berry Solae swim pouch, sunglasses and sunscreen on a striped beach towel' },
  seafoam: { src: tote, alt: 'Seafoam printed shorts tucked into a straw tote on the sand' },
  apricot: { src: pouch, alt: 'A berry Solae swim pouch, sunglasses and sunscreen on a striped beach towel' },
}

const MORE = [
  {
    q: 'details',
    a: 'A modest one-piece with short sleeves and a longer line, paired with matching shorts that go over the top. The shorts carry our crab, stingray and palm print.',
  },
  {
    q: 'fit',
    a: 'Made to move in, with room to swim, splash and stay out all day. The full size chart and fit notes arrive with Collection 01.',
    size: true,
  },
  { q: 'care', a: 'Rinse in cool fresh water after every swim and dry in the shade. Care details arrive with the final fabric.' },
  {
    q: 'delivery',
    a: 'Solae is made for teen girls across Saudi Arabia and the Gulf. Delivery details and returns arrive with the launch in April 2027.',
  },
]

function Gallery({ set }: { set: SwimSet }) {
  const scene = SCENES[set.slug]
  return (
    <div className="pdp__gallery">
      <figure className="pdp__shot pdp__shot--wide">
        <Stage set={set} eager />
      </figure>
      <figure className="pdp__shot">
        <Stage set={set} crop="top" alt={`Close up of the ${set.name} one-piece`} />
      </figure>
      <figure className="pdp__shot">
        <Stage set={set} crop="shorts" bare alt={`Close up of the ${set.name} shorts and their print`} />
      </figure>
      <figure className="pdp__shot">
        <PrintSwatch ink={set.printInk} bg={set.printBg} size={240} label={`${set.name.toLowerCase()} print`} />
      </figure>
      <figure className="pdp__shot">
        <img src={scene.src} alt={scene.alt} loading="lazy" decoding="async" />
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
      <section className="wrap pdp" data-float-hide>
        <Gallery set={set} />

        <div className="pdp__info">
          <nav className="crumbs !mb-2" aria-label="Breadcrumb">
            <TransitionLink to="/">home</TransitionLink>
            <span aria-hidden="true">/</span>
            <TransitionLink to="/sets">shop</TransitionLink>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{set.name.toLowerCase()}</span>
          </nav>
          <p className="eyebrow">set {set.no} · new · arrives april 2027</p>
          <h1 className="pdp__title">
            the <em>{set.name.toLowerCase()}</em> set
          </h1>
          <p className="pdp__price">
            {formatPrice(set.price)} <small>One-piece and shorts</small>
          </p>
          <p className="lede">{set.lede}</p>

          <div className="pdp__block">
            <div className="pdp__row">
              <p className="eyebrow">
                colour: <b>{set.name.toLowerCase()}</b>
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
              <p className="eyebrow">
                size: <b>{size ?? 'choose one'}</b>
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
            <p className="text-[12.5px] text-berry/60" aria-live="polite">
              {nudge ? 'Pick a size first, then add it to your bag.' : 'Sizes are a guide until the chart arrives at launch.'}
            </p>
          </div>

          <div className="pdp__actions">
            <Button size="lg" onClick={add}>
              <Roll>{size ? `Add to bag · ${formatPrice(set.price)}` : 'Add to bag'}</Roll>
            </Button>
            <Button size="lg" variant="outline" onClick={() => openSheet('waitlist')}>
              <Roll>Notify me at launch</Roll>
            </Button>
          </div>
          <p className="pdp__note">
            <Sun /> Every set arrives folded in its own Solae swim pouch.
          </p>

          <div className="pdp__block">
            <p className="eyebrow">in the set</p>
            <ul className="pdp__pieces">
              <li>
                <Icon name="stingray" />
                <div>
                  <b>the one-piece</b>
                  Modest by design, with the coverage you want.
                </div>
              </li>
              <li>
                <Icon name="crab" />
                <div>
                  <b>matching shorts</b>
                  They go over the top, printed to match.
                </div>
              </li>
            </ul>
          </div>

          <Accordion type="single" collapsible className="border-t border-[var(--line)]">
            {MORE.map((f) => (
              <AccordionItem key={f.q} value={f.q} className="border-b border-[var(--line)]">
                <AccordionTrigger className="py-5 text-[11px] font-medium tracking-[.18em] text-berry uppercase hover:no-underline">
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
            you may <em>also like</em>
          </>
        }
        sets={otherSets(set.slug)}
      />
    </div>
  )
}
