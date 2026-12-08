import { useRef, useState } from 'react'
import { useIntro } from '@/app/intro'
import { Sun } from '@/components/brand/sun'
import { SUN } from '@/lib/brand'
import { fontsReady, gsap, reduceMotion, useGSAP } from '@/lib/gsap'

/** First visit only: a small sun draws itself, then the page is uncovered from below */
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

      gsap.set(guide, { drawSVG: '0%' })
      gsap.set(rays, { opacity: 0, scale: 0.6, svgOrigin: SUN.origin })
      const tl = gsap
        .timeline()
        .to(guide, { drawSVG: '100%', duration: 1.1, ease: 'power2.inOut' }, 0.05)
        .to(rays, { opacity: 1, scale: 1, duration: 0.8, stagger: 0.025 }, 0.45)

      Promise.all([fontsReady, tl.then()]).then(() => {
        if (cancelled) return
        markReady()
        gsap
          .timeline({ onComplete: () => setGone(true) })
          .to(sun, { opacity: 0, y: -12, duration: 0.5, ease: 'power2.in' }, 0)
          .fromTo(
            root,
            { clipPath: 'inset(0% 0% 0% 0%)' },
            { clipPath: 'inset(0% 0% 100% 0%)', duration: 1.1, ease: 'expo.inOut' },
            0.15,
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
    </div>
  )
}
