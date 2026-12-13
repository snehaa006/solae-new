import { useRef } from 'react'
import { DetailsRow } from '@/components/home/sections'
import { AllSets, Features, Reviews } from '@/components/home/shop-sections'
import { Handwritten, Timeline } from '@/components/home/story-sections'
import { SplitHero } from '@/components/home/split-hero'
import { Notify } from '@/components/sections/closing'
import { useDocumentTitle } from '@/hooks/use-document-title'
import { useReveals } from '@/hooks/use-reveals'

/**
 * The landing page. The hero; then (after Cocoon) two collections and every
 * set in titled rows; the waitlist line; what comes in the box; her story,
 * Ghalia's own words; and the reviews last, just above the footer.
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
      <Notify />
      <DetailsRow />
      <Timeline />
      <Handwritten />
      <Reviews />
    </div>
  )
}
