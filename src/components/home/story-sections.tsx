import { useRef, useState } from 'react'
import courtyard from '@/assets/photos/courtyard.webp'
import gift from '@/assets/photos/gift.webp'
import pool from '@/assets/photos/pool.webp'
import row from '@/assets/photos/sets-row.webp'
import sewing from '@/assets/photos/sewing.webp'
import sketches from '@/assets/photos/sketches.webp'
import umbrella from '@/assets/photos/umbrella.webp'
import { TransitionLink } from '@/app/transition'
import { Sun } from '@/components/brand/sun'
import { gsap, reduceMotion, ScrollTrigger, useGSAP } from '@/lib/gsap'
import { cn } from '@/lib/utils'

/** Her name, written across her picture */
const WORD = 'Ghalia'
const SCRIPT_FONT = '400 200px Allison'

/**
 * Her portrait. Drop it in as src/assets/photos/ghalia.webp (or .jpg / .png)
 * and it is picked up here; until then a sand frame holds its place.
 */
const PORTRAIT = Object.values(
  import.meta.glob<string>('/src/assets/photos/ghalia.{webp,jpg,jpeg,png}', { eager: true, import: 'default' }),
)[0]

/**
 * The founder, after John Hardy's "Handcrafted": her portrait on the left at
 * the width of two product columns, her name in handwriting that writes itself
 * across its edge, rising to the right, in step with the scroll (and unwrites
 * on the way back up). A few small lines sit at its foot on the right.
 */
export function Handwritten() {
  const ref = useRef<HTMLElement>(null)
  const svg = useRef<SVGSVGElement>(null)
  const [box, setBox] = useState<{ x: number; y: number; w: number; h: number } | null>(null)

  // measure the word once the script face is in, so the ink can cover it exactly
  useGSAP(
    () => {
      let live = true
      const measure = () => {
        const t = svg.current?.querySelector('text')
        if (!t || !live) return
        const b = t.getBBox()
        const pad = b.height * 0.12
        setBox({ x: b.x - pad, y: b.y - pad, w: b.width + pad * 2, h: b.height + pad * 2 })
      }
      const fonts = document.fonts
      if (fonts?.load) fonts.load(SCRIPT_FONT, WORD).then(measure, measure)
      else measure()
      return () => {
        live = false
      }
    },
    { scope: ref },
  )

  useGSAP(
    () => {
      if (!box || !ref.current) return
      const q = gsap.utils.selector(ref)
      const ink = q('.hand__ink')
      const full = box.w * 1.2
      if (reduceMotion) {
        gsap.set(ink, { attr: { width: full } })
        return
      }
      // the pen moves with the scroll: nothing while the portrait rises into view,
      // the whole name by the time its top nears the top of the screen
      gsap.fromTo(
        ink,
        { attr: { width: 0 } },
        {
          attr: { width: full },
          ease: 'none',
          scrollTrigger: { trigger: q('.hand__art')[0], start: 'top 70%', end: 'top 12%', scrub: 0.6 },
        },
      )
    },
    { scope: ref, dependencies: [box] },
  )

  const id = 'hand-ink'
  return (
    <section className="hand wrap" ref={ref} data-manual aria-labelledby="hand-title">
      <div className="hand__art">
        <figure className={cn('hand__media', !PORTRAIT && 'hand__media--empty')}>
          {PORTRAIT ? (
            <img src={PORTRAIT} alt="Ghalia, the founder of Solae" loading="lazy" decoding="async" />
          ) : (
            <figcaption className="hand__hold">
              <Sun className="hand__hold-sun" />
              <span>Ghalia&rsquo;s portrait</span>
            </figcaption>
          )}
        </figure>

        <svg
          ref={svg}
          className="hand__word"
          viewBox={box ? `${box.x} ${box.y} ${box.w} ${box.h}` : '0 -200 600 260'}
          aria-hidden="true"
        >
          <defs>
            <filter id={`${id}-soft`} filterUnits="userSpaceOnUse" x="-2000" y="-2000" width="6000" height="6000">
              <feGaussianBlur stdDeviation="8" />
            </filter>
            <mask id={id} maskUnits="userSpaceOnUse" x="-2000" y="-2000" width="6000" height="6000">
              {box && (
                <rect
                  className="hand__ink"
                  x={box.x - box.w * 0.1}
                  y={box.y - 40}
                  width={0}
                  height={box.h + 80}
                  fill="#fff"
                  filter={`url(#${id}-soft)`}
                />
              )}
            </mask>
          </defs>
          <text x="0" y="0" mask={box ? `url(#${id})` : undefined} style={{ opacity: box ? 1 : 0 }}>
            {WORD}
          </text>
        </svg>
      </div>

      <h2 className="sr-only" id="hand-title">
        Ghalia, founder of Solae
      </h2>
      <div className="hand__copy">
        <p>
          &ldquo;Every summer, I found myself pairing a one-piece with mismatched shorts and wishing there was something
          better. So I decided to create it.&rdquo;
        </p>
        <p className="hand__sign">Ghalia, founder</p>
        <TransitionLink to="/story" className="tl__link hand__link">
          Read her story
        </TransitionLink>
      </div>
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
    alt: 'Pencil sketches of modest swim sets on an oak table, with swatches in the four colours, scissors and a tape measure',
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
    alt: 'The four sets folded in a row on linen: berry, coral pink, seafoam and apricot',
    pos: '50% 50%',
  },
  {
    title: 'Collection 01',
    text: 'Arriving in April 2027 in four colours to start, each set folded in its own Solae swim pouch.',
    src: gift,
    alt: 'An apricot set folded on blush tissue in a cream box, with a kraft hang tag and a berry swim pouch',
  },
]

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
      const root = ref.current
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
