import { useEffect, useRef, useState } from 'react'
import { useIntro } from '@/app/intro'
import { WordmarkLetters } from '@/components/brand/icon'
import { Sun } from '@/components/brand/sun'
import { fontsReady, gsap, reduceMotion } from '@/lib/gsap'

const KEY = 'solae-intro'

/**
 * First visit of a session: the Solae sun draws its spiral, the rays open,
 * the wordmark rises, then the porcelain curtain lifts off the page.
 * Later visits (and reduced motion) skip straight to the page.
 */
export function Intro() {
  const { markReady } = useIntro()
  const ref = useRef<HTMLDivElement>(null)
  const [show] = useState(() => {
    if (reduceMotion) return false
    try {
      return !sessionStorage.getItem(KEY)
    } catch {
      return false
    }
  })
  const [gone, setGone] = useState(!show)

  useEffect(() => {
    let live = true
    if (!show) {
      fontsReady.then(() => live && markReady())
      return () => void (live = false)
    }
    try {
      sessionStorage.setItem(KEY, '1')
    } catch {
      /* storage unavailable */
    }
    document.body.classList.add('is-intro')
    const root = ref.current!
    const q = gsap.utils.selector(root)
    gsap.set(q('.sun-ray'), { scale: 0, transformOrigin: '323.5px 324.5px', opacity: 0 })
    gsap.set(q('.sun-guide'), { drawSVG: '0%' })
    gsap.set(q('.wl'), { yPercent: 110 })
    const tl = gsap
      .timeline({ paused: true })
      .to(q('.sun-guide'), { drawSVG: '100%', duration: 1.1, ease: 'power2.inOut' })
      .to(q('.sun-ray'), { scale: 1, opacity: 1, duration: 0.8, stagger: { each: 0.025, from: 'start' }, ease: 'back.out(2)' }, 0.55)
      .to(q('.intro__sun'), { rotate: 90, duration: 1.6, ease: 'power2.inOut' }, 0.4)
      .to(q('.wl'), { yPercent: 0, duration: 0.9, stagger: 0.05 }, 0.7)
      .to(q('.intro__note'), { opacity: 1, duration: 0.6 }, 1)
    Promise.all([fontsReady, new Promise((r) => setTimeout(r, 300))]).then(() => {
      if (!live) return
      tl.play()
      tl.then(() => {
        if (!live) return
        markReady()
        gsap
          .timeline({
            onComplete: () => {
              document.body.classList.remove('is-intro')
              if (live) setGone(true)
            },
          })
          .to(q('.intro__inner'), { y: -30, opacity: 0, duration: 0.6, ease: 'power2.in' })
          .to(root, { clipPath: 'inset(0 0 100% 0)', duration: 1, ease: 'expo.inOut' }, 0.25)
      })
    })
    return () => {
      live = false
      tl.kill()
      document.body.classList.remove('is-intro')
    }
  }, [show, markReady])

  if (gone) return null
  return (
    <div className="intro" ref={ref} aria-hidden="true" style={{ clipPath: 'inset(0 0 0 0)' }}>
      <div className="intro__inner">
        <Sun className="intro__sun" draw />
        <div className="overflow-hidden">
          <WordmarkLetters className="intro__word" />
        </div>
        <p className="intro__note" style={{ opacity: 0 }}>
          modest swim sets
        </p>
      </div>
    </div>
  )
}
