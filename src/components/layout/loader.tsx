import { useRef, useState } from 'react'
import { useIntro } from '@/app/intro'
import { Sun } from '@/components/brand/sun'
import { SUN } from '@/lib/brand'
import { fontsReady, gsap, reduceMotion, useGSAP } from '@/lib/gsap'

/** First visit: the sun draws itself, then lifts like a curtain */
export function Loader() {
  const { markReady } = useIntro()
  const ref = useRef<HTMLDivElement>(null)
  const [gone, setGone] = useState(false)

  useGSAP(
    () => {
      let cancelled = false
      const root = ref.current
      if (!root) return
      if (reduceMotion) {
        fontsReady.then(() => {
          if (cancelled) return
          markReady()
          setGone(true)
        })
        return () => void (cancelled = true)
      }
      const guide = root.querySelector('.sun-guide')
      const rays = root.querySelectorAll('.sun-ray')
      const sun = root.querySelector('.loader__sun')
      const words = root.querySelectorAll('.loader__line span')

      gsap.set(guide, { drawSVG: '0%' })
      gsap.set(rays, { opacity: 0, scale: 0.35, svgOrigin: SUN.origin })
      const tl = gsap
        .timeline()
        .to(guide, { drawSVG: '100%', duration: 1.25, ease: 'power2.inOut' }, 0.1)
        .to(rays, { opacity: 1, scale: 1, duration: 0.9, stagger: 0.03, ease: 'back.out(2.2)' }, 0.55)
        .from(words, { yPercent: 120, opacity: 0, duration: 0.9, stagger: 0.08, ease: 'expo.out' }, 0.25)
        .to(sun, { rotation: 120, duration: 1.6, ease: 'power2.inOut' }, 0.9)

      Promise.all([fontsReady, tl.then()]).then(() => {
        if (cancelled) return
        markReady()
        gsap
          .timeline({ onComplete: () => setGone(true) })
          .to(words, { yPercent: -120, opacity: 0, duration: 0.6, stagger: 0.05, ease: 'power3.in' }, 0)
          .to(sun, { scale: 0.6, opacity: 0, duration: 0.7, ease: 'power3.in' }, 0)
          .fromTo(
            root,
            { clipPath: 'inset(0% 0% 0% 0%)' },
            { clipPath: 'inset(0% 0% 100% 0%)', duration: 1.15, ease: 'expo.inOut' },
            0.3,
          )
      })
      return () => void (cancelled = true)
    },
    { scope: ref },
  )

  if (gone) return null
  return (
    <div className="loader" ref={ref} aria-hidden="true">
      <Sun className="loader__sun" draw />
      <p className="loader__line">
        <span>Golden hour</span>
        <span>is loading</span>
      </p>
    </div>
  )
}
