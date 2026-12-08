import type { CSSProperties } from 'react'
import { TransitionLink } from '@/app/transition'
import { useUI } from '@/app/ui'
import { Wordmark } from '@/components/brand/icon'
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
        className="menu on-dark z-[95] gap-0 border-0 bg-berry text-cream shadow-none data-[side=top]:h-svh data-[side=top]:border-0 data-open:animate-menu-in data-closed:animate-menu-out"
      >
        <SheetTitle className="sr-only">Menu</SheetTitle>
        <SheetDescription className="sr-only">Site navigation</SheetDescription>
        <div className="menu__bar">
          <TransitionLink to="/" className="nav__logo" aria-label="Solae, home">
            <Sun className="nav__sun" />
            <Wordmark className="nav__word" />
          </TransitionLink>
          <SheetClose className="menu__close" aria-label="Close menu">
            <i />
            <i />
          </SheetClose>
        </div>
        <nav className="menu__nav" aria-label="Mobile">
          <TransitionLink to="/" style={i(0)}>Home</TransitionLink>
          <TransitionLink to="/sets" style={i(1)}><em>Shop</em> the sets</TransitionLink>
          <TransitionLink to="/story" style={i(2)}>Our story</TransitionLink>
          <TransitionLink to="/#details" className="menu__small first" style={i(3)}>The details</TransitionLink>
          <button type="button" className="menu__small" style={i(4)} onClick={() => openSheet('size')}>
            Size guide
          </button>
          <button type="button" className="menu__small" style={i(5)} onClick={() => openSheet('bag')}>
            Bag (0)
          </button>
        </nav>
        <p className="menu__foot">Modest swim sets for teen girls · Collection 01 · April 2027</p>
      </SheetContent>
    </Sheet>
  )
}
