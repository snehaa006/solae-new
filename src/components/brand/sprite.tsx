import { memo } from 'react'
import { SPRITE } from '@/lib/brand'

/** Inline sprite: symbols, swim-set shapes, print patterns and filters */
export const Sprite = memo(function Sprite() {
  return <div className="sprite" aria-hidden="true" dangerouslySetInnerHTML={{ __html: SPRITE }} />
})
