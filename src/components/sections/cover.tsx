import { useRef, type ReactNode } from 'react'
import { useIntro } from '@/app/intro'
import { cn } from '@/lib/utils'
import { gsap, reduceMotion, useGSAP } from '@/lib/gsap'

type Props = {
  src: string
  alt: string
  /** object-position of the photo */
  pos?: string
  /** the page's opening picture: loads first, and the header sits over it in light type */
  top?: boolean
  className?: string
  children?: ReactNode
}

/** One full-width photograph with a small caption at its foot (after John Hardy and Almada) */
export function Cover({ src, alt, pos = '50% 50%', top, className, children }: Props) {
  const ref = useRef<HTMLElement>(null)
  const { ready, enterDelay } = useIntro()

  useGSAP(
    () => {
      if (!ready) return
      const q = gsap.utils.selector(ref)
      gsap.set(q('.cover__copy'), { opacity: 1 })
      if (reduceMotion) return
      const delay = top ? enterDelay() : 0
      if (top) {
        gsap
          .timeline({ delay })
          .from(q('.cover__media img'), { scale: 1.12, duration: 2.4, ease: 'expo.out' }, 0)
          .from(q('.cover__copy > *'), { y: 16, opacity: 0, duration: 1, stagger: 0.07 }, 0.5)
      } else {
        gsap.from(q('.cover__copy > *'), {
          y: 16,
          opacity: 0,
          duration: 1,
          stagger: 0.07,
          scrollTrigger: { trigger: ref.current, start: 'top 70%', once: true },
        })
      }
      gsap.to(q('.cover__media'), {
        yPercent: 10,
        ease: 'none',
        scrollTrigger: { trigger: ref.current, start: top ? 'top top' : 'top bottom', end: 'bottom top', scrub: true },
      })
    },
    { scope: ref, dependencies: [ready] },
  )

  return (
    <section ref={ref} className={cn('cover', top && 'cover--top', className)} data-manual>
      <div className="cover__media">
        <img
          src={src}
          alt={alt}
          style={{ objectPosition: pos }}
          loading={top ? 'eager' : 'lazy'}
          fetchPriority={top ? 'high' : 'auto'}
          decoding="async"
        />
      </div>
      {children && (
        <div className="cover__copy" data-hero>
          {children}
        </div>
      )}
    </section>
  )
}
