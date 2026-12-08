import { useRef, useState, type CSSProperties, type FormEvent } from 'react'
import { useLoaderData, useNavigate } from 'react-router'
import { toast } from 'sonner'
import { useIntro } from '@/app/intro'
import { TransitionLink } from '@/app/transition'
import { useUI } from '@/app/ui'
import { Icon } from '@/components/brand/icon'
import { SetIllustration } from '@/components/brand/set-illustration'
import { Sun } from '@/components/brand/sun'
import { Swatches } from '@/components/sections/swatches'
import { EMAIL_RE, joinWaitlist, sunburst } from '@/components/sections/waitlist'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/components/ui/breadcrumb'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { getNextSet, getSet, type SwimSet } from '@/data/sets'
import { useDocumentTitle } from '@/hooks/use-document-title'
import { useReveals } from '@/hooks/use-reveals'
import { finePointer, gsap, reduceMotion, useGSAP } from '@/lib/gsap'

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
  { q: 'When does it launch?', a: 'Collection 01 lands in April 2027. Join the list and we will tell you first.' },
  {
    q: 'Where will Solae be available?',
    a: 'Solae is made for teen girls across Saudi Arabia and the Gulf. Delivery details arrive with the launch.',
  },
]

export function SetPage() {
  const set = useLoaderData() as SwimSet
  const next = getNextSet(set.slug)
  const navigate = useNavigate()
  const { openSheet } = useUI()
  const { ready, enterDelay } = useIntro()
  const ref = useRef<HTMLDivElement>(null)
  const [pattern, setPattern] = useState(set.pattern)
  const [email, setEmail] = useState('')
  const [note, setNote] = useState<{ text: string; error?: boolean }>({ text: '' })
  useDocumentTitle(`Set ${set.no} ${set.name}`)
  useReveals(ref)

  /* entrance + pointer tilt */
  useGSAP(
    () => {
      if (!ready || reduceMotion) return
      const q = gsap.utils.selector(ref)
      const d = enterDelay()
      gsap
        .timeline({ delay: d })
        .from(q('.setp__stage'), { clipPath: 'inset(14% 10% 14% 10% round 28px)', duration: 1.4, ease: 'expo.out' }, 0)
        .from(q('.illo__suit-in'), { y: -120, rotate: -14, opacity: 0, duration: 1.3, ease: 'expo.out', svgOrigin: '180 220' }, 0.2)
        .from(q('.illo__shorts-in'), { x: 140, y: 40, rotate: 18, opacity: 0, duration: 1.3, ease: 'expo.out', svgOrigin: '290 380' }, 0.35)
        .from(q('.setp__peek'), { yPercent: 80, rotate: -30, duration: 1.2, ease: 'back.out(1.6)' }, 0.5)
        .from(q('.setp__ring'), { scale: 0, rotate: -90, duration: 1.1, ease: 'back.out(1.8)' }, 0.6)
        .from(q('.setp__info > *'), { y: 30, opacity: 0, duration: 1.1, stagger: 0.07 }, 0.25)

      if (!finePointer) return
      const stage = q('.setp__stage')[0] as HTMLElement
      const illo = q('.setp__illo')[0]
      const rx = gsap.quickTo(illo, 'rotationX', { duration: 1, ease: 'power3' })
      const ry = gsap.quickTo(illo, 'rotationY', { duration: 1, ease: 'power3' })
      gsap.set(illo, { transformPerspective: 1000 })
      const move = (e: PointerEvent) => {
        const r = stage.getBoundingClientRect()
        ry(((e.clientX - r.left) / r.width - 0.5) * 14)
        rx(-((e.clientY - r.top) / r.height - 0.5) * 10)
      }
      const leave = () => {
        rx(0)
        ry(0)
      }
      stage.addEventListener('pointermove', move)
      stage.addEventListener('pointerleave', leave)
      return () => {
        stage.removeEventListener('pointermove', move)
        stage.removeEventListener('pointerleave', leave)
      }
    },
    { scope: ref, dependencies: [ready] },
  )

  /* the name rises letter by letter whenever the set changes */
  useGSAP(
    () => {
      if (!ready || reduceMotion) return
      gsap.from(ref.current!.querySelectorAll('.setp__title .ch'), {
        yPercent: 110,
        rotate: 6,
        duration: 1.1,
        stagger: 0.035,
        delay: enterDelay() + 0.2,
        ease: 'expo.out',
      })
    },
    { scope: ref, dependencies: [ready, set.slug] },
  )

  /* colourway change: flip the shorts over and swap the print mid-flip */
  useGSAP(
    () => {
      if (pattern === set.pattern) return
      if (reduceMotion) return setPattern(set.pattern)
      const shorts = ref.current!.querySelector('.setp__illo .illo__shorts-in')
      gsap
        .timeline()
        .to(shorts, { scaleX: 0, duration: 0.26, ease: 'power2.in', svgOrigin: '290 380', onComplete: () => setPattern(set.pattern) })
        .to(shorts, { scaleX: 1, duration: 0.7, ease: 'back.out(2.2)', svgOrigin: '290 380' })
      gsap.fromTo(
        ref.current!.querySelector('.setp__illo .illo__suit-in'),
        { y: 0 },
        { y: -18, duration: 0.3, yoyo: true, repeat: 1, ease: 'power2.out', svgOrigin: '180 220' },
      )
      gsap.fromTo(ref.current!.querySelector('.setp__peek'), { yPercent: 0 }, { yPercent: 70, duration: 0.3, yoyo: true, repeat: 1, ease: 'power2.in' })
    },
    { scope: ref, dependencies: [set.slug] },
  )

  const switchTo = (slug: string) => {
    if (slug !== set.slug) navigate(`/sets/${slug}`, { state: { keepScroll: true } })
  }

  const notify = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (!EMAIL_RE.test(email.trim())) {
      setNote({ text: 'That email looks a little off. Mind checking it?', error: true })
      return
    }
    joinWaitlist(email.trim(), set.slug)
    setEmail('')
    setNote({ text: `You are on the list for Set ${set.no} ${set.name}.` })
    toast(`We will tell you when ${set.name} drops ☀`, { description: 'Collection 01 · April 2027' })
    const form = e.currentTarget
    const btn = form.querySelector('button')
    if (btn) {
      const f = form.getBoundingClientRect()
      const b = btn.getBoundingClientRect()
      form.style.position = 'relative'
      sunburst(form, b.left - f.left + b.width / 2, b.top - f.top + b.height / 2)
    }
  }

  return (
    <div ref={ref} className="setp-page" style={{ '--card': set.card, '--next': next.card } as CSSProperties}>
      <section className="setp">
        <div className="wrap setp__grid">
          <div className="setp__stage" data-cursor={finePointer ? set.name : undefined}>
            <SetIllustration set={set} pattern={pattern} className="setp__illo" />
            <Icon name={set.motif} className="setp__peek" />
            <svg className="setp__ring" viewBox="0 0 120 120" aria-hidden="true">
              <defs>
                <path id="ring-path" d="M60 60 m-46 0 a46 46 0 1 1 92 0 a46 46 0 1 1 -92 0" />
              </defs>
              <text>
                <textPath href="#ring-path">Collection 01 · April 2027 ·</textPath>
              </text>
              <g transform="translate(40 40) scale(.0602)">
                <Sun className="setp__ring-sun" width={664} height={664} />
              </g>
            </svg>
          </div>

          <div className="setp__info">
            <Breadcrumb>
              <BreadcrumbList className="text-[0.82rem] text-berry-soft">
                <BreadcrumbItem>
                  <BreadcrumbLink asChild className="hover:text-berry">
                    <TransitionLink to="/" label="Good morning">Home</TransitionLink>
                  </BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator />
                <BreadcrumbItem>
                  <BreadcrumbLink asChild className="hover:text-berry">
                    <TransitionLink to="/sets" label="Collection 01">Collection 01</TransitionLink>
                  </BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator />
                <BreadcrumbItem>
                  <BreadcrumbPage className="text-berry">Set {set.no}</BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>

            <p className="eyebrow mt-8 mb-0">Set {set.no} · One-piece + shorts</p>
            <h1 className="setp__title" key={set.slug} aria-label={set.name}>
              <span className="line-mask inline-block" aria-hidden="true">
                {[...set.name].map((c, i) => (
                  <span className="ch inline-block" key={i}>
                    {c === ' ' ? ' ' : c}
                  </span>
                ))}
              </span>
            </h1>
            <p className="setp__lede">{set.lede}</p>

            <div className="setp__block">
              <p className="setp__label">
                Colourway <b>{set.name}</b>
              </p>
              <Swatches value={set.slug} onChange={switchTo} label="Choose a set" size="lg" />
            </div>

            <div className="setp__block">
              <p className="setp__label">In the set</p>
              <ul className="pieces">
                <li>
                  <svg viewBox="0 0 300 400" style={{ '--suit': set.suit, '--stitch': set.stitch } as CSSProperties}>
                    <use href="#suit-shape" className="fill-suit" />
                  </svg>
                  <div>
                    <h3>One-piece</h3>
                    <p>A modest one-piece that gives you the coverage you want.</p>
                  </div>
                </li>
                <li>
                  <svg viewBox="0 0 300 260">
                    <use href="#shorts-shape" fill={`url(#${pattern})`} />
                  </svg>
                  <div>
                    <h3>Matching shorts</h3>
                    <p>They go over the top, made for long days at the beach and the pool.</p>
                  </div>
                </li>
              </ul>
            </div>

            <div className="setp__block">
              <p className="setp__label">Arrives April 2027</p>
              <form className="pill-form" onSubmit={notify} noValidate>
                <Label htmlFor="notify-email" className="sr-only">
                  Email address
                </Label>
                <Input
                  id="notify-email"
                  type="email"
                  placeholder="Your email"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  aria-invalid={!!note.error}
                  aria-describedby="notify-note"
                  className="h-12 flex-1 border-0 bg-transparent px-5 text-base text-berry shadow-none placeholder:text-berry-soft/80 focus-visible:ring-0 aria-invalid:ring-0 md:text-base"
                />
                <Button type="submit" className="w-full sm:w-auto">
                  <span className="relative">Notify me</span>
                </Button>
              </form>
              <p id="notify-note" className={`setp__form-note form-note${note.error ? ' is-error' : ''}`} aria-live="polite">
                {note.text || 'Be first to hear when this set drops.'}
              </p>
            </div>

            <Accordion type="single" collapsible className="setp__block border-t">
              {FAQ.map((f) => (
                <AccordionItem key={f.q} value={f.q} className="border-b">
                  <AccordionTrigger className="py-5 font-serif text-[1.15rem] font-normal text-berry hover:no-underline">
                    {f.q}
                  </AccordionTrigger>
                  <AccordionContent className="pb-5 text-[0.95rem] text-berry/85">
                    {f.a}{' '}
                    {f.size && (
                      <button type="button" className="u-link font-medium" onClick={() => openSheet('size')}>
                        Open the size guide
                      </button>
                    )}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </section>

      <TransitionLink
        to={`/sets/${next.slug}`}
        label={`Set ${next.no} · ${next.name}`}
        className="next-set"
        data-cursor="Next set"
      >
        <div className="wrap next-set__row">
          <div>
            <p className="eyebrow mb-3">Next · Set {next.no}</p>
            <p className="next-set__title font-serif">
              <em>{next.name}</em>
            </p>
          </div>
          <span className="next-set__arrow" aria-hidden="true">
            →
          </span>
        </div>
        <SetIllustration set={next} className="next-set__illo" />
      </TransitionLink>
    </div>
  )
}
