import { useRef } from 'react'
import coast from '@/assets/photos/coast.webp'
import { CollectionRow, DetailsRow, Editorial, Feature, Named, Pouch, Still, Strip } from '@/components/home/sections'
import { Handwritten, Timeline } from '@/components/home/story-sections'
import { SplitHero } from '@/components/home/split-hero'
import { LogoBand, Notify } from '@/components/sections/closing'
import { useDocumentTitle } from '@/hooks/use-document-title'
import { useReveals } from '@/hooks/use-reveals'

/** The landing page, laid out after AOI: section for section, in Solae's colours, type and pictures */
export function HomePage() {
  const ref = useRef<HTMLDivElement>(null)
  useDocumentTitle()
  useReveals(ref)
  return (
    <div ref={ref}>
      <SplitHero />
      <CollectionRow />
      <Feature />
      <Editorial />
      <Handwritten />
      <Strip />
      <Still />
      <DetailsRow />
      <Timeline />
      <Named />
      <Pouch />
      <LogoBand
        src={coast}
        alt="A calm turquoise shore at golden hour, a white cabana and two loungers with berry and coral towels"
        pos="50% 60%"
      />
      <Notify />
    </div>
  )
}
