import flatBerry from '@/assets/photos/flat-berry.webp'
import flatCoral from '@/assets/photos/flat-coral-pink.webp'
import flatSeafoam from '@/assets/photos/flat-seafoam.webp'
import flatApricot from '@/assets/photos/flat-apricot.webp'
import sceneBerry from '@/assets/photos/scene-berry.webp'
import sceneCoral from '@/assets/photos/scene-coral-pink.webp'
import sceneSeafoam from '@/assets/photos/scene-seafoam.webp'
import sceneApricot from '@/assets/photos/scene-apricot.webp'
import printBerry from '@/assets/photos/print.webp'
import flatRose from '@/assets/photos/flat-rose.webp'
import flatSky from '@/assets/photos/flat-sky.webp'
import flatLemon from '@/assets/photos/flat-lemon.webp'
import flatNavy from '@/assets/photos/flat-navy.webp'
import sceneRose from '@/assets/photos/scene-rose.webp'
import sceneSky from '@/assets/photos/scene-sky.webp'
import sceneLemon from '@/assets/photos/scene-lemon.webp'
import sceneNavy from '@/assets/photos/scene-navy.webp'
import { COLORS } from '@/lib/brand'

/** A product picture and the words that describe it */
export type Photo = { src: string; alt: string }

export type SwimSet = {
  slug: string
  no: string
  name: string
  /** one-piece colour, used for swatches */
  color: string
  /** the set laid flat on linen: the product picture */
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
  /** a small word over the picture in the shop, like "New" */
  tag?: string
}

// NOTE: names, prices, copy and product images are placeholders until the
// final Collection 01 line-up, pricing and photography are confirmed.
export const SETS: SwimSet[] = [
  {
    slug: 'berry',
    no: '01',
    name: 'Berry',
    color: COLORS.berry,
    photo: { src: flatBerry, alt: 'The berry set laid flat on linen: a plum one-piece over matching shorts printed with tiny apricot crabs, stingrays and palms' },
    scene: { src: sceneBerry, alt: 'The berry set hanging from a wooden peg on a sunlit plaster wall, a straw tote below' },
    detail: { src: printBerry, alt: 'Close up of the berry shorts and their tiny apricot crab, stingray and palm print' },
    ink: COLORS.apricot,
    inkName: 'Apricot',
    price: 289,
    lede: 'A deep berry one-piece, paired with matching shorts in our apricot crab, stingray and palm print.',
    mood: 'for golden evenings',
  },
  {
    slug: 'coral-pink',
    no: '02',
    name: 'Coral Pink',
    color: COLORS.coral,
    photo: { src: flatCoral, alt: 'The coral pink set laid flat on linen: a coral one-piece over matching shorts printed with tiny berry crabs, stingrays and palms' },
    scene: { src: sceneCoral, alt: 'The coral pink set on a towel on a teak lounger by the pool, a straw hat beside it' },
    ink: COLORS.berry,
    inkName: 'Berry',
    price: 289,
    lede: 'A warm coral one-piece, paired with matching shorts in our berry crab, stingray and palm print.',
    mood: 'for the first swim',
  },
  {
    slug: 'seafoam',
    no: '03',
    name: 'Seafoam',
    color: COLORS.seafoam,
    photo: { src: flatSeafoam, alt: 'The seafoam set laid flat on linen: a mint one-piece over matching shorts printed with tiny berry crabs, stingrays and palms' },
    scene: { src: sceneSeafoam, alt: 'The seafoam set tucked into a straw beach bag on the sand, the sea behind' },
    ink: COLORS.berry,
    inkName: 'Berry',
    price: 289,
    lede: 'A cool seafoam one-piece, paired with matching shorts in our berry crab, stingray and palm print.',
    mood: 'for clear water',
  },
  {
    slug: 'apricot',
    no: '04',
    name: 'Apricot',
    color: COLORS.apricot,
    photo: { src: flatApricot, alt: 'The apricot set laid flat on linen: an apricot one-piece over matching shorts printed with tiny berry crabs, stingrays and palms' },
    scene: { src: sceneApricot, alt: 'The apricot set and sunglasses on the stone steps of a pool' },
    ink: COLORS.berry,
    inkName: 'Berry',
    price: 289,
    lede: 'A sunny apricot one-piece, paired with matching shorts in our berry crab, stingray and palm print.',
    mood: 'for long afternoons',
  },
]

