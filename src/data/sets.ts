import { COLORS } from '@/lib/brand'

export type SwimSet = {
  slug: string
  no: string
  name: string
  /** one-piece colour */
  color: string
  /** sketch line colour on top of `color` */
  ink: string
  /** field behind the sketch */
  tint: string
  /** sprite pattern id for the printed shorts */
  print: string
  /** print background + motif colours, for CSS swatches */
  printBg: string
  printInk: string
  lede: string
}

// NOTE: names, colourways and copy are placeholders until the final
// Collection 01 line-up and photography are confirmed.
export const SETS: SwimSet[] = [
  {
    slug: 'berry',
    no: '01',
    name: 'Berry',
    color: COLORS.berry,
    ink: COLORS.cream,
    tint: COLORS.shell,
    print: 'pat-berry',
    printBg: COLORS.berry,
    printInk: COLORS.apricot,
    lede: 'A deep berry one-piece, paired with matching shorts in our apricot crab, stingray and palm print.',
  },
  {
    slug: 'coral-pink',
    no: '02',
    name: 'Coral Pink',
    color: COLORS.coral,
    ink: COLORS.berry,
    tint: '#FCE6DD',
    print: 'pat-coral',
    printBg: COLORS.coral,
    printInk: COLORS.berry,
    lede: 'A warm coral one-piece, paired with matching shorts in our berry crab, stingray and palm print.',
  },
  {
    slug: 'seafoam',
    no: '03',
    name: 'Seafoam',
    color: COLORS.seafoam,
    ink: COLORS.berry,
    tint: COLORS.seafoamLight,
    print: 'pat-seafoam',
    printBg: COLORS.seafoam,
    printInk: COLORS.berry,
    lede: 'A cool seafoam one-piece, paired with matching shorts in our berry crab, stingray and palm print.',
  },
  {
    slug: 'apricot',
    no: '04',
    name: 'Apricot',
    color: COLORS.apricot,
    ink: COLORS.berry,
    tint: COLORS.creamDeep,
    print: 'pat-apricot',
    printBg: COLORS.apricot,
    printInk: COLORS.berry,
    lede: 'A sunny apricot one-piece, paired with matching shorts in our berry crab, stingray and palm print.',
  },
]

export const getSet = (slug?: string) => SETS.find((s) => s.slug === slug)

export const getNextSet = (slug: string) => {
  const i = SETS.findIndex((s) => s.slug === slug)
  return SETS[(i + 1) % SETS.length]
}
