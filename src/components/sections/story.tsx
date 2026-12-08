import { useRef, useState } from 'react'
import { TransitionLink } from '@/app/transition'
import { Icon } from '@/components/brand/icon'
import { Sun } from '@/components/brand/sun'
import sketch from '@/assets/img/ghalia-sketch.webp'
import { SUN } from '@/lib/brand'
import { gsap, reduceMotion, useGSAP } from '@/lib/gsap'

/** GOLDEN HOUR — Ghalia's hand-drawn sun becomes the Solae sun as you scroll */
export function Story({ more = false }: { more?: boolean }) {
  const ref = useRef<HTMLElement>(null)
  const [cap, setCap] = useState(0)

  useGSAP(
    () => {
      const q = gsap.utils.selector(ref)
      const guide = q('.paper__final .sun-guide')
      const rays = q('.paper__final .sun-ray')
      if (reduceMotion) {
        gsap.set(q('.paper__sketch'), { opacity: 0 })
        gsap.set(q('.paper__final'), { opacity: 1 })
        setCap(1)
        return
      }
      gsap.set(guide, { drawSVG: '0%' })
      gsap.set(rays, { scale: 0.2, opacity: 0, svgOrigin: SUN.origin })
      gsap
        .timeline({
          defaults: { ease: 'none' },
          scrollTrigger: {
            trigger: ref.current,
            start: 'top 65%',
            end: 'center 45%',
            scrub: 0.8,
            onUpdate: (self) => setCap(self.progress > 0.45 ? 1 : 0),
          },
        })
        .fromTo(q('.paper'), { rotate: -9, y: 60 }, { rotate: 3, y: 0, duration: 1 }, 0)
        .to(q('.paper__sketch'), { opacity: 0, scale: 0.86, filter: 'blur(6px)', duration: 0.35 }, 0.3)
        .to(q('.paper__final'), { opacity: 1, duration: 0.05 }, 0.38)
        .to(guide, { drawSVG: '100%', duration: 0.42, ease: 'power1.inOut' }, 0.38)
        .to(rays, { scale: 1, opacity: 1, duration: 0.22, stagger: 0.016, ease: 'back.out(2)' }, 0.5)
    },
    { scope: ref },
  )

  return (
    <section className="story" id="story" ref={ref}>
      <div className="wrap story__grid">
        <div className="story__art">
          <figure className="paper">
            <span className="paper__tape paper__tape--l" aria-hidden="true" />
            <span className="paper__tape paper__tape--r" aria-hidden="true" />
            <div className="paper__frame">
              <img
                className="paper__sketch"
                src={sketch}
                width={577}
                height={542}
                alt="Ghalia’s original hand-drawn sun, in blue ink"
                loading="lazy"
                decoding="async"
              />
              <Sun className="paper__final" draw />
            </div>
            <figcaption>
              <span className={`paper__cap${cap === 0 ? ' is-on' : ''}`}>Ghalia’s hand-drawn sun</span>
              <span className={`paper__cap${cap === 1 ? ' is-on' : ''}`}>The final Solae sun</span>
            </figcaption>
          </figure>
        </div>
        <div className="story__copy">
          <p className="eyebrow eyebrow--apricot" data-reveal>
            Our story
          </p>
          <h2 data-split>
            From <em>soleil</em>, the French word for sun
          </h2>
          <p data-reveal>
            Our sun started as a drawing by Ghalia. We kept its wobbly rays, gave it a spiral, and it became Solae.
          </p>
          <blockquote className="story__quote" data-reveal>
            <p>“To become the Gulf’s most-loved swimwear brand for teen girls, where modesty and style go hand in hand.”</p>
            <cite>Our vision</cite>
          </blockquote>
          {more && (
            <TransitionLink to="/story" label="Our story" className="arrow-link story__more" data-reveal>
              Read our story <span className="arr" aria-hidden="true">→</span>
            </TransitionLink>
          )}
        </div>
      </div>
      <Icon name="palm" className="story__palm" />
    </section>
  )
}
