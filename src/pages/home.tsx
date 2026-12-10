import { useRef } from 'react'
import coast from '@/assets/photos/coast.webp'
import { DetailsRow, Strip } from '@/components/home/sections'
import { AllSets, Features, Reviews } from '@/components/home/shop-sections'
import { Handwritten, Timeline } from '@/components/home/story-sections'
import { SplitHero } from '@/components/home/split-hero'
import { LogoBand, Notify } from '@/components/sections/closing'
import { useDocumentTitle } from '@/hooks/use-document-title'
import { useReveals } from '@/hooks/use-reveals'

/**
 * The landing page. The hero, then (after Cocoon) two collections, every set
 * in titled rows and a strip of reviews; then the AOI-style story sections.
 */
export function HomePage() {
  const ref = useRef<HTMLDivElement>(null)
  useDocumentTitle()
  useReveals(ref)
  return (
    <div ref={ref}>
      <SplitHero />
      <Features />
      <AllSets />
      <Reviews />
      <Strip />
      <DetailsRow />
      <Handwritten />
      <Timeline />
      <LogoBand
        src={coast}
        alt="A calm turquoise shore at golden hour, a white cabana and two loungers with berry and coral towels"
        pos="50% 60%"
      />
      <Notify />
    </div>
  )
}
