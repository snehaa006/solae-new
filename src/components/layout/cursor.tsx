import { useRef } from 'react'
import { finePointer, gsap, reduceMotion, useGSAP } from '@/lib/gsap'

const DARK = '.story, .footer, .menu, .announce, .ribbon, .vm__card--berry, .pt'

/** A small berry dot that grows over links and carries labels over cards */
export function Cursor() {
  const ref = useRef<HTMLDivElement>(null)
  useGSAP(() => {
    const cur = ref.current
    if (!cur || !finePointer || reduceMotion) return
    document.body.classList.add('has-cursor')
    const label = cur.querySelector('.cursor__label') as HTMLElement
    const x = gsap.quickTo(cur, 'x', { duration: 0.35, ease: 'power3' })
    const y = gsap.quickTo(cur, 'y', { duration: 0.35, ease: 'power3' })
    const move = (e: PointerEvent) => {
      x(e.clientX)
      y(e.clientY)
      const t = e.target as Element | null
      if (!t?.closest) return
      const lab = t.closest<HTMLElement>('[data-cursor]')
      const link = t.closest('a, button, input, label, [role="radio"]')
      const onLabel = !!lab && !(link && !link.classList.contains('card__cta'))
      cur.classList.toggle('is-label', onLabel)
      if (lab) label.textContent = lab.dataset.cursor ?? ''
      cur.classList.toggle('is-link', !onLabel && !!link)
      cur.classList.toggle('on-dark', !!t.closest(DARK))
      cur.classList.remove('is-hidden')
    }
    const hide = () => cur.classList.add('is-hidden')
    window.addEventListener('pointermove', move, { passive: true })
    document.documentElement.addEventListener('pointerleave', hide)
    return () => {
      document.body.classList.remove('has-cursor')
      window.removeEventListener('pointermove', move)
      document.documentElement.removeEventListener('pointerleave', hide)
    }
  })
  return (
    <div className="cursor" ref={ref} aria-hidden="true">
      <span className="cursor__ring">
        <span className="cursor__label" />
      </span>
    </div>
  )
}
