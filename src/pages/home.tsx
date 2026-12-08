import { useRef } from 'react'
import heroImg from '@/assets/photos/hero.webp'
import { TransitionLink } from '@/app/transition'
import { About } from '@/components/home/about'
import { Different } from '@/components/home/different'
import { Hero } from '@/components/home/hero'
import { Perks } from '@/components/home/perks'
import { Trend } from '@/components/home/trend'
import { ColourBlock } from '@/components/sections/colour-block'
import { ProductGrid } from '@/components/sections/product-grid'
import { Button } from '@/components/ui/button'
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
      <ProductGrid featured />
      <Different />
      <ColourBlock
        tone="apricot"
        eyebrow="the set"
        title={
          <>
            two pieces, <em>one set.</em>
          </>
        }
        text="A modest one-piece and a pair of matching shorts that go over the top. Wear them together and you are set."
        action={
          <Button asChild>
            <TransitionLink to="/sets">shop the sets</TransitionLink>
          </Button>
        }
        image={heroImg}
        alt="The berry set laid flat on cream linen beside a straw hat and sunglasses"
      />
      <About />
      <Trend />
    </div>
  )
}
