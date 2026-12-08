import { ArrowRight } from 'lucide-react'
import { TransitionLink } from '@/app/transition'
import { Swoosh } from '@/components/brand/swoosh'
import { ProductCard } from '@/components/sections/product-card'
import { SETS, type SwimSet } from '@/data/sets'

type Props = { title?: string; sub?: string; sets?: SwimSet[]; all?: boolean }

/** Heading with the sun-swoosh, then a row of product tiles */
export function ShopRow({ title = 'shop collection 01', sub = 'one-piece + matching shorts, in four colourways', sets = SETS, all = true }: Props) {
  return (
    <section className="shop wrap">
      <div className="shop__head" data-reveal>
        <div>
          <h2 className="h2 shop__title">
            {title} <Swoosh />
          </h2>
          <p className="shop__sub">{sub}</p>
        </div>
        {all && (
          <TransitionLink to="/sets" className="arrow-link">
            view all <ArrowRight />
          </TransitionLink>
        )}
      </div>
      <div className={`shop__row shop__row--${sets.length}`}>
        {sets.map((s) => (
          <ProductCard key={s.slug} set={s} />
        ))}
      </div>
    </section>
  )
}
