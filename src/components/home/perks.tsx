import { Fragment } from 'react'
import { Swoosh } from '@/components/brand/swoosh'

const PERKS = ['modest coverage', 'designed for comfort', 'made for confidence', 'four colourways']

/** Spaced capitals with the sun-swoosh between them (after K2O's benefit strip) */
export function Perks({ items = PERKS }: { items?: string[] }) {
  return (
    <section className="perks wrap" aria-label="What a Solae set gives you">
      <ul data-reveal>
        {items.map((p, i) => (
          <Fragment key={p}>
            {i > 0 && (
              <li className="perks__div" aria-hidden="true">
                <Swoosh />
              </li>
            )}
            <li>{p}</li>
          </Fragment>
        ))}
      </ul>
    </section>
  )
}
