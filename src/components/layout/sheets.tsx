import { useUI } from '@/app/ui'
import { BagView } from '@/components/sections/bag-view'
import { QuickView } from '@/components/sections/quick-view'
import { getSet } from '@/data/sets'
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from '@/components/ui/sheet'

const panel =
  'w-full gap-0 bg-[var(--bg)] p-0 text-foreground shadow-[-40px_0_80px_-40px_rgba(107,31,74,.25)] data-[side=right]:w-full data-[side=right]:border-l-0 data-[side=right]:sm:max-w-[460px] data-open:animate-sheet-in data-closed:animate-sheet-out'

export function SizeGuideSheet() {
  const { sheet, closeSheet } = useUI()
  return (
    <Sheet open={sheet === 'size'} onOpenChange={(o) => !o && closeSheet()}>
      <SheetContent className={panel} data-lenis-prevent>
        <SheetHeader className="px-8 pt-9 pb-2">
          <p className="eyebrow">Fit</p>
          <SheetTitle className="h2 mt-2">Size guide</SheetTitle>
          <SheetDescription className="sr-only">How to measure before Collection 01 launches</SheetDescription>
        </SheetHeader>
        <div className="flex flex-col gap-5 overflow-auto px-8 py-6 text-[15px]">
          <p className="bg-[var(--sand)] p-5 font-serif text-[19px] leading-snug italic">
            The full size chart arrives with Collection 01.
          </p>
          <p>Until then, here is how to measure, so you are ready on launch day.</p>
          <ol className="measure">
            <li><span>Bust</span>Around the fullest part, keeping the tape level.</li>
            <li><span>Waist</span>Around the narrowest part of your middle.</li>
            <li><span>Hips</span>Around the widest part, feet together.</li>
            <li><span>Torso</span>From the top of one shoulder, between your legs and back up to the same shoulder.</li>
          </ol>
          <p className="text-[13.5px] text-foreground/60">Between sizes? We will share fit notes for every set at launch.</p>
        </div>
      </SheetContent>
    </Sheet>
  )
}

const bagPanel =
  'w-full gap-0 bg-[var(--bg)] p-0 text-foreground shadow-[-40px_0_80px_-40px_rgba(107,31,74,.25)] data-[side=right]:w-full data-[side=right]:border-l-0 data-[side=right]:sm:max-w-[min(880px,94vw)] data-open:animate-sheet-in data-closed:animate-sheet-out'

/** The bag drawer: wide, after Acme Cups' cart. Opens whenever a set is added. */
export function BagSheet() {
  const { sheet, closeSheet } = useUI()
  return (
    <Sheet open={sheet === 'bag'} onOpenChange={(o) => !o && closeSheet()}>
      <SheetContent className={bagPanel} showCloseButton={false}>
        <SheetTitle className="sr-only">Your bag</SheetTitle>
        <SheetDescription className="sr-only">Sets in your bag, the subtotal and checkout</SheetDescription>
        <BagView />
      </SheetContent>
    </Sheet>
  )
}

const quickPanel =
  'w-full gap-0 bg-[var(--bg)] p-0 text-foreground shadow-[-40px_0_80px_-40px_rgba(107,31,74,.25)] data-[side=right]:w-full data-[side=right]:border-l-0 data-[side=right]:sm:max-w-[480px] data-open:animate-sheet-in data-closed:animate-sheet-out'

/** Quick view: a set in a drawer from the right, over a grey veil (after John Hardy) */
export function QuickViewSheet() {
  const { sheet, closeSheet, quickSlug } = useUI()
  const set = getSet(quickSlug ?? undefined)
  return (
    <Sheet open={sheet === 'quick' && !!set} onOpenChange={(o) => !o && closeSheet()}>
      <SheetContent className={quickPanel} showCloseButton={false} overlayClassName="bg-[rgba(40,30,36,.38)]">
        {set && <QuickView key={set.slug} set={set} />}
      </SheetContent>
    </Sheet>
  )
}
