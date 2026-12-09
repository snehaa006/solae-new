import { Minus, Plus } from 'lucide-react'
import { useBag } from '@/app/bag'
import { TransitionLink } from '@/app/transition'
import { useUI } from '@/app/ui'
import { Stage } from '@/components/brand/stage'
import { Button, Roll } from '@/components/ui/button'
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from '@/components/ui/sheet'
import { formatPrice, SETS } from '@/data/sets'

const panel =
  'w-full gap-0 bg-[var(--bg)] p-0 text-berry shadow-[-40px_0_80px_-40px_rgba(107,31,74,.25)] data-[side=right]:w-full data-[side=right]:border-l-0 data-[side=right]:sm:max-w-[460px] data-open:animate-sheet-in data-closed:animate-sheet-out'

export function SizeGuideSheet() {
  const { sheet, closeSheet } = useUI()
  return (
    <Sheet open={sheet === 'size'} onOpenChange={(o) => !o && closeSheet()}>
      <SheetContent className={panel} data-lenis-prevent>
        <SheetHeader className="px-8 pt-9 pb-2">
          <p className="eyebrow">fit</p>
          <SheetTitle className="h2 mt-2 !text-[40px]">size guide</SheetTitle>
          <SheetDescription className="sr-only">How to measure before Collection 01 launches</SheetDescription>
        </SheetHeader>
        <div className="flex flex-col gap-5 overflow-auto px-8 py-6 text-[15px]">
          <p className="rounded-[var(--r)] bg-[var(--sand)] p-5 font-serif text-[20px] leading-snug italic">
            The full size chart arrives with Collection 01.
          </p>
          <p>Until then, here is how to measure, so you are ready on launch day.</p>
          <ol className="measure">
            <li><span>bust</span>Around the fullest part, keeping the tape level.</li>
            <li><span>waist</span>Around the narrowest part of your middle.</li>
            <li><span>hips</span>Around the widest part, feet together.</li>
            <li><span>torso</span>From the top of one shoulder, between your legs and back up to the same shoulder.</li>
          </ol>
          <p className="text-[13.5px] text-berry/60">Between sizes? We will share fit notes for every set at launch.</p>
        </div>
      </SheetContent>
    </Sheet>
  )
}

export function BagSheet() {
  const { sheet, closeSheet, openSheet } = useUI()
  const { items, count, subtotal, setQty, remove } = useBag()
  return (
    <Sheet open={sheet === 'bag'} onOpenChange={(o) => !o && closeSheet()}>
      <SheetContent className={panel} data-lenis-prevent>
        <SheetHeader className="px-8 pt-9 pb-4">
          <p className="eyebrow">bag ({count})</p>
          <SheetTitle className="h2 mt-2 !text-[40px]">your bag</SheetTitle>
          <SheetDescription className="sr-only">Sets in your bag</SheetDescription>
        </SheetHeader>

        {items.length === 0 ? (
          <div className="flex flex-1 flex-col justify-center gap-5 px-8 py-6 text-[15px]">
            <div className="relative aspect-[4/3] overflow-hidden rounded-[var(--r)]">
              <Stage set={SETS[0]} alt="" className="absolute inset-0" />
            </div>
            <p className="font-serif text-[26px] leading-snug italic">your bag is empty, for now.</p>
            <p className="text-berry/75">Four colourways, one feeling. Find the set that is yours.</p>
            <Button asChild className="self-start">
              <TransitionLink to="/sets">
                <Roll>Shop the sets</Roll>
              </TransitionLink>
            </Button>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-auto px-8">
              {items.map((it) => (
                <div className="bagline" key={it.slug + it.size}>
                  <div className="bagline__img">
                    <Stage set={it.set} alt="" bare />
                  </div>
                  <div>
                    <p className="bagline__name">the {it.set.name.toLowerCase()} set</p>
                    <p className="bagline__meta">one-piece + shorts · size {it.size}</p>
                    <div className="qty">
                      <button type="button" aria-label="One less" onClick={() => setQty(it.slug, it.size, it.qty - 1)}>
                        <Minus />
                      </button>
                      <span aria-live="polite">{it.qty}</span>
                      <button type="button" aria-label="One more" onClick={() => setQty(it.slug, it.size, it.qty + 1)}>
                        <Plus />
                      </button>
                    </div>
                  </div>
                  <div className="bagline__end">
                    <span>{formatPrice(it.qty * it.set.price)}</span>
                    <button type="button" onClick={() => remove(it.slug, it.size)}>
                      remove
                    </button>
                  </div>
                </div>
              ))}
            </div>
            <div className="grid gap-4 border-t border-[var(--line)] px-8 pt-6 pb-8">
              <div className="flex items-baseline justify-between">
                <span className="eyebrow eyebrow--ink">subtotal</span>
                <span className="font-serif text-[24px]">{formatPrice(subtotal)}</span>
              </div>
              <p className="text-[13px] text-berry/65">
                Checkout opens with Collection 01 in April 2027. Join the waitlist and we will save your bag.
              </p>
              <Button onClick={() => openSheet('waitlist')}>
                <Roll>Join the waitlist</Roll>
              </Button>
              <Button disabled variant="outline">
                Checkout opens April 2027
              </Button>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  )
}
