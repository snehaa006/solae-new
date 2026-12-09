import { useRef } from 'react'
import { IntroLine, Pair, Quote, Tiles } from '@/components/home/editorial'
import { Hero } from '@/components/home/hero'
import { ShopRow } from '@/components/home/shop-row'
import { useDocumentTitle } from '@/hooks/use-document-title'
import { useReveals } from '@/hooks/use-reveals'

export function HomePage() {
  const ref = useRef<HTMLDivElement>(null)
  useDocumentTitle()
  useReveals(ref)
  return (
    <div ref={ref}>
      <Hero />
      <IntroLine />
      <ShopRow />
      <Tiles />
      <Pair />
      <Quote />
    </div>
  )
}
