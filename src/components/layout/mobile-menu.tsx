import type { CSSProperties } from 'react'
import { X } from 'lucide-react'
import { useBag } from '@/app/bag'
import { TransitionLink } from '@/app/transition'
import { useUI } from '@/app/ui'
import { Logo } from '@/components/brand/logo'
import { Stage } from '@/components/brand/stage'
import { Sheet, SheetClose, SheetContent, SheetDescription, SheetTitle } from '@/components/ui/sheet'
import { SETS } from '@/data/sets'

const i = (n: number) => ({ '--i': n }) as CSSProperties

export function MobileMenu() {
  const { menuOpen, setMenuOpen, openSheet } = useUI()
  const { count } = useBag()
  return (
    <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
      <SheetContent
        id="menu"
        side="top"
        showCloseButton={false}
        showOverlay={false}
        className="menu z-[95] gap-0 border-0 shadow-none data-[side=top]:h-svh data-[side=top]:border-0 data-open:animate-menu-in data-closed:animate-menu-out"
      >
        <SheetTitle className="sr-only">Menu</SheetTitle>
        <SheetDescription className="sr-only">Site navigation</SheetDescription>
        <div className="menu__bar">
          <SheetClose className="menu__close" aria-label="Close menu">
            <X strokeWidth={1.4} />
          </SheetClose>
          <Logo />
          <span className="w-10" />
        </div>
        <nav className="menu__nav" aria-label="Mobile">
          <TransitionLink to="/" style={i(0)}>
            home <span className="num">01</span>
          </TransitionLink>
          <TransitionLink to="/sets" style={i(1)}>
            shop the sets <span className="num">02</span>
          </TransitionLink>
          <TransitionLink to="/sets#colourways" style={i(2)}>
            colourways <span className="num">03</span>
          </TransitionLink>
          <TransitionLink to="/story" style={i(3)}>
            our story <span className="num">04</span>
          </TransitionLink>
          <div className="menu__small" style={i(4)}>
            <button type="button" onClick={() => openSheet('size')}>size guide</button>
            <button type="button" onClick={() => openSheet('bag')}>bag ({count})</button>
            <button type="button" onClick={() => openSheet('waitlist')}>join the waitlist</button>
          </div>
        </nav>
        <div className="menu__foot" aria-hidden="true">
          <Stage set={SETS[2]} alt="" />
        </div>
      </SheetContent>
    </Sheet>
  )
}
