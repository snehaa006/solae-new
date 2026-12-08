import { TransitionLink } from '@/app/transition'
import { useUI } from '@/app/ui'
import { Icon } from '@/components/brand/icon'
import { Button } from '@/components/ui/button'
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from '@/components/ui/sheet'

const panel =
  'w-full gap-0 bg-cream p-0 text-berry shadow-[-30px_0_60px_-30px_rgba(107,31,74,.3)] data-[side=right]:w-full data-[side=right]:border-l-0 data-[side=right]:sm:max-w-[460px] data-open:animate-sheet-in data-closed:animate-sheet-out'

export function SizeGuideSheet() {
  const { sheet, closeSheet } = useUI()
  return (
    <Sheet open={sheet === 'size'} onOpenChange={(o) => !o && closeSheet()}>
      <SheetContent className={panel} data-lenis-prevent>
        <SheetHeader className="border-b px-7 py-6">
          <SheetTitle>Size guide</SheetTitle>
          <SheetDescription className="sr-only">How to measure before Collection 01 launches</SheetDescription>
        </SheetHeader>
        <div className="flex flex-col gap-4 overflow-auto p-7 text-[0.95rem]">
          <p className="sheet-big">The full size chart arrives with Collection 01.</p>
          <p>Until then, here is how to measure so you are ready on launch day.</p>
          <ol className="measure">
            <li><span>Bust</span>Around the fullest part, keeping the tape level.</li>
            <li><span>Waist</span>Around the narrowest part of your middle.</li>
            <li><span>Hips</span>Around the widest part, feet together.</li>
            <li><span>Torso</span>From the top of one shoulder, between your legs and back up to the same shoulder.</li>
          </ol>
          <p className="text-[0.85rem] text-berry-soft">Between sizes? We will share fit notes for every set at launch.</p>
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
        <SheetHeader className="border-b px-7 py-6">
          <SheetTitle>Your bag</SheetTitle>
          <SheetDescription className="sr-only">Your bag is empty until launch</SheetDescription>
        </SheetHeader>
        <div className="flex flex-1 flex-col items-start justify-center gap-4 p-7 text-[0.95rem]">
          <Icon name="crab" className="sheet-crab" />
          <p className="sheet-big">Your bag is waiting for April.</p>
          <p>Collection 01 lands in April 2027. Join the waitlist and we will tell you the moment it opens.</p>
          <Button variant="coral" size="lg" asChild>
            <TransitionLink to="/#waitlist" label="Join the waitlist">
              <span className="relative">Join the waitlist</span>
            </TransitionLink>
          </Button>
        </div>
      </SheetContent>
    </Sheet>
  )
}
