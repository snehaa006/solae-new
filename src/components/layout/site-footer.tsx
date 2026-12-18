import { useEffect, useRef, useState, type FormEvent, type RefObject } from 'react'
import { SoundToggle } from '@/app/motion'
import { TransitionLink } from '@/app/transition'
import { useUI } from '@/app/ui'
import { INSTAGRAM } from '@/components/brand/logo'
import { EMAIL_RE, joinWaitlist } from '@/components/sections/waitlist'
import { Line } from '@/components/ui/slide-line'
import { SETS } from '@/data/sets'
import { LETTERS } from '@/lib/brand'
import { gsap, useGSAP } from '@/lib/gsap'
import { chime, sfx } from '@/lib/sfx'

const WORD = Object.entries(LETTERS)

/** how far the wordmark's light edge moves with the pointer, in rem, each way */
const SHADOW_MAX = 0.5

/*
 * TRYING: versions of the wordmark's touch of colour (see .foot[data-look] in solae.css), with a
 * switcher shown only on the testing site and locally. Remove the switcher and the unchosen
 * versions once one is picked.
 */
const LOOKS = [
  ['0', 'As it was'],
  ['A', 'Sunlit edge'],
  ['B', 'Warm glow'],
  ['C', 'Coral depth'],
  ['D', 'Coral shadow'],
  ['E', 'Sun and depth'],
] as const
type Look = (typeof LOOKS)[number][0]
const TRYING = typeof window !== 'undefined' && /^(solae-staging\.|localhost$|127\.)/.test(window.location.hostname)
const isLook = (v: string | null): v is Look => LOOKS.some(([k]) => k === v)

function startLook(): Look {
  if (!TRYING) return 'A'
  const fromUrl = new URLSearchParams(window.location.search).get('footer')?.toUpperCase() ?? null
  if (isLook(fromUrl)) return fromUrl
  const saved = localStorage.getItem('solae-foot')
  return isLook(saved) ? saved : 'A'
}

/** The switcher: shows while the footer is on screen */
function LookPicker({ look, setLook, foot }: { look: Look; setLook: (l: Look) => void; foot: RefObject<HTMLElement | null> }) {
  const [near, setNear] = useState(false)
  useEffect(() => {
    const el = foot.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => setNear(e.isIntersecting), { threshold: 0.25 })
    io.observe(el)
    return () => io.disconnect()
  }, [foot])
  if (!near) return null
  return (
    <div className="foot__try" role="group" aria-label="Footer version (testing only)" data-sfx="none">
      <span>{LOOKS.find(([k]) => k === look)![1]}</span>
      {LOOKS.map(([k, name]) => (
        <button
          key={k}
          type="button"
          title={name}
          aria-pressed={look === k}
          onClick={() => {
            setLook(k)
            localStorage.setItem('solae-foot', k)
          }}
        >
          {k === '0' ? 'Off' : k}
        </button>
      ))}
    </div>
  )
}

/** Email field and a light button, with a line under them for the reply */
function FootForm() {
  const input = useRef<HTMLInputElement>(null)
  const [email, setEmail] = useState('')
  const [note, setNote] = useState<{ text: string; error?: boolean } | null>(null)

  const submit = (e: FormEvent) => {
    e.preventDefault()
    const v = email.trim()
    if (!v || !EMAIL_RE.test(v)) {
      setNote({ text: v ? 'Please enter a valid email address' : 'Please enter your email', error: true })
      sfx('caution', 0.45)
      input.current?.focus()
      return
    }
    joinWaitlist(v, 'footer')
    setEmail('')
    setNote({ text: 'Thanks, you’re on the list. See you in April.' })
    chime()
  }

  return (
    <>
      <form className="foot__form" onSubmit={submit} noValidate>
        <label htmlFor="foot-email" className="sr-only">
          Email address
        </label>
        <input
          ref={input}
          id="foot-email"
          className="foot__input"
          type="email"
          placeholder="Email address"
          autoComplete="email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value)
            if (EMAIL_RE.test(e.target.value.trim())) setNote(null)
          }}
          aria-invalid={!!note?.error}
          aria-describedby="foot-note"
        />
        <button type="submit" className="foot__submit">
          Sign up
        </button>
      </form>
      <p id="foot-note" className={note?.error ? 'foot__msg is-error' : 'foot__msg'} aria-live="polite">
        {note?.text ?? ''}
      </p>
    </>
  )
}

/**
 * Footer, as Cocoon's (cocoonblanket.com), from its own code:
 * - on white, the wordmark across the full width in white letters, raised
 *   only by a 1px berry shade and a faint glow, with one small touch of
 *   colour (the versions are being tried on the testing site);
 * - that light edge follows the pointer, up to 0.5rem each way, easing over
 *   1s (power3.out), as if a lamp moved across raised letters;
 * - the waitlist on the left, two columns of links from the middle, a legal
 *   row along the foot; on a phone the links come first and the wordmark
 *   sits below them;
 * - on a desktop, as the page reaches it, the footer rises out from under the
 *   section above (from -30% to 0, tied to the scroll).
 */
