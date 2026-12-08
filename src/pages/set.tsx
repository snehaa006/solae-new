import { useRef, type CSSProperties } from 'react'
import { useLoaderData, useNavigate } from 'react-router'
import { useIntro } from '@/app/intro'
import { TransitionLink } from '@/app/transition'
import { useUI } from '@/app/ui'
import { Sketch } from '@/components/art/sketch'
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
import { getNextSet, getSet, SETS, type SwimSet } from '@/data/sets'
import { useDocumentTitle } from '@/hooks/use-document-title'
import { useReveals } from '@/hooks/use-reveals'
import { COLORS, motifPatternUrl } from '@/lib/brand'
import { gsap, reduceMotion, SplitText, useGSAP } from '@/lib/gsap'

/** Route loader for /sets/:slug — unknown slugs fall through to the 404 boundary */
export function setLoader({ params }: { params: { slug?: string } }) {
  const set = getSet(params.slug)
  if (!set) throw new Response('Set not found', { status: 404, statusText: 'Not Found' })
  return set
}

const FAQ = [
  {
    q: 'What comes in a set?',
    a: 'A modest one-piece and a pair of matching shorts that go over the top. Wear them together and you are set.',
  },
  {
    q: 'How do I find my size?',
    a: 'The full size chart arrives with Collection 01. Open the size guide to see how to measure in the meantime.',
    size: true,
  },
  { q: 'When does it launch?', a: 'Collection 01 arrives in April 2027. Join the list and we will tell you first.' },
  {
    q: 'Where will Solae be available?',
    a: 'Solae is made for teen girls across Saudi Arabia and the Gulf. Delivery details arrive with the launch.',
  },
]

const vars = (o: Record<string, string>) => o as CSSProperties

