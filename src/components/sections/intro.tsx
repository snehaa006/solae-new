import { Sun } from '@/components/brand/sun'

const VALUES = [
  { n: 'i.', title: 'Coverage', text: 'A modest one-piece that gives you the coverage you want.' },
  { n: 'ii.', title: 'Comfort', text: 'Matching shorts go over the top, made for long days at the beach and the pool.' },
  { n: 'iii.', title: 'Confidence', text: 'Wear them together and you are set. Modest, stylish and completely your own.' },
]

/** The mission, set large, then the three promises */
export function Intro() {
  return (
    <section className="intro wrap">
      <Sun className="intro__sun" data-reveal />
      <p className="intro__text" data-split>
        Solae creates modest, modern swim sets for teen girls: designed for comfort, made for confidence, and{' '}
        <em>true to who they are.</em>
      </p>
      <div className="values">
        {VALUES.map((v) => (
          <div key={v.title} data-reveal>
            <span className="num">{v.n}</span>
            <h3 className="h3">{v.title}</h3>
            <p>{v.text}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
