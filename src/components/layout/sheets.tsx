import { useUI } from '@/app/ui'
import { Button } from '@/components/ui/button'
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from '@/components/ui/sheet'
import { SETS } from '@/data/sets'

const panel =
  'w-full gap-0 bg-[var(--bg)] p-0 text-berry shadow-[-40px_0_80px_-40px_rgba(107,31,74,.25)] data-[side=right]:w-full data-[side=right]:border-l-0 data-[side=right]:sm:max-w-[460px] sm:rounded-l-[28px] data-open:animate-sheet-in data-closed:animate-sheet-out'

export function SizeGuideSheet() {
  const { sheet, closeSheet } = useUI()
  return (
    <Sheet open={sheet === 'size'} onOpenChange={(o) => !o && closeSheet()}>
      <SheetContent className={panel} data-lenis-prevent>
        <SheetHeader className="px-8 pt-9 pb-2">
          <p className="eyebrow">fit</p>
          <SheetTitle className="h2 mt-2 !text-[34px]">size guide</SheetTitle>
          <SheetDescription className="sr-only">How to measure before Collection 01 launches</SheetDescription>
        </SheetHeader>
        <div className="flex flex-col gap-5 overflow-auto px-8 py-6 text-[15px]">
          <p className="rounded-[18px] bg-[var(--panel)] p-5 font-serif text-[19px] leading-snug italic">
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
  return (
    <Sheet open={sheet === 'bag'} onOpenChange={(o) => !o && closeSheet()}>
      <SheetContent className={panel} data-lenis-prevent>
        <SheetHeader className="px-8 pt-9 pb-2">
          <p className="eyebrow">bag (0)</p>
          <SheetTitle className="h2 mt-2 !text-[34px]">your bag</SheetTitle>
          <SheetDescription className="sr-only">Your bag is empty until launch</SheetDescription>
        </SheetHeader>
        <div className="flex flex-1 flex-col justify-center gap-5 px-8 py-6 text-[15px]">
          <div className="mb-2 overflow-hidden rounded-[22px]" style={{ background: SETS[0].tint }}>
            <img src={SETS[0].photo} alt="" className="mx-auto aspect-[4/3] w-full object-cover object-[50%_35%]" />
          </div>
          <p className="font-serif text-[24px] leading-snug italic">your bag is waiting for april.</p>
          <p>Collection 01 arrives in April 2027. Join the waitlist and we will tell you the moment it opens.</p>
          <Button className="mt-1 self-start" onClick={() => openSheet('waitlist')}>
            join the waitlist
          </Button>
        </div>
      </SheetContent>
    </Sheet>
  )
}
