import { Outlet } from 'react-router'
import { IntroProvider } from '@/app/intro'
import { SmoothScrollProvider } from '@/app/smooth-scroll'
import { TransitionProvider } from '@/app/transition'
import { UIProvider } from '@/app/ui'
import { Sprite } from '@/components/brand/sprite'
import { Toaster } from '@/components/ui/sonner'
import { TooltipProvider } from '@/components/ui/tooltip'
import { Cursor } from './cursor'
import { Loader } from './loader'
import { MobileMenu } from './mobile-menu'
import { ScrollManager } from './scroll-manager'
import { BagSheet, SizeGuideSheet } from './sheets'
import { SiteFooter } from './site-footer'
import { SiteHeader } from './site-header'

function skipToContent(e: React.MouseEvent) {
  e.preventDefault()
  const main = document.getElementById('main')
  main?.focus()
  main?.scrollIntoView()
}

export function RootLayout() {
  return (
    <IntroProvider>
      <UIProvider>
        <SmoothScrollProvider>
          <TransitionProvider>
            <TooltipProvider delayDuration={150}>
              <Sprite />
              <a className="skip" href="#main" onClick={skipToContent}>
                Skip to content
              </a>
              <Loader />
              <Cursor />
              <div className="grain" aria-hidden="true" />
              <SiteHeader />
              <MobileMenu />
              <ScrollManager />
              <main id="main" tabIndex={-1} className="outline-none">
                <Outlet />
              </main>
              <SiteFooter />
              <SizeGuideSheet />
              <BagSheet />
              <Toaster />
            </TooltipProvider>
          </TransitionProvider>
        </SmoothScrollProvider>
      </UIProvider>
    </IntroProvider>
  )
}
