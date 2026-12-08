import { useRef } from 'react'
import arch from '@/assets/photos/arch.webp'
import poolside from '@/assets/photos/poolside.webp'
import { TransitionLink } from '@/app/transition'
import { Icon } from '@/components/brand/icon'
import { Sun } from '@/components/brand/sun'
import { ColourBlock } from '@/components/sections/colour-block'
import { Button } from '@/components/ui/button'
import { useDocumentTitle } from '@/hooks/use-document-title'
import { useReveals } from '@/hooks/use-reveals'
import { COLORS, type MotifName } from '@/lib/brand'

const FACTS = [
  { label: 'the name', title: 'soleil', text: 'From soleil, the French word for sun, comes Solae.' },
  { label: 'made for', title: 'teen girls', text: 'Across Saudi Arabia and the Gulf, who want coverage and style in one.' },
  { label: 'what we make', title: 'swim sets', text: 'A modest one-piece paired with matching shorts that go over the top.' },
]

const FEELS: { word: string; tint: string; motif: MotifName; text: string }[] = [
  { word: 'bright', tint: COLORS.creamDeep, motif: 'palm', text: 'Sunny colours and a little sparkle, like the first swim of summer.' },
  { word: 'free', tint: COLORS.seafoamLight, motif: 'stingray', text: 'Made to move in, so you can jump in and stay out all day.' },
  { word: 'your own', tint: COLORS.shell, motif: 'crab', text: 'Modest and stylish, on your terms. No one else gets to decide.' },
]

export function StoryPage() {
  const ref = useRef<HTMLDivElement>(null)
  useDocumentTitle('Our story')
  useReveals(ref)

  return (
    <div ref={ref}>
      <section className="wrap">
        <div className="sage">
          <img
            src={arch}
            alt="A white arched wall in warm sun with palm shadows and a potted olive tree"
            width={900}
            height={900}
            fetchPriority="high"
            data-zoom
          />
          <p className="sage__giant" aria-hidden="true">
            soleil
          </p>
        </div>
        <div className="story-intro">
          <div>
            <p className="eyebrow" data-reveal>
              our story
            </p>
            <h1 className="display" data-split>
              named for <em>the sun.</em>
            </h1>
          </div>
          <p className="story-intro__text" data-reveal>
            Solae makes modest, modern swim sets for teen girls across Saudi Arabia and the Gulf. A one-piece and
            matching shorts, so nobody has to choose between coverage and style.
          </p>
        </div>
      </section>

      <section className="wrap facts">
        {FACTS.map((f) => (
          <div key={f.title} data-reveal>
            <p className="eyebrow">{f.label}</p>
            <h2 className="h2">{f.title}</h2>
            <p>{f.text}</p>
          </div>
        ))}
      </section>

      <section className="wrap vm">
        <div className="vm__card vm__card--berry" data-reveal>
          <p className="eyebrow">our vision</p>
          <p className="vm__text">
            To become the Gulf’s most-loved swimwear brand for teen girls, where modesty and style go hand in hand.
          </p>
        </div>
        <div className="vm__card" data-reveal>
          <p className="eyebrow">our mission</p>
          <p className="vm__text">
            Solae creates modest, modern swim sets for teen girls: designed for comfort, made for confidence, and true to
            who they are.
          </p>
        </div>
      </section>

      <section className="wrap feels">
        <div className="feels__head" data-reveal>
          <p className="eyebrow">how solae feels</p>
          <h2 className="h2">
            three little <em>words</em> <Sun className="extras__sun" />
          </h2>
        </div>
        <div className="feels__grid">
          {FEELS.map((f) => (
            <article key={f.word} className="feel" style={{ background: f.tint }} data-reveal>
              <Icon name={f.motif} className="feel__icon" />
              <p className="feel__word">{f.word}</p>
              <p>{f.text}</p>
            </article>
          ))}
        </div>
      </section>

      <ColourBlock
        tone="coral"
        eyebrow="collection 01 · april 2027"
        title={
          <>
            meet <em>the sets.</em>
          </>
        }
        text="Four colourways to start. Each set is a modest one-piece with matching shorts that go over the top."
        action={
          <Button asChild>
            <TransitionLink to="/sets">shop the sets</TransitionLink>
          </Button>
        }
        image={poolside}
        alt="A coral pink swim set folded on a white towel at the edge of a pool"
      />
    </div>
  )
}
