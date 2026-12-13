import { useRef } from 'react'
import courtyard from '@/assets/photos/courtyard.webp'
import pool from '@/assets/photos/pool.webp'
import sketches from '@/assets/photos/sketches.webp'
import { LogoBand, Notify } from '@/components/sections/closing'
import { GHALIA_PORTRAIT } from '@/data/ghalia'
import { useDocumentTitle } from '@/hooks/use-document-title'
import { gsap, reduceMotion, useGSAP } from '@/lib/gsap'

/** Her portrait; until it is in, the sketches Solae began with stand in for it */
const PORTRAIT = GHALIA_PORTRAIT
  ? { src: GHALIA_PORTRAIT, alt: 'Ghalia, the founder of Solae' }
  : { src: sketches, alt: 'Pencil sketches of modest swim sets on an oak table, with fabric swatches, scissors and a tape measure' }

/** Her story, in her own words, under four headings */
const STORY: { title: string; text: string[] }[] = [
  {
    title: 'Ghalia',
    text: [
      'Solae began with a sketch of the sun I drew in 2024, long before I knew how to make a swimsuit.',
      'Growing up in Saudi Arabia, I struggled to find swimwear that felt right for me. Most options were either fully covered or not designed with modesty in mind, and very few were both stylish and comfortable.',
    ],
  },
  {
    title: 'Her summers',
    text: ['Every summer, I found myself pairing a one-piece with mismatched shorts and wishing there was something better.'],
  },
  {
    title: 'Her idea',
    text: [
      'So I decided to create it.',
      'Solae makes matching swim sets, a one-piece paired with shorts, for girls like me who want coverage, comfort and confidence without giving up on style.',
    ],
  },
  {
    title: 'Her sun at Solae',
    text: [
      'The name comes from soleil, the French word for sun.',
      'To me, it represents what summer should feel like: bright, free and completely your own.',
    ],
  },
]

/**
 * Our story, after AOI's About page (aoiofficial.com/about):
 * - a small centred title and a short note;
 * - one picture the height of the screen;
 * - the founder: her portrait (2:3, 267px wide) centred in the left 40%, her
 *   story in four headed blocks in the next 40%. As it comes into view the
 *   portrait fades in from 98% scale and the words rise 16px as they fade in.
 *   On a phone the first block comes first, then the portrait at full width,
 *   then the rest;
 * - AOI's closing picture band and "be the first to know".
 */
export function StoryPage() {
  const ref = useRef<HTMLDivElement>(null)
  useDocumentTitle('Our story')

  useGSAP(
    () => {
      if (reduceMotion) return
      const q = gsap.utils.selector(ref)
      const pic = { opacity: 0, scale: 0.98, duration: 0.7, ease: 'power2.out' }
      const words = { opacity: 0, y: 16, duration: 0.6, ease: 'power2.out' }
      const mm = gsap.matchMedia()
      mm.add('(min-width: 48rem)', () => {
        const at = { trigger: q('.gh')[0], start: 'top 89%', once: true }
        gsap.from(q('.gh__side'), { ...pic, scrollTrigger: at })
        gsap.from(q('.gh__text'), { ...words, scrollTrigger: at })
      })
      mm.add('(max-width: 47.99rem)', () => {
        gsap.from(q('.gh__side'), { ...pic, scrollTrigger: { trigger: q('.gh__side')[0], start: 'top 89%', once: true } })
        const rest = q('.gh__block:not(:first-child)')
        gsap.from(rest, { ...words, scrollTrigger: { trigger: rest[0], start: 'top 89%', once: true } })
      })
      return () => mm.revert()
    },
    { scope: ref },
  )

  return (
    <div ref={ref}>
      <section className="about__intro">
        <h1 className="about__title">Our story</h1>
        <p className="about__lede">
          Solae is a swim label founded by Ghalia, who grew up in Saudi Arabia. It makes matching swim sets for teen
          girls across Saudi Arabia and the Gulf: a modest one-piece paired with shorts, for coverage, comfort and
          confidence without giving up on style. It began with a sketch of the sun she drew in 2024, and Collection 01
          arrives in April 2027.
        </p>
      </section>

      <section className="about__film" aria-label="A courtyard in the sun">
        <img
          src={courtyard}
          alt="A whitewashed courtyard of arches in late sun, with an olive tree in a terracotta pot"
          fetchPriority="high"
        />
      </section>

      <section className="gh" aria-labelledby="gh-0">
        <div className="gh__side">
          <figure className="gh__pic">
            <img src={PORTRAIT.src} alt={PORTRAIT.alt} loading="lazy" decoding="async" />
          </figure>
        </div>
        <div className="gh__text">
          {STORY.map((b, i) => (
            <div className="gh__block" key={b.title}>
              <h2 className="gh__head" id={`gh-${i}`}>
                {b.title}
              </h2>
              {b.text.map((t) => (
                <p key={t}>{t}</p>
              ))}
            </div>
          ))}
        </div>
      </section>

      <LogoBand src={pool} alt="The edge of a pool in sun: clear water, palm shadows, folded towels and a straw hat" pos="50% 60%" />
      <Notify />
    </div>
  )
}
