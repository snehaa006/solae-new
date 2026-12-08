import { useRef, useState, type CSSProperties } from 'react'
import { useLoaderData, useNavigate } from 'react-router'
import { TransitionLink } from '@/app/transition'
import { useUI } from '@/app/ui'
import { Icon } from '@/components/brand/icon'
import { Details } from '@/components/sections/details'
import { ProductGrid } from '@/components/sections/product-grid'
import { WaitlistForm } from '@/components/sections/waitlist'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/components/ui/breadcrumb'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'
import { getSet, otherSets, SETS, type SwimSet } from '@/data/sets'
import { useDocumentTitle } from '@/hooks/use-document-title'
import { useReveals } from '@/hooks/use-reveals'
import { motifPatternUrl } from '@/lib/brand'
import { cn } from '@/lib/utils'

/** Route loader for /sets/:slug — unknown slugs fall through to the 404 boundary */
export function setLoader({ params }: { params: { slug?: string } }) {
  const set = getSet(params.slug)
  if (!set) throw new Response('Set not found', { status: 404, statusText: 'Not Found' })
  return set
}

const FAQ = [
  {
    q: 'what comes in a set?',
    a: 'A modest one-piece and a pair of matching shorts that go over the top. Wear them together and you are set.',
  },
  {
    q: 'how do I find my size?',
    a: 'The full size chart arrives with Collection 01. Open the size guide to see how to measure in the meantime.',
    size: true,
  },
  { q: 'when does it launch?', a: 'Collection 01 arrives in April 2027. Join the list and we will tell you first.' },
  {
    q: 'where will solae be available?',
    a: 'Solae is made for teen girls across Saudi Arabia and the Gulf. Delivery details arrive with the launch.',
  },
]

/** Main image + thumbnails: product shot, styled shot, print close-up */
function Gallery({ set }: { set: SwimSet }) {
  const [view, setView] = useState(0)
  const print = { background: `${motifPatternUrl(set.printInk)} 0 0 / 220px auto, ${set.printBg}` } as CSSProperties
  const views = [
    { label: 'The set', node: <img src={set.photo} alt={`${set.name} swim set: one-piece and matching printed shorts`} width={900} height={1125} style={{ background: set.tint }} /> },
    { label: 'Styled', node: <img src={set.scene} alt={set.sceneAlt} width={900} height={1125} /> },
    { label: 'The print', node: <div className="pdp__print" style={print} role="img" aria-label={`${set.name} print: crabs, stingrays and palms`} /> },
  ]
  return (
    <div className="pdp__gallery">
      <div className="pdp__main" key={view}>
        {views[view].node}
      </div>
      <div className="pdp__thumbs" role="group" aria-label="Choose a view">
        {views.map((v, i) => (
          <button
            key={v.label}
            type="button"
            className={cn('pdp__thumb', view === i && 'is-on')}
            aria-pressed={view === i}
            aria-label={v.label}
            onClick={() => setView(i)}
          >
            {v.node}
          </button>
        ))}
      </div>
    </div>
  )
}

export function SetPage() {
  const set = useLoaderData() as SwimSet
  const navigate = useNavigate()
  const { openSheet } = useUI()
  const ref = useRef<HTMLDivElement>(null)
  useDocumentTitle(`${set.name} · Set ${set.no}`)
  useReveals(ref)

  const switchTo = (slug: string) => {
    if (slug && slug !== set.slug) navigate(`/sets/${slug}`, { state: { keepScroll: true }, preventScrollReset: true })
  }

  return (
    <div ref={ref}>
      <div className="wrap crumbs">
        <Breadcrumb>
          <BreadcrumbList className="text-[13px] text-berry/60">
            <BreadcrumbItem>
              <BreadcrumbLink asChild className="hover:text-berry">
                <TransitionLink to="/">home</TransitionLink>
              </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbLink asChild className="hover:text-berry">
                <TransitionLink to="/sets">collection 01</TransitionLink>
              </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage className="text-berry">{set.name.toLowerCase()}</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
      </div>

      <section className="wrap pdp">
        <Gallery key={set.slug} set={set} />

        <div className="pdp__info">
          <p className="eyebrow">set {set.no} · one-piece + shorts</p>
          <h1 className="display pdp__title" key={set.slug}>
            {set.name.toLowerCase()}
          </h1>
          <p className="pdp__when">arrives april 2027</p>
          <p className="pdp__lede">{set.lede}</p>

          <div className="pdp__block">
            <div className="pdp__row">
              <p className="eyebrow">colourway</p>
              <span>{set.name.toLowerCase()}</span>
            </div>
            <ToggleGroup
              type="single"
              value={set.slug}
              onValueChange={switchTo}
              spacing={10}
              aria-label="Choose a colourway"
              className="chips"
            >
              {SETS.map((s) => (
                <ToggleGroupItem
                  key={s.slug}
                  value={s.slug}
                  aria-label={s.name}
                  className="chip size-11 min-w-0 rounded-full p-[4px] hover:bg-transparent aria-pressed:bg-transparent data-[state=on]:border-berry data-[state=on]:bg-transparent"
                >
                  <span style={{ background: s.color }} />
                </ToggleGroupItem>
              ))}
            </ToggleGroup>
          </div>

          <div className="pdp__block">
            <p className="eyebrow">in the set</p>
            <ul className="pdp__pieces">
              <li>
                <Icon name="stingray" />
                <div>
                  <p>the one-piece</p>
                  <span>A modest one-piece that gives you the coverage you want.</span>
                </div>
              </li>
              <li>
                <Icon name="crab" />
                <div>
                  <p>matching shorts</p>
                  <span>They go over the top, made for long days at the beach and the pool.</span>
                </div>
              </li>
            </ul>
          </div>

          <div className="pdp__block">
            <WaitlistForm
              id="notify-email"
              interest={set.slug}
              cta="notify me"
              idle="Be first to hear when this set drops."
              done={`You are on the list for ${set.name}.`}
            />
          </div>

          <Accordion type="single" collapsible className="pdp__faq">
            {FAQ.map((f) => (
              <AccordionItem key={f.q} value={f.q} className="border-b border-[var(--line)]">
                <AccordionTrigger className="py-5 text-[15px] font-medium text-berry hover:no-underline">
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

      <ProductGrid label="you may also like" sets={otherSets(set.slug)} className="pdp-more" />
    </div>
  )
}
