import { useRef, useState } from 'react'
import courtyard from '@/assets/photos/courtyard.webp'
import gift from '@/assets/photos/gift.webp'
import pouch from '@/assets/photos/pouch.webp'
import row from '@/assets/photos/sets-row.webp'
import sewing from '@/assets/photos/sewing.webp'
import sketches from '@/assets/photos/sketches.webp'
import swatches from '@/assets/photos/swatches.webp'
import towel from '@/assets/photos/towel.webp'
import water from '@/assets/photos/water.webp'
import hangTag from '@/assets/img/hang-tag.webp'
import swimPouch from '@/assets/img/swim-pouch.webp'
import tissue from '@/assets/img/tissue.webp'
import wovenLabel from '@/assets/img/woven-label.webp'
import { TransitionLink } from '@/app/transition'
import { Lockup } from '@/components/sections/closing'
import { Cells } from '@/components/sections/product-card'
import { formatPrice, getSet, SETS } from '@/data/sets'
import { gsap, reduceMotion, useGSAP } from '@/lib/gsap'
import { cn } from '@/lib/utils'

const berry = getSet('berry')!
const seafoam = getSet('seafoam')!
const apricot = getSet('apricot')!

/** After AOI's "Collectibles not collections": an italic line, colour tabs, then the sets */
export function CollectionRow() {
  const [colour, setColour] = useState<string | null>(null)
  return (
    <section className="wrap colrow" aria-labelledby="colrow-title">
      <div className="colrow__head">
        <h2 className="colrow__label" id="colrow-title">
          Two pieces, one set.
        </h2>
        <div className="tabs" role="group" aria-label="Show a colour">
          <button type="button" aria-pressed={!colour} onClick={() => setColour(null)}>
            All
          </button>
          {SETS.map((s) => (
            <button key={s.slug} type="button" aria-pressed={colour === s.slug} onClick={() => setColour(s.slug)}>
              {s.name}
            </button>
          ))}
        </div>
      </div>
      <Cells sets={SETS} dim={(s) => !!colour && s.slug !== colour} />
    </section>
  )
}

/**
 * After AOI's black "Skirts" section: on berry, three pictures in a row; as
 * you scroll the first grows to fill the height and the words arrive.
 */