export function SiteFooter() {
  const { openSheet } = useUI()
  const ref = useRef<HTMLElement>(null)
  const [look, setLook] = useState<Look>(startLook)
  const word = useRef<HTMLDivElement>(null)
  const mark = useRef<HTMLSpanElement>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()

      mm.add('(min-width: 48rem) and (prefers-reduced-motion: no-preference)', () => {
        gsap.fromTo(
          '.foot__in',
          { yPercent: -30 },
          {
            yPercent: 0,
            ease: 'none',
            scrollTrigger: { trigger: ref.current, start: 'top bottom', end: 'bottom bottom', scrub: true, invalidateOnRefresh: true },
          },
        )
      })

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const m = mark.current
        const w = word.current
        if (!m || !w) return
        const max = SHADOW_MAX * (parseFloat(getComputedStyle(document.documentElement).fontSize) || 16)
        const xTo = gsap.quickTo(m, '--fsx', { duration: 1, ease: 'power3.out' })
        const yTo = gsap.quickTo(m, '--fsy', { duration: 1, ease: 'power3.out' })
        const clamp = gsap.utils.clamp(-1, 1)
        const onMove = (e: PointerEvent) => {
          const r = w.getBoundingClientRect()
          if (!r.width || !r.height) return
          xTo(-clamp((e.clientX - (r.left + r.width / 2)) / (r.width / 2)) * max)
          yTo(-clamp((e.clientY - (r.top + r.height / 2)) / (r.height / 2)) * max)
        }
        window.addEventListener('pointermove', onMove)
        return () => window.removeEventListener('pointermove', onMove)
      })

      return () => mm.revert()
    },
    { scope: ref },
  )

  const toTop = () => window.dispatchEvent(new Event('solae:top'))

  return (
    <footer className="foot" id="footer" ref={ref} data-look={look}>
      <div className="foot__in">
        <div className="foot__word" ref={word}>
          <span className="foot__mark" ref={mark}>
            <svg viewBox="0 0 1243 415" role="img" aria-label="Solae">
              {WORD.map(([l, d]) => (
                <path key={l} d={d} />
              ))}
            </svg>
          </span>
        </div>

        <div className="foot__body">
          <div className="foot__news">
            <p className="foot__label">Join the waitlist</p>
            <p className="foot__text">Be the first to know when Collection 01 opens in April 2027, with first pick of the sets.</p>
            <FootForm />
          </div>

          <div className="foot__links">
            <nav className="foot__col" aria-label="Shop the sets">
              <p className="foot__head">Shop the sets</p>
              <ul>
                {SETS.map((s) => (
                  <li key={s.slug}>
                    <TransitionLink to={`/sets/${s.slug}`} className="slink">
                      {s.name}
                      <Line />
                    </TransitionLink>
                  </li>
                ))}
                <li>
                  <TransitionLink to="/sets" className="slink">
                    All sets
                    <Line />
                  </TransitionLink>
                </li>
              </ul>
            </nav>
            <nav className="foot__col" aria-label="Explore Solae">
              <p className="foot__head">Explore Solae</p>
              <ul>
                <li>
                  <TransitionLink to="/story" className="slink">
                    Our story
                    <Line />
                  </TransitionLink>
                </li>
                <li>
                  <button type="button" className="slink" onClick={() => openSheet('size')}>
                    Size guide
                    <Line />
                  </button>
                </li>
                <li>
                  <TransitionLink to="/bag" className="slink">
                    Your bag
                    <Line />
                  </TransitionLink>
                </li>
              </ul>
            </nav>
            <nav className="foot__col foot__col--phone" aria-label="Follow Solae">
              <p className="foot__head">Follow</p>
              <ul>
                <li>
                  <a href={INSTAGRAM.url} target="_blank" rel="noopener" className="slink">
                    Instagram
                    <Line />
                  </a>
                </li>
                <li>
                  <SoundToggle />
                </li>
              </ul>
            </nav>
          </div>
        </div>

        <div className="foot__legal">
          <p className="foot__copy">© {new Date().getFullYear()} Solae. Modest swim sets for teen girls.</p>
          <ul className="foot__social">
            <li>
              <a href={INSTAGRAM.url} target="_blank" rel="noopener" className="slink">
                Instagram
                <Line />
              </a>
            </li>
            <li>
              <SoundToggle />
            </li>
          </ul>
          <p className="foot__credit">
            <button type="button" className="slink" onClick={toTop}>
              Back to top
              <Line />
            </button>
          </p>
        </div>
      </div>
      {TRYING && <LookPicker look={look} setLook={setLook} foot={ref} />}
    </footer>
  )
}
