import { TransitionLink } from '@/app/transition'
import { useUI } from '@/app/ui'
import { Wordmark } from '@/components/brand/icon'
import { Sun } from '@/components/brand/sun'
import { Sheet, SheetClose, SheetContent, SheetDescription, SheetTitle } from '@/components/ui/sheet'

export function MobileMenu() {
  const { menuOpen, setMenuOpen, openSheet } = useUI()
  const items = [
    { to: '/', label: 'Home', t: 'Good morning' },
    { to: '/sets', label: 'Shop', t: 'Collection 01' },
    { to: '/story', label: 'Our story', t: 'Our story' },
  ]
  return (
    <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
      <SheetContent
        id="menu"
        side="top"
        showCloseButton={false}
        showOverlay={false}
        className="menu z-[95] gap-0 border-0 bg-berry text-cream shadow-none data-[side=top]:h-svh data-[side=top]:border-0 data-open:animate-menu-in data-closed:animate-menu-out"
      >
        <SheetTitle className="sr-only">Menu</SheetTitle>
        <SheetDescription className="sr-only">Site navigation</SheetDescription>
        <div className="menu__bar">
          <TransitionLink to="/" label="Good morning" className="nav__logo" aria-label="Solae, home">
            <Sun className="nav__sun" />
            <Wordmark className="nav__word menu__word" />
          </TransitionLink>
          <SheetClose className="menu__close" aria-label="Close menu">
            <i />
            <i />
          </SheetClose>
        </div>
        <Sun className="menu__sun" />
        <nav className="menu__nav" aria-label="Mobile">
          {items.map((it, i) => (
            <TransitionLink key={it.to} to={it.to} label={it.t} style={{ '--i': i } as React.CSSProperties}>
              {it.label}
            </TransitionLink>
          ))}
          <button type="button" style={{ '--i': 3 } as React.CSSProperties} onClick={() => openSheet('size')}>
            Size guide
          </button>
          <button type="button" style={{ '--i': 4 } as React.CSSProperties} onClick={() => openSheet('bag')}>
            Bag (0)
          </button>
        </nav>
        <p className="menu__foot">Modest swim sets · Collection 01 · April 2027</p>
      </SheetContent>
    </Sheet>
  )
}
