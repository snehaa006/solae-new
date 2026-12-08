import { ArrowLeft, ArrowRight } from 'lucide-react'
import { useRef } from 'react'
import { TransitionLink } from '@/app/transition'
import { Icon } from '@/components/brand/icon'
import { Button } from '@/components/ui/button'
import type { MotifName } from '@/lib/brand'

const VALUES: { title: string; text: string; motif: MotifName }[] = [
  { title: 'coverage', text: 'A modest one-piece that gives you the coverage you want.', motif: 'stingray' },
  { title: 'comfort', text: 'Matching shorts go over the top, made for long days at the beach and the pool.', motif: 'palm' },
  { title: 'confidence', text: 'Wear them together and you are set. Modest, stylish and completely your own.', motif: 'crab' },
]

/** Coral field between checkered bands, three cream cards (after the Pinterest reference) */
export function Different() {
  const row = useRef<HTMLDivElement>(null)
  const nudge = (d: number) => row.current?.scrollBy({ left: d * (row.current.clientWidth * 0.8), behavior: 'smooth' })
  return (
    <section className="diff">
      <div className="checks" aria-hidden="true" />
      <div className="wrap diff__inner">
        <h2 className="diff__title" data-split>
          what makes a <em>solae</em> set
        </h2>
        <div className="diff__wrap">
          <button type="button" className="diff__arrow" onClick={() => nudge(-1)} aria-label="Previous">
            <ArrowLeft />
          </button>
          <div className="diff__cards" ref={row}>
            {VALUES.map((v) => (
              <article key={v.title} className="diff__card" data-reveal>
                <Icon name={v.motif} className="diff__icon" />
                <h3>{v.title}</h3>
                <p>{v.text}</p>
              </article>
            ))}
          </div>
          <button type="button" className="diff__arrow" onClick={() => nudge(1)} aria-label="Next">
            <ArrowRight />
          </button>
        </div>
        <Button asChild data-reveal>
          <TransitionLink to="/story">read our story</TransitionLink>
        </Button>
      </div>
      <div className="checks" aria-hidden="true" />
    </section>
  )
}
