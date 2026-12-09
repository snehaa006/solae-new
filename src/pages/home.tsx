import { useRef } from 'react'
import { About } from '@/components/home/about'
import { Duo } from '@/components/home/duo'
import { Hero } from '@/components/home/hero'
import { Ribbon } from '@/components/home/ribbon'
import { ShopRow } from '@/components/home/shop-row'
import { Signup } from '@/components/home/signup'
import { Statement } from '@/components/home/statement'
import { useDocumentTitle } from '@/hooks/use-document-title'
import { useReveals } from '@/hooks/use-reveals'

export function HomePage() {
  const ref = useRef<HTMLDivElement>(null)
  useDocumentTitle()
  useReveals(ref)
  return (
    <div ref={ref}>
      <Hero />
      <Statement />
      <ShopRow />
      <Ribbon />
      <Duo />
      <About />
      <Signup />
    </div>
  )
}
