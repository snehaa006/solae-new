import { useCallback, useEffect, useRef, useState, type PointerEvent as RPointerEvent } from 'react'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import gift from '@/assets/photos/gift.webp'
import pool from '@/assets/photos/pool.webp'
import shore from '@/assets/photos/shore.webp'
import { TransitionLink } from '@/app/transition'
import { ShopCard, ShopGrid } from '@/components/sections/shop-card'
import { getSet, MORE_SETS, SETS } from '@/data/sets'
import { clamp, gsap, reduceMotion, ScrollTrigger, useGSAP } from '@/lib/gsap'
import { cn } from '@/lib/utils'

/* ==========================================================================
   After Cocoon's home page: two collections up top (a big picture with the
   title over it, beside two sets; the second one mirrored), every set below
   in titled rows, then a sideways strip of reviews.
   ========================================================================== */

const FEATURES = [
  {
    id: 'golden-hour',
    title: 'Golden hour',
    copy: 'Berry and apricot, each with shorts printed in the other’s colour. For golden evenings and long afternoons.',
    cta: 'Shop golden hour',
    src: shore,
    alt: 'A coral striped towel and a straw hat on pale sand at the edge of clear turquoise water',
    pos: '50% 62%',
    sets: ['berry', 'apricot'],
  },
  {
    id: 'clear-water',
    title: 'Clear water',
    copy: 'Warm coral and cool seafoam, both with shorts in our berry crab, stingray and palm print. For the first swim of summer.',
    cta: 'Shop clear water',
    src: pool,
    alt: 'A turquoise pool in palm shade, white towels and a straw hat on the warm stone edge',
    pos: '78% 50%',
    sets: ['coral-pink', 'seafoam'],
  },
]

/** Two collections: a square picture two columns wide, its title and a button over it, two sets beside it */
export function Features() {
  return (
    <section className="feat" aria-label="Two pairs of sets">
      {FEATURES.map((f, n) => (
        <div key={f.id} className={cn('feat__row', n % 2 === 1 && 'feat__row--flip')}>
          <div className="feat__hero">
            <img src={f.src} alt={f.alt} loading="lazy" decoding="async" style={{ objectPosition: f.pos }} />
            <div className="feat__over">
              <h2 className="feat__title">{f.title}</h2>
              <div className="feat__side">
                <p>{f.copy}</p>
                <TransitionLink to="/sets" className="feat__btn">
                  {f.cta}
                </TransitionLink>
              </div>
            </div>
          </div>
          <ul className="feat__sets">
            {f.sets.map((slug) => (
              <ShopCard key={slug} set={getSet(slug)!} swap />
            ))}
          </ul>
        </div>
      ))}
    </section>
  )
}

const GROUPS = [
  { id: 'collection-01', title: 'Collection 01', sets: SETS },
  { id: 'new-colours', title: 'The new colours', sets: MORE_SETS },
]

/** Every set, in titled rows of four with "Shop all" on the right */
export function AllSets() {
  return (
    <section className="allsets" aria-label="Every set">
      {GROUPS.map((g) => (
        <div key={g.id} className="allsets__group" role="group" aria-labelledby={`grp-${g.id}`}>
          <div className="allsets__head">
            <h2 id={`grp-${g.id}`}>{g.title}</h2>
            <TransitionLink to="/sets" className="ulink">
              Shop all
            </TransitionLink>
          </div>
          <ShopGrid sets={g.sets} cols={4} swap />
        </div>
      ))}
    </section>
  )
}

/*
 * SAMPLE REVIEWS. Solae has not launched, so there are no customer reviews
 * yet. These quotes are placeholders, labelled "Sample review" on the page.
 * Replace them with real, permitted reviews (and the reviewer's name) before
 * the site goes live, or take the section out.
 */
const SAMPLE_QUOTES = [
  { quote: 'I finally have a swim set that feels like me. Covered, comfortable and still so summery.', set: 'coral-pink' },
  { quote: 'The little crab print is even cuter in person. Everyone at the beach club asked where it was from.', set: 'berry' },
  { quote: 'I love that it’s two pieces made to go together. No more hunting for shorts that match.', set: 'seafoam' },
  { quote: 'The pouch it arrived in is so pretty, I keep my sunglasses in it now.', set: 'apricot' },
  { quote: 'Soft colours, a modest cut, and it doesn’t look plain at all.', set: 'coral-pink' },
]

const PHOTOS = [
  getSet('coral-pink')!.scene,
  getSet('berry')!.scene,
  getSet('seafoam')!.scene,
  { src: gift, alt: 'A Solae set folded in printed tissue in its gift box' },
  getSet('apricot')!.scene,
]

type Tile = { kind: 'photo'; src: string; alt: string } | { kind: 'quote'; quote: string; set: string }
const TILES: Tile[] = PHOTOS.flatMap((p, i) => [
  { kind: 'photo' as const, ...p },
  { kind: 'quote' as const, ...SAMPLE_QUOTES[i] },
])

/**
 * After Cocoon's "Something for everyone": a heading with two arrows, then
 * photo and quote cards side by side running off the right edge. The arrows
 * (or a drag) move it a card at a time; the cards fade in one by one.
 */
