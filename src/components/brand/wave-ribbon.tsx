import { useId, useRef } from 'react'
import { gsap, reduceMotion, useGSAP } from '@/lib/gsap'
import { cn } from '@/lib/utils'

const PATH = 'M-20,92 C220,22 470,18 730,74 C990,130 1220,128 1460,52'

/** A wavy ribbon with words drifting along it */
export function WaveRibbon({ text, className }: { text: string; className?: string }) {
  const id = 'w' + useId().replace(/[^a-zA-Z0-9]/g, '')
  const ref = useRef<SVGSVGElement>(null)

  useGSAP(
    () => {
      if (reduceMotion || !ref.current) return
      const tp = ref.current.querySelector('textPath')
      const unit = ref.current.querySelector<SVGTSpanElement>('tspan')
      if (!tp || !unit) return
      const len = unit.getComputedTextLength()
      const st = { o: 0 }
      gsap.to(st, {
        o: -len,
        duration: len / 38,
        ease: 'none',
        repeat: -1,
        onUpdate: () => tp.setAttribute('startOffset', String(st.o)),
      })
    },
    { scope: ref },
  )

  return (
    <div className={cn('ribbon', className)} aria-hidden="true">
      <svg ref={ref} viewBox="0 0 1440 150">
        <path id={id} d={PATH} className="ribbon__band" />
        <text className="ribbon__text" dy="9">
          <textPath href={`#${id}`} startOffset="0">
            <tspan>{text}</tspan>
            <tspan>{text}</tspan>
            <tspan>{text}</tspan>
            <tspan>{text}</tspan>
          </textPath>
        </text>
      </svg>
    </div>
  )
}
