import { useRef } from 'react'
import courtyard from '@/assets/photos/courtyard.webp'
import hatWall from '@/assets/photos/hat-wall.webp'
import pool from '@/assets/photos/pool.webp'
import shore from '@/assets/photos/shore.webp'
import sketches from '@/assets/photos/sketches.webp'
import umbrella from '@/assets/photos/umbrella.webp'
import { useIntro } from '@/app/intro'
import { TransitionLink } from '@/app/transition'
import { LogoBand, Notify } from '@/components/sections/closing'
import { SETS } from '@/data/sets'
import { useDocumentTitle } from '@/hooks/use-document-title'
import { useReveals } from '@/hooks/use-reveals'
import { gsap, reduceMotion, useGSAP } from '@/lib/gsap'

const coral = SETS[1]

type Chapter = { title: string; img: { src: string; alt: string }; body: React.ReactNode }

const CHAPTERS: Chapter[] = [
  {
    title: 'Solae',
    img: { src: hatWall, alt: 'A straw sun hat on a peg against a sunlit plaster wall, palm shadows across it' },
    body: (
      <>
        <p>From soleil, the French word for sun, comes Solae.</p>
        <p>
          It is a swim label made for the days spent in the sun: at the pool, at the beach, on holiday with family and
          friends. Sunny colours, a little sparkle, and a print of tiny crabs, stingrays and palms.
        </p>
      </>
    ),
  },
  {
    title: 'Who it is for',
    img: coral.scene,
    body: (
      <>
        <p>Teen girls across Saudi Arabia and the Gulf, who want coverage and style in one.</p>
        <p>
          Too often the choice has been between swimwear that feels like you and swimwear that covers you. Solae is
          here so nobody has to choose.
        </p>
      </>
    ),
  },
  {
    title: 'What we make',
    img: { src: sketches, alt: 'Pencil sketches of a one-piece swimsuit and swim shorts, with fabric swatches, scissors and a tape measure' },
    body: (
      <>
        <p>
          Swim sets: a one-piece swimsuit with a sporty scoop neck and wide straps, paired with matching swim shorts that
          go over the top.
        </p>
        <p>
          Collection 01 arrives in April 2027 in four colours to start: berry, coral pink, seafoam and apricot. Every
          set arrives folded in its own Solae swim pouch.
        </p>
      </>
    ),
  },
  {
    title: 'Our vision',
    img: { src: shore, alt: 'Clear turquoise water lapping a pale shore, a striped towel and straw hat on the sand' },
    body: (
      <p>
        To become the Gulf’s most-loved swimwear brand for teen girls, where <em>modesty and style</em> go hand in hand.
      </p>
    ),
  },
  {
    title: 'Our mission',
    img: SETS[2].scene,
    body: (
      <p>
        Modest, modern swim sets: designed for comfort, made for confidence, and <em>true to who they are.</em>
      </p>
    ),
  },
  {
    title: 'How Solae feels',
    img: { src: umbrella, alt: 'Looking up into an apricot and cream striped beach umbrella against a clear sky and palms' },
    body: (
      <>
        <p>
          <b>Bright.</b> Sunny colours and a little sparkle, like the first swim of summer.
        </p>
        <p>
          <b>Free.</b> Made to move in, so you can jump in and stay out all day.
        </p>
        <p>
          <b>Your own.</b> Modest and stylish, on your terms. No one else gets to decide.
        </p>
        <TransitionLink to="/sets" className="pill">
          Meet the sets
        </TransitionLink>
      </>
    ),
  },
]

/** Our story, laid out after AOI's About page: a centred note, a wide film-like picture, then chapters */
export function StoryPage() {
  const ref = useRef<HTMLDivElement>(null)
  const { ready, enterDelay } = useIntro()
  useDocumentTitle('Our story')
  useReveals(ref)

  useGSAP(
    () => {
      if (!ready || reduceMotion) return
      const q = gsap.utils.selector(ref)
      gsap
        .timeline({ delay: enterDelay() })
        .from(q('.about-intro > *'), { y: 24, opacity: 0, duration: 1.2, stagger: 0.1 }, 0)
        .from(q('.film__media'), { clipPath: 'inset(12% 8% 0% 8%)', duration: 1.8, ease: 'expo.out' }, 0.2)
      gsap.fromTo(
        q('.film__media img'),
        { scale: 1.18 },
        { scale: 1, ease: 'none', scrollTrigger: { trigger: q('.film')[0], start: 'top bottom', end: 'bottom top', scrub: true } },
      )
    },
    { scope: ref, dependencies: [ready] },
  )

  return (
    <div ref={ref}>
      <section className="about-intro wrap" data-manual>
        <h1 className="caps-h">Our story</h1>
        <p className="copy">
          Solae makes modest, modern swim sets for teen girls across Saudi Arabia and the Gulf. A one-piece and
          matching shorts that go over the top, so nobody has to choose between coverage and style. The name comes
          from soleil, the French word for sun: bright, free, and entirely your own.
        </p>
      </section>

      <section className="film" data-manual aria-label="A courtyard in the sun">
        <div className="film__media">
          <img
            src={courtyard}
            alt="A whitewashed courtyard of arches in late sun, with an olive tree in a terracotta pot"
            fetchPriority="high"
          />
        </div>
      </section>

      <div className="chapters wrap">
        {CHAPTERS.map((c) => (
          <section className="chapter" key={c.title} aria-labelledby={`ch-${c.title}`}>
            <div className="chapter__side">
              <figure className="chapter__pic" data-reveal>
                <img src={c.img.src} alt={c.img.alt} loading="lazy" decoding="async" />
              </figure>
            </div>
            <div className="chapter__text" data-reveal>
              <h2 className="caps-h" id={`ch-${c.title}`}>
                {c.title}
              </h2>
              {c.body}
            </div>
          </section>
        ))}
      </div>

      <LogoBand src={pool} alt="The edge of a pool in sun: clear water, palm shadows, folded towels and a straw hat" pos="50% 60%" />
      <Notify />
    </div>
  )
}
