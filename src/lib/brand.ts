/**
 * Brand artwork, parsed once from the traced sprite so components can
 * render (and animate) individual sun rays, letters and motifs.
 */
import spriteRaw from '@/assets/sprite.svg?raw'

export const SPRITE = spriteRaw

export const COLORS = {
  cream: '#FAF2E3',
  berry: '#6B1F4A',
  coral: '#EE8C7E',
  seafoam: '#A8D5C2',
  apricot: '#F2A65A',
  shell: '#F9DCD5',
  seafoamLight: '#DDF0E7',
  paper: '#FFFCF6',
  creamDeep: '#F6EAD5',
} as const

const symbolBody = (id: string) =>
  spriteRaw.match(new RegExp(`<symbol id="${id}"[^>]*>([\\s\\S]*?)</symbol>`))?.[1] ?? ''

const paths = (src: string) =>
  [...src.matchAll(/<path([^>]*?) d="([^"]+)"/g)].map((m) => ({ attrs: m[1], d: m[2] }))

const sunParts = paths(symbolBody('i-sun'))

/** Ghalia's sun: one spiral + 16 rays, centred at (323.5, 324.5) in a 664×664 box */
export const SUN = {
  viewBox: '0 0 664 664',
  cx: 323.5,
  cy: 324.5,
  origin: '323.5 324.5',
  spiral: sunParts.find((p) => p.attrs.includes('sun-spiral'))?.d ?? '',
  rays: sunParts.filter((p) => p.attrs.includes('sun-ray')).map((p) => p.d),
  /** stroked centreline of the spiral, used as a mask so the spiral can "draw" itself */
  guide: spriteRaw.match(/id="spiral-guide" d="([^"]+)"/)?.[1] ?? '',
}

/** Wordmark letters in the 1243×415 wordmark space */
export const LETTERS = Object.fromEntries(
  'SOLAE'.split('').map((l) => [l, paths(symbolBody(`l-${l}`))[0]?.d ?? '']),
) as Record<'S' | 'O' | 'L' | 'A' | 'E', string>

export type MotifName = 'crab' | 'stingray' | 'palm' | 'sun'

export const MOTIFS: Record<MotifName, { viewBox: string; label: string }> = {
  crab: { viewBox: '0 0 1100 781', label: 'Crab' },
  stingray: { viewBox: '0 0 1045 785', label: 'Stingray' },
  palm: { viewBox: '0 0 680 787', label: 'Palm tree' },
  sun: { viewBox: '0 0 664 664', label: 'Sun' },
}

export const motifPath = (name: Exclude<MotifName, 'sun'>) => paths(symbolBody(`i-${name}`))[0]?.d ?? ''

/** Repeating crab / stingray / palm pattern as a CSS background */
export function motifPatternUrl(ink: string) {
  const place = (id: Exclude<MotifName, 'sun'>, x: number, y: number, w: number) => {
    const [, , vw, vh] = MOTIFS[id].viewBox.split(' ').map(Number)
    const s = w / vw
    return `<path transform="translate(${x} ${y}) rotate(-8 ${w / 2} ${(vh * s) / 2}) scale(${s})" d="${motifPath(id)}"/>`
  }
  const svg =
    `<svg xmlns="http://www.w3.org/2000/svg" width="300" height="260" viewBox="0 0 300 260"><g fill="${ink}">` +
    place('stingray', 14, 22, 78) + place('crab', 128, 30, 66) + place('palm', 236, 8, 52) +
    place('palm', 50, 140, 52) + place('stingray', 160, 150, 78) + place('crab', 262, 160, 66) +
    `</g></svg>`
  return `url("data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}")`
}
