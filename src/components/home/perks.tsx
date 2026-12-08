import { Icon } from '@/components/brand/icon'
import { Sun } from '@/components/brand/sun'
import type { MotifName } from '@/lib/brand'

const PERKS: { label: string; motif: MotifName }[] = [
  { label: 'modest coverage', motif: 'stingray' },
  { label: 'designed for comfort', motif: 'palm' },
  { label: 'made for confidence', motif: 'crab' },
  { label: 'four colourways', motif: 'sun' },
]

/** Icon band (after the Kava reference) */
export function Perks() {
  return (
    <section className="perks" aria-label="What a Solae set gives you">
      <ul className="wrap">
        {PERKS.map((p) => (
          <li key={p.label} data-reveal>
            <span className="perks__ring">{p.motif === 'sun' ? <Sun /> : <Icon name={p.motif} />}</span>
            <span className="perks__label">{p.label}</span>
          </li>
        ))}
      </ul>
    </section>
  )
}
