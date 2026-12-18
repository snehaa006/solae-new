import { useEffect, useRef, useSyncExternalStore } from 'react'
import { createPortal } from 'react-dom'
import { useUI } from '@/app/ui'
import { SunPaths } from '@/components/brand/sun'
import { Line } from '@/components/ui/slide-line'
import { SUN } from '@/lib/brand'
import { finePointer, reduceMotion } from '@/lib/gsap'
import { installSfx, onSoundChange, setSoundOn, sfx, soundOn } from '@/lib/sfx'

/** what makes the cursor grow, what shrinks it to a caret-sized sun */
const PRESS = 'a, button, [role="button"], label, summary, select, [data-cursor], .rev__track'
const TYPE = 'input:not([type="checkbox"]):not([type="radio"]):not([type="submit"]), textarea'
/** pictures that open a set, and the reviews that can be dragged, get a word beside the sun */
const LABELS: [string, string][] = [
  ['.scard__media, .cell__media, .band__thumb, .cat-tile', 'View'],
  ['.rev__track', 'Drag'],
]

function labelFor(t: Element) {
  const own = t.closest<HTMLElement>('[data-cursor]')
  if (own?.dataset.cursor) return own.dataset.cursor
  if (t.closest('button')) return '' // a quick-add or an arrow over a picture is just a button
  for (const [sel, word] of LABELS) if (t.closest(sel)) return word
  return ''
}

/**
 * The cursor, after DZ Commune: the pointer becomes Ghalia's sun (their chrome star),
 * slowly turning. It grows over anything that can be pressed (.38s, out-ease),
 * shrinks while pressed, becomes small over a text field, and over a set's picture a
 * "View" tag opens beside it from its corner (.45s). Mouse only, never with reduced motion.
 */
function Cursor() {
  const ref = useRef<HTMLDivElement>(null)
  const lab = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const root = document.documentElement
    root.classList.add('cur-on')
    let x = -200
    let y = -200
    let raf = 0
    const put = () => {
      raf = 0
      el.style.transform = `translate3d(${x}px, ${y}px, 0)`
    }
    const move = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return
      el.classList.remove('out')
      x = e.clientX
      y = e.clientY
      if (!raf) raf = requestAnimationFrame(put)
    }
    const over = (e: PointerEvent) => {
      const t = e.target as Element | null
      if (!t?.closest) return
      const word = labelFor(t)
      el.classList.toggle('lab', !!word)
      if (word && lab.current) lab.current.textContent = word
      const typing = !!t.closest(TYPE)
      el.classList.toggle('txt', typing)
      el.classList.toggle('big', !typing && !!t.closest(PRESS))
    }
    const leave = () => el.classList.add('out')
    const down = (e: PointerEvent) => {
      if (e.pointerType === 'mouse') el.classList.add('down')
    }
    const up = () => el.classList.remove('down')
    addEventListener('pointermove', move, { passive: true })
    document.addEventListener('pointerover', over)
    root.addEventListener('pointerleave', leave)
    addEventListener('pointerdown', down)
    addEventListener('pointerup', up)
    return () => {
      cancelAnimationFrame(raf)
      root.classList.remove('cur-on')
      removeEventListener('pointermove', move)
      document.removeEventListener('pointerover', over)
      root.removeEventListener('pointerleave', leave)
      removeEventListener('pointerdown', down)
      removeEventListener('pointerup', up)
    }
  }, [])

  return createPortal(
    <div className="cursor out" ref={ref} aria-hidden="true">
      <i className="cursor__sun">
        <svg viewBox={SUN.viewBox} fill="currentColor">
          <SunPaths />
        </svg>
      </i>
      <span className="cursor__lab" ref={lab} />
    </div>,
    document.body,
  )
}

/** Page-wide motion and sound after DZ Commune: the cursor, the click sounds, and a
 *  rise or fall in pitch as a drawer or the menu opens and closes. */
export function Motion() {
  const { anyOverlay } = useUI()
  const was = useRef(anyOverlay)

  useEffect(() => installSfx(), [])

  useEffect(() => {
    if (was.current === anyOverlay) return
    was.current = anyOverlay
    sfx(anyOverlay ? 'transition_up' : 'transition_down')
  }, [anyOverlay])

  return finePointer && !reduceMotion ? <Cursor /> : null
}

/** Sound on / off, as on DZ: remembered on this device */
export function SoundToggle() {
  const on = useSyncExternalStore(onSoundChange, soundOn, () => true)
  return (
    <button type="button" className="slink" aria-pressed={on} data-sfx="none" onClick={() => setSoundOn(!on)}>
      {on ? 'Sound on' : 'Sound off'}
      <Line />
    </button>
  )
}

/** DZ's text roll: on hover the word slides up and an identical copy rises in from below */
export function Roll({ children }: { children: string }) {
  return (
    <span className="roll">
      <span>
        {children}
        <span aria-hidden="true">{children}</span>
      </span>
    </span>
  )
}
