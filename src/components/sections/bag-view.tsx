import { useState } from 'react'
import { Minus, Plus } from 'lucide-react'
import { useBag } from '@/app/bag'
import { TransitionLink } from '@/app/transition'
import { useUI } from '@/app/ui'
import { Sun } from '@/components/brand/sun'
import { formatPrice, SETS, type Size } from '@/data/sets'
import { cn } from '@/lib/utils'

/** Rectangular – 1 + stepper (after Acme Cups) */
export function QtyBox({ value, onChange, label }: { value: number; onChange: (n: number) => void; label: string }) {
  return (
    <div className="qtybox" role="group" aria-label={label}>
      <button type="button" aria-label="One less" onClick={() => onChange(value - 1)} disabled={value <= 1}>
        <Minus strokeWidth={1.3} />
      </button>
      <span aria-live="polite">{value}</span>
      <button type="button" aria-label="One more" onClick={() => onChange(value + 1)} disabled={value >= 9}>
        <Plus strokeWidth={1.3} />
      </button>
    </div>
  )
}

/**
 * The bag (after Acme Cups' cart drawer): a big title with its count, a bar
 * that fills as colourways are added, the lines with steppers, two more sets
 * to add in the size already chosen, a note, then the subtotal and checkout.
 * Used in the drawer and on /bag.
 */
export function BagView({ page }: { page?: boolean }) {
  const { closeSheet, openSheet } = useUI()
  const { items, count, subtotal, setQty, remove, add, lastSize, note, setNote } = useBag()
  const [noteOpen, setNoteOpen] = useState(!!note)
  // only Collection 01 counts toward the whole collection, not the placeholder colourways
  const colourways = new Set(items.map((i) => i.slug).filter((slug) => SETS.some((s) => s.slug === slug))).size
  const size: Size = lastSize ?? 'M'
  const recs = SETS.filter((s) => !items.some((i) => i.slug === s.slug)).slice(0, items.length ? 2 : 4)

  return (
    <div className={cn('bagv', page && 'bagv--page')}>
      {!page && (
        <div className="bagv__bar">
          {count > 0 && (
            <TransitionLink to="/bag" onClick={closeSheet}>
              View bag page
            </TransitionLink>
          )}
          <button type="button" onClick={closeSheet}>
            [ Close ]
          </button>
        </div>
      )}

      <div className="bagv__scroll" data-lenis-prevent={page ? undefined : true}>
        <div className="bagv__row bagv__top">
          <h2 className="bagv__title">
            Bag<sup>[{count}]</sup>
          </h2>
          <div className="bagv__meter">
            <div className="meter" aria-hidden="true">
              <span style={{ width: `${(colourways / SETS.length) * 100}%` }} />
            </div>
            <p>
              {colourways === 0
                ? 'Four colourways to start. Pick the one that is yours.'
                : colourways === SETS.length
                  ? 'All four colourways. The whole of Collection 01.'
                  : `${colourways} of ${SETS.length} colourways. ${SETS.length - colourways} more makes the whole collection.`}
            </p>
          </div>
          <p className="bagv__aside">Every set arrives folded in its own Solae swim pouch, ready for the beach bag.</p>
        </div>

        {items.length === 0 && (
          <div className="bagv__row">
            <span />
            <div className="bagv__empty">
              <p>Your bag is empty, for now.</p>
              <TransitionLink to="/sets" className="pill" onClick={closeSheet}>
                Shop the sets
              </TransitionLink>
            </div>
          </div>
        )}

        {items.map((it) => (
          <div className="bagv__row bline" key={it.slug + it.size}>
            <TransitionLink to={`/sets/${it.slug}`} className="bline__img" onClick={closeSheet} tabIndex={-1} aria-hidden="true">
              <img src={it.set.photo.src} alt="" />
            </TransitionLink>
            <div className="bline__body">
              <div className="bline__info">
                <TransitionLink to={`/sets/${it.slug}`} className="bline__name" onClick={closeSheet}>
                  The {it.set.name} set
                </TransitionLink>
                <p>{it.set.name}, with {it.set.inkName.toLowerCase()} print</p>
                <p>Size {it.size}</p>
              </div>
              <QtyBox
                value={it.qty}
                onChange={(n) => setQty(it.slug, it.size, n)}
                label={`Quantity of the ${it.set.name} set, size ${it.size}`}
              />
              <div className="bline__end">
                <span>{formatPrice(it.qty * it.set.price)}</span>
                <button type="button" onClick={() => remove(it.slug, it.size)}>
                  Remove
                </button>
              </div>
            </div>
          </div>
        ))}

        {recs.length > 0 && (
          <div className="bagv__row bagv__recs">
            <p className="bagv__label">{items.length ? 'You may also like' : 'Collection 01'}</p>
            <div className={cn('mini', recs.length > 2 && 'mini--4')}>
              {recs.map((s) => (
                <div className="mini__cell" key={s.slug}>
                  <TransitionLink to={`/sets/${s.slug}`} className="mini__link" onClick={closeSheet}>
                    <span className="mini__name">The {s.name} set</span>
                    <span className="mini__sub">{s.name}</span>
                    <span className="mini__img">
                      <img src={s.photo.src} alt="" loading="lazy" />
                    </span>
                  </TransitionLink>
                  {items.length > 0 && (
                    <button type="button" className="mini__add" onClick={() => add(s.slug, size)}>
                      <span>Add size {size}</span>
                      <span>{formatPrice(s.price)}</span>
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {items.length > 0 && (
          <div className="bagv__row bagv__note">
            <span />
            <div className={cn('bnote', noteOpen && 'is-open')}>
              <button type="button" className="bnote__toggle" aria-expanded={noteOpen} onClick={() => setNoteOpen((o) => !o)}>
                <span>Add a note</span>
                <span aria-hidden="true">[{noteOpen ? '−' : '+'}]</span>
              </button>
              {noteOpen && (
                <textarea
                  aria-label="A note for your order"
                  placeholder="A gift note, or anything we should know."
                  value={note}
                  maxLength={400}
                  onChange={(e) => setNote(e.target.value)}
                />
              )}
            </div>
          </div>
        )}
      </div>

      {items.length > 0 && (
        <div className="bagv__row bagv__foot">
          <Sun className="bagv__sun" />
          <div className="bagv__sum">
            <div className="bagv__total">
              <span>Subtotal</span>
              <span>
                {formatPrice(subtotal)}
                <small>Before delivery</small>
              </span>
            </div>
            <p>Delivery and taxes are worked out at checkout. Checkout opens with Collection 01 in April 2027.</p>
            <div className="bagv__ctas">
              <button type="button" className="bagv__checkout" disabled>
                Checkout · April 2027
              </button>
              <button type="button" className="bagv__wait" onClick={() => openSheet('waitlist')}>
                Join the waitlist
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
