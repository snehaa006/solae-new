import { useRef } from 'react'
import { ColourIndex } from '@/components/sections/colour-index'
import { Details } from '@/components/sections/details'
import { Hero } from '@/components/sections/hero'
import { Intro } from '@/components/sections/intro'
import { Statement } from '@/components/sections/statement'
import { Trio } from '@/components/sections/trio'
import { Waitlist } from '@/components/sections/waitlist'
import { useDocumentTitle } from '@/hooks/use-document-title'
import { useReveals } from '@/hooks/use-reveals'

export function HomePage() {
  const ref = useRef<HTMLDivElement>(null)
  useDocumentTitle()
  useReveals(ref)
  return (
    <div ref={ref}>
      <Hero />
      <Intro />
      <Trio />
      <ColourIndex />
      <Statement />
      <Details />
      <Waitlist />
    </div>
  )
}
