import { useRef, type CSSProperties } from 'react'
import sketch from '@/assets/img/ghalia-sketch.webp'
import { TransitionLink } from '@/app/transition'
import { PalmLight } from '@/components/art/palm-light'
import { Sketch } from '@/components/art/sketch'
import { Icon } from '@/components/brand/icon'
import { useDocumentTitle } from '@/hooks/use-document-title'
import { useReveals } from '@/hooks/use-reveals'
import { COLORS, type MotifName } from '@/lib/brand'

const FACTS = [
  { label: 'The name', title: 'Soleil', text: 'From soleil, the French word for sun, comes Solae.' },
  { label: 'Made for', title: 'Teen girls', text: 'Across Saudi Arabia and the Gulf, who want coverage and style in one.' },
  { label: 'What we make', title: 'Swim sets', text: 'A modest one-piece paired with matching shorts that go over the top.' },
]

const FEELS: { word: string; tint: string; motif: MotifName; text: string }[] = [
  { word: 'Bright', tint: COLORS.creamDeep, motif: 'palm', text: 'Sunny colours and a little sparkle, like the first swim of summer.' },
  { word: 'Free', tint: COLORS.seafoamLight, motif: 'stingray', text: 'Made to move in, so you can jump in and stay out all day.' },
  { word: 'Your own', tint: COLORS.shell, motif: 'crab', text: 'Modest and stylish, on your terms. No one else gets to decide.' },
]

export function StoryPage() {
  const ref = useRef<HTMLDivElement>(null)
  useDocumentTitle('Our story')
  useReveals(ref)

  return (
    <div ref={ref}>
      <section className="story-hero">
        <div className="story-hero__copy">
          <p className="label label--dash" data-reveal>
            Our story
          </p>
          <h1 className="display" data-split>
            Named for <em>the sun.</em>
          </h1>
          <p className="lede" data-reveal>
            Solae makes modest, modern swim sets for teen girls across Saudi Arabia and the Gulf. A one-piece and
            matching shorts, so nobody has to choose between coverage and style.
          </p>
        </div>
        <figure className="story-hero__stage">
          <div className="arch arch--frame story-hero__arch" data-arch>
            <PalmLight tone="cream" seed={9} />
            <span
              className="story-hero__sketch"
              style={{ maskImage: `url(${sketch})`, WebkitMaskImage: `url(${sketch})` } as CSSProperties}
              role="img"
              aria-label="A hand-drawn sun from the sketchbook"
            />
          </div>
          <figcaption className="story-hero__cap" data-reveal>
            From the sketchbook
          </figcaption>
        </figure>
      </section>

      <section className="wrap facts">
        {FACTS.map((f) => (
          <div key={f.title} data-reveal>
            <p className="label">{f.label}</p>
            <h2 className="h2">{f.title}</h2>
            <p>{f.text}</p>
          </div>
        ))}
      </section>

      <section className="vm">
        <div className="vm__dark on-dark">
          <p className="label" data-reveal>
            Our vision
          </p>
          <p className="vm__text" data-split>
            To become the Gulf’s most-loved swimwear brand for teen girls, where modesty and style go hand in hand.
          </p>
        </div>
        <div className="vm__light">
          <p className="label" data-reveal>
            Our mission
          </p>
          <p className="vm__text" data-split>
            Solae creates modest, modern swim sets for teen girls: designed for comfort, made for confidence, and true to
            who they are.
          </p>
        </div>
      </section>

      <section className="wrap feels">
        <p className="label" data-reveal>
          How Solae feels
        </p>
        <h2 className="h2 mt-5" data-split>
          Three little <em>words.</em>
        </h2>
        <div className="feels__grid">
          {FEELS.map((f) => (
            <article key={f.word} className="feel" style={{ background: f.tint }} data-reveal>
              <p className="feel__word">{f.word}</p>
              <Icon name={f.motif} />
              <p>{f.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="next-set">
        <TransitionLink to="/sets" className="wrap">
          <div>
            <p className="label">Collection 01 · April 2027</p>
            <p className="display">
              Meet the <em>sets</em>
            </p>
          </div>
          <div className="tile arch" style={{ '--tint': COLORS.shell } as CSSProperties}>
            <Sketch piece="set" color={COLORS.berry} print="pat-berry" ink={COLORS.berry} detail={COLORS.cream} weight={2.2} />
          </div>
        </TransitionLink>
      </section>
    </div>
  )
}
