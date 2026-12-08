import type { SVGProps } from 'react'
import { TransitionLink } from '@/app/transition'
import { cn } from '@/lib/utils'
import { Wordmark } from './icon'
import { Sun } from './sun'

export function Logo({ className }: { className?: string }) {
  return (
    <TransitionLink to="/" className={cn('logo', className)} aria-label="Solae, home">
      <Sun className="logo__sun" />
      <Wordmark className="logo__word" />
    </TransitionLink>
  )
}

export function InstagramIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} aria-hidden="true" {...props}>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4.2" />
      <circle cx="17.3" cy="6.7" r=".9" fill="currentColor" stroke="none" />
    </svg>
  )
}

/** TODO: swap in the real Instagram handle and URL */
export const INSTAGRAM = { handle: '@solae', url: 'https://www.instagram.com/' }
