import { useEffect } from 'react'
import { Outlet } from 'react-router'
import { IntroProvider, useIntro } from '@/app/intro'
import { SmoothScrollProvider } from '@/app/smooth-scroll'
import { TransitionProvider } from '@/app/transition'
import { UIProvider } from '@/app/ui'
import { Sprite } from '@/components/brand/sprite'
import { WaitlistDialog } from '@/components/sections/waitlist'
import { Toaster } from '@/components/ui/sonner'
import { TooltipProvider } from '@/components/ui/tooltip'
import { fontsReady } from '@/lib/gsap'
import { MobileMenu } from './mobile-menu'
import { ScrollManager } from './scroll-manager'
import { BagSheet, SizeGuideSheet } from './sheets'
import { SiteFooter } from './site-footer'
import { Announcement, SiteHeader } from './site-header'

function skipToContent(e: React.MouseEvent) {
  e.preventDefault()
  const main = document.getElementById('main')
  main?.focus()
  main?.scrollIntoView()
}

/** No loader: the page shows as soon as the fonts are in */
function Ready() {
  const { markReady } = useIntro()
  useEffect(() => {
    let live = true
    fontsReady.then(() => live && markReady())
    return () => void (live = false)
  }, [markReady])
  return null
}

export function RootLayout() {
  return (
    <IntroProvider>
      <UIProvider>
        <SmoothScrollProvider>
          <TransitionProvider>
            <TooltipProvider delayDuration={150}>
              <Sprite />
              <Ready />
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
              <WaitlistDialog />
              <Toaster />
            </TooltipProvider>
          </TransitionProvider>
        </SmoothScrollProvider>
      </UIProvider>
    </IntroProvider>
  )
}
