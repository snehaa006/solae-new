import { useRef } from 'react'
import hatWall from '@/assets/photos/hat-wall.webp'
import umbrella from '@/assets/photos/umbrella.webp'
import { useIntro } from '@/app/intro'
import { TransitionLink } from '@/app/transition'
import { useUI } from '@/app/ui'
import { Lockup } from '@/components/sections/closing'
import { SETS, type Photo } from '@/data/sets'
import { CustomEase, gsap, reduceMotion, ScrollTrigger, useGSAP } from '@/lib/gsap'

type Pair = { a: Photo; b: Photo }

/** Each pair: a set out by the pool beside the same set in the studio, then one pair of summer things */
const PAIRS: Pair[] = [
  ...[1, 2, 3, 0].map((i) => ({ a: SETS[i].scene, b: SETS[i].photo })),
  {
    a: { src: umbrella, alt: 'Looking up into an apricot and cream striped beach umbrella against a clear sky and palms' },
    b: { src: hatWall, alt: 'A straw sun hat on a peg against a sunlit plaster wall, palm shadows, a coral towel on a stool' },
  },
]

const HOLD = 2.4 // seconds a pair stays still
const MOVE = 1.5 // seconds the next pair takes to open

/**
 * The opening, after AOI: two pictures side by side with the sun and
 * wordmark over the seam. Every few seconds a new pair opens out from the
 * middle, the left picture sweeping out to the left and the right one to the
 * right, pushing the old pair away. On a phone the halves stack, so the pair
 * opens up and down instead. Scrolling on dims it and brings in a few lines.
 */
