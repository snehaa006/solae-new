import { useRef } from 'react'
import arch from '@/assets/photos/arch.webp'
import { TransitionLink } from '@/app/transition'
import { Icon } from '@/components/brand/icon'
import { Sun } from '@/components/brand/sun'
import { ColourBlock } from '@/components/sections/colour-block'
import { Button, Roll } from '@/components/ui/button'
import { SETS } from '@/data/sets'
import { useDocumentTitle } from '@/hooks/use-document-title'
import { useReveals } from '@/hooks/use-reveals'
import type { MotifName } from '@/lib/brand'
import { gsap, reduceMotion, useGSAP } from '@/lib/gsap'

const FACTS = [
  { label: 'the name', title: 'soleil', text: 'From soleil, the French word for sun, comes Solae.' },
  { label: 'made for', title: 'teen girls', text: 'Across Saudi Arabia and the Gulf, who want coverage and style in one.' },
  { label: 'what we make', title: 'swim sets', text: 'A modest one-piece paired with matching shorts that go over the top.' },
]

const FEELS: { word: string; tint: string; motif: MotifName; text: string }[] = [
  { word: 'bright', tint: SETS[3].tint, motif: 'palm', text: 'Sunny colours and a little sparkle, like the first swim of summer.' },
  { word: 'free', tint: SETS[2].tint, motif: 'stingray', text: 'Made to move in, so you can jump in and stay out all day.' },
  { word: 'your own', tint: SETS[0].tint, motif: 'crab', text: 'Modest and stylish, on your terms. No one else gets to decide.' },
]

export function StoryPage() {
  const ref = useRef<HTMLDivElement>(null)
  useDocumentTitle('Our story')
  useReveals(ref)

  useGSAP(
    () => {
      if (reduceMotion) return
      const q = gsap.utils.selector(ref)
      gsap.from(q('.sage__giant span'), { yPercent: 100, opacity: 0, duration: 1.6, stagger: 0.06, delay: 0.2 })
      gsap.to(q('.sage > img'), {
        yPercent: 12,
        scale: 1.08,
        ease: 'none',
        scrollTrigger: { trigger: q('.sage')[0], start: 'top top', end: 'bottom top', scrub: true },
      })
    },
    { scope: ref },
  )

  return (
    <div ref={ref} className="page">
      <section className="wrap">
        <div className="sage">
          <img src={arch} alt="A white arched wall in warm sun with palm shadows and a potted olive tree" fetchPriority="high" />
          <p className="sage__giant" aria-hidden="true">
            {'soleil'.split('').map((c, i) => (
              <span key={i} className="inline-block">
                {c}
              </span>
            ))}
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
          <p className="lede max-w-[46ch]" data-reveal>
            Solae makes modest, modern swim sets for teen girls across Saudi Arabia and the Gulf. A one-piece and
            matching shorts, so nobody has to choose between coverage and style.
          </p>
        </div>
      </section>

      <section className="wrap facts">
        {FACTS.map((f) => (
          <div key={f.title} data-reveal>
            <p className="eyebrow">{f.label}</p>
            <h2 className="h2 !text-[clamp(34px,3.4vw,56px)]">
              <em>{f.title}</em>
            </h2>
            <p>{f.text}</p>
          </div>
        ))}
      </section>

      <section className="wrap vm">
        <div className="vm__card vm__card--berry" data-reveal>
          <span className="stage__shade" aria-hidden="true" />
          <p className="eyebrow">our vision</p>
          <p className="vm__text">
            To become the Gulf’s most-loved swimwear brand for teen girls, where <em>modesty and style</em> go hand in
            hand.
          </p>
        </div>
        <div className="vm__card" data-reveal>
          <span className="stage__shade" aria-hidden="true" />
          <p className="eyebrow">our mission</p>
          <p className="vm__text">
            Modest, modern swim sets: designed for comfort, made for confidence, and <em>true to who they are.</em>
          </p>
        </div>
      </section>

      <section className="wrap feels">
        <div className="feels__head">
          <p className="eyebrow" data-reveal>
            how solae feels
          </p>
          <h2 className="h2" data-split>
            three little <em>words</em> <Sun className="statement__sun sun-spin" />
          </h2>
        </div>
        <div className="feels__grid">
          {FEELS.map((f) => (
            <article key={f.word} className="feel" style={{ background: f.tint }} data-reveal>
              <span className="stage__shade" aria-hidden="true" />
              <Icon name={f.motif} className="feel__icon" />
              <p className="feel__word">{f.word}</p>
              <p>{f.text}</p>
            </article>
          ))}
        </div>
      </section>

      <ColourBlock
        eyebrow="collection 01 · april 2027"
        title={
          <>
            meet <em>the sets.</em>
          </>
        }
        text="Four colourways to start. Each set is a modest one-piece with matching shorts that go over the top."
        action={
          <Button asChild>
            <TransitionLink to="/sets">
              <Roll>shop the sets</Roll>
            </TransitionLink>
          </Button>
        }
        set={SETS[1]}
      />
    </div>
  )
}
