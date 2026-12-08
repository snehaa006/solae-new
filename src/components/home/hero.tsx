import { useRef } from 'react'
import { useIntro } from '@/app/intro'
import { TransitionLink } from '@/app/transition'
import { Sun } from '@/components/brand/sun'
import { WaveRibbon } from '@/components/brand/wave-ribbon'
import { Button } from '@/components/ui/button'
import { getSet } from '@/data/sets'
import { gsap, reduceMotion, useGSAP } from '@/lib/gsap'

const berry = getSet('berry')!
const seafoam = getSet('seafoam')!

/** Three colour panels, one brand value each (after ma:nyo), with a ribbon of words across the foot (after Sumie) */
export function Hero() {
  const ref = useRef<HTMLElement>(null)
  const { ready, enterDelay } = useIntro()

  useGSAP(
    () => {
      if (!ready || reduceMotion) return
      const q = gsap.utils.selector(ref)
      gsap.set(q('[data-hero]'), { opacity: 1 })
      gsap
        .timeline({ delay: enterDelay() })
        .from(q('.tri__panel'), { yPercent: 6, opacity: 0, duration: 1.4, stagger: 0.12 }, 0)
        .from(q('.tri__panel img'), { scale: 1.08, duration: 2, ease: 'expo.out', clearProps: 'transform' }, 0.1)
        .from(q('.tri__word'), { yPercent: 60, opacity: 0, duration: 1.2, stagger: 0.12 }, 0.3)
        .from(q('.tri__mid > :not(.tri__word)'), { y: 14, opacity: 0, duration: 1, stagger: 0.08 }, 0.6)
        .from(q('.tri__sun'), { rotate: -90, duration: 2.4, ease: 'expo.out' }, 0.6)
        .from(q('.ribbon'), { opacity: 0, y: 30, duration: 1.4 }, 0.7)
    },
    { scope: ref, dependencies: [ready] },
  )

  return (
    <section className="tri" ref={ref} data-manual>
      <h1 className="sr-only">Coverage, comfort and confidence: modest swim sets for teen girls</h1>
      <div className="tri__grid">
        <TransitionLink to={`/sets/${berry.slug}`} className="tri__panel" style={{ background: berry.tint }} data-hero>
          <p className="tri__word" aria-hidden="true">coverage</p>
          <img src={berry.photo} alt="The berry set" width={900} height={1125} fetchPriority="high" />
        </TransitionLink>
        <div className="tri__panel tri__mid" data-hero>
          <p className="tri__word" aria-hidden="true">comfort</p>
          <Sun className="tri__sun" />
          <div className="tri__copy">
            <p className="eyebrow">collection 01 · april 2027</p>
            <p className="tri__line">
              Matching swim sets: a modest one-piece with shorts, made for girls who want both.
            </p>
          </div>
          <Button asChild variant="cream">
            <TransitionLink to="/sets">shop the sets</TransitionLink>
          </Button>
        </div>
        <TransitionLink to={`/sets/${seafoam.slug}`} className="tri__panel" style={{ background: seafoam.tint }} data-hero>
          <p className="tri__word" aria-hidden="true">confidence</p>
          <img src={seafoam.photo} alt="The seafoam set" width={900} height={1125} />
        </TransitionLink>
      </div>
      <WaveRibbon text="modest, modern swim sets  ·  designed for comfort  ·  made for confidence  ·  true to who you are  ·  " />
    </section>
  )
}
