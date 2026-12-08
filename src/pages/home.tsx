import { useRef } from 'react'
import { About } from '@/components/home/about'
import { Feature } from '@/components/home/feature'
import { Hero } from '@/components/home/hero'
import { Perks } from '@/components/home/perks'
import { ShopRow } from '@/components/home/shop-row'
import { Social } from '@/components/home/social'
import { useDocumentTitle } from '@/hooks/use-document-title'
import { useReveals } from '@/hooks/use-reveals'

export function HomePage() {
  const ref = useRef<HTMLDivElement>(null)
  useDocumentTitle()
  useReveals(ref)
  return (
    <div ref={ref}>
      <Hero />
      <Perks />
      <ShopRow />
      <Feature />
      <About />
      <Social />
    </div>
  )
}
