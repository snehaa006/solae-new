import flatBerry from '@/assets/photos/flat-berry.webp'
import flatCoral from '@/assets/photos/flat-coral-pink.webp'
import flatSeafoam from '@/assets/photos/flat-seafoam.webp'
import flatApricot from '@/assets/photos/flat-apricot.webp'
import sceneBerry from '@/assets/photos/scene-berry.webp'
import sceneCoral from '@/assets/photos/scene-coral-pink.webp'
import sceneSeafoam from '@/assets/photos/scene-seafoam.webp'
import sceneApricot from '@/assets/photos/scene-apricot.webp'
import printBerry from '@/assets/photos/print.webp'
import { COLORS } from '@/lib/brand'

/** A product picture and the words that describe it */
export type Photo = { src: string; alt: string }

export type SwimSet = {
  slug: string
  no: string
  name: string
  /** one-piece colour, used for swatches */
  color: string
  /** the set in the studio: the product picture */
  photo: Photo
  /** the set out in the sun: the second picture */
  scene: Photo
  /** a close-up of the shorts' print, where one has been shot */
  detail?: Photo
  /** colour of the crab, stingray and palm print on the shorts */
  ink: string
  /** that print colour's name */
  inkName: string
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
    photo: { src: flatBerry, alt: 'The berry set: a sleeveless plum one-piece swimsuit with matching swim shorts printed with tiny apricot crabs, stingrays and palms' },
    scene: { src: sceneBerry, alt: 'The berry swimsuit and shorts hanging wet beside an outdoor pool shower, goggles on the peg and a straw tote below' },
    detail: { src: printBerry, alt: 'Close up of the berry shorts and their tiny apricot crab, stingray and palm print' },
    ink: COLORS.apricot,
    inkName: 'Apricot',
    price: 289,
    lede: 'A deep berry one-piece swimsuit, paired with matching swim shorts in our apricot crab, stingray and palm print.',
    mood: 'for golden evenings',
  },
  {
    slug: 'coral-pink',
    no: '02',
    name: 'Coral Pink',
    color: COLORS.coral,
    photo: { src: flatCoral, alt: 'The coral pink set: a sleeveless coral one-piece swimsuit with matching swim shorts printed with tiny berry crabs, stingrays and palms' },
    scene: { src: sceneCoral, alt: 'The coral pink swimsuit and shorts on a towel on a teak lounger by the pool, with goggles and a swim cap' },
    ink: COLORS.berry,
    inkName: 'Berry',
    price: 289,
    lede: 'A warm coral one-piece swimsuit, paired with matching swim shorts in our berry crab, stingray and palm print.',
    mood: 'for the first swim',
  },
  {
    slug: 'seafoam',
    no: '03',
    name: 'Seafoam',
    color: COLORS.seafoam,
    photo: { src: flatSeafoam, alt: 'The seafoam set: a sleeveless mint one-piece swimsuit with matching swim shorts printed with tiny berry crabs, stingrays and palms' },
    scene: { src: sceneSeafoam, alt: 'The seafoam swimsuit and shorts draped wet over the handrail of a pool ladder' },
    ink: COLORS.berry,
    inkName: 'Berry',
    price: 289,
    lede: 'A cool seafoam one-piece swimsuit, paired with matching swim shorts in our berry crab, stingray and palm print.',
    mood: 'for clear water',
  },
  {
    slug: 'apricot',
    no: '04',
    name: 'Apricot',
    color: COLORS.apricot,
    photo: { src: flatApricot, alt: 'The apricot set: a sleeveless apricot one-piece swimsuit with matching swim shorts printed with tiny berry crabs, stingrays and palms' },
    scene: { src: sceneApricot, alt: 'The apricot swimsuit and shorts on wet stone at the edge of the pool, with goggles and leather slides' },
    ink: COLORS.berry,
    inkName: 'Berry',
    price: 289,
    lede: 'A sunny apricot one-piece swimsuit, paired with matching swim shorts in our berry crab, stingray and palm print.',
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
