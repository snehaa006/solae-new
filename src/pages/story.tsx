import { useRef } from 'react'
import courtyard from '@/assets/photos/courtyard.webp'
import shore from '@/assets/photos/shore.webp'
import row from '@/assets/photos/sets-row.webp'
import { useIntro } from '@/app/intro'
import { TransitionLink } from '@/app/transition'
import { useDocumentTitle } from '@/hooks/use-document-title'
import { useReveals } from '@/hooks/use-reveals'
import { gsap, reduceMotion, useGSAP } from '@/lib/gsap'

const FACTS = [
  { label: 'The name', title: 'Soleil', text: 'From soleil, the French word for sun, comes Solae.' },
  { label: 'Made for', title: 'Teen girls', text: 'Across Saudi Arabia and the Gulf, who want coverage and style in one.' },
  { label: 'What we make', title: 'Swim sets', text: 'A modest one-piece paired with matching shorts that go over the top.' },
]

const FEELS = [
  { word: 'Bright', text: 'Sunny colours and a little sparkle, like the first swim of summer.' },
  { word: 'Free', text: 'Made to move in, so you can jump in and stay out all day.' },
  { word: 'Your own', text: 'Modest and stylish, on your terms. No one else gets to decide.' },
]

/** The story, told quietly (after Almada's about page): one big picture, a few lines, two pictures more */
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
        .from(q('.sage img'), { scale: 1.12, duration: 2.4, ease: 'expo.out' }, 0)
        .from(q('.sage__giant span'), { yPercent: 100, opacity: 0, duration: 1.6, stagger: 0.06 }, 0.2)
      gsap.to(q('.sage__media'), {
        yPercent: 10,
        ease: 'none',
        scrollTrigger: { trigger: q('.sage')[0], start: 'top top', end: 'bottom top', scrub: true },
      })
    },
    { scope: ref, dependencies: [ready] },
  )

  return (
    <div ref={ref}>
      <section className="sage" data-manual>
        <div className="sage__media">
          <img
            src={courtyard}
            alt="A whitewashed courtyard of arches in late sun, with an olive tree in a terracotta pot"
            fetchPriority="high"
          />
        </div>
        <p className="sage__giant" aria-hidden="true">
          {'soleil'.split('').map((c, i) => (
            <span key={i} className="inline-block">
              {c}
            </span>
          ))}
        </p>
      </section>

      <section className="intro-line wrap">
        <p className="eyebrow" data-reveal>
          Our story
        </p>
        <h1 className="intro-line__text" data-split>
          Named for <em>the sun.</em>
        </h1>
        <p className="lede max-w-[52ch]" data-reveal>
          Solae makes modest, modern swim sets for teen girls across Saudi Arabia and the Gulf. A one-piece and
          matching shorts, so nobody has to choose between coverage and style.
        </p>
      </section>

      <section className="wrap facts">
        {FACTS.map((f) => (
          <div key={f.title} data-reveal>
            <p className="eyebrow">{f.label}</p>
            <h2 className="h3">{f.title}</h2>
            <p>{f.text}</p>
          </div>
        ))}
      </section>

      <section className="wrap vm">
        <figure className="vm__media" data-reveal>
          <img
            src={shore}
            alt="Clear turquoise water lapping a pale shore, a striped towel and straw hat on the sand"
            loading="lazy"
            decoding="async"
            data-zoom
          />
        </figure>
        <div className="vm__copy">
          <div data-reveal>
            <p className="eyebrow">Our vision</p>
            <p className="vm__text">
              To become the Gulf’s most-loved swimwear brand for teen girls, where <em>modesty and style</em> go hand
              in hand.
            </p>
          </div>
          <div data-reveal>
            <p className="eyebrow">Our mission</p>
            <p className="vm__text">
              Modest, modern swim sets: designed for comfort, made for confidence, and <em>true to who they are.</em>
            </p>
          </div>
        </div>
      </section>

      <section className="wrap feels">
        <p className="eyebrow" data-reveal>
          How Solae feels
        </p>
        <div className="feels__grid">
          {FEELS.map((f) => (
            <div key={f.word} className="feel" data-reveal>
              <p className="feel__word">{f.word}</p>
              <p>{f.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="wrap closing">
        <p className="eyebrow" data-reveal>
          Collection 01 · April 2027
        </p>
        <h2 className="h2" data-split>
          Meet <em>the sets.</em>
        </h2>
        <TransitionLink to="/sets" className="closing__media" data-reveal>
          <img
            src={row}
            alt="The four sets folded in a row on linen: berry, coral pink, seafoam and apricot"
            loading="lazy"
            decoding="async"
          />
        </TransitionLink>
        <TransitionLink to="/sets" className="link" data-reveal>
          Shop the sets
        </TransitionLink>
      </section>
    </div>
  )
}
