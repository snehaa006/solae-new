/**
 * Interface sounds, after DZ Commune (dzcommune.com): soft sine clicks from the
 * SND kit 01 sprite (snd.dev, by Yasuhiro Tsuchiya / Dentsu; free to use in a
 * product, credit appreciated, not to be resold as raw files). The sprite is
 * fetched from the same CDN DZ uses, decoded once, then played in slices.
 *
 * - a press on a link or button: "tap"; a main button: "button"; a size,
 *   swatch or tab: "select" (keyboard presses fall back to the click)
 * - typing in a field: "type", at most every 45ms
 * - a drawer or the menu opening and closing: "transition_up" / "_down"
 * - adding to the bag: "celebration"; a form error: "caution"
 * - joining the waitlist: a three-note chord (G, C, E) on sine tones
 *
 * On by default, as on DZ; the footer has a switch, kept in localStorage.
 */

const SPRITE = 'https://cdn.jsdelivr.net/gh/snd-lib/snd-lib@v1.2.4/assets/sounds/sprite/01/audioSprite.mp3'
const KEY = 'solae-sound'

/** start (s), length (s), and how many 2s-apart variants to pick from */
const SPR = {
  button: [0, 0.1],
  caution: [2, 0.16],
  celebration: [4, 1],
  notification: [8, 0.3],
  select: [16, 0.1],
  toggle_off: [40, 0.1],
  toggle_on: [42, 0.1],
  transition_down: [44, 0.1],
  transition_up: [46, 0.1],
  tap: [30, 0.01, 5],
  type: [48, 0.01, 5],
} as const satisfies Record<string, readonly [number, number, number?]>

export type Sfx = keyof typeof SPR

let on = (() => {
  try {
    return localStorage.getItem(KEY) !== '0'
  } catch {
    return true
  }
})()
const subs = new Set<(v: boolean) => void>()

export const soundOn = () => on
export function setSoundOn(v: boolean) {
  on = v
  try {
    localStorage.setItem(KEY, v ? '1' : '0')
  } catch {
    /* storage unavailable */
  }
  subs.forEach((f) => f(v))
  if (v) setTimeout(() => sfx('toggle_on'), 30)
}
export function onSoundChange(f: (v: boolean) => void) {
  subs.add(f)
  return () => void subs.delete(f)
}

let ac: AudioContext | null = null
function actx() {
  if (!ac) {
    try {
      ac = new AudioContext()
    } catch {
      return null
    }
  }
  if (ac.state === 'suspended') ac.resume().catch(() => {})
  return ac
}

let kit: AudioBuffer | null = null
let asked = false
function loadKit() {
  if (asked) return
  asked = true
  fetch(SPRITE, { priority: 'low' } as RequestInit)
    .then((r) => {
      if (!r.ok) throw new Error(String(r.status))
      return r.arrayBuffer()
    })
    .then((b) => new OfflineAudioContext(2, 48000, 48000).decodeAudioData(b))
    .then((buf) => {
      kit = buf
    })
    .catch(() => {
      asked = false
    })
}

export function sfx(k: Sfx, vol = 0.55) {
  const s: readonly number[] = SPR[k]
  if (!kit || !on || document.hidden) return
  const a = actx()
  if (!a) return
  const at = s[0] + (s[2] ? 2 * Math.floor(Math.random() * s[2]) : 0)
  const play = () => {
    const src = a.createBufferSource()
    src.buffer = kit
    const g = a.createGain()
    g.gain.value = vol
    src.connect(g).connect(a.destination)
    src.start(0, at, s[1] + 0.02)
  }
  if (a.state === 'running') play()
  else a.resume().then(play).catch(() => {})
}

