import type { CSSProperties } from 'react'
import { X } from 'lucide-react'
import { TransitionLink } from '@/app/transition'
import { useUI } from '@/app/ui'
import { Logo } from '@/components/brand/logo'
import { Sun } from '@/components/brand/sun'
import { Sheet, SheetClose, SheetContent, SheetDescription, SheetTitle } from '@/components/ui/sheet'

const i = (n: number) => ({ '--i': n }) as CSSProperties

export function MobileMenu() {
  const { menuOpen, setMenuOpen, openSheet } = useUI()
  return (
    <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
      <SheetContent
        id="menu"
        side="top"
        showCloseButton={false}
        showOverlay={false}
        className="menu z-[95] bg-berry text-cream gap-0 border-0 shadow-none data-[side=top]:h-svh data-[side=top]:border-0 data-open:animate-menu-in data-closed:animate-menu-out"
      >
        <SheetTitle className="sr-only">Menu</SheetTitle>
        <SheetDescription className="sr-only">Site navigation</SheetDescription>
        <div className="menu__bar">
          <SheetClose className="nav__icon" aria-label="Close menu">
            <X strokeWidth={1.6} />
          </SheetClose>
          <Logo />
          <span className="w-11" />
        </div>
        <nav className="menu__nav" aria-label="Mobile">
          <TransitionLink to="/" style={i(0)}>home</TransitionLink>
          <TransitionLink to="/sets" style={i(1)}>shop the sets</TransitionLink>
          <TransitionLink to="/story" style={i(2)}>our story</TransitionLink>
          <div className="menu__small" style={i(3)}>
            <button type="button" onClick={() => openSheet('size')}>size guide</button>
            <button type="button" onClick={() => openSheet('bag')}>bag (0)</button>
            <button type="button" onClick={() => openSheet('waitlist')}>join the waitlist</button>
          </div>
        </nav>
        <div className="menu__foot">
          <Sun className="menu__sun" />
          <p>collection 01 · april 2027</p>
        </div>
      </SheetContent>
    </Sheet>
  )
}
