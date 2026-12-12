import { useCallback, useEffect, useRef, useState } from 'react'
import gift from '@/assets/photos/gift.webp'
import pool from '@/assets/photos/pool.webp'
import shore from '@/assets/photos/shore.webp'
import { TransitionLink } from '@/app/transition'
import { ShopCard, ShopGrid } from '@/components/sections/shop-card'
import { getSet, MORE_SETS, SETS } from '@/data/sets'
import { Line } from '@/components/ui/slide-line'
import { gsap, reduceMotion, useGSAP } from '@/lib/gsap'
import { cn } from '@/lib/utils'

/* ==========================================================================
   After Cocoon's home page (cocoonblanket.com), section by section, with its
   motion taken from its own script: two collections up top (a big picture
   with the title over it, beside two sets; the second one mirrored), every
   set below in titled rows, then a sideways row of reviews.
   ========================================================================== */

/** how far the collection pictures drift, as a share of their frame's height, each way */
const PARALLAX = 0.15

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

/**
 * Two collections, as Cocoon's "Best sellers" and "New arrivals": a picture
 * two columns wide with the title over it bottom left, a line of copy and an
 * outlined button bottom right, and two sets beside it (the second block
 * mirrored). The picture sits in a layer 30% taller than its frame and drifts
 * through it as the page scrolls (desktop only, as on Cocoon).
 */
