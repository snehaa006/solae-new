import { useRef, type CSSProperties } from 'react'
import { useIntro } from '@/app/intro'
import { TransitionLink } from '@/app/transition'
import { Icon } from '@/components/brand/icon'
import { Sun } from '@/components/brand/sun'
import { Story } from '@/components/sections/story'
import { useDocumentTitle } from '@/hooks/use-document-title'
import { useReveals } from '@/hooks/use-reveals'
import { COLORS, SUN, type MotifName } from '@/lib/brand'
import { gsap, reduceMotion, useGSAP } from '@/lib/gsap'

const FEELS: { word: string; bg: string; motif: MotifName; text: string }[] = [
  { word: 'Bright', bg: COLORS.apricot, motif: 'palm', text: 'Sunny colours and a little sparkle, like the first swim of summer.' },
  { word: 'Free', bg: COLORS.seafoam, motif: 'stingray', text: 'Made to move in, so you can jump in and stay out all day.' },
  { word: 'Your own', bg: COLORS.coral, motif: 'crab', text: 'Modest and stylish, on your terms. No one else gets to decide.' },
]

export function StoryPage() {
  const ref = useRef<HTMLDivElement>(null)
  const { ready, enterDelay } = useIntro()
  useDocumentTitle('Our story')
  useReveals(ref)

  useGSAP(
    () => {
      if (!ready || reduceMotion) return
      const q = gsap.utils.selector(ref)
      // soleil → solae, on a slow loop
      const eil = q('.soleil__swap .is-eil')
      const ae = q('.soleil__swap .is-ae')
      gsap.set(ae, { yPercent: 110 })
      gsap
        .timeline({ repeat: -1, repeatDelay: 1.4, delay: enterDelay() + 1.4 })
        .to(eil, { yPercent: -110, duration: 0.9, ease: 'expo.inOut' })
        .to(ae, { yPercent: 0, duration: 0.9, ease: 'expo.inOut' }, '<0.08')
        .to({}, { duration: 2.2 })
        .to(ae, { yPercent: 110, duration: 0.9, ease: 'expo.inOut' })
        .to(eil, { yPercent: 0, duration: 0.9, ease: 'expo.inOut' }, '<0.08')

      gsap.from(q('.soleil__word > span'), { yPercent: 100, opacity: 0, duration: 1.4, stagger: 0.12, delay: enterDelay(), ease: 'expo.out' })
      const sun = q('.soleil__sun')
      gsap.fromTo(sun, { yPercent: 70 }, { yPercent: 8, duration: 2.2, delay: enterDelay() + 0.2, ease: 'power3.out' })
      gsap.to(q('.soleil__sun .sun-g'), {
        rotation: 160,
        svgOrigin: SUN.origin,
        ease: 'none',
        scrollTrigger: { trigger: q('.soleil')[0], start: 'top top', end: 'bottom top', scrub: true },
      })
      gsap.to(sun, {
        yPercent: -10,
        ease: 'none',
        scrollTrigger: { trigger: q('.soleil')[0], start: 'top top', end: 'bottom top', scrub: true },
      })
    },
    { scope: ref, dependencies: [ready] },
  )

  return (
    <div ref={ref}>
      <section className="soleil">
        <div className="soleil__word" role="img" aria-label="Soleil, which became Solae">
          <span>Sol</span>
          <span className="soleil__swap">
            <span className="is-eil">eil</span>
            <span className="is-ae">ae</span>
          </span>
        </div>
        <div className="soleil__sunwrap" aria-hidden="true">
          <Sun className="soleil__sun" />
        </div>
        <div className="wrap soleil__intro">
          <h1 data-split>
            From <em>soleil</em>, the French word for sun, comes Solae.
          </h1>
          <p data-reveal>
            Solae makes modest, modern swim sets for teen girls across Saudi Arabia and the Gulf. A one-piece and
            matching shorts, so nobody has to choose between coverage and style.
          </p>
        </div>
      </section>

      <Story />

      <section className="vm">
        <div className="wrap vm__grid">
          <article className="vm__card vm__card--berry" data-reveal>
            <p className="eyebrow">Our vision</p>
            <blockquote>To become the Gulf’s most-loved swimwear brand for teen girls, where modesty and style go hand in hand.</blockquote>
          </article>
          <article className="vm__card vm__card--paper" data-reveal>
            <p className="eyebrow">Our mission</p>
            <blockquote>
              Solae creates modest, modern swim sets for teen girls: designed for comfort, made for confidence, and true
              to who they are.
            </blockquote>
          </article>
        </div>
      </section>

      <section className="feels">
        <div className="wrap">
          <div className="section-head">
            <div>
              <p className="eyebrow" data-reveal>How Solae feels</p>
              <h2 data-split>
                Three little <em>words</em>
              </h2>
            </div>
          </div>
          <div className="feels__grid">
            {FEELS.map((f) => (
              <article key={f.word} className="feels__card" style={{ '--bg': f.bg } as CSSProperties} data-reveal>
                <p className="feels__word">{f.word}</p>
                <p>{f.text}</p>
                <Icon name={f.motif} className="feels__motif" />
              </article>
            ))}
          </div>
        </div>
      </section>

      <TransitionLink to="/sets" label="Collection 01" className="next-set" style={{ '--next': COLORS.shell } as CSSProperties} data-cursor="Shop">
        <div className="wrap next-set__row">
          <div>
            <p className="eyebrow mb-3">Collection 01 · April 2027</p>
            <p className="next-set__title font-serif">
              Meet the <em>sets</em>
            </p>
          </div>
          <span className="next-set__arrow" aria-hidden="true">→</span>
        </div>
      </TransitionLink>
    </div>
  )
}
