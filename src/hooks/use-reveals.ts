import type { RefObject } from 'react'
import { useIntro } from '@/app/intro'
import { gsap, ScrollTrigger, SplitText, reduceMotion, useGSAP } from '@/lib/gsap'

/**
 * Scroll reveals for a page: [data-split] headings rise line by line,
 * [data-reveal] blocks drift up. Waits for the loader on first visit.
 */
export function useReveals(scope: RefObject<HTMLElement | null>, deps: unknown[] = []) {
  const { ready, enterDelay } = useIntro()

  useGSAP(
    () => {
      if (!ready || reduceMotion || !scope.current) return
      const root = scope.current
      const splits: SplitText[] = []

      root.querySelectorAll<HTMLElement>('[data-split]').forEach((el) => {
        if (el.closest('[data-manual]')) return
        splits.push(
          SplitText.create(el, {
            type: 'lines',
            mask: 'lines',
            linesClass: 'line',
            autoSplit: true,
            onSplit: (self) =>
              gsap.from(self.lines, {
                yPercent: 115,
                rotate: 1.5,
                duration: 1.3,
                stagger: 0.1,
                delay: enterDelay(),
                scrollTrigger: { trigger: el, start: 'top 88%', once: true },
              }),
          }),
        )
      })

      const reveals = gsap.utils
        .toArray<HTMLElement>('[data-reveal]', root)
        .filter((el) => !el.closest('[data-manual]'))
      if (reveals.length) {
        gsap.set(reveals, { y: 28, opacity: 0 })
        ScrollTrigger.batch(reveals, {
          start: 'top 92%',
          once: true,
          onEnter: (batch) => gsap.to(batch, { y: 0, opacity: 1, duration: 1.2, stagger: 0.1, delay: enterDelay() }),
        })
      }
      return () => splits.forEach((s) => s.revert())
    },
    { scope, dependencies: [ready, ...deps], revertOnUpdate: true },
  )
}
