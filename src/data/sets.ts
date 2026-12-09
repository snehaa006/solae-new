import cutBerry from '@/assets/cut/set-berry.webp'
import cutCoral from '@/assets/cut/set-coral.webp'
import cutSeafoam from '@/assets/cut/set-seafoam.webp'
import cutApricot from '@/assets/cut/set-apricot.webp'
import { COLORS } from '@/lib/brand'

/** The soft studio set a swim set is shown on: seamless wall, floor and arch */
export type Stage = { wall: string; floor: string; arch: string; deep: string }

export type SwimSet = {
  slug: string
  no: string
  name: string
  /** one-piece colour, used for swatches */
  color: string
  /** soft field behind the product, also the page wash for this colourway */
  tint: string
  stage: Stage
  /** print background + motif colours, for the CSS print swatch */
  printBg: string
  printInk: string
  /** the set, cut out on a transparent background */
  cutout: string
  price: number
  lede: string
  mood: string
}

// NOTE: names, prices, copy and product images are placeholders until the
// final Collection 01 line-up, pricing and photography are confirmed.
export const SETS: SwimSet[] = [
  {
    slug: 'berry',
    no: '01',
    name: 'Berry',
    color: COLORS.berry,
    tint: '#F6DED6',
    stage: { wall: '#F4D8CE', floor: '#EDC8BB', arch: '#F9E6DF', deep: '#E7B9AA' },
    printBg: COLORS.berry,
    printInk: COLORS.apricot,
    cutout: cutBerry,
    price: 289,
    lede: 'A deep berry one-piece, paired with matching shorts in our apricot crab, stingray and palm print.',
    mood: 'for golden evenings',
  },
  {
    slug: 'coral-pink',
    no: '02',
    name: 'Coral Pink',
    color: COLORS.coral,
    tint: '#FBE6DA',
    stage: { wall: '#FADFCF', floor: '#F3CDB8', arch: '#FDEDE3', deep: '#EDB89E' },
    printBg: COLORS.coral,
    printInk: COLORS.berry,
    cutout: cutCoral,
    price: 289,
    lede: 'A warm coral one-piece, paired with matching shorts in our berry crab, stingray and palm print.',
    mood: 'for the first swim',
  },
  {
    slug: 'seafoam',
    no: '03',
    name: 'Seafoam',
    color: COLORS.seafoam,
    tint: '#E1F1E9',
    stage: { wall: '#D9EEE4', floor: '#C7E3D5', arch: '#E9F6F0', deep: '#AED3C2' },
    printBg: COLORS.seafoam,
    printInk: COLORS.berry,
    cutout: cutSeafoam,
    price: 289,
    lede: 'A cool seafoam one-piece, paired with matching shorts in our berry crab, stingray and palm print.',
    mood: 'for clear water',
  },
  {
    slug: 'apricot',
    no: '04',
    name: 'Apricot',
    color: COLORS.apricot,
    tint: '#FAE9D2',
    stage: { wall: '#F8E2C4', floor: '#F0D0A6', arch: '#FCEFDC', deep: '#E8BC85' },
    printBg: COLORS.apricot,
    printInk: COLORS.berry,
    cutout: cutApricot,
    price: 289,
    lede: 'A sunny apricot one-piece, paired with matching shorts in our berry crab, stingray and palm print.',
    mood: 'for long afternoons',
  },
]

/** TODO: confirm currency and pricing before launch */
export const CURRENCY = 'SAR'
export const formatPrice = (n: number) => `${CURRENCY} ${n}`

/** Placeholder sizes until the size chart is confirmed */
export const SIZES = ['XS', 'S', 'M', 'L', 'XL'] as const
export type Size = (typeof SIZES)[number]

export const getSet = (slug?: string) => SETS.find((s) => s.slug === slug)

export const otherSets = (slug: string) => SETS.filter((s) => s.slug !== slug)
