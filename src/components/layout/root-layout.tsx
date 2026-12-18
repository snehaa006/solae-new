import { Outlet } from 'react-router'
import { BagProvider } from '@/app/bag'
import { IntroProvider } from '@/app/intro'
import { Motion } from '@/app/motion'
import { SmoothScrollProvider } from '@/app/smooth-scroll'
import { TransitionProvider } from '@/app/transition'
import { UIProvider } from '@/app/ui'
import { Sprite } from '@/components/brand/sprite'
import { WaitlistDialog } from '@/components/sections/waitlist'
import { SlideLines } from '@/components/ui/slide-line'
import { Toaster } from '@/components/ui/sonner'
import { TooltipProvider } from '@/components/ui/tooltip'
import { Intro } from './intro'
import { MobileMenu } from './mobile-menu'
import { ScrollManager } from './scroll-manager'
import { BagSheet, QuickViewSheet, SizeGuideSheet } from './sheets'
import { SiteFooter } from './site-footer'
import { Announcement, SiteHeader } from './site-header'

function skipToContent(e: React.MouseEvent) {
  e.preventDefault()
  const main = document.getElementById('main')
  main?.focus()
  main?.scrollIntoView()
}

export function RootLayout() {
  return (
    <IntroProvider>
      <BagProvider>
      <UIProvider>
        <SmoothScrollProvider>
          <TransitionProvider>
            <TooltipProvider delayDuration={150}>
              <Sprite />
              <Intro />
              <a className="skip" href="#main" onClick={skipToContent}>
                Skip to content
              </a>
              <Announcement />
              <SiteHeader />
              <MobileMenu />
              <ScrollManager />
              <main id="main" tabIndex={-1} className="outline-none">
                <Outlet />
              </main>
              <SiteFooter />
              <SizeGuideSheet />
              <BagSheet />
              <QuickViewSheet />
              <WaitlistDialog />
              <Toaster />
              <SlideLines />
              <Motion />
            </TooltipProvider>
          </TransitionProvider>
        </SmoothScrollProvider>
      </UIProvider>
      </BagProvider>
    </IntroProvider>
  )
}
