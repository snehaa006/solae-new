import poolside from '@/assets/photos/poolside.webp'
import { TransitionLink } from '@/app/transition'
import { ProductCard } from '@/components/sections/product-card'
import { SETS, type SwimSet } from '@/data/sets'
import { cn } from '@/lib/utils'

type Props = { label?: string; sets?: SwimSet[]; featured?: boolean; all?: boolean; className?: string }

/** Small centred label, "see all", then tiles; with `featured`, a tall styled shot sits in the middle (after ma:nyo) */
export function ProductGrid({ label = 'new in · collection 01', sets = SETS, featured, all = true, className }: Props) {
  const mid = Math.ceil(sets.length / 2)
  return (
    <section className={cn('grid-sec wrap', className)}>
      <div className="grid-sec__head" data-reveal>
        <span />
        <p className="eyebrow">{label}</p>
        {all ? (
          <TransitionLink to="/sets" className="eyebrow grid-sec__all">
            see all
          </TransitionLink>
        ) : (
          <span />
        )}
      </div>
      <div className={cn('grid-sec__grid', featured ? 'grid-sec__grid--feat' : `grid-sec__grid--${sets.length}`)}>
        {sets.slice(0, featured ? mid : sets.length).map((s) => (
          <ProductCard key={s.slug} set={s} />
        ))}
        {featured && (
          <TransitionLink to="/sets/coral-pink" className="feat" data-reveal>
            <img
              src={poolside}
              alt="The coral pink set folded on a white towel at the edge of a pool"
              width={900}
              height={1125}
              loading="lazy"
              decoding="async"
              data-zoom
            />
            <span className="feat__tag">
              <span className="feat__word">poolside</span>
              <span className="eyebrow">the coral pink set, styled</span>
            </span>
          </TransitionLink>
        )}
        {featured && sets.slice(mid).map((s) => <ProductCard key={s.slug} set={s} />)}
      </div>
    </section>
  )
}
