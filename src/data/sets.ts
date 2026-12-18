import turtleFront from '@/assets/photos/designs/turtle-front.webp'
import turtleBack from '@/assets/photos/designs/turtle-back.webp'
import turtleShorts from '@/assets/photos/designs/turtle-shorts.webp'
import turtleFull from '@/assets/photos/designs/turtle-full.webp'
import turtleSwatch from '@/assets/photos/designs/swatch-turtle.webp'
import stripeFront from '@/assets/photos/designs/stripe-front.webp'
import stripeFull from '@/assets/photos/designs/stripe-full.webp'
import stripeSwatch from '@/assets/photos/designs/swatch-stripe.webp'
import shellFront from '@/assets/photos/designs/shell-front.webp'
import shellBack from '@/assets/photos/designs/shell-back.webp'
import shellShorts from '@/assets/photos/designs/shell-shorts.webp'
import shellFull from '@/assets/photos/designs/shell-full.webp'
import shellSwatch from '@/assets/photos/designs/swatch-shell.webp'

/** A product picture and the words that describe it */
export type Photo = { src: string; alt: string }

export type SwimSet = {
  slug: string
  no: string
  name: string
  /** the one-piece, in a few words */
  top: string
  /** the shorts, in a few words */
  shorts: string
  /** the set's plain colour (the shorts, or the shell one-piece's teal), for dots and pairs */
  color: string
  /** that colour's name */
  colorName: string
  /** a square of the one-piece's print, for swatches */
  swatch: string
  /** the set from the front: the product picture */
  photo: Photo
  /** the second picture: the back, or the whole figure */
  scene: Photo
  /** a close look at the shorts, where there is one */
  detail?: Photo
  /** the whole figure, head to toe, where it is not already the scene */
  full?: Photo
  price: number
  lede: string
  /** a small word over the picture in the shop, like "New" */
  tag?: string
}

// Ghalia's own designs, from her product pictures.
// NOTE: the names and the price are placeholders until she confirms them.
export const SETS: SwimSet[] = [
  {
    slug: 'turtle',
    no: '01',
    name: 'Turtle',
    top: 'Turtle print one-piece',
    shorts: 'green board shorts',
    color: '#366750',
    colorName: 'Green',
    swatch: turtleSwatch,
    photo: {
      src: turtleFront,
      alt: 'The Turtle set from the front: a square-neck one-piece printed with sea turtles, leaves and shells on cream, over green board shorts with a drawstring',
    },
    scene: {
      src: turtleBack,
      alt: 'The Turtle set from the back: crossed straps joined by a ring over an open back, and the green board shorts',
    },
    detail: { src: turtleShorts, alt: 'The green board shorts close up, tied at the waist with a drawstring' },
    full: { src: turtleFull, alt: 'The Turtle set worn, head to toe' },
    price: 289,
    lede: 'A square-neck one-piece printed with sea turtles, leaves and shells on cream, with crossed straps and an open back, over green board shorts.',
  },
  {
    slug: 'stripe',
    no: '02',
    name: 'Stripe',
    top: 'Striped halter one-piece',
    shorts: 'teal board shorts',
    color: '#0F626E',
    colorName: 'Teal',
    swatch: stripeSwatch,
    photo: {
      src: stripeFront,
      alt: 'The Stripe set from the front: a halter one-piece in coral, apricot, teal and green stripes with a teal panel at the neckline, over teal board shorts',
    },
    scene: { src: stripeFull, alt: 'The Stripe set worn, head to toe' },
    price: 289,
    lede: 'A halter one-piece in stripes of coral, apricot, teal and green, with a deep teal panel at the neckline, over teal board shorts.',
  },
  {
    slug: 'shell',
    no: '03',
    name: 'Shell',
    top: 'Teal one-piece with a shell print bust',
    shorts: 'shell print shorts',
    color: '#176B78',
    colorName: 'Teal',
    swatch: shellSwatch,
    photo: {
      src: shellFront,
      alt: 'The Shell set from the front: a teal one-piece with a bust printed with shells and coral, over matching shell and coral print shorts tied with a teal drawstring',
    },
    scene: { src: shellBack, alt: 'The Shell set from the back: thin straps over a teal back, and the printed shorts' },
    detail: { src: shellShorts, alt: 'The shell print shorts close up: coral, scallop shells, starfish and seaweed on cream' },
    full: { src: shellFull, alt: 'The Shell set worn, head to toe' },
    price: 289,
    lede: 'A teal one-piece with a bust printed in shells and coral, over shorts in the same print, tied at the waist in teal.',
  },
]

/** Everything the shop grids show */
export const ALL_SETS: SwimSet[] = SETS

/** TODO: confirm currency and pricing before launch */
export const CURRENCY = 'SAR'
export const formatPrice = (n: number) => `${CURRENCY} ${n}`

/** Placeholder sizes until the size chart is confirmed */
export const SIZES = ['XS', 'S', 'M', 'L', 'XL'] as const
export type Size = (typeof SIZES)[number]

export const getSet = (slug?: string) => ALL_SETS.find((s) => s.slug === slug)

export const otherSets = (slug: string) => SETS.filter((s) => s.slug !== slug)

/** every picture of a set, in the order a gallery pages through them */
export const picsOf = (s: SwimSet) => [s.photo, s.scene, ...(s.detail ? [s.detail] : [])]
