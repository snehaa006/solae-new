import { useRef } from 'react'
import courtyard from '@/assets/photos/courtyard.webp'
import pool from '@/assets/photos/pool.webp'
import row from '@/assets/photos/designs/lineup.webp'
import pouch from '@/assets/photos/pouch.webp'
import sewing from '@/assets/photos/sewing.webp'
import sketches from '@/assets/photos/sketches.webp'
import towel from '@/assets/photos/towel.webp'
import umbrella from '@/assets/photos/umbrella.webp'
import { TransitionLink } from '@/app/transition'
import { Sun } from '@/components/brand/sun'
import { GHALIA_LINES, GHALIA_VIEWBOX } from '@/components/home/ghalia-script'
import { GHALIA_PORTRAIT } from '@/data/ghalia'
import { clamp, gsap, reduceMotion, ScrollTrigger, useGSAP } from '@/lib/gsap'
import { cn } from '@/lib/utils'

/** Her portrait (see data/ghalia.ts); until it is in, a summer still life stands in for it */
const PICTURE = GHALIA_PORTRAIT
  ? { src: GHALIA_PORTRAIT, alt: 'Ghalia, the founder of Solae' }
  : { src: towel, alt: 'A striped towel, leather slides and a glass of water on warm stone at the edge of a pool, in palm shade' }

/**
 * The founder, laid out after Tilly Sveaas: a box the full width of the page,
 * her words on a quiet panel on the left and her picture filling the right
 * half, both halves square.
 *
 * Her name is written across her picture the way John Hardy writes
 * "handcrafted" across theirs: one even line, as if in marker, that runs past
 * the edge of the picture. The pen writes it as the picture comes up the
 * screen (the G, the h, the a, the l, the i, the a, then the dot) at one
 * steady speed, each stroke starting where the last one ended, and takes it
 * back off on the way up.
 */
export function Handwritten() {
  const ref = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const q = gsap.utils.selector(ref)
      const sign = q<SVGSVGElement>('.hand__sign')[0]
      const lines = q<SVGPathElement>('.hand__sign path')
      if (!sign || !lines.length) return
      const lengths = lines.map((l) => l.getTotalLength())
      const total = lengths.reduce((a, b) => a + b, 0)
      lines.forEach((l, i) => (l.style.strokeDasharray = `${lengths[i]} ${lengths[i]}`))

      // how much of the name is written, 0 to 1: one pen, one speed. A line
      // stays hidden until the pen reaches it, since a round nib would leave a
      // dot where nothing has been written yet.
      const write = (progress: number) => {
        let ink = total * clamp(progress, 0, 1)
        lines.forEach((l, i) => {
          const done = clamp(ink / lengths[i], 0, 1)
          ink -= lengths[i]
          l.style.strokeDashoffset = String(lengths[i] * (1 - done))
          l.style.visibility = done > 0 ? 'visible' : 'hidden'
        })
      }

      if (reduceMotion) {
        write(1)
        return
      }
      write(0)
      // John Hardy's range: from the name's middle at the foot of the screen to
      // its middle two fifths of the way down
      const pen = { progress: 0 }
      gsap.to(pen, {
        progress: 1,
        ease: 'none',
        onUpdate: () => write(pen.progress),
        scrollTrigger: { trigger: sign, start: 'center 100%', end: 'center 40%', scrub: true },
      })
    },
    { scope: ref },
  )

  return (
    <section className="hand" ref={ref} data-manual aria-labelledby="hand-title">
      <div className="hand__panel">
        <div className="hand__text">
          <h2 className="sr-only" id="hand-title">
            Ghalia, founder of Solae
          </h2>
          <blockquote className="hand__quote">
            <p>
              &ldquo;Every summer, I found myself pairing a one-piece with mismatched shorts and wishing there was
              something better. So I decided to create it.&rdquo;
            </p>
          </blockquote>

          <TransitionLink to="/story" className="tl__link hand__link">
            Discover our story
          </TransitionLink>
        </div>
      </div>

      <figure className="hand__media">
        <img src={PICTURE.src} alt={PICTURE.alt} loading="lazy" decoding="async" />
        <svg className="hand__sign" viewBox={GHALIA_VIEWBOX} aria-hidden="true">
          {GHALIA_LINES.map((d, i) => (
            <path key={i} d={d} />
          ))}
        </svg>
      </figure>
    </section>
  )
}

type Step = { title: string; text: string; src?: string; alt?: string; pos?: string }

