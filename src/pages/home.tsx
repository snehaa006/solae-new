import { useRef } from 'react'
import { Collection } from '@/components/sections/collection'
import { Details } from '@/components/sections/details'
import { Feel } from '@/components/sections/feel'
import { Hero } from '@/components/sections/hero'
import { Ribbon } from '@/components/sections/ribbon'
import { Story } from '@/components/sections/story'
import { TheSet } from '@/components/sections/the-set'
import { Waitlist } from '@/components/sections/waitlist'
import { useDocumentTitle } from '@/hooks/use-document-title'
import { useReveals } from '@/hooks/use-reveals'

/** A day in the sun: sunrise → midday → golden hour → (sunset in the footer) */
export function HomePage() {
  const ref = useRef<HTMLDivElement>(null)
  useDocumentTitle()
  useReveals(ref)
  return (
    <div ref={ref}>
      <Hero />
      <Ribbon />
      <Feel />
      <TheSet />
      <Collection />
      <Story more />
      <Details />
      <Waitlist />
    </div>
  )
}
