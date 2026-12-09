import { useRef, type ReactNode } from 'react'
import poolside from '@/assets/photos/poolside.webp'
import studio from '@/assets/photos/set-berry.webp'
import { useIntro } from '@/app/intro'
import { TransitionLink } from '@/app/transition'
import { gsap, reduceMotion, useGSAP } from '@/lib/gsap'

type Panel = { img: string; alt: string; title: ReactNode; cta: string; to: string; pos: string }

const PANELS: Panel[] = [
  {
    img: poolside,
    alt: 'The coral pink set laid out on a white towel at the edge of the pool, beside a straw hat',
    title: (
      <>
        Collection <em>01</em>
      </>
    ),
    cta: 'Shop now',
    to: '/sets',
    pos: '50% 60%',
  },
  {
    img: studio,
    alt: 'The berry set on a soft pink studio wall: a modest one-piece over matching printed shorts',
    title: (
      <>
        The <em>berry</em> set
      </>
    ),
    cta: 'Shop the set',
    to: '/sets/berry',
    pos: '50% 40%',
  },
]

/** Two pictures side by side, a small italic title and a link on each (after Almada) */
export function Hero() {
  const ref = useRef<HTMLElement>(null)
  const { ready, enterDelay } = useIntro()

  useGSAP(
    () => {
      if (!ready) return
      const q = gsap.utils.selector(ref)
      gsap.set(q('.split__copy'), { opacity: 1 })
      if (reduceMotion) return
      gsap
        .timeline({ delay: enterDelay() })
        .from(q('.split__panel'), { clipPath: 'inset(0% 0% 100% 0%)', duration: 1.5, ease: 'expo.inOut', stagger: 0.12 }, 0)
        .from(q('.split__media img'), { scale: 1.16, duration: 2.4, ease: 'expo.out', stagger: 0.12 }, 0.2)
        .from(q('.split__copy > *'), { y: 16, opacity: 0, duration: 1, stagger: 0.06 }, 0.9)

      q('.split__media').forEach((el) =>
        gsap.to(el, {
          yPercent: 9,
          ease: 'none',
          scrollTrigger: { trigger: ref.current, start: 'top top', end: 'bottom top', scrub: true },
        }),
      )
    },
    { scope: ref, dependencies: [ready] },
  )

  return (
    <section className="split" ref={ref} data-manual data-float-hide>
      <h1 className="sr-only">Solae: modest swim sets for teen girls, made for sun-filled days</h1>
      {PANELS.map((p, i) => (
        <TransitionLink key={p.to} to={p.to} className="split__panel">
          <div className="split__media">
            <img
              src={p.img}
              alt={p.alt}
              style={{ objectPosition: p.pos }}
              loading="eager"
              fetchPriority={i === 0 ? 'high' : 'auto'}
              decoding="async"
            />
          </div>
          <div className="split__copy" data-hero>
            <p className="split__title">{p.title}</p>
            <span className="split__cta">{p.cta}</span>
          </div>
        </TransitionLink>
      ))}
    </section>
  )
}
