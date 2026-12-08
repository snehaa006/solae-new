import { useRef } from 'react'
import { useIntro } from '@/app/intro'
import { TransitionLink } from '@/app/transition'
import { PalmLight } from '@/components/art/palm-light'
import { Button } from '@/components/ui/button'
import { gsap, reduceMotion, SplitText, useGSAP } from '@/lib/gsap'

/** Berry page on the left, a sunlit arched window on the right (after the kit's website mockup) */
export function Hero() {
  const ref = useRef<HTMLElement>(null)
  const { ready, enterDelay } = useIntro()

  useGSAP(
    () => {
      if (!ready || reduceMotion) return
      const q = gsap.utils.selector(ref)
      const split = SplitText.create(q('.hero__title'), { type: 'lines', mask: 'lines', linesClass: 'line' })
      gsap.set(q('[data-hero]'), { opacity: 1 })
      gsap
        .timeline({ delay: enterDelay() })
        .fromTo(q('.hero__arch'), { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.9, ease: 'expo.inOut' }, 0)
        .fromTo(q('.hero__arch canvas'), { scale: 1.18 }, { scale: 1, duration: 2.6, ease: 'expo.out' }, 0.3)
        .from(split.lines, { yPercent: 110, duration: 1.5, stagger: 0.12 }, 0.35)
        .from(q('.hero__copy .label, .hero__lede, .hero__ctas, .hero__meta, .hero__cap'), { y: 18, opacity: 0, duration: 1.3, stagger: 0.09 }, 0.75)
      return () => split.revert()
    },
    { scope: ref, dependencies: [ready] },
  )

  return (
    <section className="hero" ref={ref} data-manual>
      <div className="hero__copy on-dark">
        <div>
          <p className="label label--dash" data-hero>
            Collection 01 · April 2027
          </p>
          <h1 className="display hero__title" data-hero>
            Coverage, comfort <em>and confidence.</em>
          </h1>
          <p className="lede hero__lede" data-hero>
            Matching swim sets: a modest one-piece with shorts, made for girls who want both.
          </p>
          <div className="hero__ctas" data-hero>
            <Button variant="coral" asChild>
              <TransitionLink to="/sets">Shop the sets</TransitionLink>
            </Button>
            <TransitionLink to="/story" className="text-link">
              Our story
            </TransitionLink>
          </div>
        </div>
        <div className="hero__meta" data-hero>
          <span>Modest swim sets for teen girls</span>
          <span>Four colourways</span>
        </div>
      </div>
      <div className="hero__stage">
        <div className="arch hero__arch" data-hero>
          <PalmLight tone="warm" />
        </div>
        <p className="hero__cap" data-hero>
          <span>Golden hour</span>
          <span>No. 01</span>
        </p>
      </div>
    </section>
  )
}
