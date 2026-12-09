import type { CSSProperties } from 'react'
import { X } from 'lucide-react'
import { useBag } from '@/app/bag'
import { TransitionLink } from '@/app/transition'
import { useUI } from '@/app/ui'
import { Logo } from '@/components/brand/logo'
import { Sheet, SheetClose, SheetContent, SheetDescription, SheetTitle } from '@/components/ui/sheet'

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
            Home
          </TransitionLink>
          <TransitionLink to="/sets" style={i(1)}>
            Shop
          </TransitionLink>
          <TransitionLink to="/sets#colourways" style={i(2)}>
            Colourways
          </TransitionLink>
          <TransitionLink to="/story" style={i(3)}>
            Our story
          </TransitionLink>
          <div className="menu__small" style={i(4)}>
            <button type="button" onClick={() => openSheet('size')}>Size guide</button>
            <button type="button" onClick={() => openSheet('bag')}>Bag ({count})</button>
            <button type="button" onClick={() => openSheet('waitlist')}>Join the waitlist</button>
          </div>
        </nav>
      </SheetContent>
    </Sheet>
  )
}