export function Features() {
  const ref = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add('(min-width: 48rem) and (prefers-reduced-motion: no-preference)', () => {
        gsap.utils.toArray<HTMLElement>('.feat__par', ref.current).forEach((layer) => {
          const box = layer.closest<HTMLElement>('.feat__hero')!
          gsap.fromTo(
            layer,
            { y: () => -PARALLAX * box.offsetHeight },
            {
              y: () => PARALLAX * box.offsetHeight,
              ease: 'none',
              scrollTrigger: { trigger: box, start: 'top bottom', end: 'bottom top', scrub: true, invalidateOnRefresh: true },
            },
          )
        })
      })
      return () => mm.revert()
    },
    { scope: ref },
  )

  return (
    <section className="feat" ref={ref} aria-label="Two pairs of sets">
      {FEATURES.map((f, n) => (
        <div key={f.id} className={cn('feat__row', n % 2 === 1 && 'feat__row--flip')}>
          <div className="feat__hero">
            <div className="feat__media">
              <div className="feat__par">
                <img src={f.src} alt={f.alt} loading="lazy" decoding="async" style={{ objectPosition: f.pos }} />
              </div>
            </div>
            <div className="feat__shade" aria-hidden="true" />
            <div className="feat__over">
              <h2 className="feat__title">{f.title}</h2>
              <div className="feat__side">
                <p>{f.copy}</p>
                <TransitionLink to="/sets" className="obtn obtn--light">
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
            <TransitionLink to="/sets" className="slink">
              Shop all
              <Line />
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

/** Cocoon's arrow: a line with a chevron head (the "previous" one is mirrored in CSS) */
function Arrow() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M5 12h14m-6-6 6 6-6 6" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  )
}

/**
 * Cocoon's "Something for everyone": a heading with two arrows, then photo
 * and quote cards in a row that runs off the right edge. It is a real
 * sideways scroller with snap points, so a trackpad or a finger moves it
 * natively. The arrows scroll it one card at a time; with a mouse it can be
 * dragged, and on release it settles on the nearest card (0.4s, power4.out).
 * The cards slide in 2.5rem from the right and fade up, one after another,
 * when the section comes into view.
 */
export function Reviews() {
  const ref = useRef<HTMLElement>(null)
  const track = useRef<HTMLUListElement>(null)
  const [ends, setEnds] = useState({ prev: true, next: false })
  const [still, setStill] = useState(false)

  // one card and the gap after it
  const step = useCallback(() => {
    const t = track.current
    const first = t?.firstElementChild as HTMLElement | null
    if (!t || !first) return 0
    const gap = parseFloat(getComputedStyle(t).columnGap)
    return first.offsetWidth + (Number.isNaN(gap) ? 0 : gap)
  }, [])

  const go = (dir: number) => {
    track.current?.scrollBy({ left: dir * step(), behavior: reduceMotion ? 'auto' : 'smooth' })
  }

  useEffect(() => {
    const t = track.current
    if (!t) return

    const update = () => {
      const max = t.scrollWidth - t.clientWidth
      setEnds({ prev: t.scrollLeft <= 1, next: t.scrollLeft >= max - 1 })
    }
    const measure = () => {
      const none = t.scrollWidth - t.clientWidth <= 1
      setStill(none)
      if (none) setEnds({ prev: false, next: false })
      else update()
    }

    // drag with a mouse (touch scrolls natively)
    let dragging = false
    let moved = false
    let suppress = false
    let startX = 0
    let lastX = 0
    let settle: gsap.core.Tween | null = null

    const snap = () => {
      const s = step()
      if (s <= 0) return void t.classList.remove('is-dragging')
      const to = Math.round(t.scrollLeft / s) * s
      if (reduceMotion) {
        t.scrollLeft = to
        t.classList.remove('is-dragging')
        return
      }
      const o = { x: t.scrollLeft }
      settle = gsap.to(o, {
        x: to,
        duration: 0.4,
        ease: 'power4.out',
        onUpdate: () => void (t.scrollLeft = o.x),
        onComplete: () => {
          settle = null
          t.classList.remove('is-dragging')
        },
      })
    }
    const onMove = (e: PointerEvent) => {
      if (!dragging) return
      const x = e.clientX
      t.scrollLeft -= x - lastX
      lastX = x
      if (!moved && Math.abs(x - startX) > 4) {
        moved = true
        t.classList.add('is-dragging')
        window.getSelection()?.removeAllRanges()
      }
      if (moved) e.preventDefault()
    }
    const onUp = () => {
      if (!dragging) return
      dragging = false
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerup', onUp)
      window.removeEventListener('pointercancel', onUp)
      if (moved) {
        suppress = true
        snap()
      } else t.classList.remove('is-dragging')
    }
    const onDown = (e: PointerEvent) => {
      if (e.pointerType === 'touch' || e.button > 0) return
      settle?.kill()
      settle = null
      dragging = true
      moved = false
      suppress = false
      startX = lastX = e.clientX
      t.setPointerCapture?.(e.pointerId)
      window.addEventListener('pointermove', onMove)
      window.addEventListener('pointerup', onUp)
      window.addEventListener('pointercancel', onUp)
    }
    // a drag that ends over a card is not a click on it
    const onClick = (e: MouseEvent) => {
      if (!suppress) return
      suppress = false
      e.preventDefault()
      e.stopPropagation()
    }
    const onDragStart = (e: DragEvent) => e.preventDefault()

    t.addEventListener('scroll', update, { passive: true })
    t.addEventListener('pointerdown', onDown)
    t.addEventListener('click', onClick, true)
    t.addEventListener('dragstart', onDragStart)
    const ro = new ResizeObserver(measure)
    ro.observe(t)
    measure()
    return () => {
      t.removeEventListener('scroll', update)
      t.removeEventListener('pointerdown', onDown)
      t.removeEventListener('click', onClick, true)
      t.removeEventListener('dragstart', onDragStart)
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerup', onUp)
      window.removeEventListener('pointercancel', onUp)
      settle?.kill()
      ro.disconnect()
    }
  }, [step])

  useGSAP(
    () => {
      const items = gsap.utils.toArray<HTMLElement>('.rev__item', ref.current)
      if (reduceMotion) return void gsap.set(items, { autoAlpha: 1 })
      const rem = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16
      gsap.from(items, {
        x: 2.5 * rem,
        autoAlpha: 0,
        duration: 0.8,
        ease: 'sol',
        stagger: 0.1,
        scrollTrigger: { trigger: ref.current, start: 'top 85%', once: true },
      })
    },
    { scope: ref },
  )

  return (
    <section className={cn('rev', still && 'rev--static')} ref={ref} aria-labelledby="rev-title">
      <div className="rev__head">
        <h2 className="rev__title" id="rev-title">
          Something for every summer
        </h2>
        <div className="rev__nav">
          <button type="button" className="rev__arrow rev__arrow--prev" aria-label="Previous" disabled={ends.prev} onClick={() => go(-1)}>
            <Arrow />
          </button>
          <button type="button" className="rev__arrow" aria-label="Next" disabled={ends.next} onClick={() => go(1)}>
            <Arrow />
          </button>
        </div>
      </div>
      <ul className="rev__track" ref={track} data-lenis-prevent-horizontal>
        {TILES.map((t, i) =>
          t.kind === 'photo' ? (
            <li key={i} className="rev__item rev__item--media">
              <img src={t.src} alt={t.alt} loading="lazy" decoding="async" draggable={false} />
            </li>
          ) : (
            <li key={i} className="rev__item rev__card">
              <p className="rev__quote">
                <span className="rev__qmark" aria-hidden="true">
                  “
                </span>
                {t.quote}
                <span aria-hidden="true">”</span>
              </p>
              <div className="rev__meta">
                <p className="rev__name">Sample review</p>
                <p className="rev__label">The {getSet(t.set)!.name.toLowerCase()} set</p>
              </div>
            </li>
          ),
        )}
      </ul>
    </section>
  )
}
