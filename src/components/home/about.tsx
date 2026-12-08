import arch from '@/assets/photos/arch.webp'
import beach from '@/assets/photos/beach.webp'
import { TransitionLink } from '@/app/transition'
import { Wordmark } from '@/components/brand/icon'
import { Sun } from '@/components/brand/sun'

/** Two-voice headline, the mission, and a row of photo / brand / photo (after ma:nyo) */
export function About() {
  return (
    <section className="about wrap">
      <div className="grid-sec__head" data-reveal>
        <span />
        <p className="eyebrow">about us</p>
        <TransitionLink to="/story" className="eyebrow grid-sec__all">
          read more
        </TransitionLink>
      </div>
      <h2 className="about__title" data-reveal>
        <em>named for the sun,</em>
        <span>made for girls who want both</span>
      </h2>
      <p className="about__text" data-reveal>
        Solae creates modest, modern swim sets for teen girls: designed for comfort, made for confidence, and true to
        who they are.
      </p>
      <div className="about__row">
        <figure data-reveal>
          <img src={beach} alt="Palm trees leaning over a quiet beach at golden hour" width={900} height={1125} loading="lazy" decoding="async" />
        </figure>
        <div className="about__brand" data-reveal>
          <Sun className="about__sun" />
          <Wordmark className="about__word" />
          <p>
            modest swim, <em>made for the sun</em>
          </p>
        </div>
        <figure data-reveal>
          <img src={arch} alt="A white arched wall in warm sun with palm shadows" width={900} height={900} loading="lazy" decoding="async" />
        </figure>
      </div>
    </section>
  )
}
