import arch from '@/assets/photos/arch.webp'
import ladder from '@/assets/photos/ladder.webp'
import { TransitionLink } from '@/app/transition'
import { Wordmark } from '@/components/brand/icon'
import { Sun } from '@/components/brand/sun'

/** Two-voice headline over a trio: photo, the brand on berry, photo (after the ma:nyo about block) */
export function About() {
  return (
    <section className="about wrap">
      <p className="eyebrow" data-reveal>
        about solae
      </p>
      <h2 className="about__title mt-6" data-reveal>
        <span>swim is our summer,</span>
        <span>our comfort and our confidence</span>
      </h2>
      <p className="lede about__text" data-reveal>
        Solae makes modest, modern swim sets for teen girls across Saudi Arabia and the Gulf. A one-piece and matching
        shorts, so nobody has to choose between coverage and style.
      </p>
      <div className="about__row">
        <figure data-reveal>
          <img src={arch} alt="A white plaster arch in warm sun, with palm shadows and a potted olive tree" loading="lazy" decoding="async" data-zoom />
        </figure>
        <div className="about__tile" data-reveal>
          <Sun className="sun sun-spin" />
          <Wordmark className="word" />
          <p>as you are, in the sun.</p>
        </div>
        <figure data-reveal>
          <img src={ladder} alt="A pool ladder leading into clear mint water" loading="lazy" decoding="async" data-zoom />
        </figure>
      </div>
      <TransitionLink to="/story" className="link about__more" data-reveal>
        read our story
      </TransitionLink>
    </section>
  )
}
