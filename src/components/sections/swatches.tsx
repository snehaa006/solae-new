import type { CSSProperties } from 'react'
import { SETS } from '@/data/sets'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip'
import { cn } from '@/lib/utils'

type Props = { value: string; onChange: (slug: string) => void; label: string; size?: 'lg' }

/** Colourway picker (shadcn ToggleGroup) — one swatch per set */
export function Swatches({ value, onChange, label, size }: Props) {
  return (
    <ToggleGroup
      type="single"
      value={value}
      onValueChange={(v) => v && onChange(v)}
      aria-label={label}
      spacing={3}
      className="gap-3"
    >
      {SETS.map((s) => (
        <Tooltip key={s.slug}>
          <TooltipTrigger asChild>
            <ToggleGroupItem
              value={s.slug}
              aria-label={s.name}
              className={cn('swatch', size === 'lg' && 'swatch--lg')}
              style={{ '--sw': s.suit } as CSSProperties}
            />
          </TooltipTrigger>
          <TooltipContent className="bg-berry font-sans text-cream" sideOffset={10}>
            {s.name}
          </TooltipContent>
        </Tooltip>
      ))}
    </ToggleGroup>
  )
}
