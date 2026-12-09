import { useState } from 'react'
import { ChevronLeft, ChevronRight, ShoppingBag } from 'lucide-react'
import { TransitionLink } from '@/app/transition'
import { useUI } from '@/app/ui'
import { useAddToBag } from '@/components/sections/product-card'
import { formatPrice, SIZES, type SwimSet } from '@/data/sets'
import { cn } from '@/lib/utils'

type Props = { set: SwimSet; eager?: boolean; dim?: boolean }

/**
 * A set as Almada shows a piece: a tall picture on a quiet ground, a small
 * tag in the corner, the name on the left and the price on the right, and a
 * grey line underneath. Pointing at it zooms the picture slowly (after John
 * Hardy), brings in arrows to page through the pictures, a "Quick view" bar
 * along the foot of the picture, and the sizes in place of the name: a size
 * goes straight into the bag.
 */
export function ShopCard({ set, eager, dim }: Props) {
  const { openQuick } = useUI()
  const addToBag = useAddToBag()
  const pics = [set.photo, set.scene, ...(set.detail ? [set.detail] : [])]
  const [i, setI] = useState(0)
  const href = `/sets/${set.slug}`
  const step = (d: number) => setI((n) => (n + d + pics.length) % pics.length)

  return (
    <li className={cn('scard', dim && 'is-dim')} onMouseLeave={() => setI(0)}>
      <div className="scard__media">
        <TransitionLink to={href} className="scard__link" tabIndex={-1} aria-hidden="true">
          {pics.map((p, k) => (
            <img
              key={p.src}
              className={cn('scard__img', k === i && 'is-on')}
              src={p.src}
              alt=""
              loading={eager && k === 0 ? 'eager' : 'lazy'}
              decoding="async"
            />
          ))}
        </TransitionLink>

        <div className="scard__corner" aria-hidden="true">
          {set.tag && <span className="scard__tag">{set.tag}</span>}
          <span className="scard__dots">
            <i style={{ background: set.color }} />
            <i style={{ background: set.ink }} />
          </span>
        </div>

        {pics.length > 1 && (
          <>
            <button type="button" className="scard__arrow scard__arrow--prev" aria-label="Previous picture" onClick={() => step(-1)}>
              <ChevronLeft strokeWidth={1.3} />
            </button>
            <button type="button" className="scard__arrow scard__arrow--next" aria-label="Next picture" onClick={() => step(1)}>
              <ChevronRight strokeWidth={1.3} />
            </button>
          </>
        )}

        <button
          type="button"
          className="scard__quick"
          aria-label={`Quick view: the ${set.name} set`}
          onClick={() => openQuick(set.slug)}
        >
          <span className="scard__quick-text">Quick view</span>
          <ShoppingBag className="scard__quick-icon" strokeWidth={1.4} aria-hidden="true" />
        </button>
      </div>

      <div className="scard__cap">
        <div className="scard__row">
          <h3 className="scard__name">
            <TransitionLink to={href}>The {set.name} set</TransitionLink>
          </h3>
          <div className="scard__sizes" role="group" aria-label={`Add the ${set.name} set to your bag in a size`}>
            {SIZES.map((sz) => (
              <button key={sz} type="button" aria-label={`Add size ${sz} to bag`} onClick={() => addToBag(set, sz)}>
                {sz}
              </button>
            ))}
          </div>
          <p className="scard__price">{formatPrice(set.price)}</p>
        </div>
        <p className="scard__sub">
          {set.name}, with {set.inkName.toLowerCase()} print
        </p>
      </div>
    </li>
  )
}

/** Sets in rows, three, four or six across */
export function ShopGrid({
  sets,
  cols = 4,
  eager,
  dim,
}: {
  sets: SwimSet[]
  cols?: 3 | 4 | 6
  eager?: boolean
  dim?: (s: SwimSet) => boolean
}) {
  return (
    <ul className={cn('sgrid', `sgrid--${cols}`)}>
      {sets.map((s, i) => (
        <ShopCard key={s.slug} set={s} eager={eager && i < cols} dim={dim?.(s)} />
      ))}
    </ul>
  )
}
