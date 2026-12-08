/**
 * Golden-hour wall: palm-frond shadows drifting across warm plaster.
 *
 * Each frond is drawn once into its own canvas with the blur baked in, so a
 * frame only has to transform a handful of bitmaps. The scene renders well
 * below screen resolution (the shadows are soft anyway) and is throttled to
 * ~25fps, which keeps it cheap on phones.
 */

export type LightTone = 'warm' | 'shell' | 'seafoam' | 'berry' | 'cream'

const TONES: Record<LightTone, { top: string; bottom: string; shadow: string; sun: string; strength: number }> = {
  warm: { top: '#FBEBDD', bottom: '#F3CDBB', shadow: 'rgb(118, 52, 62)', sun: 'rgba(255, 246, 228, 0.9)', strength: 0.3 },
  cream: { top: '#FCF4E8', bottom: '#F5DCCB', shadow: 'rgb(118, 52, 62)', sun: 'rgba(255, 249, 236, 0.9)', strength: 0.24 },
  shell: { top: '#FCECE6', bottom: '#F4CFC6', shadow: 'rgb(120, 46, 64)', sun: 'rgba(255, 244, 236, 0.85)', strength: 0.26 },
  seafoam: { top: '#EAF6F0', bottom: '#C9E6D9', shadow: 'rgb(38, 92, 84)', sun: 'rgba(250, 255, 246, 0.85)', strength: 0.22 },
  berry: { top: '#7C2A59', bottom: '#5A173D', shadow: 'rgb(26, 4, 16)', sun: 'rgba(255, 196, 160, 0.22)', strength: 0.5 },
}

export type PalmLightOptions = {
  tone?: LightTone
  /** 0..1 shadow opacity override */
  strength?: number
  /** pixels per CSS pixel */
  res?: number
  seed?: number
}

