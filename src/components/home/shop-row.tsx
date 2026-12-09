import { TransitionLink } from '@/app/transition'
import { ProductCard } from '@/components/sections/product-card'
import { SETS, type SwimSet } from '@/data/sets'
import { cn } from '@/lib/utils'

type Props = { eyebrow?: string; title?: React.ReactNode; sets?: SwimSet[]; all?: boolean; id?: string }

/** A small heading row, then the sets edge to edge (after Almada's product bands) */
export function ShopRow({
  eyebrow = 'Collection 01',
  title = (
    <>
      the launch <em>sets</em>
    </>
  ),
  sets = SETS,
  all = true,
  id,
}: Props) {
  return (
    <section className="shop" id={id}>
      <div className="shop__head wrap" data-reveal>
        <div>
          <p className="eyebrow">{eyebrow}</p>
          <h2 className="h2">{title}</h2>
        </div>
        {all && (
          <TransitionLink to="/sets" className="link">
            Shop all ({SETS.length})
          </TransitionLink>
        )}
      </div>
      <div className={cn('band', sets.length === 3 && 'band--3')}>
        {sets.map((s) => (
          <ProductCard key={s.slug} set={s} />
        ))}
      </div>
    </section>
  )
}
