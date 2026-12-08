import { useRef, type CSSProperties } from 'react'
import { TransitionLink } from '@/app/transition'
import { Icon } from '@/components/brand/icon'
import { SetIllustration } from '@/components/brand/set-illustration'
import { Badge } from '@/components/ui/badge'
import type { SwimSet } from '@/data/sets'
import { finePointer, gsap, reduceMotion, useGSAP } from '@/lib/gsap'

/** A set in the collection grid; the whole card links to /sets/:slug */
export function SetCard({ set }: { set: SwimSet }) {
  const ref = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const card = ref.current
      if (!card || !finePointer || reduceMotion) return
      const media = card.querySelector('.card__media')!
      gsap.set(media, { transformPerspective: 900 })
      const rx = gsap.quickTo(media, 'rotationX', { duration: 0.8, ease: 'power3' })
      const ry = gsap.quickTo(media, 'rotationY', { duration: 0.8, ease: 'power3' })
      const move = (e: PointerEvent) => {
        const r = card.getBoundingClientRect()
        ry(((e.clientX - r.left) / r.width - 0.5) * 8)
        rx(-((e.clientY - r.top) / r.height - 0.5) * 6)
      }
      const leave = () => {
        rx(0)
        ry(0)
      }
      card.addEventListener('pointermove', move)
      card.addEventListener('pointerleave', leave)
      return () => {
        card.removeEventListener('pointermove', move)
        card.removeEventListener('pointerleave', leave)
      }
    },
    { scope: ref },
  )

  return (
    <article className="card" ref={ref} style={{ '--card': set.card } as CSSProperties} data-cursor="View set">
      <div className="card__media">
        <SetIllustration set={set} />
        <Badge className="card__badge h-auto rounded-full border-0 bg-paper/85 px-3 py-1.5 text-[0.64rem] font-medium tracking-[0.2em] text-berry uppercase">
          April 2027
        </Badge>
        <Icon name={set.motif} className="card__peek" />
      </div>
      <div className="card__info">
        <h3>
          Set {set.no} <em>{set.name}</em>
        </h3>
        <p>One-piece + shorts</p>
      </div>
      <TransitionLink to={`/sets/${set.slug}`} label={`Set ${set.no} · ${set.name}`} className="card__cta">
        View the set
      </TransitionLink>
    </article>
  )
}
