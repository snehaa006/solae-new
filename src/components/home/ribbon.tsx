import { useEffect, useId, useRef, useState } from 'react'
import { gsap, reduceMotion, useGSAP } from '@/lib/gsap'

const PHRASE = 'made for the sun ✺ modest by design ✺ coverage, comfort, confidence ✺ '

/** A gentle sine from well off the left edge to past the right, in real pixels */
function wave(w: number, h: number, flip: boolean) {
  const pts: string[] = []
  const amp = h * 0.26
  const mid = h * 0.5
  const len = w * 2.4
  const k = (Math.PI * 2) / (w * 1.15)
  for (let x = -w * 1.2; x <= w * 1.2 + 4; x += 6) {
    const y = mid + Math.sin((x + len) * k) * amp * (flip ? -1 : 1)
    pts.push(`${x.toFixed(1)} ${y.toFixed(1)}`)
  }
  return 'M' + pts.join(' L')
}

/**
 * A berry ribbon waving across the page with words running along it
 * (after the Kava and Sumie references). The words slide as you scroll.
 */
export function Ribbon({ text = PHRASE, flip = false }: { text?: string; flip?: boolean }) {
  const id = 'rb' + useId().replace(/[^a-zA-Z0-9]/g, '')
  const ref = useRef<HTMLDivElement>(null)
  const [box, setBox] = useState({ w: 1440, h: 200 })

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const ro = new ResizeObserver(([e]) => {
      const { width, height } = e.contentRect
      setBox({ w: Math.max(320, Math.round(width)), h: Math.max(80, Math.round(height)) })
    })
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  useGSAP(
    () => {
      if (reduceMotion) return
      gsap.fromTo(
        `#${id}-tp`,
        { attr: { startOffset: box.w * 0.15 } },
        {
          attr: { startOffset: box.w * 0.95 },
          ease: 'none',
          scrollTrigger: { trigger: ref.current, start: 'top bottom', end: 'bottom top', scrub: 0.8 },
        },
      )
    },
    { scope: ref, dependencies: [box.w, box.h], revertOnUpdate: true },
  )

  const d = wave(box.w, box.h, flip)
  return (
    <div className="ribbon" ref={ref} aria-hidden="true">
      <svg viewBox={`0 0 ${box.w} ${box.h}`}>
        <path id={id} d={d} className="ribbon__band" />
        <text dy="0.36em">
          <textPath id={`${id}-tp`} href={`#${id}`} startOffset={box.w * 0.15}>
            {text.repeat(16)}
          </textPath>
        </text>
      </svg>
    </div>
  )
}
