import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'
import { DrawSVGPlugin } from 'gsap/DrawSVGPlugin'
import { CustomEase } from 'gsap/CustomEase'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(ScrollTrigger, SplitText, DrawSVGPlugin, CustomEase, useGSAP)
CustomEase.create('sol', '0.16, 1, 0.3, 1')
gsap.defaults({ ease: 'sol' })
ScrollTrigger.config({ ignoreMobileResize: true })

export { CustomEase, gsap, ScrollTrigger, SplitText, useGSAP }

const mq = (q: string) => typeof window !== 'undefined' && window.matchMedia(q).matches
export const reduceMotion = mq('(prefers-reduced-motion: reduce)')
export const finePointer = mq('(hover: hover) and (pointer: fine)')

export const fontsReady: Promise<unknown> = Promise.race([
  typeof document !== 'undefined' && document.fonts ? document.fonts.ready : Promise.resolve(),
  new Promise((r) => setTimeout(r, 2500)),
])

export const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v))
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t
export const nextFrame = () => new Promise<void>((r) => requestAnimationFrame(() => r()))
