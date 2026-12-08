import type { RefObject } from 'react'
import { useIntro } from '@/app/intro'
import { gsap, ScrollTrigger, SplitText, reduceMotion, useGSAP } from '@/lib/gsap'

/**
 * Quiet scroll reveals for a page. Waits for fonts / the route transition.
 *  [data-split]   heading lines rise out of a mask
 *  [data-reveal]  blocks drift up and fade in
 *  [data-zoom]    an image settles from a slight zoom as it enters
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
                yPercent: 105,
                duration: 1.2,
                stagger: 0.09,
                delay: enterDelay(),
                scrollTrigger: { trigger: el, start: 'top 90%', once: true },
              }),
          }),
        )
      })

      const reveals = auto<HTMLElement>('[data-reveal]')
      if (reveals.length) {
        gsap.set(reveals, { y: 18, opacity: 0 })
        ScrollTrigger.batch(reveals, {
          start: 'top 94%',
          once: true,
          onEnter: (batch) =>
            gsap.to(batch, { y: 0, opacity: 1, duration: 1, stagger: 0.07, delay: enterDelay(), overwrite: true }),
        })
      }

      auto<HTMLElement>('[data-zoom]').forEach((el) => {
        gsap.fromTo(
          el,
          { scale: 1.07 },
          {
            scale: 1,
            duration: 1.8,
            delay: enterDelay(),
            scrollTrigger: { trigger: el, start: 'top 92%', once: true },
            clearProps: 'transform',
          },
        )
      })

      return () => splits.forEach((s) => s.revert())
    },
    { scope, dependencies: [ready, ...deps], revertOnUpdate: true },
  )
}