/** sine tones through a soft low-pass, each later note a little quieter */
export function tone(freqs: number | number[], { vol = 0.04, dur = 0.6, at = 0 } = {}) {
  if (!on || document.hidden) return
  const a = actx()
  if (!a || a.state !== 'running') return
  const t0 = a.currentTime + at
  const out = a.createGain()
  const lp = a.createBiquadFilter()
  lp.type = 'lowpass'
  lp.frequency.value = 4800
  out.gain.setValueAtTime(0, t0)
  out.gain.linearRampToValueAtTime(vol, t0 + 0.008)
  out.gain.exponentialRampToValueAtTime(0.0001, t0 + dur)
  out.connect(lp).connect(a.destination)
  ;[freqs].flat().forEach((f, i) => {
    const o = a.createOscillator()
    o.type = 'sine'
    o.frequency.setValueAtTime(f, t0)
    const g = a.createGain()
    g.gain.value = 1 / (1 + i * 1.2)
    o.connect(g).connect(out)
    o.start(t0)
    o.stop(t0 + dur + 0.05)
  })
}

/** the waitlist's "you're in": G, C and E rising, each with its octave */
export const chime = () => [783.99, 1046.5, 1318.51].forEach((n, k) => tone([n, n * 2], { vol: 0.035, dur: 0.9, at: k * 0.09 }))

const BUTTON = '.pill, .obtn, .atc__add, .qv__add, .bagv__checkout, .foot__submit, [type="submit"], .sh__toggle > *'
const SELECT =
  '[aria-pressed], [role="tab"], [role="radio"], .tabs button, .atc__sizes button, .atc__sw a, .qv__sizes button, .qv__swatches button, .cat-tile, input'

function sfxOf(t: EventTarget | null): [HTMLElement & { _sfx?: number }, Sfx] | null {
  const el = (t as Element | null)?.closest?.<HTMLElement>(
    'a, button, [role="button"], [role="tab"], [role="radio"], input[type="checkbox"], input[type="radio"], summary',
  )
  if (!el || el.dataset.sfx === 'none') return null
  return [el, (el.dataset.sfx as Sfx) || (el.matches(BUTTON) ? 'button' : el.matches(SELECT) ? 'select' : 'tap')]
}

/** Wires the page-wide sounds; returns the clean-up */
export function installSfx() {
  const fine = matchMedia('(hover: hover) and (pointer: fine)').matches
  const opts = { passive: true, capture: true } as const
  const ask = () => loadKit()
  const wake = () => actx()
  ;['pointerdown', 'keydown', 'touchstart'].forEach((t) => addEventListener(t, ask, opts))
  addEventListener('pointerdown', wake, { capture: true, once: true })
  if (fine) addEventListener('pointermove', ask, { ...opts, once: true })
  // Safari has no requestIdleCallback
  const ric = 'requestIdleCallback' in window
  const idle = ric ? requestIdleCallback(ask, { timeout: fine ? 1200 : 5000 }) : setTimeout(ask, fine ? 600 : 3000)

  const down = (e: PointerEvent) => {
    if (e.button) return
    const h = sfxOf(e.target)
    if (!h) return
    h[0]._sfx = performance.now()
    sfx(h[1])
  }
  // a press from the keyboard has no pointerdown before its click
  const click = (e: MouseEvent) => {
    const h = sfxOf(e.target)
    if (!h || performance.now() - (h[0]._sfx || 0) < 900) return
    sfx(h[1])
  }
  let typed = 0
  const key = (e: KeyboardEvent) => {
    const t = e.target as Element | null
    if (!t?.matches?.('input, textarea') || (e.key.length > 1 && e.key !== 'Backspace')) return
    const now = performance.now()
    if (now - typed < 45) return
    typed = now
    sfx('type', 0.35)
  }
  document.addEventListener('pointerdown', down, true)
  document.addEventListener('click', click, true)
  document.addEventListener('keydown', key)

  return () => {
    ;['pointerdown', 'keydown', 'touchstart'].forEach((t) => removeEventListener(t, ask, opts))
    removeEventListener('pointerdown', wake, { capture: true })
    removeEventListener('pointermove', ask, opts)
    if (ric) cancelIdleCallback(idle as number)
    else clearTimeout(idle as ReturnType<typeof setTimeout>)
    document.removeEventListener('pointerdown', down, true)
    document.removeEventListener('click', click, true)
    document.removeEventListener('keydown', key)
  }
}
