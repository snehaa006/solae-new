import { useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { TransitionLink } from '@/app/transition'
import { useUI } from '@/app/ui'
import { useAddToBag } from '@/components/sections/product-card'
import { SheetClose, SheetDescription, SheetTitle } from '@/components/ui/sheet'
import { ALL_SETS, formatPrice, SIZES, type Size, type SwimSet } from '@/data/sets'
import { cn } from '@/lib/utils'

/**
 * The quick view drawer (after John Hardy): the pictures at the top, then
 * the name and price, the colourways, the sizes in small boxes, the size
 * guide, a wide "Add to bag" bar and a short list of details.
 */
export function QuickView({ set }: { set: SwimSet }) {
  const { openQuick, openSheet, closeSheet } = useUI()
  const addToBag = useAddToBag()
  const [size, setSize] = useState<Size | null>(null)
  const [nudge, setNudge] = useState(0)
  const [pic, setPic] = useState(0)
  const track = useRef<HTMLDivElement>(null)
  const pics = [set.photo, set.scene, ...(set.detail ? [set.detail] : [])]

  const go = (n: number) => {
    const el = track.current
    if (!el) return
    const next = (n + pics.length) % pics.length
    el.scrollTo({ left: next * el.clientWidth, behavior: 'smooth' })
  }

  const add = () => {
    if (!size) return setNudge((n) => n + 1)
    addToBag(set, size)
  }

  const details = [
    ['Style no', `SOL-${set.no}-${set.slug.toUpperCase()}`],
    ['One-piece', set.name],
    ['Print', `${set.inkName} crabs, stingrays and palms`],
    ['In the set', 'One-piece, matching shorts, swim pouch'],
    ['Arrives', 'April 2027'],
  ]

  return (
    <div className="qv" data-lenis-prevent>
      <SheetClose className="qv__close" aria-label="Close quick view">
        <X strokeWidth={1.3} />
      </SheetClose>

      <div className="qv__gallery">
        <div
          className="qv__track"
          ref={track}
          onScroll={(e) => {
            const el = e.currentTarget
            setPic(Math.round(el.scrollLeft / Math.max(1, el.clientWidth)))
          }}
        >
          {pics.map((p, i) => (
            <img key={p.src} src={p.src} alt={p.alt} loading={i === 0 ? 'eager' : 'lazy'} decoding="async" />
          ))}
        </div>
        {pics.length > 1 && (
          <>
            <button type="button" className="qv__arrow qv__arrow--prev" aria-label="Previous picture" onClick={() => go(pic - 1)}>
              <ChevronLeft strokeWidth={1.3} />
            </button>
            <button type="button" className="qv__arrow qv__arrow--next" aria-label="Next picture" onClick={() => go(pic + 1)}>
              <ChevronRight strokeWidth={1.3} />
            </button>
            <p className="qv__count" aria-live="polite">
              {pic + 1} / {pics.length}
            </p>
          </>
        )}
      </div>

      <div className="qv__body">
        {set.tag && <p className="qv__tag">{set.tag}</p>}
        <SheetTitle className="qv__title font-serif text-[25px] text-foreground">The {set.name} set</SheetTitle>
        <SheetDescription className="sr-only">
          Quick view of the {set.name} set: choose a size and add it to your bag
        </SheetDescription>
        <p className="qv__price">{formatPrice(set.price)}</p>
        <p className="qv__lede">{set.lede}</p>

        <div className="qv__field">
          <p className="qv__label">
            Colour: <span>{set.name}</span>
          </p>
          <div className="qv__swatches" role="group" aria-label="Colourway">
            {ALL_SETS.map((s) => (
              <button
                key={s.slug}
                type="button"
                style={{ background: s.color }}
                aria-label={s.name}
                aria-pressed={s.slug === set.slug}
                onClick={() => openQuick(s.slug)}
              />
            ))}
          </div>
        </div>

        <div className="qv__field">
          <p className="qv__label" aria-live="polite">
            Size: <span>{size ?? (nudge ? 'Choose a size' : 'XS to XL')}</span>
          </p>
          <div key={nudge} className={cn('qv__sizes', nudge > 0 && !size && 'is-nudge')} role="group" aria-label="Size">
            {SIZES.map((s) => (
              <button key={s} type="button" aria-pressed={size === s} onClick={() => setSize(s)}>
                {s}
              </button>
            ))}
          </div>
          <button type="button" className="qv__guide" onClick={() => openSheet('size')}>
            Size guide
          </button>
        </div>

        <button type="button" className="qv__add" onClick={add}>
          Add to bag
        </button>

        <dl className="qv__details">
          {details.map(([k, v]) => (
            <div key={k}>
              <dt>{k}:</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>

        <TransitionLink to={`/sets/${set.slug}`} className="qv__more" onClick={() => closeSheet()}>
          View full details
        </TransitionLink>
      </div>
    </div>
  )
}
