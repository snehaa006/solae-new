import { useEffect, useRef } from 'react'
import { createPalmLight, type PalmLightOptions } from '@/lib/palm-light'
import { reduceMotion } from '@/lib/gsap'
import { cn } from '@/lib/utils'

type Props = PalmLightOptions & { className?: string }

/** Live palm shadows on a sunlit wall. Pauses off screen; still under reduced motion. */
export function PalmLight({ className, tone, strength, res, seed }: Props) {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    const light = createPalmLight(canvas, { tone, strength, res, seed })
    if (reduceMotion) return () => light.destroy()
    let visible = false
    const sync = () => (visible && !document.hidden ? light.start() : light.stop())
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting
      sync()
    })
    io.observe(canvas)
    document.addEventListener('visibilitychange', sync)
    return () => {
      io.disconnect()
      document.removeEventListener('visibilitychange', sync)
      light.destroy()
    }
  }, [tone, strength, res, seed])

  return <canvas ref={ref} className={cn('palm-light', className)} aria-hidden="true" />
}
