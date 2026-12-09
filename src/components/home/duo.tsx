import { useRef, type CSSProperties } from 'react'
import { TransitionLink } from '@/app/transition'
import { Stage } from '@/components/brand/stage'
import { Button, Roll } from '@/components/ui/button'
import { SETS } from '@/data/sets'
import { motifPatternUrl } from '@/lib/brand'
import { gsap, reduceMotion, useGSAP } from '@/lib/gsap'

/** The crab, stingray and palm print as a living swatch */
export function PrintSwatch({ ink, bg, label = 'the print', size = 200 }: { ink: string; bg: string; label?: string; size?: number }) {
  const style = { background: `${motifPatternUrl(ink)} 0 0 / ${size}px auto, ${bg}` } as CSSProperties
  return (
    <div className="print" style={style} role="img" aria-label="The Solae print: crabs, stingrays and palms">
      {label && <span className="print__label">{label}</span>}
    </div>
  )
}

/** Two pieces, one set: crops of each piece around a giant drifting word (after the Sage reference) */
export function Duo() {
  const ref = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      if (reduceMotion) return
      const q = gsap.utils.selector(ref)
      gsap.fromTo(
        q('.duo__giant'),
        { xPercent: 6 },
        { xPercent: -22, ease: 'none', scrollTrigger: { trigger: ref.current, start: 'top bottom', end: 'bottom top', scrub: true } },
      )
      q('.duo__wide, .duo__tall, .duo__small').forEach((el) => {
        gsap.fromTo(
          el,
          { clipPath: 'inset(18% 0% 0% 0%)' },
          { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.6, scrollTrigger: { trigger: el, start: 'top 90%', once: true } },
        )
        // GSAP owns the transform from here: keep the cut-out centred whether or not it has loaded yet
        const cut = el.querySelector('.stage__set')
        if (cut) gsap.set(cut, { x: 0, xPercent: -50 })
        gsap.fromTo(
          el.querySelector('.stage__set, .print'),
          { yPercent: 4 },
          { yPercent: -4, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true } },
        )
      })
    },
    { scope: ref },
  )

  return (
    <section className="duo wrap" ref={ref}>
      <div className="duo__top">
        <div className="duo__intro">
          <p className="eyebrow" data-reveal>
            the set
          </p>
          <h2 className="h2" data-split>
            two pieces, <em>one set.</em>
          </h2>
          <p className="lede" data-reveal>
            A modest one-piece and matching shorts that go over the top. Made to be worn together, for long days at the
            beach and the pool.
          </p>
          <TransitionLink to="/sets" className="link" data-reveal>
            meet the sets
          </TransitionLink>
        </div>
        <figure className="duo__wide">
          <Stage set={SETS[1]} crop="top" alt="Close up of the coral pink one-piece" />
        </figure>
      </div>

      <p className="duo__giant" aria-hidden="true">
        together
      </p>

      <div className="duo__bottom">
        <figure className="duo__tall">
          <Stage set={SETS[2]} crop="shorts" bare alt="Close up of the seafoam shorts in the berry print" />
        </figure>
        <figure className="duo__small">
          <PrintSwatch ink={SETS[0].printInk} bg={SETS[0].printBg} />
        </figure>
        <div className="duo__copy">
          <dl>
            <div data-reveal>
              <dt>01</dt>
              <dd>
                <b>the one-piece</b>
                Modest by design, with the coverage you want.
              </dd>
            </div>
            <div data-reveal>
              <dt>02</dt>
              <dd>
                <b>the shorts</b>
                Go over the top, so you can jump in and stay out all day.
              </dd>
            </div>
            <div data-reveal>
              <dt>03</dt>
              <dd>
                <b>the print</b>
                Crabs, stingrays and palms, drawn for Solae, in every colourway.
              </dd>
            </div>
          </dl>
          <Button asChild variant="outline" data-reveal>
            <TransitionLink to="/sets">
              <Roll>shop the sets</Roll>
            </TransitionLink>
          </Button>
        </div>
      </div>
    </section>
  )
}
