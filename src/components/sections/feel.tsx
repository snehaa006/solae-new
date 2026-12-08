import { useRef } from 'react'
import { TransitionLink } from '@/app/transition'
import { Icon } from '@/components/brand/icon'
import { gsap, reduceMotion, SplitText, useGSAP } from '@/lib/gsap'

/** How Solae feels — words light up as you read, motifs pop in */
export function Feel() {
  const ref = useRef<HTMLElement>(null)
  useGSAP(
    () => {
      if (reduceMotion) return
      const line = ref.current!.querySelector<HTMLElement>('.feel__line')!
      const split = SplitText.create(line, { type: 'words', wordsClass: 'w' })
      const tl = gsap.timeline({
        scrollTrigger: { trigger: line, start: 'top 78%', end: 'bottom 42%', scrub: 0.6 },
      })
      let at = 0
      split.words.forEach((w) => {
        tl.fromTo(w, { opacity: 0.13 }, { opacity: 1, duration: 0.3, ease: 'none' }, at)
        at += 0.16
        w.querySelectorAll('.chip').forEach((chip) =>
          tl.fromTo(chip, { scale: 0, rotate: -140 }, { scale: 1, rotate: 0, duration: 0.5, ease: 'back.out(2.4)' }, at - 0.1),
        )
      })
      return () => split.revert()
    },
    { scope: ref },
  )

  return (
    <section className="feel" id="feel" ref={ref}>
      <div className="wrap">
        <p className="eyebrow" data-reveal>
          How Solae feels
        </p>
        <h2 className="feel__line">
          <span className="whitespace-nowrap">
            Bright
            <span className="chip bg-apricot">
              <Icon name="palm" />
            </span>
            ,
          </span>{' '}
          <span className="whitespace-nowrap">
            free
            <span className="chip bg-seafoam">
              <Icon name="stingray" />
            </span>
          </span>{' '}
          and completely <em>your</em>{' '}
          <span className="whitespace-nowrap">
            <em>own</em>
            <span className="chip bg-coral">
              <Icon name="crab" />
            </span>
          </span>
        </h2>
        <div className="feel__foot">
          <p data-reveal>
            Solae creates modest, modern swim sets for teen girls: designed for comfort, made for confidence, and true
            to who they are.
          </p>
          <TransitionLink to="/#set" className="arrow-link" data-reveal>
            Meet the set <span className="arr" aria-hidden="true">→</span>
          </TransitionLink>
        </div>
      </div>
    </section>
  )
}