/** Her story, in her words, one step at a time */
const STEPS: Step[] = [
  {
    title: 'A sketch of the sun',
    text: 'Solae began with a sketch of the sun I drew in 2024, long before I knew how to make a swimsuit.',
  },
  {
    title: 'Growing up in Saudi Arabia',
    text: 'I struggled to find swimwear that felt right for me. Most options were either fully covered or not designed with modesty in mind, and very few were both stylish and comfortable.',
    src: courtyard,
    alt: 'A whitewashed courtyard of arches in late sun, with an olive tree in a terracotta pot',
    pos: '50% 50%',
  },
  {
    title: 'Every summer',
    text: 'Every summer, I found myself pairing a one-piece with mismatched shorts and wishing there was something better.',
    src: pool,
    alt: 'The edge of a pool in sun: clear water, palm shadows, folded towels and a straw hat',
    pos: '62% 50%',
  },
  {
    title: 'So I decided to create it',
    text: 'Solae makes matching swim sets: a one-piece paired with shorts.',
    src: sketches,
    alt: 'Pencil sketches of swim sets on an oak table, with fabric swatches, scissors and a tape measure',
  },
  {
    title: 'For girls like me',
    text: 'For girls who want coverage, comfort and confidence without giving up on style.',
    src: sewing,
    alt: 'A sewing machine stitching a seam in coral pink swim fabric',
  },
  {
    title: 'Soleil',
    text: 'The name comes from soleil, the French word for sun.',
    src: umbrella,
    alt: 'Looking up into an apricot and cream striped beach umbrella against a clear sky and palms',
  },
  {
    title: 'Bright, free, your own',
    text: 'To me, it represents what summer should feel like: bright, free and completely your own.',
    src: row,
    alt: 'Ghalia’s three sets side by side: the turtle print, the stripes and the shells, each with its shorts',
    pos: '50% 50%',
  },
  {
    title: 'Collection 01',
    text: 'Arriving in April 2027 in three designs to start, each set folded in its own Solae swim pouch.',
    src: pouch,
    alt: 'A berry drawstring swim pouch, sunglasses and a folded towel on the stone edge of a pool',
  },
]

/** Holds the timeline in place while its track slides past */
function hold(root: HTMLElement) {
  const q = gsap.utils.selector(root)
  const pin = q('.tl__pin')[0] as HTMLElement
  const track = q('.tl__track')[0] as HTMLElement
  const fill = q('.tl__fill')[0] as HTMLElement
  const dots = q('.tl__dot') as HTMLElement[]
  root.classList.add('is-pinned')

  const distance = () => Math.max(0, track.scrollWidth - window.innerWidth)
  let marks: number[] = []
  const measure = () => {
    const w = track.scrollWidth
    marks = dots.map((d) => (d.offsetLeft + (d.closest('.tl__item') as HTMLElement).offsetLeft) / w)
  }
  const paint = (tip: number) => {
    // the line fills as the track slides, so its tip crosses the screen from left to right
    gsap.set(fill, { scaleX: tip })
    dots.forEach((d, i) => d.classList.toggle('is-on', tip >= marks[i] - 0.0005))
  }

  gsap.to(track, {
    x: () => -distance(),
    ease: 'none',
    scrollTrigger: {
      trigger: pin,
      start: 'top top',
      end: () => '+=' + distance(),
      pin: true,
      scrub: 0.5,
      invalidateOnRefresh: true,
      onRefresh: (self) => {
        measure()
        paint(self.progress)
      },
      onUpdate: (self) => paint(self.progress),
      // while the story is held, the navbar slides away so the frame is only the line and the steps
      onToggle: (self) => document.documentElement.classList.toggle('nav-away', self.isActive),
    },
  })
  measure()
  paint(0)

  // text above can reflow once the fonts arrive; re-measure so the hold starts on time
  const page = root.closest('main') ?? document.body
  let last = page.offsetHeight
  let raf = 0
  const ro = new ResizeObserver(() => {
    const h = page.offsetHeight
    if (Math.abs(h - last) < 2) return
    last = h
    cancelAnimationFrame(raf)
    raf = requestAnimationFrame(() => ScrollTrigger.refresh())
  })
  ro.observe(page)

  return () => {
    ro.disconnect()
    cancelAnimationFrame(raf)
    root.classList.remove('is-pinned')
    document.documentElement.classList.remove('nav-away')
  }
}

/**
 * After John Hardy's timeline: the section holds still while the steps of
 * her story slide past from right to left. A thin line runs along the top;
 * it fills in as you go, and each step's dot fills as the line reaches it.
 * Pictures sit beside their words, the words alternating high and low.
 */
export function Timeline() {
  const ref = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      if (reduceMotion || !ref.current) return
      // held on every screen; on a phone at John Hardy's phone sizes (see .tl in solae.css)
      return hold(ref.current)
    },
    { scope: ref },
  )



  return (
    <section className="tl" ref={ref} data-manual aria-labelledby="tl-title">
      <div className="tl__head">
        <p className="tl__kicker">
          <em>Our story</em>
        </p>
        <h2 className="caps-h" id="tl-title">
          From a sketch of the sun
        </h2>
        <TransitionLink to="/story" className="tl__link">
          Read her story
        </TransitionLink>
      </div>
      <div className="tl__pin">
        <div className="tl__track">
          <div className="tl__line" aria-hidden="true">
            <span className="tl__fill" />
          </div>
          <ol className="tl__list">
            {STEPS.map((s, i) => (
              <li key={s.title} className={cn('tl__item', i % 2 === 0 && 'tl__item--low')}>
                <span className="tl__dot" aria-hidden="true" />
                <h3 className="tl__title">{s.title}</h3>
                <div className="tl__body">
                  <figure className={cn('tl__pic', !s.src && 'tl__pic--sun')}>
                    {s.src ? (
                      <img src={s.src} alt={s.alt} loading="lazy" decoding="async" style={{ objectPosition: s.pos }} />
                    ) : (
                      <Sun className="tl__sun" />
                    )}
                  </figure>
                  <p className="tl__text">{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