// PLACEHOLDER: extra colourways so the shop grid has more to show. They are
// recoloured copies of the four sets' photos, are not part of Collection 01,
// and appear only in the shop grids. Remove or replace them before launch.
export const MORE_SETS: SwimSet[] = [
  {
    slug: 'rose',
    no: '05',
    name: 'Rose',
    color: '#E46FA6',
    photo: { src: flatRose, alt: 'The rose set laid flat on linen: a pink one-piece over matching shorts printed with tiny violet crabs, stingrays and palms' },
    scene: { src: sceneRose, alt: 'The rose set on a towel on a teak lounger by the pool, with a straw hat' },
    ink: '#5B3E8C',
    inkName: 'Violet',
    price: 289,
    lede: 'A bright rose one-piece, paired with matching shorts in a violet crab, stingray and palm print.',
    mood: 'for the beach club',
    tag: 'New',
  },
  {
    slug: 'sky',
    no: '06',
    name: 'Sky',
    color: '#A9C7E3',
    photo: { src: flatSky, alt: 'The sky set laid flat on linen: a pale blue one-piece over matching shorts printed with tiny crabs, stingrays and palms' },
    scene: { src: sceneSky, alt: 'The sky set tucked into a straw beach bag on the sand, the sea behind' },
    ink: COLORS.berry,
    inkName: 'Berry',
    price: 289,
    lede: 'A soft sky-blue one-piece, paired with matching shorts in our berry crab, stingray and palm print.',
    mood: 'for still mornings',
    tag: 'New',
  },
  {
    slug: 'lemon',
    no: '07',
    name: 'Lemon',
    color: '#F2CE48',
    photo: { src: flatLemon, alt: 'The lemon set laid flat on linen: a yellow one-piece over matching shorts printed with tiny berry crabs, stingrays and palms' },
    scene: { src: sceneLemon, alt: 'The lemon set and sunglasses on the stone steps of a pool' },
    ink: COLORS.berry,
    inkName: 'Berry',
    price: 289,
    lede: 'A sunny lemon one-piece, paired with matching shorts in our berry crab, stingray and palm print.',
    mood: 'for bright afternoons',
    tag: 'New',
  },
  {
    slug: 'navy',
    no: '08',
    name: 'Navy',
    color: '#25305E',
    photo: { src: flatNavy, alt: 'The navy set laid flat on linen: a navy one-piece over matching shorts printed with tiny apricot crabs, stingrays and palms' },
    scene: { src: sceneNavy, alt: 'The navy set hanging from a wooden peg on a sunlit plaster wall, a straw tote below' },
    ink: COLORS.apricot,
    inkName: 'Apricot',
    price: 289,
    lede: 'A deep navy one-piece, paired with matching shorts in our apricot crab, stingray and palm print.',
    mood: 'for late swims',
    tag: 'New',
  },
]

/** Everything the shop grids show: the four sets, then the placeholder colourways */
export const ALL_SETS: SwimSet[] = [...SETS, ...MORE_SETS]

/** TODO: confirm currency and pricing before launch */
export const CURRENCY = 'SAR'
export const formatPrice = (n: number) => `${CURRENCY} ${n}`

/** Placeholder sizes until the size chart is confirmed */
export const SIZES = ['XS', 'S', 'M', 'L', 'XL'] as const
export type Size = (typeof SIZES)[number]

export const getSet = (slug?: string) => ALL_SETS.find((s) => s.slug === slug)

export const otherSets = (slug: string) => SETS.filter((s) => s.slug !== slug)
