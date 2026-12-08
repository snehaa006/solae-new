import { useRef } from 'react'
import { useIntro } from '@/app/intro'
import { useSmoothScroll } from '@/app/smooth-scroll'
import { TransitionLink } from '@/app/transition'
import { SunPaths } from '@/components/brand/sun'
import { Magnetic } from '@/components/motion/magnetic'
import { Button } from '@/components/ui/button'
import { COLORS, LETTERS, SUN } from '@/lib/brand'
import { clamp, finePointer, gsap, lerp, reduceMotion, SplitText, useGSAP } from '@/lib/gsap'

/* geometry of the hero mark (viewBox 0 -80 1552 492) */
const LETTER_IDS = ['S', 'L', 'A', 'E'] as const
const LETTER_CX = [119.5, 941, 1202, 1447]
const LETTER_DX = [0, 306, 306, 306]
const HZ = 412 // horizon = letter baseline
const VB = { y: -80, w: 1552 }
const SUN_POS = { tx: 250.2, ty: -68.1, s: 0.851 }
const SQ = 0.82 // reflection squash

type HeroState = {
  L: { y: number; sx: number; sy: number }[]
  sun: { y: number; rot: number }
  rays: { k: number }[]
  spin: number
  reflect: number
  px: number
  py: number
  tx: number
  ty: number
}

const makeState = (): HeroState => ({
  L: LETTER_IDS.map(() => ({ y: 0, sx: 1, sy: 1 })),
  sun: { y: 0, rot: 0 },
  rays: SUN.rays.map(() => ({ k: 1 })),
  spin: 0,
  reflect: 1,
  px: 0,
  py: 0,
  tx: 0,
  ty: 0,
})

const breathe = (i: number, t: number) => 1 + (i % 2 === 0 ? 0.045 : 0.03) * Math.sin(t * 1.7 + i * 0.9)

/**
 * SUNRISE — the wordmark rises out of the sea, Ghalia's sun becomes the O,
 * and a canvas paints its rippling reflection on the water.
 */
