import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

/** Arched or oval window with a fine inner line (after the Pinterest reference) */
export function Frame({ shape = 'arch', className, children }: { shape?: 'arch' | 'oval'; className?: string; children: ReactNode }) {
  return <div className={cn('frame', `frame--${shape}`, className)}>{children}</div>
}
