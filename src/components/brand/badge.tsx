import { useId } from 'react'
import { Sun } from './sun'
import { cn } from '@/lib/utils'

/** Round stamp: text running around the Solae sun, turning slowly */
export function Badge({ text, className }: { text: string; className?: string }) {
  const id = 'b' + useId().replace(/[^a-zA-Z0-9]/g, '')
  return (
    <span className={cn('badge', className)} aria-hidden="true">
      <svg viewBox="0 0 200 200" className="badge__ring">
        <defs>
          <path id={id} d="M100,100 m-74,0 a74,74 0 1,1 148,0 a74,74 0 1,1 -148,0" />
        </defs>
        <text>
          <textPath href={`#${id}`} textLength="462" lengthAdjust="spacing">
            {text}
          </textPath>
        </text>
      </svg>
      <Sun className="badge__sun" />
    </span>
  )
}
