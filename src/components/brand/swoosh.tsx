import { Sun } from './sun'
import { cn } from '@/lib/utils'

/** A fine line that ends in the Solae sun, used as a divider and accent */
export function Swoosh({ className, long }: { className?: string; long?: boolean }) {
  return (
    <span className={cn('swoosh', long && 'swoosh--long', className)} aria-hidden="true">
      <i />
      <Sun />
    </span>
  )
}