export function createPalmLight(canvas: HTMLCanvasElement, options: PalmLightOptions = {}) {
  const tone = TONES[options.tone ?? 'warm']
  const strength = options.strength ?? tone.strength
  const res = options.res ?? 0.5
  const ctx = canvas.getContext('2d')
  if (!ctx) return { start() {}, stop() {}, draw() {}, destroy() {} }

  type Frond = { c: HTMLCanvasElement; ox: number; oy: number; x: number; y: number; a: number; ph: number; amp: number; alpha: number }
  let W = 0
  let H = 0
  let fronds: Frond[] = []
  let grain: CanvasPattern | null = null
  let raf = 0
  let last = 0
  const t0 = performance.now()

  function frondCanvas(len: number, blur: number, seed: number) {
    const r = mulberry(seed)
    const pad = blur * 3 + len * 0.42
    // drawn sharp first, then blurred in a single pass (a per-stroke filter is very slow)
    const raw = document.createElement('canvas')
    raw.width = Math.ceil(len + pad * 2)
    raw.height = Math.ceil(len * 0.9 + pad * 2)
    const g = raw.getContext('2d')!
    const oy = pad + len * 0.18
    g.translate(pad, oy)
    g.fillStyle = g.strokeStyle = tone.shadow
    g.lineCap = 'round'
    const curl = 0.22 + r() * 0.12
    const pt = (t: number) => [len * t, curl * len * t * t]
    const dir = (t: number) => {
      const dx = len
      const dy = 2 * curl * len * t
      const m = Math.hypot(dx, dy)
      return [dx / m, dy / m]
    }
    // the stem
    for (let i = 0; i < 24; i++) {
      const [ax, ay] = pt(i / 24)
      const [bx, by] = pt((i + 1) / 24)
      g.lineWidth = Math.max(1, len * 0.012 * (1 - i / 24))
      g.beginPath()
      g.moveTo(ax, ay)
      g.lineTo(bx, by)
      g.stroke()
    }
    // leaflets, longest in the middle, drooping with gravity
    const N = 34
    for (const side of [-1, 1]) {
      for (let i = 2; i < N; i++) {
        const t = i / N + (r() - 0.5) * 0.01
        const [px, py] = pt(t)
        const [dx, dy] = dir(t)
        const L = len * 0.36 * Math.pow(Math.sin(Math.PI * Math.min(1, t * 1.05)), 0.55) * (1 - 0.25 * t) * (0.85 + r() * 0.3)
        const ang = side * (0.62 + r() * 0.12 - t * 0.18)
        const ca = Math.cos(ang)
        const sa = Math.sin(ang)
        let lx = dx * ca - dy * sa
        let ly = dx * sa + dy * ca + 0.35 + t * 0.25
        const m = Math.hypot(lx, ly)
        lx /= m
        ly /= m
        const qx = px + lx * L
        const qy = py + ly * L
        const w = L * (0.07 + r() * 0.02)
        const mx = px + lx * L * 0.45
        const my = py + ly * L * 0.45 + L * 0.06
        g.beginPath()
        g.moveTo(px, py)
        g.quadraticCurveTo(mx - ly * w, my + lx * w, qx, qy)
        g.quadraticCurveTo(mx + ly * w, my - lx * w, px, py)
        g.fill()
      }
    }
    const c = document.createElement('canvas')
    c.width = raw.width
    c.height = raw.height
    const b = c.getContext('2d')!
    b.filter = `blur(${blur}px)`
    b.drawImage(raw, 0, 0)
    return { c, ox: pad, oy }
  }

  function build() {
    const rnd = mulberry(options.seed ?? 7)
    const S = Math.max(W, H)
    fronds = []
    const near = { x: -0.12 * W, y: -0.08 * H }
    ;[0.18, 0.55, 0.95, 1.32].forEach((a, i) => {
      const len = S * (0.78 + rnd() * 0.25)
      fronds.push({ ...frondCanvas(len, Math.max(1, S * 0.0035), 11 + i), x: near.x, y: near.y, a, ph: rnd() * 6.28, amp: 0.018 + rnd() * 0.012, alpha: 1 })
    })
    const far = { x: 1.08 * W, y: 0.1 * H }
    ;[2.35, 2.75, 3.1].forEach((a, i) => {
      const len = S * (0.6 + rnd() * 0.2)
      fronds.push({ ...frondCanvas(len, S * 0.012, 41 + i), x: far.x, y: far.y, a, ph: rnd() * 6.28, amp: 0.025, alpha: 0.6 })
    })
    const gc = document.createElement('canvas')
    gc.width = gc.height = 128
    const gg = gc.getContext('2d')!
    const id = gg.createImageData(128, 128)
    const gr = mulberry(3)
    for (let i = 0; i < id.data.length; i += 4) {
      const v = 120 + gr() * 135
      id.data[i] = id.data[i + 1] = id.data[i + 2] = v
      id.data[i + 3] = 255
    }
    gg.putImageData(id, 0, 0)
    grain = ctx!.createPattern(gc, 'repeat')
  }

  function resize() {
    const rect = canvas.getBoundingClientRect()
    const w = Math.max(1, Math.round(rect.width * res))
    const h = Math.max(1, Math.round(rect.height * res))
    if (w === W && h === H) return
    W = w
    H = h
    canvas.width = W
    canvas.height = H
    build()
    draw(performance.now())
  }

  function draw(now: number) {
    const c = ctx!
    const t = (now - t0) / 1000
    c.setTransform(1, 0, 0, 1, 0, 0)
    c.globalCompositeOperation = 'source-over'
    c.globalAlpha = 1
    const wall = c.createLinearGradient(W, 0, 0, H)
    wall.addColorStop(0, tone.top)
    wall.addColorStop(1, tone.bottom)
    c.fillStyle = wall
    c.fillRect(0, 0, W, H)
    const sun = c.createRadialGradient(W * 0.78, H * 0.2, 0, W * 0.78, H * 0.2, Math.max(W, H) * 0.75)
    sun.addColorStop(0, tone.sun)
    sun.addColorStop(1, 'rgba(255, 246, 228, 0)')
    c.fillStyle = sun
    c.fillRect(0, 0, W, H)

    c.globalCompositeOperation = 'multiply'
    const gust = Math.sin(t * 0.21) * 0.6 + Math.sin(t * 0.53 + 1.3) * 0.4
    for (const f of fronds) {
      c.setTransform(1, 0, 0, 1, 0, 0)
      c.globalAlpha = strength * f.alpha
      c.translate(f.x + gust * W * 0.006, f.y)
      c.rotate(f.a + Math.sin(t * 0.6 + f.ph) * f.amp + gust * 0.012)
      c.drawImage(f.c, -f.ox, -f.oy)
    }
    c.setTransform(1, 0, 0, 1, 0, 0)
    if (grain) {
      c.globalCompositeOperation = 'overlay'
      c.globalAlpha = 0.06
      c.fillStyle = grain
      c.fillRect(0, 0, W, H)
    }
    c.globalAlpha = 1
    c.globalCompositeOperation = 'source-over'
  }

  const loop = (now: number) => {
    if (now - last > 40) {
      draw(now)
      last = now
    }
    raf = requestAnimationFrame(loop)
  }

  const ro = new ResizeObserver(resize)
  ro.observe(canvas)
  resize()

  return {
    start() {
      if (!raf) raf = requestAnimationFrame(loop)
    },
    stop() {
      cancelAnimationFrame(raf)
      raf = 0
    },
    draw() {
      draw(performance.now())
    },
    destroy() {
      cancelAnimationFrame(raf)
      raf = 0
      ro.disconnect()
    },
  }
}

function mulberry(seed: number) {
  let a = seed
  return () => {
    a |= 0
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}
