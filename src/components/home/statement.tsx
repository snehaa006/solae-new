import { Fragment, useRef, type ReactNode } from 'react'
import pool from '@/assets/photos/pool.webp'
import arch from '@/assets/photos/arch.webp'
import { Icon } from '@/components/brand/icon'
import { Stage } from '@/components/brand/stage'
import { Sun } from '@/components/brand/sun'
import { SETS } from '@/data/sets'
import type { MotifName } from '@/lib/brand'
import { gsap, reduceMotion, useGSAP } from '@/lib/gsap'

/** words, with little pictures set into the line like punctuation */
const LINE: (string | { pill: ReactNode } | 'sun')[] = [
  'solae is named for the sun. we make modest swim sets',
  { pill: <Stage set={SETS[1]} bare alt="" /> },
  'for teen girls who want coverage,',
  { pill: <img src={pool} alt="" loading="lazy" /> },
  'comfort and',
  { pill: <img src={arch} alt="" loading="lazy" /> },
  'a little',
  'sun',
  'in',
  '*every swim.*',
]

const VALUES: { icon: MotifName; text: string }[] = [
  { icon: 'stingray', text: 'modest coverage' },
  { icon: 'palm', text: 'made for the water' },
  { icon: 'crab', text: 'printed to match' },
  { icon: 'sun', text: 'four colourways' },
]

function words(text: string) {
  const italic = text.startsWith('*')
  const parts = text.replace(/\*/g, '').split(' ')
  return parts.map((w, i) => (
    <Fragment key={i}>
      <span className="w">{italic ? <em>{w}</em> : w}</span>{' '}
    </Fragment>
  ))
}

/** The brand line, lit word by word as it scrolls past (after editorial award sites) */
export function Statement() {
  const ref = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      if (reduceMotion) return
      const q = gsap.utils.selector(ref)
      const text = q('.statement__text')[0]
      gsap.to(q('.statement__text .w'), {
        opacity: 1,
        stagger: 0.12,
        ease: 'none',
        scrollTrigger: { trigger: text, start: 'top 82%', end: 'bottom 48%', scrub: 0.6 },
      })
      gsap.from(q('.pill'), {
        width: 0,
        marginInline: 0,
        duration: 1.4,
        stagger: 0.15,
        scrollTrigger: { trigger: text, start: 'top 70%', once: true },
      })
      gsap.to(q('.statement__sun'), {
        rotate: 220,
        ease: 'none',
        scrollTrigger: { trigger: text, start: 'top bottom', end: 'bottom top', scrub: true },
      })
    },
    { scope: ref },
  )

  return (
    <section className="statement wrap" ref={ref} data-manual>
      <p className="eyebrow statement__eyebrow">the solae way</p>
      <div className="statement__text">
        {LINE.map((part, i) =>
          part === 'sun' ? (
            <Fragment key={i}>
              <Sun className="statement__sun" />{' '}
            </Fragment>
          ) : typeof part === 'string' ? (
            <Fragment key={i}>{words(part)}</Fragment>
          ) : (
            <Fragment key={i}>
              <span className="pill" aria-hidden="true">
                {part.pill}
              </span>{' '}
            </Fragment>
          ),
        )}
      </div>
      <ul className="values" data-reveal>
        {VALUES.map((v) => (
          <li key={v.text}>
            <Icon name={v.icon} />
            {v.text}
          </li>
        ))}
      </ul>
    </section>
  )
}
