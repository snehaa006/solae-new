import { useRef } from 'react'
import heroImg from '@/assets/photos/hero.webp'
import { useIntro } from '@/app/intro'
import { TransitionLink } from '@/app/transition'
import { Button } from '@/components/ui/button'
import { gsap, reduceMotion, SplitText, useGSAP } from '@/lib/gsap'

/** Rounded, inset photo with the line set over its quiet side (after K2O) */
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
        .fromTo(q('.hero__img'), { scale: 1.08 }, { scale: 1, duration: 2.4, ease: 'expo.out' }, 0)
        .from(split.lines, { yPercent: 105, duration: 1.3, stagger: 0.1 }, 0.15)
        .from(q('.hero__copy .eyebrow, .hero__sub, .hero__cta'), { y: 16, opacity: 0, duration: 1.1, stagger: 0.08 }, 0.4)
      return () => split.revert()
    },
    { scope: ref, dependencies: [ready] },
  )

  return (
    <section className="hero" ref={ref} data-manual>
      <div className="hero__frame">
        <div className="hero__media">
          <img
            className="hero__img"
            src={heroImg}
            alt="A berry Solae swim set laid flat on cream linen beside a straw hat and sunglasses, in palm shadow"
            width={1536}
            height={864}
            fetchPriority="high"
          />
        </div>
        <div className="hero__copy">
          <p className="eyebrow" data-hero>
            collection 01 · april 2027
          </p>
          <h1 className="display hero__title" data-hero>
            coverage, comfort and confidence.
          </h1>
          <p className="hero__sub" data-hero>
            Matching swim sets: a modest one-piece with shorts, made for girls who want both.
          </p>
          <Button asChild className="hero__cta" data-hero>
            <TransitionLink to="/sets">shop the sets</TransitionLink>
          </Button>
        </div>
      </div>
    </section>
  )
}