export function Feature() {
  const ref = useRef<HTMLElement>(null)
  useGSAP(
    () => {
      if (reduceMotion) return
      const q = gsap.utils.selector(ref)
      const mm = gsap.matchMedia()
      mm.add('(min-width: 861px)', () => {
        gsap
          .timeline({
            scrollTrigger: { trigger: ref.current, start: 'top top', end: 'bottom bottom', scrub: 0.6 },
            defaults: { ease: 'none' },
          })
          .fromTo(q('.feat__main'), { clipPath: 'inset(46% 34% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1 }, 0)
          .fromTo(q('.feat__main img'), { scale: 1.3 }, { scale: 1, duration: 1 }, 0)
          .fromTo(q('.feat__side figure'), { yPercent: 70 }, { yPercent: 0, duration: 1, stagger: 0.08 }, 0)
          .fromTo(q('.feat__copy > *'), { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.3, stagger: 0.06 }, 0.62)
      })
      return () => mm.revert()
    },
    { scope: ref },
  )

  return (
    <section className="feat" ref={ref} data-manual aria-labelledby="feat-title">
      <div className="feat__stage">
        <figure className="feat__main">
          <img src={berry.scene.src} alt={berry.scene.alt} loading="lazy" decoding="async" />
        </figure>
        <div className="feat__side">
          <figure>
            <img src={berry.photo.src} alt={berry.photo.alt} loading="lazy" decoding="async" />
          </figure>
          <figure>
            <img src={berry.detail!.src} alt={berry.detail!.alt} loading="lazy" decoding="async" />
          </figure>
          <div className="feat__copy">
            <h2 className="caps-h" id="feat-title">
              The berry set
            </h2>
            <p className="copy">
              A deep berry one-piece swimsuit, paired with matching swim shorts in our apricot
              crab, stingray and palm print. For golden evenings by the water.
            </p>
            <TransitionLink to="/sets/berry" className="pill pill--light">
              Shop now
            </TransitionLink>
          </div>
        </div>
      </div>
    </section>
  )
}

function Caption({ name, note }: { name: string; note: string }) {
  return (
    <figcaption className="cap">
      <em>{name}</em>
      <span>{note}</span>
    </figcaption>
  )
}

/** After AOI's "A new wave": a narrow column of words beside one wide picture, then two more, staggered */
export function Editorial() {
  return (
    <>
      <section className="wrap edit" aria-labelledby="edit-title">
        <div className="edit__copy" data-reveal>
          <h2 className="caps-h" id="edit-title">
            First swim of summer
          </h2>
          <p className="copy">
            Sunny colours and a little sparkle. Every Solae set pairs a modest one-piece with matching shorts that go
            over the top, so you can jump in and stay out all day.
          </p>
          <TransitionLink to="/sets" className="pill">
            Shop the sets
          </TransitionLink>
        </div>
        <figure className="edit__wide" data-reveal>
          <TransitionLink to="/sets" className="edit__img" tabIndex={-1}>
            <img src={row} alt="The four sets hanging in a row by the pool: berry, coral pink, seafoam and apricot swimsuits, each with its printed swim shorts" loading="lazy" decoding="async" data-zoom />
          </TransitionLink>
          <Caption name="Collection 01, in four colourways" note={`Berry, coral pink, seafoam, apricot · ${formatPrice(berry.price)}`} />
        </figure>
      </section>

      <section className="wrap stag" aria-label="Two of the sets">
        <figure className="stag__a" data-reveal>
          <TransitionLink to="/sets/seafoam" className="edit__img" tabIndex={-1}>
            <img src={seafoam.scene.src} alt={seafoam.scene.alt} loading="lazy" decoding="async" data-zoom />
          </TransitionLink>
          <Caption name="The seafoam set" note={formatPrice(seafoam.price)} />
          <p className="copy">
            A cool seafoam one-piece, paired with matching shorts in our berry crab, stingray and palm print. For clear
            water.
          </p>
        </figure>
        <figure className="stag__b" data-reveal>
          <TransitionLink to="/sets/apricot" className="edit__img edit__img--sand" tabIndex={-1}>
            <img src={apricot.photo.src} alt={apricot.photo.alt} loading="lazy" decoding="async" data-zoom />
          </TransitionLink>
          <Caption name="The apricot set" note={formatPrice(apricot.price)} />
          <p className="copy">A sunny apricot one-piece with berry-printed shorts, for long afternoons.</p>
          <TransitionLink to="/sets/apricot" className="pill">
            Shop apricot
          </TransitionLink>
        </figure>
      </section>
    </>
  )
}

const STRIP = [
  ...['berry', 'coral-pink', 'seafoam', 'apricot'].map((slug) => {
    const s = getSet(slug)!
    return { label: s.name, to: `/sets/${slug}`, src: s.scene.src }
  }),
  { label: 'The pouch', to: '/sets', src: pouch },
  { label: 'Our story', to: '/story', src: courtyard },
]

/** After AOI's row of categories: tall pictures side by side; the one you point at opens wider */
export function Strip() {
  const [on, setOn] = useState(0)
  return (
    <section className="strip-wrap" aria-label="Explore">
      <div className="strip" onMouseLeave={() => setOn(0)}>
        {STRIP.map((t, i) => (
          <TransitionLink
            key={t.label}
            to={t.to}
            className={cn('strip__item', on === i && 'is-on')}
            onMouseEnter={() => setOn(i)}
            onFocus={() => setOn(i)}
          >
            <span className="strip__media">
              <img src={t.src} alt="" loading="lazy" decoding="async" />
            </span>
            <span className="strip__label">{t.label}</span>
            <span className="strip__more">Explore</span>
          </TransitionLink>
        ))}
      </div>
    </section>
  )
}

/** After AOI's held picture with the logo: the water stays while a few lines arrive over it */
export function Still() {
  const ref = useRef<HTMLElement>(null)
  useGSAP(
    () => {
      if (reduceMotion) return
      const q = gsap.utils.selector(ref)
      gsap
        .timeline({
          scrollTrigger: { trigger: ref.current, start: 'top bottom', end: 'bottom bottom', scrub: 0.6 },
          defaults: { ease: 'none' },
        })
        .fromTo(q('.still__media img'), { scale: 1.25 }, { scale: 1, duration: 1 }, 0)
        .fromTo(q('.still .lockup__sun'), { rotate: -90 }, { rotate: 0, duration: 1 }, 0)
        .fromTo(q('.still__lines'), { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.3 }, 0.62)
    },
    { scope: ref },
  )
  return (
    <section className="still" ref={ref} data-manual aria-label="Solae">
      <div className="still__stage">
        <div className="still__media">
          <img src={water} alt="Looking down into clear turquoise pool water, sun rippling over the tiles and a palm shadow" loading="lazy" decoding="async" />
        </div>
        <p className="still__lines">
          A swim label for teen girls across Saudi Arabia and the Gulf. Every set is two pieces made to be worn
          together, designed for comfort and made for confidence.
        </p>
        <Lockup className="still__lockup lockup" />
      </div>
    </section>
  )
}

const DETAILS = [
  { src: swimPouch, name: 'The swim pouch', w: 694, h: 577 },
  { src: hangTag, name: 'Hang tags', w: 1044, h: 954 },
  { src: tissue, name: 'Printed tissue', w: 1078, h: 798 },
  { src: wovenLabel, name: 'Woven label', w: 739, h: 282 },
]

/** After AOI's "1 of 1": a column of words, then the little things in a row that scrolls sideways */
export function DetailsRow() {
  return (
    <section className="drow" aria-labelledby="drow-title">
      <div className="drow__copy" data-reveal>
        <p className="drow__kicker">
          <em>In the box</em>
        </p>
        <h2 className="caps-h" id="drow-title">
          Every set arrives folded in its own Solae swim pouch
        </h2>
        <p className="copy">
          With printed tissue, a hang tag and our woven label: the little things that make opening it feel like the
          first day of summer.
        </p>
        <TransitionLink to="/story" className="pill">
          Our story
        </TransitionLink>
      </div>
      <div className="drow__row">
        {DETAILS.map((d) => (
          <figure key={d.name} className="drow__item" data-reveal>
            <div className="drow__tile">
              <img src={d.src} alt={`Solae ${d.name.toLowerCase()}`} width={d.w} height={d.h} loading="lazy" decoding="async" />
            </div>
            <figcaption>{d.name}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  )
}

const ATELIER = [
  { src: sketches, alt: 'Pencil sketches of a one-piece swimsuit and swim shorts, with swatches in the four colours, scissors and a tape measure' },
  { src: swatches, alt: 'Swim fabric swatches fanned out on linen: berry, coral pink, seafoam, apricot and the crab print' },
  { src: sewing, alt: 'A sewing machine stitching a seam in coral pink swim fabric' },
  { src: towel, alt: 'A striped towel, leather slides and a glass of water on the stone edge of a pool' },
]

/** After AOI's "Commission a collectible": on berry, the words hold still while a column of pictures passes */
export function Atelier() {
  const ref = useRef<HTMLElement>(null)
  useGSAP(
    () => {
      if (reduceMotion) return
      const q = gsap.utils.selector(ref)
      q('.atelier__col figure').forEach((fig) =>
        gsap.fromTo(
          fig.querySelector('img'),
          { yPercent: -10, scale: 1.12 },
          { yPercent: 10, scale: 1.12, ease: 'none', scrollTrigger: { trigger: fig, start: 'top bottom', end: 'bottom top', scrub: true } },
        ),
      )
    },
    { scope: ref },
  )
  return (
    <section className="atelier" ref={ref} aria-labelledby="atelier-title">
      <div className="atelier__copy">
        <h2 className="caps-h" id="atelier-title">
          From sketch to sea
        </h2>
        <p className="copy">
          Every Solae set starts as a sketch, drawn with the girls who will wear it in mind: a one-piece that stays put
          and swim shorts that go over the top. Then come the colours, the print and the fabric, one swatch at a time.
        </p>
        <TransitionLink to="/story" className="pill pill--light">
          Read our story
        </TransitionLink>
      </div>
      <div className="atelier__col">
        {ATELIER.map((a) => (
          <figure key={a.src}>
            <img src={a.src} alt={a.alt} loading="lazy" decoding="async" />
          </figure>
        ))}
      </div>
    </section>
  )
}

const FLOATS = [
  { src: hangTag, cls: 'named__f1', speed: -18 },
  { src: wovenLabel, cls: 'named__f2', speed: 26 },
  { src: swimPouch, cls: 'named__f3', speed: -30 },
  { src: tissue, cls: 'named__f4', speed: 16 },
]

/** After AOI's "Beyond AOI": words in the middle of the berry, the little things drifting around them */
export function Named() {
  const ref = useRef<HTMLElement>(null)
  useGSAP(
    () => {
      if (reduceMotion) return
      const q = gsap.utils.selector(ref)
      FLOATS.forEach((f) =>
        gsap.fromTo(
          q('.' + f.cls),
          { yPercent: -f.speed, rotate: -f.speed / 4 },
          { yPercent: f.speed, rotate: f.speed / 4, ease: 'none', scrollTrigger: { trigger: ref.current, start: 'top bottom', end: 'bottom top', scrub: true } },
        ),
      )
    },
    { scope: ref },
  )
  return (
    <section className="named" ref={ref} aria-labelledby="named-title">
      {FLOATS.map((f) => (
        <img key={f.cls} className={cn('named__float', f.cls)} src={f.src} alt="" loading="lazy" decoding="async" />
      ))}
      <div className="named__copy" data-reveal>
        <h2 className="caps-h" id="named-title">
          Named for the sun
        </h2>
        <p className="named__sub">Solae comes from soleil, the French word for sun.</p>
        <p className="copy">
          Bright, free and entirely your own. Sunny colours, a little sparkle and room to move, for teen girls who
          want coverage and style in one.
        </p>
        <TransitionLink to="/sets" className="pill pill--light">
          Meet the sets
        </TransitionLink>
      </div>
    </section>
  )
}

/** After AOI's "The art of gifting": words on the left, one picture on the right */
export function Pouch() {
  return (
    <section className="wrap gifting" aria-labelledby="gifting-title">
      <div className="gifting__copy" data-reveal>
        <h2 className="caps-h" id="gifting-title">
          Ready for the beach bag
        </h2>
        <p className="copy">
          Each set comes folded in printed tissue with a hang tag and its own Solae swim pouch. Take it to the pool and
          back, and keep the two pieces together all summer.
        </p>
        <TransitionLink to="/sets" className="pill">
          Shop the sets
        </TransitionLink>
      </div>
      <figure className="gifting__media" data-reveal>
        <img
          src={gift}
          alt="An apricot swimsuit and its printed swim shorts folded on blush tissue in a cream box, with a berry swim pouch, goggles and a kraft hang tag"
          loading="lazy"
          decoding="async"
          data-zoom
        />
      </figure>
    </section>
  )
}
