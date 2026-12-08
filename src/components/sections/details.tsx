import { useRef, type CSSProperties } from 'react'
import tissue from '@/assets/img/tissue.webp'
import tag from '@/assets/img/hang-tag.webp'
import label from '@/assets/img/woven-label.webp'
import pouch from '@/assets/img/swim-pouch.webp'
import { gsap, reduceMotion, useGSAP } from '@/lib/gsap'

const ITEMS = [
  { key: 'tissue', src: tissue, w: 1078, h: 798, speed: -0.12, rot: -4, cap: 'Tissue paper with a sun sticker', alt: 'Shell pink tissue paper printed with crabs, stingrays and palms, sealed with a berry sun sticker' },
  { key: 'tag', src: tag, w: 1044, h: 954, speed: 0.1, rot: 5, cap: 'Hang tag', alt: 'Berry hang tag with the stacked Solae logo, and its coral patterned back' },
  { key: 'label', src: label, w: 739, h: 282, speed: -0.06, rot: -2, cap: 'Woven label', alt: 'Cream woven label with the berry Solae logo' },
  { key: 'pouch', src: pouch, w: 694, h: 577, speed: 0.16, rot: 3, cap: 'Swim pouch', alt: 'Seafoam swim pouch with a berry zip pull and the stacked Solae logo' },
]

/** THE DETAILS — packaging collage drifting at different depths */
export function Details() {
  const ref = useRef<HTMLElement>(null)
  useGSAP(
    () => {
      if (reduceMotion) return
      const q = gsap.utils.selector(ref)
      const mm = gsap.matchMedia()
      mm.add('(min-width: 861px)', () => {
        q('.collage__item').forEach((item) => {
          const sp = parseFloat((item as HTMLElement).dataset.speed ?? '0')
          gsap.fromTo(
            item,
            { y: -sp * 320 },
            { y: sp * 320, ease: 'none', scrollTrigger: { trigger: q('.collage')[0], start: 'top bottom', end: 'bottom top', scrub: true } },
          )
        })
      })
      gsap.from(q('.collage__item img'), {
        scale: 0.82,
        opacity: 0,
        duration: 1.4,
        stagger: 0.08,
        scrollTrigger: { trigger: q('.collage')[0], start: 'top 80%', once: true },
      })
      return () => mm.revert()
    },
    { scope: ref },
  )

  return (
    <section className="details" id="details" ref={ref}>
      <div className="wrap">
        <div className="section-head section-head--center">
          <p className="eyebrow" data-reveal>
            The details
          </p>
          <h2 data-split>
            Wrapped in <em>sunshine</em>
          </h2>
        </div>
        <div className="collage">
          {ITEMS.map((it) => (
            <figure
              key={it.key}
              className={`collage__item collage__item--${it.key}`}
              data-speed={it.speed}
              style={{ '--r': `${it.rot}deg` } as CSSProperties}
            >
              <img src={it.src} width={it.w} height={it.h} alt={it.alt} loading="lazy" decoding="async" />
              <figcaption>{it.cap}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
