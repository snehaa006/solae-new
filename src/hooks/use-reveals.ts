import type { RefObject } from 'react'
import { useIntro } from '@/app/intro'
import { gsap, ScrollTrigger, SplitText, reduceMotion, useGSAP } from '@/lib/gsap'

/**
 * Quiet scroll reveals for a page. Waits for the loader / route transition.
 *  [data-split]   heading lines rise out of a mask
 *  [data-reveal]  blocks drift up and fade in
 *  [data-arch]    an image window opens from the bottom; its [data-zoom] children settle from a slight zoom
 *  [data-draw]    a sketch draws its [data-line] strokes, then its [data-fill] colour fades in
 * Anything inside [data-manual] is left to the component.
 */
export function useReveals(scope: RefObject<HTMLElement | null>, deps: unknown[] = []) {
  const { ready, enterDelay } = useIntro()

  useGSAP(
    () => {
      if (!ready || reduceMotion || !scope.current) return
      const root = scope.current
      const auto = <T extends Element>(sel: string) =>
        gsap.utils.toArray<T>(sel, root).filter((el) => !el.closest('[data-manual]'))
      const splits: SplitText[] = []

      auto<HTMLElement>('[data-split]').forEach((el) => {
        splits.push(
          SplitText.create(el, {
            type: 'lines',
            mask: 'lines',
            linesClass: 'line',
            autoSplit: true,
            onSplit: (self) =>
              gsap.from(self.lines, {
                yPercent: 110,
                duration: 1.4,
                stagger: 0.11,
                delay: enterDelay(),
                scrollTrigger: { trigger: el, start: 'top 88%', once: true },
              }),
          }),
        )
      })

      const reveals = auto<HTMLElement>('[data-reveal]')
      if (reveals.length) {
        gsap.set(reveals, { y: 24, opacity: 0 })
        ScrollTrigger.batch(reveals, {
          start: 'top 92%',
          once: true,
          onEnter: (batch) =>
            gsap.to(batch, { y: 0, opacity: 1, duration: 1.3, stagger: 0.09, delay: enterDelay(), overwrite: true }),
        })
      }

      auto<HTMLElement>('[data-arch]').forEach((el) => {
        const st = { trigger: el, start: 'top 85%', once: true }
        gsap.fromTo(
          el,
          { clipPath: 'inset(100% 0% 0% 0%)' },
          { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.7, ease: 'expo.inOut', delay: enterDelay(), scrollTrigger: st },
        )
        const zoom = el.querySelectorAll('[data-zoom]')
        if (zoom.length)
          gsap.fromTo(zoom, { scale: 1.14 }, { scale: 1, duration: 2.2, ease: 'expo.out', delay: enterDelay() + 0.2, scrollTrigger: st, clearProps: 'transform' })
      })

      auto<SVGSVGElement>('[data-draw]').forEach((svg) => {
        const lines = svg.querySelectorAll('[data-line]')
        const fills = svg.querySelectorAll('[data-fill]')
        gsap.set(lines, { drawSVG: '0%' })
        gsap.set(fills, { opacity: 0 })
        gsap
          .timeline({ delay: enterDelay(), scrollTrigger: { trigger: svg, start: 'top 85%', once: true } })
          .to(lines, { drawSVG: '100%', duration: 1.8, stagger: 0.035, ease: 'power2.inOut' }, 0.15)
          .to(fills, { opacity: 1, duration: 1.2, ease: 'power1.out' }, 1.1)
      })

      return () => splits.forEach((s) => s.revert())
    },
    { scope, dependencies: [ready, ...deps], revertOnUpdate: true },
  )
}