export function Hero() {
  const root = useRef<HTMLElement>(null)
  const S = useRef<HeroState>(makeState())
  const { ready, enterDelay } = useIntro()
  const { scrollTo } = useSmoothScroll()

  /* ---------- render loop, reflection, pointer + scroll ---------- */
  useGSAP(
    () => {
      const r = root.current
      if (!r) return
      const s = S.current
      const mark = r.querySelector<SVGSVGElement>('.hero__mark')!
      const water = r.querySelector<HTMLElement>('.hero__water')!
      const cvs = r.querySelector<HTMLCanvasElement>('.hero__reflection')!
      const letters = [...r.querySelectorAll<SVGUseElement>('.hl')]
      const sunG = r.querySelector<SVGGElement>('.hero__sun')!
      const spiral = sunG.querySelector<SVGPathElement>('.sun-spiral')!
      const rays = [...sunG.querySelectorAll<SVGPathElement>('.sun-ray')]
      const ctx = cvs.getContext('2d')!
      const buf = document.createElement('canvas')
      const bctx = buf.getContext('2d')!

      if (!reduceMotion) {
        s.L.forEach((l) => Object.assign(l, { y: 480, sx: 0.86, sy: 1.28 }))
        s.sun.y = 640
        s.rays.forEach((ray) => (ray.k = 0))
        s.reflect = 0
        gsap.set(water, { '--horizon': 0 })
      }

      const P = {
        letters: LETTER_IDS.map((l) => new Path2D(LETTERS[l])),
        spiral: new Path2D(SUN.spiral),
        rays: SUN.rays.map((d) => new Path2D(d)),
      }

      let scale = 1
      let dpr = 1
      let cw = 0
      let ch = 0
      let srcH = 0
      const size = () => {
        const rect = mark.getBoundingClientRect()
        scale = rect.width / VB.w
        dpr = Math.min(window.devicePixelRatio || 1, 2)
        cw = rect.width
        ch = water.clientHeight
        srcH = Math.min(ch / SQ, (HZ - VB.y) * scale)
        cvs.style.width = `${cw}px`
        cvs.width = Math.round(cw * dpr)
        cvs.height = Math.round(ch * dpr)
        buf.width = Math.round(cw * dpr)
        buf.height = Math.max(1, Math.round(srcH * dpr))
      }

      const applySVG = (t: number) => {
        letters.forEach((el, i) => {
          const l = s.L[i]
          const cx = LETTER_CX[i]
          el.setAttribute('transform', `matrix(${l.sx} 0 0 ${l.sy} ${cx - cx * l.sx} ${l.y + HZ - HZ * l.sy})`)
        })
        sunG.setAttribute('transform', `translate(${s.px} ${s.sun.y + s.py}) rotate(${s.sun.rot} ${SUN.origin})`)
        spiral.setAttribute('transform', `rotate(${s.spin} ${SUN.origin})`)
        rays.forEach((ray, i) => {
          const k = s.rays[i].k * breathe(i, t)
          ray.setAttribute('transform', `translate(${SUN.cx} ${SUN.cy}) scale(${k}) translate(${-SUN.cx} ${-SUN.cy})`)
          ray.style.opacity = String(clamp(s.rays[i].k * 1.6, 0, 1))
        })
      }

      const drawScene = (c: CanvasRenderingContext2D, t: number) => {
        c.fillStyle = COLORS.coral
        P.letters.forEach((p, i) => {
          const l = s.L[i]
          const cx = LETTER_CX[i]
          c.save()
          c.transform(l.sx, 0, 0, l.sy, cx - cx * l.sx, l.y + HZ - HZ * l.sy)
          c.translate(LETTER_DX[i], 0)
          c.fill(p)
          c.restore()
        })
        c.save()
        c.translate(SUN_POS.tx, SUN_POS.ty)
        c.scale(SUN_POS.s, SUN_POS.s)
        c.translate(s.px, s.sun.y + s.py)
        c.translate(SUN.cx, SUN.cy)
        c.rotate((s.sun.rot * Math.PI) / 180)
        c.translate(-SUN.cx, -SUN.cy)
        c.fillStyle = COLORS.apricot
        c.save()
        c.translate(SUN.cx, SUN.cy)
        c.rotate((s.spin * Math.PI) / 180)
        c.translate(-SUN.cx, -SUN.cy)
        c.fill(P.spiral)
        c.restore()
        P.rays.forEach((p, i) => {
          const k = s.rays[i].k * breathe(i, t)
          if (k <= 0.001) return
          c.save()
          c.globalAlpha = clamp(s.rays[i].k * 1.6, 0, 1)
          c.translate(SUN.cx, SUN.cy)
          c.scale(k, k)
          c.translate(-SUN.cx, -SUN.cy)
          c.fill(p)
          c.restore()
        })
        c.restore()
      }

      const drawReflection = (t: number) => {
        if (!cw) return
        // 1. paint the strip just above the horizon into a buffer
        bctx.setTransform(1, 0, 0, 1, 0, 0)
        bctx.clearRect(0, 0, buf.width, buf.height)
        const k = scale * dpr
        bctx.setTransform(k, 0, 0, k, 0, -(HZ - srcH / scale) * k)
        drawScene(bctx, t)

        // 2. copy it upside down, 2px rows at a time, with a travelling wobble
        ctx.setTransform(1, 0, 0, 1, 0, 0)
        ctx.clearRect(0, 0, cvs.width, cvs.height)
        const step = 2
        for (let y = 0; y < ch; y += step) {
          const depth = y / ch
          const srcY = buf.height - ((y + step) / SQ) * dpr
          if (srcY < 0) break
          const amp = 1.2 + y * 0.06
          const dx = Math.sin(y * 0.11 - t * 2.4) * amp + Math.sin(y * 0.031 + t * 1.3) * amp * 0.6
          ctx.globalAlpha = 0.5 * Math.pow(1 - depth, 1.35) * s.reflect
          ctx.drawImage(buf, 0, srcY, buf.width, (step / SQ) * dpr, dx * dpr, y * dpr, cvs.width, step * dpr)
        }

        // 3. retro glitter where the sun meets the water
        const vis = clamp(1 - s.sun.y / 420, 0, 1) * s.reflect
        if (vis > 0.01) {
          const sx = (SUN_POS.tx + SUN_POS.s * (SUN.cx + s.px)) * scale
          const baseW = 300 * SUN_POS.s * scale
          ctx.fillStyle = COLORS.apricot
          for (let y = 6; y < ch; y += 11) {
            const depth = y / ch
            const n = Math.sin(y * 0.37 + t * 1.9) * 0.5 + Math.sin(y * 0.13 - t * 1.1) * 0.5
            const w = baseW * (0.25 + 0.55 * Math.abs(n)) * (1 - depth * 0.35)
            const off = Math.sin(y * 0.2 + t * 1.6) * 20 * scale
            const h = Math.max(2, 3.2 - depth * 1.5)
            ctx.globalAlpha = 0.55 * (1 - depth) * vis
            ctx.beginPath()
            if (ctx.roundRect) ctx.roundRect((sx - w / 2 + off) * dpr, y * dpr, w * dpr, h * dpr, (h * dpr) / 2)
            else ctx.rect((sx - w / 2 + off) * dpr, y * dpr, w * dpr, h * dpr)
            ctx.fill()
          }
        }
        ctx.globalAlpha = 1
      }

      let visible = true
      const render = () => {
        if (!visible) return
        const t = gsap.ticker.time
        if (!reduceMotion) {
          s.spin = (s.spin + 0.06) % 360
          s.px = lerp(s.px, s.tx, 0.06)
          s.py = lerp(s.py, s.ty, 0.06)
        }
        applySVG(t)
        drawReflection(reduceMotion ? 0 : t)
      }

      size()
      gsap.ticker.add(render)
      const ro = new ResizeObserver(size)
      ro.observe(mark)
      ro.observe(water)

      gsap.timeline({
        scrollTrigger: {
          trigger: r,
          start: 'top bottom',
          end: 'bottom top',
          onToggle: (self) => (visible = self.isActive),
        },
      })

      const move = (e: PointerEvent) => {
        const rect = r.getBoundingClientRect()
        s.tx = ((e.clientX - rect.left) / rect.width - 0.5) * 46
        s.ty = ((e.clientY - rect.top) / rect.height - 0.5) * 22
      }
      const leave = () => {
        s.tx = 0
        s.ty = 0
      }
      if (finePointer && !reduceMotion) {
        r.addEventListener('pointermove', move)
        r.addEventListener('pointerleave', leave)
      }

      if (!reduceMotion) {
        const st = { trigger: r, start: 'top top', end: 'bottom top', scrub: true }
        gsap.to(s.sun, { rot: 140, ease: 'none', scrollTrigger: st })
        gsap.to(mark, { yPercent: 12, ease: 'none', scrollTrigger: st })
        gsap.to('.hero__inner', { yPercent: -40, opacity: 0, ease: 'none', scrollTrigger: { ...st, end: '60% top' } })
      }

      return () => {
        gsap.ticker.remove(render)
        ro.disconnect()
        r.removeEventListener('pointermove', move)
        r.removeEventListener('pointerleave', leave)
      }
    },
    { scope: root },
  )

  /* ---------- entrance (after the loader / route transition) ---------- */
  useGSAP(
    () => {
      if (!ready || reduceMotion) return
      const s = S.current
      const split = SplitText.create('.hero__title', { type: 'lines', mask: 'lines', linesClass: 'line' })
      gsap
        .timeline({ delay: enterDelay() })
        .from(split.lines, { yPercent: 115, rotate: 2, duration: 1.4, stagger: 0.1 }, 0.35)
        .fromTo('.hero__water', { '--horizon': 0 }, { '--horizon': 1, duration: 1.6, ease: 'expo.inOut' }, 0)
        .to(s.sun, { y: 0, duration: 2.4, ease: 'power3.out' }, 0.1)
        .to(s, { reflect: 1, duration: 1.6, ease: 'power2.out' }, 0.2)
        .to(s.rays, { k: 1, duration: 1.3, stagger: 0.035, ease: 'elastic.out(1, .5)' }, 0.75)
        .to(s.L, { y: 0, duration: 1.25, stagger: 0.1, ease: 'expo.out' }, 0.45)
        .to(s.L, { sy: 1, sx: 1, duration: 1.7, stagger: 0.1, ease: 'elastic.out(1, .32)' }, 0.75)
        .from('[data-reveal]', { y: 26, opacity: 0, duration: 1.2, stagger: 0.12 }, 0.7)
        .from('.hero__scroll', { opacity: 0, duration: 1 }, 1.6)
      return () => split.revert()
    },
    { scope: root, dependencies: [ready] },
  )

  return (
    <section className="hero" id="top" data-top ref={root} data-manual>
      <div className="hero__sky" aria-hidden="true" />
      <div className="hero__inner wrap">
        <div className="hero__copy">
          <p className="eyebrow" data-reveal>
            Collection 01 · April 2027
          </p>
          <h1 className="hero__title">
            Coverage, comfort and <em>confidence</em>
          </h1>
        </div>
        <div className="hero__aside" data-reveal>
          <p>Matching swim sets: a one-piece with shorts, made for girls who want both.</p>
          <div className="hero__ctas">
            <Magnetic>
              <Button variant="coral" size="lg" asChild>
                <TransitionLink to="/#collection">
                  <span className="relative">Shop the sets</span>
                </TransitionLink>
              </Button>
            </Magnetic>
            <TransitionLink to="/story" label="Our story" className="arrow-link">
              Our story <span className="arr" aria-hidden="true">→</span>
            </TransitionLink>
          </div>
        </div>
      </div>

      <div className="hero__stage">
        <svg className="hero__mark" viewBox="0 -80 1552 492" role="img" aria-label="Solae">
          <g className="hero__letters">
            <use className="hl" href="#l-S" width="1243" height="415" />
            <use className="hl" href="#l-L" x="306" width="1243" height="415" />
            <use className="hl" href="#l-A" x="306" width="1243" height="415" />
            <use className="hl" href="#l-E" x="306" width="1243" height="415" />
          </g>
          <g transform={`translate(${SUN_POS.tx} ${SUN_POS.ty}) scale(${SUN_POS.s})`}>
            <g className="hero__sun">
              <SunPaths />
            </g>
          </g>
        </svg>
        <div className="hero__water" aria-hidden="true">
          <canvas className="hero__reflection" />
          <svg className="hero__waves" viewBox="0 0 1440 220" preserveAspectRatio="none">
            <path d="M0 40 Q180 28 360 40 T720 40 T1080 40 T1440 40" />
            <path d="M0 96 Q180 84 360 96 T720 96 T1080 96 T1440 96" />
            <path d="M0 160 Q180 148 360 160 T720 160 T1080 160 T1440 160" />
          </svg>
        </div>
      </div>
      <button type="button" className="hero__scroll" onClick={() => scrollTo('feel')} aria-label="Scroll down">
        <span>Scroll</span>
        <i />
      </button>
    </section>
  )
}
