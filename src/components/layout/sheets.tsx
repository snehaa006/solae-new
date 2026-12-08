import { TransitionLink } from '@/app/transition'
import { useUI } from '@/app/ui'
import { Sketch } from '@/components/art/sketch'
import { Button } from '@/components/ui/button'
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from '@/components/ui/sheet'

const panel =
  'w-full gap-0 bg-cream p-0 text-berry shadow-[-40px_0_80px_-40px_rgba(107,31,74,.25)] data-[side=right]:w-full data-[side=right]:border-l-0 data-[side=right]:sm:max-w-[480px] data-open:animate-sheet-in data-closed:animate-sheet-out'

export function SizeGuideSheet() {
  const { sheet, closeSheet } = useUI()
  return (
    <Sheet open={sheet === 'size'} onOpenChange={(o) => !o && closeSheet()}>
      <SheetContent className={panel} data-lenis-prevent>
        <SheetHeader className="border-b border-[var(--line)] px-8 pt-8 pb-6">
          <p className="label">Fit</p>
          <SheetTitle className="sheet-title mt-3">Size guide</SheetTitle>
          <SheetDescription className="sr-only">How to measure before Collection 01 launches</SheetDescription>
        </SheetHeader>
        <div className="flex flex-col gap-5 overflow-auto px-8 py-7 text-[15px]">
          <p className="font-serif text-[22px] leading-snug">The full size chart arrives with Collection 01.</p>
          <p>Until then, here is how to measure, so you are ready on launch day.</p>
          <ol className="measure">
            <li><span>Bust</span>Around the fullest part, keeping the tape level.</li>
            <li><span>Waist</span>Around the narrowest part of your middle.</li>
            <li><span>Hips</span>Around the widest part, feet together.</li>
            <li><span>Torso</span>From the top of one shoulder, between your legs and back up to the same shoulder.</li>
          </ol>
          <p className="text-[13.5px] text-berry-soft">Between sizes? We will share fit notes for every set at launch.</p>
        </div>
      </SheetContent>
    </Sheet>
  )
}

export function BagSheet() {
  const { sheet, closeSheet } = useUI()
  return (
    <Sheet open={sheet === 'bag'} onOpenChange={(o) => !o && closeSheet()}>
      <SheetContent className={panel} data-lenis-prevent>
        <SheetHeader className="border-b border-[var(--line)] px-8 pt-8 pb-6">
          <p className="label">Bag (0)</p>
          <SheetTitle className="sheet-title mt-3">Your bag</SheetTitle>
          <SheetDescription className="sr-only">Your bag is empty until launch</SheetDescription>
        </SheetHeader>
        <div className="flex flex-1 flex-col justify-center gap-5 px-8 py-7 text-[15px]">
          <div className="tile mb-4 aspect-[4/3] w-full" style={{ '--tint': 'var(--color-shell)' } as React.CSSProperties}>
            <Sketch piece="set" className="!w-[38%]" weight={1.1} />
          </div>
          <p className="font-serif text-[24px] leading-snug">Your bag is waiting for April.</p>
          <p>Collection 01 arrives in April 2027. Join the waitlist and we will tell you the moment it opens.</p>
          <Button asChild className="mt-2 self-start">
            <TransitionLink to="/#waitlist">Join the waitlist</TransitionLink>
          </Button>
        </div>
      </SheetContent>
    </Sheet>
  )
}
