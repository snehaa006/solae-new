import { TransitionLink } from '@/app/transition'
import { ProductCard } from '@/components/sections/product-card'
import { SETS, type SwimSet } from '@/data/sets'
import { cn } from '@/lib/utils'

type Props = { eyebrow?: string; title?: React.ReactNode; sets?: SwimSet[]; all?: boolean; stack?: boolean; id?: string }

/** Heading row, then the product grid (after the ma:nyo "new products" row) */
export function ShopRow({
  eyebrow = 'collection 01',
  title = (
    <>
      the launch <em>sets</em>
    </>
  ),
  sets = SETS,
  all = true,
  stack,
  id,
}: Props) {
  return (
    <section className="shop wrap" id={id}>
      <div className="shop__head" data-reveal>
        <div>
          <p className="eyebrow">{eyebrow}</p>
          <h2 className="h2">{title}</h2>
        </div>
        {all && (
          <TransitionLink to="/sets" className="link">
            shop all ({SETS.length}) 
          </TransitionLink>
        )}
      </div>
      <div className={cn('grid', sets.length === 3 && 'grid--3', stack && 'grid--stack')}>
        {sets.map((s) => (
          <ProductCard key={s.slug} set={s} />
        ))}
      </div>
    </section>
  )
}
