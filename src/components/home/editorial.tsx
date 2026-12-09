import arch from '@/assets/photos/arch.webp'
import beach from '@/assets/photos/beach.webp'
import ladder from '@/assets/photos/ladder.webp'
import tote from '@/assets/photos/tote.webp'
import { TransitionLink } from '@/app/transition'

/** One calm line under the hero (after John Hardy's centred statements) */
export function IntroLine() {
  return (
    <section className="intro-line wrap">
      <p className="eyebrow" data-reveal>
        Solae
      </p>
      <p className="intro-line__text" data-split>
        Modest swim sets for teen girls who want coverage, comfort <em>and a little sun in every swim.</em>
      </p>
      <TransitionLink to="/story" className="link" data-reveal>
        Our story
      </TransitionLink>
    </section>
  )
}

/** Two small framed pictures with an underlined caption each (after Almada's category tiles) */
export function Tiles() {
  const tiles = [
    { img: arch, alt: 'A white plaster arch in warm sun, with palm shadows and a potted olive tree', label: 'Colourways', to: '/sets#colourways' },
    { img: beach, alt: 'Two palms leaning over a calm sea at sunset', label: 'Our story', to: '/story' },
  ]
  return (
    <section className="tiles wrap">
      {tiles.map((t) => (
        <TransitionLink key={t.label} to={t.to} className="tile" data-reveal>
          <span className="tile__media">
            <img src={t.img} alt={t.alt} loading="lazy" decoding="async" data-zoom />
          </span>
          <span className="tile__label">{t.label}</span>
        </TransitionLink>
      ))}
    </section>
  )
}

/** Two pictures set off against each other, with a short note between (after Almada) */
export function Pair() {
  return (
    <section className="pair wrap">
      <figure className="pair__a" data-reveal>
        <img src={ladder} alt="A pool ladder leading into clear mint water" loading="lazy" decoding="async" data-zoom />
      </figure>
      <div className="pair__copy">
        <p className="eyebrow" data-reveal>
          The set
        </p>
        <h2 className="h2" data-split>
          two pieces, <em>one set.</em>
        </h2>
        <p className="lede" data-reveal>
          A modest one-piece and matching shorts that go over the top. Made to be worn together, from the first swim to
          the last light.
        </p>
        <TransitionLink to="/sets" className="link" data-reveal>
          Meet the sets
        </TransitionLink>
      </div>
      <figure className="pair__b" data-reveal>
        <img
          src={tote}
          alt="A straw beach bag on the sand, packed with the seafoam shorts, a towel and a water bottle"
          loading="lazy"
          decoding="async"
          data-zoom
        />
      </figure>
    </section>
  )
}

/** A single centred line, large and quiet (after John Hardy's quotes) */
export function Quote() {
  return (
    <figure className="quote wrap">
      <blockquote data-split>“Swim is our summer, our comfort and our confidence.”</blockquote>
      <figcaption className="eyebrow" data-reveal>
        Solae, collection 01
      </figcaption>
    </figure>
  )
}
