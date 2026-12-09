import { useRef, useState } from 'react'
import { TransitionLink } from '@/app/transition'
import { Wordmark } from '@/components/brand/icon'
import { Sun } from '@/components/brand/sun'
import { WaitlistForm } from '@/components/sections/waitlist'
import { SETS } from '@/data/sets'
import { gsap, reduceMotion, useGSAP } from '@/lib/gsap'

/** Sun over wordmark, stacked: the tall lockup that sits over AOI-style pictures */
export function Lockup({ className }: { className?: string }) {
  return (
    <div className={className} aria-hidden="true">
      <Sun className="lockup__sun" />
      <Wordmark className="lockup__word" />
    </div>
  )
}

const THUMBS = SETS.flatMap((s) => [
  { set: s, src: s.photo.src, key: s.slug + '-flat' },
  { set: s, src: s.scene.src, key: s.slug + '-scene' },
])

/**
 * After AOI's closing band: one picture across the screen with the lockup
 * over it, colour tabs along its foot and a strip of every set beneath.
 */
export function LogoBand({ src, alt, pos = '50% 50%' }: { src: string; alt: string; pos?: string }) {
  const ref = useRef<HTMLElement>(null)
  const [colour, setColour] = useState<string | null>(null)

  useGSAP(
    () => {
      if (reduceMotion) return
      const q = gsap.utils.selector(ref)
      const st = { trigger: ref.current, start: 'top bottom', end: 'bottom top', scrub: true }
      gsap.fromTo(q('.band__media img'), { yPercent: -8 }, { yPercent: 8, ease: 'none', scrollTrigger: st })
      gsap.fromTo(q('.band__lockup'), { yPercent: 22 }, { yPercent: -22, ease: 'none', scrollTrigger: st })
    },
    { scope: ref },
  )

  const thumbs = colour ? THUMBS.filter((t) => t.set.slug === colour) : THUMBS

  return (
    <section className="band" ref={ref} aria-label="Every set">
      <div className="band__media">
        <img src={src} alt={alt} loading="lazy" decoding="async" style={{ objectPosition: pos }} />
      </div>
      <Lockup className="band__lockup lockup" />
      <div className="band__bar">
        <div className="tabs tabs--light" role="group" aria-label="Show a colour">
          <button type="button" aria-pressed={!colour} onClick={() => setColour(null)}>
            All
          </button>
          {SETS.map((s) => (
            <button key={s.slug} type="button" aria-pressed={colour === s.slug} onClick={() => setColour(s.slug)}>
              {s.name}
            </button>
          ))}
        </div>
        <TransitionLink to="/sets" className="band__all">
          Shop all <span aria-hidden="true">›</span>
        </TransitionLink>
      </div>
      <div className="band__strip">
        {thumbs.map((t) => (
          <TransitionLink key={t.key} to={`/sets/${t.set.slug}`} className="band__thumb" aria-label={`The ${t.set.name} set`}>
            <img src={t.src} alt="" loading="lazy" decoding="async" />
          </TransitionLink>
        ))}
      </div>
    </section>
  )
}

/** After AOI's "Be the first to know": one line, an underlined field, a small pill */
export function Notify() {
  return (
    <section className="notify wrap" aria-labelledby="notify-title">
      <p className="notify__text" id="notify-title" data-reveal>
        Be the first to know when Collection 01 is launching.
      </p>
      <div className="notify__form" data-reveal>
        <WaitlistForm id="notify-email" interest="home" cta="Get notified" idle="Launch news and first pick, in April 2027." />
      </div>
    </section>
  )
}
