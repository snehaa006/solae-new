import setBerry from '@/assets/photos/set-berry.webp'
import setCoral from '@/assets/photos/set-coral.webp'
import setSeafoam from '@/assets/photos/set-seafoam.webp'
import setApricot from '@/assets/photos/set-apricot.webp'
import hero from '@/assets/photos/hero.webp'
import poolside from '@/assets/photos/poolside.webp'
import tote from '@/assets/photos/tote.webp'
import beach from '@/assets/photos/beach.webp'
import { COLORS } from '@/lib/brand'

export type SwimSet = {
  slug: string
  no: string
  name: string
  /** one-piece colour, used for swatches */
  color: string
  /** soft field behind the product photo (matches the photo's own background) */
  tint: string
  /** print background + motif colours, for the CSS print swatch */
  printBg: string
  printInk: string
  /** product shot (placeholder) */
  photo: string
  /** lifestyle shot (placeholder) */
  scene: string
  sceneAlt: string
  lede: string
}

// NOTE: names, colourways, copy and photos are placeholders (the photos are
// AI-generated stand-ins) until the final Collection 01 line-up and
// photography are confirmed.
export const SETS: SwimSet[] = [
  {
    slug: 'berry',
    no: '01',
    name: 'Berry',
    color: COLORS.berry,
    tint: '#F9D7D0',
    printBg: COLORS.berry,
    printInk: COLORS.apricot,
    photo: setBerry,
    scene: hero,
    sceneAlt: 'The berry set laid flat on cream linen beside a straw hat and sunglasses',
    lede: 'A deep berry one-piece, paired with matching shorts in our apricot crab, stingray and palm print.',
  },
  {
    slug: 'coral-pink',
    no: '02',
    name: 'Coral Pink',
    color: COLORS.coral,
    tint: '#FDEADD',
    printBg: COLORS.coral,
    printInk: COLORS.berry,
    photo: setCoral,
    scene: poolside,
    sceneAlt: 'The coral pink set folded on a white towel at the edge of a pool',
    lede: 'A warm coral one-piece, paired with matching shorts in our berry crab, stingray and palm print.',
  },
  {
    slug: 'seafoam',
    no: '03',
    name: 'Seafoam',
    color: COLORS.seafoam,
    tint: '#DEF0E7',
    printBg: COLORS.seafoam,
    printInk: COLORS.berry,
    photo: setSeafoam,
    scene: tote,
    sceneAlt: 'Seafoam printed shorts tucked into a straw tote on the sand',
    lede: 'A cool seafoam one-piece, paired with matching shorts in our berry crab, stingray and palm print.',
  },
  {
    slug: 'apricot',
    no: '04',
    name: 'Apricot',
    color: COLORS.apricot,
    tint: '#F4E9D4',
    printBg: COLORS.apricot,
    printInk: COLORS.berry,
    photo: setApricot,
    scene: beach,
    sceneAlt: 'Palm trees over a quiet beach at golden hour',
    lede: 'A sunny apricot one-piece, paired with matching shorts in our berry crab, stingray and palm print.',
  },
]

export const getSet = (slug?: string) => SETS.find((s) => s.slug === slug)

export const otherSets = (slug: string) => SETS.filter((s) => s.slug !== slug)
