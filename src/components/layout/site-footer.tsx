import { useRef, useState, type FormEvent } from 'react'
import { toast } from 'sonner'
import { TransitionLink } from '@/app/transition'
import { useUI } from '@/app/ui'
import { INSTAGRAM } from '@/components/brand/logo'
import { EMAIL_RE, joinWaitlist } from '@/components/sections/waitlist'
import { SETS } from '@/data/sets'
import { LETTERS } from '@/lib/brand'
import { gsap, reduceMotion, useGSAP } from '@/lib/gsap'

const WORD = Object.values(LETTERS).join(' ')

/** The wordmark pressed out of the dark: a dark face, a lit edge below each stroke, a faint glow around */
function RaisedWordmark() {
  return (
    <svg className="foot__word" viewBox="-12 -6 1267 428" role="img" aria-label="Solae">
      <defs>
        <filter id="foot-glow" x="-10%" y="-20%" width="120%" height="140%">
          <feGaussianBlur stdDeviation="14" />
        </filter>
        <filter id="foot-soft" x="-2%" y="-4%" width="104%" height="108%">
          <feGaussianBlur stdDeviation="0.7" />
        </filter>
        <filter id="foot-inner" x="-2%" y="-4%" width="104%" height="108%">
          <feGaussianBlur stdDeviation="5" />
        </filter>
        <clipPath id="foot-clip">
          <path d={WORD} />
        </clipPath>
      </defs>
      <path className="foot__glow" d={WORD} filter="url(#foot-glow)" />
      <path className="foot__edge" d={WORD} transform="translate(-1 5.5)" filter="url(#foot-soft)" />
      <path className="foot__face" d={WORD} />
      <g clipPath="url(#foot-clip)">
        <path className="foot__rim" d={WORD} filter="url(#foot-inner)" />
      </g>
    </svg>
  )
}

/** Email field and a light square button, on the dark */
function FootForm() {
  const [email, setEmail] = useState('')
  const [note, setNote] = useState<{ text: string; error?: boolean } | null>(null)
  const submit = (e: FormEvent) => {
    e.preventDefault()
    if (!EMAIL_RE.test(email.trim())) {
      setNote({ text: 'That email looks a little off. Mind checking it?', error: true })
      return
    }
    joinWaitlist(email.trim(), 'footer')
    setEmail('')
    setNote({ text: 'You are on the list. See you in the sun this April.' })
    toast('You are on the list', { description: 'Collection 01 · April 2027' })
  }
  return (
    <form className="foot__form" onSubmit={submit} noValidate>
      <div className="foot__field">
        <label htmlFor="foot-email" className="sr-only">
          Email address
        </label>
        <input
          id="foot-email"
          type="email"
          placeholder="Email address"
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          aria-invalid={!!note?.error}
          aria-describedby="foot-note"
        />
        <button type="submit">Sign up</button>
      </div>
      <p id="foot-note" className={note?.error ? 'foot__note is-error' : 'foot__note'} aria-live="polite">
        {note?.text}
      </p>
    </form>
  )
}

/**
 * Footer, after Cocoon: near black, the wordmark raised across the full
 * width, then the waitlist on the left and two lists of links on the right,
 * and a base row. As it comes up it rises more slowly than the page, so it
 * seems to slide out from under the section above.
 */
export function SiteFooter() {
  const { openSheet } = useUI()
  const ref = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      if (reduceMotion) return
      gsap.fromTo(
        '.foot__in',
        { yPercent: -30 },
        {
          yPercent: 0,
          ease: 'none',
          scrollTrigger: { trigger: ref.current, start: 'top bottom', end: 'bottom bottom', scrub: true },
        },
      )
    },
    { scope: ref },
  )

  return (
    <footer className="foot" id="footer" ref={ref}>
      <div className="foot__in">
        <RaisedWordmark />

        <div className="foot__grid">
          <div className="foot__join">
            <p className="foot__title">Join the waitlist</p>
            <p className="foot__text">
              Be the first to know when Collection 01 opens in April 2027, with first pick of the sets.
            </p>
            <FootForm />
          </div>
          <nav className="foot__col" aria-label="Shop the sets">
            <p className="foot__title">Shop the sets</p>
            <ul>
              {SETS.map((s) => (
                <li key={s.slug}>
                  <TransitionLink to={`/sets/${s.slug}`} className="ulink">
                    {s.name}
                  </TransitionLink>
                </li>
              ))}
              <li>
                <TransitionLink to="/sets" className="ulink">
                  All sets
                </TransitionLink>
              </li>
            </ul>
          </nav>
          <nav className="foot__col" aria-label="Explore Solae">
            <p className="foot__title">Explore Solae</p>
            <ul>
              <li>
                <TransitionLink to="/story" className="ulink">
                  Our story
                </TransitionLink>
              </li>
              <li>
                <button type="button" className="ulink" onClick={() => openSheet('size')}>
                  Size guide
                </button>
              </li>
              <li>
                <TransitionLink to="/bag" className="ulink">
                  Your bag
                </TransitionLink>
              </li>
              <li>
                <button type="button" className="ulink" onClick={() => window.dispatchEvent(new Event('solae:top'))}>
                  Back to top
                </button>
              </li>
            </ul>
          </nav>
        </div>

        <div className="foot__base">
          <span>Solae © {new Date().getFullYear()}</span>
          <a href={INSTAGRAM.url} target="_blank" rel="noopener" className="ulink">
            Instagram
          </a>
          <span className="foot__base-r">Modest swim sets for teen girls</span>
        </div>
      </div>
    </footer>
  )
}
