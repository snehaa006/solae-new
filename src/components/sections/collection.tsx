import { useRef } from 'react'
import { useIntro } from '@/app/intro'
import { TransitionLink } from '@/app/transition'
import { SETS } from '@/data/sets'
import { gsap, reduceMotion, ScrollTrigger, useGSAP } from '@/lib/gsap'
import { cn } from '@/lib/utils'
import { SetCard } from './set-card'

/** Grid of set cards that rise in as they enter */
export function SetGrid({ large = false }: { large?: boolean }) {
  const ref = useRef<HTMLDivElement>(null)
  const { ready, enterDelay } = useIntro()
  useGSAP(
    () => {
      if (!ready || reduceMotion) return
      const cards = gsap.utils.toArray<HTMLElement>('.card', ref.current)
      gsap.set(cards, { y: 90, opacity: 0 })
      ScrollTrigger.batch(cards, {
        start: 'top 94%',
        once: true,
        onEnter: (b) =>
          gsap.to(b, { y: 0, opacity: 1, duration: 1.3, stagger: 0.12, delay: enterDelay(), clearProps: 'transform' }),
      })
    },
    { scope: ref, dependencies: [ready] },
  )
  return (
    <div className={cn('cards', large && 'cards--lg')} ref={ref}>
      {SETS.map((s) => (
        <SetCard key={s.slug} set={s} />
      ))}
    </div>
  )
}

export function Collection() {
  return (
    <section className="collection" id="collection">
      <div className="wrap">
        <div className="section-head">
          <div>
            <p className="eyebrow" data-reveal>
              Collection 01
            </p>
            <h2 data-split>
              The <em>launch</em>
            </h2>
          </div>
          <div className="section-head__aside">
            <p data-reveal>
              Our first sets arrive in April 2027. Every set is a one-piece with matching shorts. Open a set to see it
              up close.
            </p>
            <TransitionLink to="/sets" label="Collection 01" className="arrow-link mt-5" data-reveal>
              View all sets <span className="arr" aria-hidden="true">→</span>
            </TransitionLink>
          </div>
        </div>
        <SetGrid />
      </div>
    </section>
  )
}
