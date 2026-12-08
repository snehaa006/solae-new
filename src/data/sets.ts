import { COLORS, type MotifName } from '@/lib/brand'

export type SwimSet = {
  slug: string
  no: string
  name: string
  /** one-piece + waistband colour */
  suit: string
  /** stitching / print ink */
  stitch: string
  /** card + stage background */
  card: string
  /** SVG pattern id used on the shorts */
  pattern: string
  motif: MotifName
  lede: string
}

// NOTE: names, colourways and copy are placeholders until the
// final Collection 01 line-up and photography are confirmed.
export const SETS: SwimSet[] = [
  {
    slug: 'berry',
    no: '01',
    name: 'Berry',
    suit: COLORS.berry,
    stitch: COLORS.apricot,
    card: COLORS.shell,
    pattern: 'pat-berry',
    motif: 'crab',
    lede: 'A deep berry one-piece, paired with matching shorts in our apricot crab, stingray and palm print.',
  },
  {
    slug: 'coral-pink',
    no: '02',
    name: 'Coral Pink',
    suit: COLORS.coral,
    stitch: COLORS.berry,
    card: COLORS.paper,
    pattern: 'pat-coral',
    motif: 'stingray',
    lede: 'A warm coral one-piece, paired with matching shorts in our berry crab, stingray and palm print.',
  },
  {
    slug: 'seafoam',
    no: '03',
    name: 'Seafoam',
    suit: COLORS.seafoam,
    stitch: COLORS.berry,
    card: COLORS.seafoamLight,
    pattern: 'pat-seafoam',
    motif: 'palm',
    lede: 'A cool seafoam one-piece, paired with matching shorts in our berry crab, stingray and palm print.',
  },
  {
    slug: 'apricot',
    no: '04',
    name: 'Apricot',
    suit: COLORS.apricot,
    stitch: COLORS.berry,
    card: COLORS.creamDeep,
    pattern: 'pat-apricot',
    motif: 'sun',
    lede: 'A sunny apricot one-piece, paired with matching shorts in our berry crab, stingray and palm print.',
  },
]

export const getSet = (slug?: string) => SETS.find((s) => s.slug === slug)

export const getNextSet = (slug: string) => {
  const i = SETS.findIndex((s) => s.slug === slug)
  return SETS[(i + 1) % SETS.length]
}