export function SetPage() {
  const set = useLoaderData() as SwimSet
  const next = getNextSet(set.slug)
  const navigate = useNavigate()
  const { openSheet } = useUI()
  const { ready, enterDelay } = useIntro()
  const ref = useRef<HTMLDivElement>(null)
  const first = useRef(true)
  const print = vars({ '--print-bg': set.printBg, '--print': motifPatternUrl(set.printInk) })
  useDocumentTitle(`${set.name} · Set ${set.no}`)
  useReveals(ref)

  // gallery + name: open on arrival, redraw whenever the colourway changes
  useGSAP(
    () => {
      if (!ready || reduceMotion) return
      const q = gsap.utils.selector(ref)
      const arriving = first.current
      first.current = false
      const d = arriving ? enterDelay() : 0
      const split = SplitText.create(q('.setp__title'), { type: 'lines', mask: 'lines', linesClass: 'line' })
      const tl = gsap.timeline({ delay: d })
      if (arriving) {
        tl.fromTo(q('.setp__main'), { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.6, ease: 'expo.inOut' }, 0)
        tl.from(q('.setp__thumb, .setp__fabric'), { y: 24, opacity: 0, duration: 1.2, stagger: 0.08 }, 0.6)
      } else {
        tl.from(q('.setp__thumb, .setp__fabric'), { opacity: 0, duration: 0.8, stagger: 0.06 }, 0)
      }
      tl.from(split.lines, { yPercent: 110, duration: 1.3 }, arriving ? 0.3 : 0)
      tl.fromTo(q('.setp__gallery [data-line]'), { drawSVG: '0%' }, { drawSVG: '100%', duration: 1.6, stagger: 0.02, ease: 'power2.inOut' }, arriving ? 0.5 : 0.05)
      tl.fromTo(q('.setp__gallery [data-fill]'), { opacity: 0 }, { opacity: 1, duration: 1, ease: 'power1.out' }, arriving ? 1.3 : 0.7)
      return () => split.revert()
    },
    { scope: ref, dependencies: [ready, set.slug], revertOnUpdate: true },
  )

  const switchTo = (slug: string) => {
    if (slug && slug !== set.slug) navigate(`/sets/${slug}`, { state: { keepScroll: true }, preventScrollReset: true })
  }

  return (
    <div ref={ref}>
      <div className="wrap crumbs">
        <Breadcrumb>
          <BreadcrumbList className="text-[12.5px] text-berry/70">
            <BreadcrumbItem>
              <BreadcrumbLink asChild className="hover:text-berry">
                <TransitionLink to="/">Home</TransitionLink>
              </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbLink asChild className="hover:text-berry">
                <TransitionLink to="/sets">Collection 01</TransitionLink>
              </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage className="text-berry">{set.name}</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
      </div>

      <section className="wrap setp">
        <div className="setp__gallery" data-manual>
          <div className="tile arch arch--frame setp__main" style={vars({ '--tint': set.tint })}>
            <Sketch piece="set" color={set.color} print={set.print} ink={COLORS.berry} detail={set.ink} weight={1} />
          </div>
          <div className="tile setp__thumb" style={vars({ '--tint': COLORS.creamDeep })}>
            <Sketch piece="suit" color={set.color} ink={COLORS.berry} detail={set.ink} weight={2} />
          </div>
          <div className="tile setp__thumb" style={vars({ '--tint': COLORS.creamDeep })}>
            <Sketch piece="shorts" print={set.print} ink={COLORS.berry} detail={set.ink} weight={2} />
          </div>
          <div className="setp__fabric" style={print} role="img" aria-label={`${set.name} print: crabs, stingrays and palms`} />
        </div>

        <div className="setp__info">
          <p className="label" data-reveal>
            Set {set.no} · One-piece + shorts
          </p>
          <div data-manual>
            <h1 className="display setp__title" key={set.slug}>
              {set.name}
            </h1>
          </div>
          <p className="setp__lede" data-reveal>
            {set.lede}
          </p>

          <div className="setp__block" data-reveal>
            <div className="setp__row">
              <p className="label">Colourway</p>
              <span>{set.name}</span>
            </div>
            <ToggleGroup type="single" value={set.slug} onValueChange={switchTo} spacing={8} aria-label="Choose a colourway" className="chips">
              {SETS.map((s) => (
                <ToggleGroupItem
                  key={s.slug}
                  value={s.slug}
                  aria-label={s.name}
                  className="chip h-[52px] w-[52px] min-w-0 rounded-none p-[5px] hover:bg-transparent aria-pressed:bg-transparent data-[state=on]:border-berry data-[state=on]:bg-transparent"
                >
                  <span style={{ background: s.color }} />
                </ToggleGroupItem>
              ))}
            </ToggleGroup>
          </div>

          <div className="setp__block" data-reveal>
            <p className="label mb-5">In the set</p>
            <ul className="grid gap-5">
              <li className="grid grid-cols-[72px_1fr] items-center gap-5">
                <div className="tile aspect-square" style={vars({ '--tint': COLORS.creamDeep })}>
                  <Sketch piece="suit" color={set.color} ink={COLORS.berry} detail={set.ink} weight={4} className="!w-[70%]" />
                </div>
                <div>
                  <p className="font-serif text-[20px] leading-tight">The one-piece</p>
                  <p className="mt-1 text-[14.5px]">A modest one-piece that gives you the coverage you want.</p>
                </div>
              </li>
              <li className="grid grid-cols-[72px_1fr] items-center gap-5">
                <div className="tile aspect-square" style={vars({ '--tint': COLORS.creamDeep })}>
                  <Sketch piece="shorts" print={set.print} ink={COLORS.berry} detail={set.ink} weight={4} className="!w-[74%]" />
                </div>
                <div>
                  <p className="font-serif text-[20px] leading-tight">Matching shorts</p>
                  <p className="mt-1 text-[14.5px]">They go over the top, made for long days at the beach and the pool.</p>
                </div>
              </li>
            </ul>
          </div>

          <div className="setp__block" data-reveal>
            <div className="setp__row">
              <p className="label">Arrives April 2027</p>
            </div>
            <WaitlistForm
              id="notify-email"
              interest={set.slug}
              cta="Notify me"
              idle="Be first to hear when this set drops."
              done={`You are on the list for ${set.name}.`}
            />
          </div>

          <Accordion type="single" collapsible className="setp__block" data-reveal>
            {FAQ.map((f) => (
              <AccordionItem key={f.q} value={f.q} className="border-b border-[var(--line)]">
                <AccordionTrigger className="py-5 font-serif text-[18px] font-normal text-berry hover:no-underline">
                  {f.q}
                </AccordionTrigger>
                <AccordionContent className="pb-5 text-[15px] text-berry/85">
                  {f.a}{' '}
                  {f.size && (
                    <button type="button" className="u-link font-normal" onClick={() => openSheet('size')}>
                      Open the size guide
                    </button>
                  )}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      <section className="next-set">
        <TransitionLink to={`/sets/${next.slug}`} className="wrap">
          <div>
            <p className="label">Next · Set {next.no}</p>
            <p className="display">{next.name}</p>
          </div>
          <div className="tile arch" style={vars({ '--tint': next.tint })}>
            <Sketch piece="set" color={next.color} print={next.print} ink={COLORS.berry} detail={next.ink} weight={2.2} />
          </div>
        </TransitionLink>
      </section>
    </div>
  )
}