export function SplitHero() {
  const ref = useRef<HTMLElement>(null)
  const { ready, enterDelay } = useIntro()
  const { openSheet } = useUI()

  useGSAP(
    () => {
      if (!ready || !ref.current) return
      const root = ref.current
      const q = gsap.utils.selector(root)
      const ease = CustomEase.create('seam', '0.5, 0, 0.08, 1')
      const sides = [q('.sh__half--a .sh__layer'), q('.sh__half--b .sh__layer')] as HTMLElement[][]
      const n = PAIRS.length
      let cur = 0
      let timer: gsap.core.Tween | null = null
      let live = true

      gsap.set([...sides[0], ...sides[1]], { zIndex: 0, visibility: 'hidden' })
      gsap.set([sides[0][0], sides[1][0]], { zIndex: 1, visibility: 'visible' })
      gsap.set(q('.sh__ui, .sh__mark'), { opacity: 1 })

      if (reduceMotion) return

      const mm = gsap.matchMedia()
      mm.add({ wide: '(min-width: 761px)', narrow: '(max-width: 760px)' }, (ctx) => {
        const wide = !!ctx.conditions?.wide
        const ax = wide ? 'xPercent' : 'yPercent'
        // the seam is the inner edge of each half: right/bottom of the first, left/top of the second
        const shut = (dir: -1 | 1) =>
          wide
            ? dir < 0
              ? 'inset(0% 0% 0% 100%)'
              : 'inset(0% 100% 0% 0%)'
            : dir < 0
              ? 'inset(100% 0% 0% 0%)'
              : 'inset(0% 0% 100% 0%)'
        const open = 'inset(0% 0% 0% 0%)'
        sides.forEach((layers, s) => gsap.set(layers[cur], { clipPath: shut(s === 0 ? -1 : 1) }))

        const go = (next: number, first = false) => {
          sides.forEach((layers, s) => {
            const dir = (s === 0 ? -1 : 1) as -1 | 1
            const inn = layers[next]
            const out = layers[cur]
            const innImg = inn.querySelector('img')
            const outImg = out.querySelector('img')
            gsap.set(layers, { zIndex: 0 })
            gsap.set(out, { zIndex: 1 })
            gsap.set(inn, { zIndex: 2, visibility: 'visible' })
            gsap.fromTo(inn, { clipPath: shut(dir) }, { clipPath: open, duration: MOVE, ease, delay: first ? 0.1 * s : 0 })
            gsap.fromTo(innImg, { [ax]: -dir * 34, scale: 1.1 }, { [ax]: 0, scale: 1, duration: MOVE + 0.3, ease })
            if (!first)
              gsap.to(outImg, {
                [ax]: dir * 26,
                duration: MOVE,
                ease,
                onComplete: () => {
                  gsap.set(out, { visibility: 'hidden', zIndex: 0 })
                  gsap.set(outImg, { [ax]: 0, scale: 1 })
                },
              })
          })
          cur = next
        }

        const loop = () => {
          timer = gsap.delayedCall(HOLD + MOVE, () => {
            if (live && !document.hidden) go((cur + 1) % n)
            loop()
          })
        }

        // opening: the first pair parts from the seam, then the lockup arrives
        gsap.set(sides.flat(), { visibility: 'hidden' })
        gsap.set([sides[0][cur], sides[1][cur]], { visibility: 'visible' })
        const intro = gsap.timeline({ delay: enterDelay() })
        intro
          .add(() => go(cur, true), 0)
          .fromTo(
            q('.sh__mark .lockup__sun'),
            { scale: 0.6, rotate: -60, opacity: 0 },
            { scale: 1, rotate: 0, opacity: 1, duration: 1.8, ease: 'expo.out' },
            0.5,
          )
          .fromTo(q('.sh__mark .lockup__word'), { yPercent: 40, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 1.4 }, 0.75)
          .fromTo(q('.sh__ui > *'), { y: 14, opacity: 0 }, { y: 0, opacity: 1, duration: 1, stagger: 0.08 }, 1)
          .add(loop)

        const vis = ScrollTrigger.create({
          trigger: root,
          start: 'top bottom',
          end: 'bottom top',
          onToggle: (self) => (live = self.isActive),
        })

        return () => {
          timer?.kill()
          vis.kill()
        }
      })

      // scrolling on: the picture dims, the lockup lifts away and the lines arrive
      gsap
        .timeline({
          scrollTrigger: { trigger: root, start: 'top top', end: 'bottom bottom', scrub: 0.6 },
          defaults: { ease: 'none' },
        })
        .to(q('.sh__shade'), { opacity: 1, duration: 0.5 }, 0)
        .to(q('.sh__mark'), { opacity: 0, y: -60, duration: 0.4 }, 0)
        .to(q('.sh__ui'), { opacity: 0, duration: 0.25 }, 0)
        .fromTo(q('.sh__lines > *'), { opacity: 0, y: 34 }, { opacity: 1, y: 0, duration: 0.3, stagger: 0.07 }, 0.3)

      return () => mm.revert()
    },
    { scope: ref, dependencies: [ready] },
  )

  return (
    <section className="sh" ref={ref} data-nav-over data-manual>
      <h1 className="sr-only">Solae: modest swim sets for teen girls, made for sun-filled days</h1>
      <div className="sh__stage">
        {(['a', 'b'] as const).map((side) => (
          <div key={side} className={`sh__half sh__half--${side}`}>
            {PAIRS.map((p, i) => (
              <div className="sh__layer" key={i}>
                <img
                  src={p[side].src}
                  alt={i === 0 ? p[side].alt : ''}
                  loading={i === 0 ? 'eager' : 'lazy'}
                  fetchPriority={i === 0 ? 'high' : 'auto'}
                  decoding="async"
                />
              </div>
            ))}
          </div>
        ))}
        <div className="sh__shade" aria-hidden="true" />
        <Lockup className="sh__mark lockup" />

        <div className="sh__ui">
          <TransitionLink to="/sets#colourways" className="sh__cat sh__cat--a">
            <span aria-hidden="true">‹</span> Colourways
          </TransitionLink>
          <div className="sh__toggle">
            <TransitionLink to="/sets">Shop Collection 01</TransitionLink>
            <button type="button" onClick={() => openSheet('waitlist')}>
              Join the waitlist
            </button>
          </div>
          <TransitionLink to="/story" className="sh__cat sh__cat--b">
            Our story <span aria-hidden="true">›</span>
          </TransitionLink>
        </div>
      </div>
      <div className="sh__lines">
        <p>
          <em>For girls who love the water.</em>
        </p>
        <p>Solae makes modest, modern swim sets for teen girls across Saudi Arabia and the Gulf.</p>
        <p>A one-piece and matching shorts that go over the top, so nobody has to choose between coverage and style.</p>
        <p>Sunny colours, a print of tiny crabs, stingrays and palms, and room to move.</p>
        <p>Named for the sun, made for the days spent in it.</p>
      </div>

    </section>
  )
}
