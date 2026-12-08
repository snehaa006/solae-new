import { useRef } from 'react'
import { useSmoothScroll } from '@/app/smooth-scroll'
import { fontsReady, gsap, reduceMotion, useGSAP } from '@/lib/gsap'

const UNIT = ['Modest swim sets', 'Bright', 'Free', 'Your own', 'Collection 01', 'April 2027']

/** A berry ribbon sailing along a wave; it speeds up (and turns) with your scroll */
export function Ribbon() {
  const ref = useRef<SVGSVGElement>(null)
  const { velocity } = useSmoothScroll()

  useGSAP(
    () => {
      const svg = ref.current
      if (!svg) return
      const path = svg.querySelector<SVGPathElement>('#ribbon-path')!
      const tp = svg.querySelector<SVGTextPathElement>('textPath')!
      const text = svg.querySelector<SVGTextElement>('text')!
      let unitLen = 600
      let offset = 0
      let dir = 1
      let alive = true

      const build = () => {
        const w = svg.clientWidth
        const h = svg.clientHeight
        if (!w || !h) return
        svg.setAttribute('viewBox', `0 0 ${w} ${h}`)
        const a = h * 0.26
        const y0 = h * 0.5
        path.setAttribute(
          'd',
          `M ${-0.08 * w} ${y0 + a * 0.9} C ${0.18 * w} ${y0 - a * 1.5}, ${0.4 * w} ${y0 + a * 1.4}, ${0.62 * w} ${y0 + a * 0.1} S ${0.94 * w} ${y0 - a * 1.3}, ${1.1 * w} ${y0 - a * 0.4}`,
        )
        const unit = () => UNIT.map((s) => `<tspan>${s}</tspan><tspan class="sun" dx="18"> ✺ </tspan>`).join('')
        tp.innerHTML = unit()
        unitLen = text.getComputedTextLength() + 18 * UNIT.length || 600
        const reps = Math.ceil((path.getTotalLength() + unitLen) / unitLen) + 1
        tp.innerHTML = Array.from({ length: reps }, unit).join('')
      }

      const tick = (_t: number, delta: number) => {
        const v = velocity()
        if (Math.abs(v) > 0.2) dir = v > 0 ? 1 : -1
        const speed = 42 + Math.min(Math.abs(v) * 9, 520)
        offset -= dir * speed * (delta / 1000)
        offset = ((offset % unitLen) - unitLen) % unitLen
        tp.setAttribute('startOffset', offset.toFixed(2))
      }

      fontsReady.then(() => {
        if (!alive) return
        build()
        if (!reduceMotion) gsap.ticker.add(tick)
      })
      const ro = new ResizeObserver(() => build())
      ro.observe(svg)
      return () => {
        alive = false
        gsap.ticker.remove(tick)
        ro.disconnect()
      }
    },
    { scope: ref },
  )

  return (
    <div className="ribbon" aria-hidden="true">
      <svg className="ribbon__svg" ref={ref}>
        <defs>
          <path id="ribbon-path" d="" />
        </defs>
        <use href="#ribbon-path" className="ribbon__band" />
        <text className="ribbon__text" dy="0.36em">
          <textPath href="#ribbon-path" />
        </text>
      </svg>
    </div>
  )
}
