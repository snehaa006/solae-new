import beach from '@/assets/photos/beach.webp'
import { TransitionLink } from '@/app/transition'
import { Button } from '@/components/ui/button'

/** Soft panel: the mission, centred, beside a polaroid (after K2O's about block) */
export function About() {
  return (
    <section className="wrap">
      <div className="about panel">
        <div className="about__copy">
          <p className="eyebrow" data-reveal>
            this is solae
          </p>
          <h2 className="display about__title" data-split>
            named for the sun
          </h2>
          <p className="about__text" data-reveal>
            Solae creates modest, modern swim sets for teen girls: designed for comfort, made for confidence, and true
            to who they are.
          </p>
          <Button asChild data-reveal>
            <TransitionLink to="/story">our story</TransitionLink>
          </Button>
        </div>
        <figure className="polaroid about__photo" data-reveal>
          <img
            src={beach}
            alt="Two palm trees leaning over a quiet beach at golden hour"
            width={900}
            height={1125}
            loading="lazy"
            decoding="async"
          />
        </figure>
      </div>
    </section>
  )
}
