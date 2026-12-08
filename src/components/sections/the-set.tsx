import { useRef, useState, type CSSProperties } from 'react'
import { SETS } from '@/data/sets'
import { Swatches } from '@/components/sections/swatches'
import { gsap, reduceMotion, useGSAP } from '@/lib/gsap'

const STEPS = [
  { title: 'Coverage', text: 'A modest one-piece that gives you the coverage you want.' },
  { title: 'Comfort', text: 'Matching shorts go over the top, made for long days at the beach and the pool.' },
  { title: 'Confidence', text: 'Wear them together and you are set. Modest, stylish and completely your own.' },
]

/** One-piece + shorts = one set. Pinned and scrubbed on desktop. */
export function TheSet() {
  const ref = useRef<HTMLElement>(null)
  const [step, setStep] = useState(0)
  const [slug, setSlug] = useState('coral-pink')
  const set = SETS.find((s) => s.slug === slug)!

  useGSAP(
    () => {
      const q = gsap.utils.selector(ref)
      const suit = q('.set__suit')[0]
      const shorts = q('.set__shorts')[0]
      const plus = q('.set__plus')[0]
      const sticker = q('.set__sticker')[0]
      const labelPath = (i: number) => q(`.set__label[data-label="${i}"] path`)[0]
      const labelText = (i: number) => q(`.set__label[data-label="${i}"] text`)[0]
      const swatches = q('.set__swatches')[0]
      const bar = q('.set__progress i')[0]

      const mm = gsap.matchMedia()
      mm.add({ desk: '(min-width: 861px)', mob: '(max-width: 860px)', rm: '(prefers-reduced-motion: reduce)' }, (c) => {
        const { desk, rm } = c.conditions as { desk: boolean; rm: boolean }
        gsap.set(plus, { x: 330, y: 330, scale: 0, transformOrigin: '50% 50%' })
        gsap.set(sticker, { x: 318, y: 312, scale: 0, rotate: -120, transformOrigin: '50% 50%' })
        gsap.set(q('.set__label path'), { drawSVG: '0%' })
        gsap.set(q('.set__label text'), { opacity: 0, y: 8 })

        if (!desk || rm) {
          gsap.set(sticker, { scale: 1, rotate: 0 })
          gsap.set(q('.set__label path'), { drawSVG: '100%' })
          gsap.set(q('.set__label text'), { opacity: 1, y: 0 })
          return
        }

        gsap.set(suit, { x: 130, rotate: -4, transformOrigin: '50% 50%' })
        gsap.set(shorts, { x: 260, y: 30, rotate: 22, opacity: 0, transformOrigin: '50% 50%' })
        gsap.set(swatches, { opacity: 0, y: 16 })

        gsap
          .timeline({
            defaults: { ease: 'power2.inOut' },
            scrollTrigger: {
              trigger: ref.current,
              start: 'top top',
              end: '+=230%',
              pin: q('.set__pin')[0],
              scrub: 0.8,
              onUpdate: (self) => {
                const p = self.progress
                setStep(p < 0.34 ? 0 : p < 0.67 ? 1 : 2)
                gsap.set(bar, { scaleX: p })
              },
            },
          })
          .to(labelPath(0), { drawSVG: '100%', duration: 0.5 }, 0.1)
          .to(labelText(0), { opacity: 1, y: 0, duration: 0.4 }, 0.3)
          // the shorts arrive
          .to(suit, { x: -20, rotate: -7, duration: 1 }, 0.9)
          .to(shorts, { x: 40, y: -10, rotate: 10, opacity: 1, duration: 1 }, 0.9)
          .to(plus, { scale: 1, rotate: 180, duration: 0.8, ease: 'back.out(1.8)' }, 1.15)
          .to(labelPath(1), { drawSVG: '100%', duration: 0.5 }, 1.6)
          .to(labelText(1), { opacity: 1, y: 0, duration: 0.4 }, 1.8)
          // …and become one set
          .to(plus, { scale: 0, rotate: 360, duration: 0.5, ease: 'back.in(2)' }, 2.4)
          .to(suit, { x: 30, rotate: -5, duration: 1 }, 2.5)
          .to(shorts, { x: -40, y: -30, rotate: 7, duration: 1 }, 2.5)
          .to(sticker, { scale: 1, rotate: 0, duration: 0.7, ease: 'back.out(2.2)' }, 3.1)
          .to(labelPath(2), { drawSVG: '100%', duration: 0.5 }, 3.4)
          .to(labelText(2), { opacity: 1, y: 0, duration: 0.4 }, 3.6)
          .to(swatches, { opacity: 1, y: 0, duration: 0.5 }, 3.6)
          .to({}, { duration: 0.6 })
        return () => setStep(0)
      })
      return () => mm.revert()
    },
    { scope: ref },
  )

  const pick = (s: string) => {
    setSlug(s)
    if (reduceMotion || !ref.current) return
    gsap.fromTo(
      ref.current.querySelectorAll('.set__bounce'),
      { scale: 0.96 },
      { scale: 1, duration: 0.9, ease: 'elastic.out(1, .4)', transformOrigin: '50% 50%', stagger: 0.05, overwrite: 'auto' },
    )
  }

  return (
    <section className="set" id="set" ref={ref}>
      <div className="set__pin">
        <div className="wrap set__grid">
          <div className="set__copy">
            <p className="eyebrow">The set</p>
            <h2 className="set__title">
              One-piece. Shorts. <em>One set.</em>
            </h2>
            <ol className="set__steps">
              {STEPS.map((s, i) => (
                <li key={s.title} className={`set__step${step === i ? ' is-active' : ''}`}>
                  <span className="set__num">0{i + 1}</span>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </li>
              ))}
            </ol>
            <div className="set__progress" aria-hidden="true">
              <i />
            </div>
          </div>

          <div className="set__stage">
            <div className="set__halo" aria-hidden="true" />
            <svg
              className="set__svg"
              viewBox="0 0 640 620"
              aria-hidden="true"
              style={{ '--suit': set.suit, '--stitch': set.stitch } as CSSProperties}
            >
              <g className="set__suit">
                <g className="set__bounce">
                  <g filter="url(#soft-shadow)">
                    <use href="#suit-shape" x="40" y="70" width="300" height="400" className="fill-suit" />
                  </g>
                  <use href="#suit-details" x="40" y="70" width="300" height="400" className="stitch" />
                </g>
                <g className="set__label" data-label="0">
                  <path d="M118 150 L86 74" />
                  <text x="86" y="60" textAnchor="middle">Coverage</text>
                </g>
              </g>
              <g className="set__plus">
                <circle cx="0" cy="0" r="34" />
                <path d="M-13 0H13M0-13V13" />
              </g>
              <g className="set__shorts">
                <g className="set__bounce">
                  <g filter="url(#soft-shadow)">
                    <use href="#shorts-shape" x="300" y="300" width="300" height="260" fill={`url(#${set.pattern})`} />
                    <use href="#shorts-waist" x="300" y="300" width="300" height="260" className="fill-suit" />
                  </g>
                  <use href="#shorts-details" x="300" y="300" width="300" height="260" className="stitch stitch--solid" />
                </g>
                <g className="set__label" data-label="1">
                  <path d="M540 380 L590 318" />
                  <text x="560" y="304">Comfort</text>
                </g>
              </g>
              <g className="set__sticker">
                <circle r="52" />
                <svg x="-36" y="-36" width="72" height="72" viewBox="0 0 664 664">
                  <use href="#i-sun" />
                </svg>
                <g className="set__label" data-label="2">
                  <path d="M30 -40 L70 -110" />
                  <text x="74" y="-120">Confidence</text>
                </g>
              </g>
            </svg>
            <div className="set__swatches">
              <Swatches value={slug} onChange={pick} label="Choose a colourway" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
