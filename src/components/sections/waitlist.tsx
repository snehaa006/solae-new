import { useRef, useState, type FormEvent } from 'react'
import { toast } from 'sonner'
import { Sun } from '@/components/brand/sun'
import { Magnetic } from '@/components/motion/magnetic'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { COLORS, SUN, motifPatternUrl, type MotifName } from '@/lib/brand'
import { gsap, reduceMotion, useGSAP } from '@/lib/gsap'

export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

/** Front-end only for now. TODO: connect to the real waitlist (e.g. Shopify / Klaviyo) before launch. */
export function joinWaitlist(email: string, interest?: string) {
  try {
    const list = JSON.parse(localStorage.getItem('solae-waitlist') ?? '[]') as unknown[]
    list.push({ email, interest, at: new Date().toISOString() })
    localStorage.setItem('solae-waitlist', JSON.stringify(list))
  } catch {
    /* storage unavailable */
  }
}

/** Little sunburst of brand motifs from a point inside `host` */
export function sunburst(host: HTMLElement, x: number, y: number) {
  if (reduceMotion) return
  const burst = document.createElement('div')
  burst.className = 'burst'
  burst.style.left = `${x}px`
  burst.style.top = `${y}px`
  const ids: MotifName[] = ['sun', 'crab', 'stingray', 'palm']
  const fills = [COLORS.apricot, COLORS.coral, COLORS.berry, COLORS.seafoam]
  const vb = { sun: '0 0 664 664', crab: '0 0 1100 781', stingray: '0 0 1045 785', palm: '0 0 680 787' }
  for (let i = 0; i < 18; i++) {
    const id = ids[i % 4]
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
    svg.setAttribute('viewBox', vb[id])
    svg.innerHTML = `<use href="#i-${id}"/>`
    svg.style.fill = fills[(i * 3) % 4]
    burst.appendChild(svg)
    const a = (i / 18) * Math.PI * 2 + Math.random() * 0.3
    const dist = 140 + Math.random() * 160
    gsap.fromTo(
      svg,
      { x: 0, y: 0, scale: 0, rotate: 0 },
      {
        x: Math.cos(a) * dist,
        y: Math.sin(a) * dist * 0.8 - 30,
        scale: 0.8 + Math.random() * 0.8,
        rotate: (Math.random() - 0.5) * 360,
        duration: 1.6,
        ease: 'expo.out',
      },
    )
    gsap.to(svg, { opacity: 0, duration: 0.6, delay: 1.1 })
  }
  host.appendChild(burst)
  window.setTimeout(() => burst.remove(), 2200)
}

/** Be first in the water */
export function Waitlist() {
  const ref = useRef<HTMLElement>(null)
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')
  const [done, setDone] = useState(false)

  useGSAP(
    () => {
      const q = gsap.utils.selector(ref)
      if (reduceMotion) return
      // spin the whole <svg> (not the inner group) so the rays can scale about the sun's centre
      gsap.to(q('.waitlist__sun'), { rotation: 360, duration: 50, repeat: -1, ease: 'none' })
      gsap.fromTo(
        q('.waitlist__sun .sun-ray'),
        { scale: 0.4, opacity: 0 },
        {
          scale: 1,
          opacity: 1,
          svgOrigin: SUN.origin,
          duration: 1,
          stagger: 0.04,
          ease: 'back.out(2)',
          scrollTrigger: { trigger: ref.current, start: 'top 70%', once: true },
        },
      )
      gsap.from(q('.waitlist__disc'), { y: 120, duration: 1.6, scrollTrigger: { trigger: ref.current, start: 'top 85%', once: true } })
    },
    { scope: ref },
  )

  const submit = (e: FormEvent) => {
    e.preventDefault()
    if (!EMAIL_RE.test(email.trim())) {
      setError('That email looks a little off. Mind checking it?')
      if (!reduceMotion) gsap.fromTo('.waitlist .pill-form', { x: -8 }, { x: 0, duration: 0.6, ease: 'elastic.out(1, .3)' })
      return
    }
    setError('')
    joinWaitlist(email.trim())
    setDone(true)
    toast('You are on the list ☀', { description: 'See you in the sun this April.' })
    const disc = ref.current?.querySelector<HTMLElement>('.waitlist__disc')
    const sun = ref.current?.querySelector<SVGSVGElement>('.waitlist__sun')
    if (disc && sun) {
      const d = disc.getBoundingClientRect()
      const s = sun.getBoundingClientRect()
      sunburst(disc, s.left - d.left + s.width / 2, s.top - d.top + s.height / 2)
    }
  }

  return (
    <section className="waitlist" id="waitlist" ref={ref}>
      <div className="waitlist__pattern" aria-hidden="true" style={{ backgroundImage: motifPatternUrl(COLORS.berry) }} />
      <div className="waitlist__disc">
        <Sun className="waitlist__sun" />
        <p className="eyebrow">April 2027</p>
        <h2>{done ? <>You are <em>in</em></> : <>Be first in the <em>water</em></>}</h2>
        <p className="waitlist__lede">Join the waitlist for launch news and first pick of Collection 01.</p>
        {!done && (
          <form className="pill-form" onSubmit={submit} noValidate>
            <Label htmlFor="wl-email" className="sr-only">
              Email address
            </Label>
            <Input
              id="wl-email"
              type="email"
              placeholder="Your email"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              aria-invalid={!!error}
              aria-describedby="wl-note"
              className="h-13 flex-1 border-0 bg-transparent px-5 text-base text-berry shadow-none placeholder:text-berry-soft/80 focus-visible:ring-0 aria-invalid:ring-0 md:text-base"
            />
            <Magnetic strength={0.2}>
              <Button type="submit" size="lg" className="h-13 w-full">
                <span className="relative">Join the waitlist</span>
              </Button>
            </Magnetic>
          </form>
        )}
        <p id="wl-note" className={`waitlist__note${error ? ' is-error' : ''}`} aria-live="polite">
          {error || (done ? 'You are on the list. See you in the sun this April.' : 'No spam. Just sunshine.')}
        </p>
      </div>
    </section>
  )
}
