import { useEffect, useRef, useState } from 'react'
import { useIntro } from '@/app/intro'
import { TransitionLink } from '@/app/transition'
import { WordmarkLetters } from '@/components/brand/icon'
import { stageVars } from '@/components/brand/stage'
import { Button, Roll } from '@/components/ui/button'
import { SETS } from '@/data/sets'
import { finePointer, gsap, reduceMotion, useGSAP } from '@/lib/gsap'
import { cn } from '@/lib/utils'

const HOLD = 5.5

/**
 * "A set for every sun": the giant wordmark stands behind a floating set on a
 * soft studio set, palm shadows drift over everything, and every few seconds
 * the scene washes into the next colourway.
 */
export function Hero() {
  const ref = useRef<HTMLElement>(null)
  const frame = useRef<HTMLDivElement>(null)
  const bars = useRef<(HTMLElement | null)[]>([])
  const timer = useRef<gsap.core.Tween | null>(null)
  const prev = useRef(0)
  const [active, setActive] = useState(0)
  const { ready, enterDelay } = useIntro()
  const set = SETS[active]

  // entrance: letters rise, the set floats up, copy follows
  useGSAP(
    () => {
      if (!ready) return
      const q = gsap.utils.selector(ref)
      if (reduceMotion) {
        gsap.set(q('[data-hero]'), { opacity: 1 })
        return
      }
      gsap.set(q('[data-hero]'), { opacity: 1 })
      // GSAP owns the transform from here: keep the cut-outs centred whether or not they have loaded yet
      gsap.set(q('.hero__set'), { x: 0, xPercent: -50 })
      gsap
        .timeline({ delay: enterDelay() })
        .from(q('.hero__frame'), { clipPath: 'inset(4% 3% 0% 3% round 16px)', duration: 1.6, ease: 'expo.out' }, 0)
        .from(q('.hero__word .wl'), { yPercent: 115, opacity: 0, duration: 1.5, stagger: 0.08 }, 0.1)
        .fromTo(q('.hero__set.is-on'), { opacity: 0, yPercent: 8, scale: 0.96 }, { opacity: 1, yPercent: 0, scale: 1, duration: 1.6 }, 0.45)
        .from(q('.hero__ground'), { opacity: 0, scaleX: 0.6, duration: 1.4 }, 0.6)
        .from(q('.stage__shade, .hero__shade2'), { opacity: 0, duration: 2.2, ease: 'power1.out' }, 0.3)
        .from(q('.hero__line, .hero__cta, .hero__picker, .hero__top'), { y: 18, opacity: 0, duration: 1.1, stagger: 0.08 }, 0.8)
    },
    { scope: ref, dependencies: [ready] },
  )

  // colourway change: the old set sinks away, the new one floats in, the letters ripple
  useEffect(() => {
    if (prev.current === active) return
    const q = gsap.utils.selector(ref)
    const imgs = q('.hero__set') as HTMLElement[]
    const out = imgs[prev.current]
    const inn = imgs[active]
    prev.current = active
    if (reduceMotion) return
    gsap.to(out, { opacity: 0, yPercent: 4, scale: 0.97, duration: 0.8, ease: 'power2.in', overwrite: true })
    gsap.fromTo(inn, { opacity: 0, yPercent: -5, scale: 0.98 }, { opacity: 1, yPercent: 0, scale: 1, duration: 1.4, delay: 0.35, overwrite: true })
    gsap.fromTo(q('.hero__word .wl'), { yPercent: 0 }, { yPercent: -5, duration: 0.5, stagger: 0.05, yoyo: true, repeat: 1, ease: 'sine.inOut' })
  }, [active])

  // auto-advance with a progress line under the current colourway
  useEffect(() => {
    if (!ready || reduceMotion) return
    bars.current.forEach((b, i) => b && gsap.set(b, { scaleX: i < active ? 1 : 0 }))
    const bar = bars.current[active]
    timer.current = gsap.to(bar, {
      scaleX: 1,
      duration: HOLD,
      ease: 'none',
      delay: active === 0 && prev.current === 0 ? 1.6 : 0,
      onComplete: () => setActive((a) => (a + 1) % SETS.length),
    })
    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? timer.current?.resume() : timer.current?.pause()))
    if (frame.current) io.observe(frame.current)
    return () => {
      timer.current?.kill()
      io.disconnect()
    }
  }, [active, ready])

  // depth: wordmark, set and light drift apart with the pointer and with scroll
  useGSAP(
    () => {
      if (reduceMotion) return
      const q = gsap.utils.selector(ref)
      gsap.to(q('.hero__word'), {
        yPercent: -30,
        ease: 'none',
        scrollTrigger: { trigger: frame.current, start: 'top top', end: 'bottom top', scrub: true },
      })
      gsap.to(q('.hero__sets'), {
        yPercent: 10,
        ease: 'none',
        scrollTrigger: { trigger: frame.current, start: 'top top', end: 'bottom top', scrub: true },
      })
      if (!finePointer || !frame.current) return
      const layers = [
        { el: q('.hero__word')[0], d: 10 },
        { el: q('.hero__sets')[0], d: -18 },
        { el: q('.stage__shade')[0], d: 26 },
      ].map(({ el, d }) => ({ x: gsap.quickTo(el, 'x', { duration: 1.4 }), y: gsap.quickTo(el, 'y', { duration: 1.4 }), d }))
      const move = (e: PointerEvent) => {
        const r = frame.current!.getBoundingClientRect()
        const nx = (e.clientX - r.left) / r.width - 0.5
        const ny = (e.clientY - r.top) / r.height - 0.5
        layers.forEach((l) => {
          l.x(nx * l.d)
          l.y(ny * l.d * 0.6)
        })
      }
      const el = frame.current
      el.addEventListener('pointermove', move)
      return () => el.removeEventListener('pointermove', move)
    },
    { scope: ref },
  )

  const pick = (i: number) => {
    if (i === active) return
    timer.current?.kill()
    setActive(i)
  }

  return (
    <section className="hero" ref={ref} data-manual data-float-hide>
      <div className="hero__frame isolate" ref={frame}>
        <div className="stage" style={stageVars(set)} aria-hidden="true">
          <span className="stage__arch" />
          <span className="stage__floor" />
        </div>
        <WordmarkLetters className="hero__word" />
        <span className="hero__ground" aria-hidden="true" />
        <div className="hero__sets">
          {SETS.map((s, i) => (
            <img
              key={s.slug}
              className={cn('hero__set', i === active && 'is-on')}
              src={s.cutout}
              alt={i === active ? `The ${s.name} set: a modest one-piece with matching printed shorts` : ''}
              aria-hidden={i !== active}
              fetchPriority={i === 0 ? 'high' : 'low'}
              draggable={false}
            />
          ))}
        </div>
        <span className="stage__shade" aria-hidden="true" />
        <span className="hero__shade2" aria-hidden="true" />
        <span className="stage__glow" aria-hidden="true" />

        <div className="hero__top" data-hero>
          <p>
            collection 01
            <br />
            april 2027
          </p>
          <p aria-live="polite">
            set {set.no} · {set.name.toLowerCase()}
            <br />
            {set.mood}
          </p>
        </div>

        <div className="hero__foot">
          <div>
            <h1 className="hero__line" data-hero>
              <span className="sr-only">Solae: </span>modest swim sets for <em>sun-filled</em> days.
            </h1>
            <div className="hero__cta" data-hero>
              <Button asChild>
                <TransitionLink to="/sets">
                  <Roll>shop the sets</Roll>
                </TransitionLink>
              </Button>
              <TransitionLink to="/story" className="link">
                our story
              </TransitionLink>
            </div>
          </div>
          <div className="hero__picker" data-hero role="group" aria-label="Colourways">
            {SETS.map((s, i) => (
              <button
                key={s.slug}
                type="button"
                className={cn('hero__pick', i === active && 'is-on')}
                aria-pressed={i === active}
                onClick={() => pick(i)}
              >
                <b>{s.no}</b>
                <span>{s.name.toLowerCase()}</span>
                <span className="hero__bar" aria-hidden="true">
                  <i ref={(el) => void (bars.current[i] = el)} />
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
