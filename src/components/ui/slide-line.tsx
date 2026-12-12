import { useEffect } from 'react'
import { gsap, reduceMotion } from '@/lib/gsap'

/*
 * The link underline from Cocoon: a 1px line that slides in from the left
 * when the link is pointed at (or reached with the keyboard), and slides on
 * out to the right when the pointer leaves, the link loses focus or is
 * clicked. 0.8s, power2.inOut, either way.
 *
 * Give the link the class "slink" and put <Line /> inside it. One listener
 * on the document runs every such link on the site (see SlideLines).
 */

/** The line itself: put it inside an element with the class "slink" */
export function Line() {
  return (
    <span className="slink__u" aria-hidden="true">
      <span className="slink__line" />
    </span>
  )
}

const ready = new WeakSet<Element>()

function lineOf(a: Element) {
  const line = a.querySelector<HTMLElement>(':scope > .slink__u > .slink__line')
  if (line && !ready.has(line)) {
    ready.add(line)
    gsap.set(line, { x: 0, xPercent: -101 })
  }
  return line
}

function show(a: Element) {
  const line = lineOf(a)
  if (!line) return
  if (reduceMotion) return void gsap.set(line, { xPercent: 0 })
  if (Number(gsap.getProperty(line, 'xPercent')) >= 100) gsap.set(line, { xPercent: -101 })
  gsap.to(line, { xPercent: 0, duration: 0.8, ease: 'power2.inOut', overwrite: true })
}

function hide(a: Element) {
  const line = lineOf(a)
  if (!line) return
  if (reduceMotion) return void gsap.set(line, { xPercent: -101 })
  gsap.to(line, { xPercent: 101, duration: 0.8, ease: 'power2.inOut', overwrite: true })
}

const linkAt = (t: EventTarget | null) => (t instanceof Element ? t.closest('.slink') : null)

/** Runs every underlined link on the page; render once, near the root */
export function SlideLines() {
  useEffect(() => {
    // mouseover/out with relatedTarget behave like mouseenter/leave on each link
    const over = (e: MouseEvent) => {
      const a = linkAt(e.target)
      if (a && !a.contains(e.relatedTarget as Node | null)) show(a)
    }
    const out = (e: MouseEvent) => {
      const a = linkAt(e.target)
      if (a && !a.contains(e.relatedTarget as Node | null)) hide(a)
    }
    const focus = (e: FocusEvent) => {
      const a = linkAt(e.target)
      let visible = true
      try {
        visible = !!a?.matches(':focus-visible')
      } catch {
        /* older browsers: treat as keyboard focus */
      }
      if (a && visible) show(a)
    }
    const leave = (e: Event) => {
      const a = linkAt(e.target)
      if (a) hide(a)
    }
    document.addEventListener('mouseover', over)
    document.addEventListener('mouseout', out)
    document.addEventListener('focusin', focus)
    document.addEventListener('focusout', leave)
    document.addEventListener('click', leave)
    document.addEventListener('pointercancel', leave)
    return () => {
      document.removeEventListener('mouseover', over)
      document.removeEventListener('mouseout', out)
      document.removeEventListener('focusin', focus)
      document.removeEventListener('focusout', leave)
      document.removeEventListener('click', leave)
      document.removeEventListener('pointercancel', leave)
    }
  }, [])
  return null
}