export function Reviews() {
  const ref = useRef<HTMLElement>(null)
  const track = useRef<HTMLUListElement>(null)
  const x = useRef(0)
  const [ends, setEnds] = useState({ start: true, end: false })

  const bounds = useCallback(() => {
    const t = track.current
    if (!t) return { min: 0, step: 1 }
    const cards = t.children
    const step = cards.length > 1 ? (cards[1] as HTMLElement).offsetLeft - (cards[0] as HTMLElement).offsetLeft : 1
    const min = Math.min(0, t.parentElement!.clientWidth - t.offsetWidth)
    return { min, step }
  }, [])

  const show = useCallback((to: number, instant = false) => {
    x.current = to
    setEnds({ start: to > -2, end: to < bounds().min + 2 })
    gsap.to(track.current, { x: to, duration: instant || reduceMotion ? 0 : 0.9, ease: 'power3.out', overwrite: true })
  }, [bounds])

  // a card at a time, the last stop being flush with the right edge
  const go = (dir: number) => {
    const { min, step } = bounds()
    const at = Math.round(-x.current / step)
    show(clamp(-(at + dir) * step, min, 0))
  }

  useEffect(() => {
    const onResize = () => {
      const { min, step } = bounds()
      show(clamp(-Math.round(-x.current / step) * step, min, 0), true)
    }
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [bounds, show])

  // a sideways swipe on a trackpad slides it too, then it settles on a card
  useEffect(() => {
    const view = track.current?.parentElement
    if (!view) return
    let settle = 0
    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return
      e.preventDefault()
      e.stopPropagation() // keep the smooth page scroll out of it
      const { min, step } = bounds()
      x.current = clamp(x.current - e.deltaX, min, 0)
      gsap.set(track.current, { x: x.current })
      window.clearTimeout(settle)
      settle = window.setTimeout(() => show(clamp(-Math.round(-x.current / step) * step, min, 0)), 160)
    }
    view.addEventListener('wheel', onWheel, { passive: false })
    return () => {
      view.removeEventListener('wheel', onWheel)
      window.clearTimeout(settle)
    }
  }, [bounds, show])

  // drag with a pointer: follows the hand, resists past the ends, settles on a card
  const drag = useRef<{ id: number; x0: number; from: number; moved: boolean; v: number; t: number; last: number } | null>(null)
  const onDown = (e: RPointerEvent) => {
    if (e.button !== 0) return
    drag.current = { id: e.pointerId, x0: e.clientX, from: x.current, moved: false, v: 0, t: e.timeStamp, last: e.clientX }
  }
  const onMove = (e: RPointerEvent) => {
    const d = drag.current
    if (!d || d.id !== e.pointerId) return
    const dx = e.clientX - d.x0
    if (!d.moved && Math.abs(dx) < 6) return
    if (!d.moved) {
      d.moved = true
      ;(e.currentTarget as HTMLElement).setPointerCapture(e.pointerId)
    }
    const dt = Math.max(1, e.timeStamp - d.t)
    d.v = (e.clientX - d.last) / dt
    d.t = e.timeStamp
    d.last = e.clientX
    const { min } = bounds()
    let to = d.from + dx
    if (to > 0) to *= 0.35
    if (to < min) to = min + (to - min) * 0.35
    x.current = to
    gsap.set(track.current, { x: to })
  }
  const onUp = () => {
    const d = drag.current
    drag.current = null
    if (!d || !d.moved) return
    const { min, step } = bounds()
    const moved = x.current - d.from
    let at = -x.current / step
    // a flick or a firm pull moves on a card even if it did not cross half way
    at = moved < -40 || d.v < -0.4 ? Math.ceil(at) : moved > 40 || d.v > 0.4 ? Math.floor(at) : Math.round(at)
    show(clamp(-at * step, min, 0))
  }

  useGSAP(
    () => {
      setEnds({ start: true, end: bounds().min > -2 })
      if (reduceMotion) return
      const cards = gsap.utils.toArray<HTMLElement>('.rev__card', ref.current)
      gsap.set(cards, { opacity: 0 })
      ScrollTrigger.create({
        trigger: track.current,
        start: 'top 82%',
        once: true,
        onEnter: () => gsap.to(cards, { opacity: 1, duration: 0.8, stagger: 0.1, ease: 'power1.out' }),
      })
    },
    { scope: ref },
  )

  return (
    <section className="rev" ref={ref} aria-labelledby="rev-title">
      <div className="rev__head">
        <h2 className="rev__title" id="rev-title">
          Something for every summer
        </h2>
        <div className="rev__arrows">
          <button type="button" aria-label="Previous reviews" disabled={ends.start} onClick={() => go(-1)}>
            <ArrowLeft strokeWidth={1.4} />
          </button>
          <button type="button" aria-label="Next reviews" disabled={ends.end} onClick={() => go(1)}>
            <ArrowRight strokeWidth={1.4} />
          </button>
        </div>
      </div>
      <div
        className="rev__view"
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerCancel={onUp}
        onDragStart={(e) => e.preventDefault()}
      >
        <ul className="rev__track" ref={track}>
          {TILES.map((t, i) =>
            t.kind === 'photo' ? (
              <li key={i} className="rev__card rev__card--photo">
                <img src={t.src} alt={t.alt} loading="lazy" decoding="async" draggable={false} />
              </li>
            ) : (
              <li key={i} className="rev__card rev__card--quote">
                <blockquote>
                  <p>“{t.quote}”</p>
                </blockquote>
                <p className="rev__who">
                  <span>Sample review</span>
                  <small>The {getSet(t.set)!.name.toLowerCase()} set</small>
                </p>
              </li>
            ),
          )}
        </ul>
      </div>
    </section>
  )
}
