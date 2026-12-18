import { useState, type FormEvent } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { toast } from 'sonner'
import { useUI } from '@/app/ui'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { cn } from '@/lib/utils'
import { chime, sfx } from '@/lib/sfx'

export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

/** Front-end only for now. TODO: connect to the real waitlist (e.g. Shopify / Klaviyo) before launch. */
export function joinWaitlist(email: string, interest?: string) {
  try {
    const list = JSON.parse(localStorage.getItem('solae-waitlist') ?? '[]') as unknown[]
    list.push({ email, interest, at: new Date().toISOString() })
    localStorage.setItem('solae-waitlist', JSON.stringify(list))
  } catch {
    /* storage unavailable */
  }
}

type FormProps = {
  id: string
  interest?: string
  /** text button; without it the field ends in a round arrow button */
  cta?: string
  done?: string
  idle?: string
  className?: string
  onDone?: () => void
}

/** Pill email field with a round arrow (or a pill button) */
export function WaitlistForm({
  id,
  interest,
  cta,
  done = 'You are on the list. See you in the sun this April.',
  idle = 'Launch news and first pick of Collection 01. Nothing else.',
  className,
  onDone,
}: FormProps) {
  const [email, setEmail] = useState('')
  const [note, setNote] = useState<{ text: string; error?: boolean } | null>(null)

  const submit = (e: FormEvent) => {
    e.preventDefault()
    if (!EMAIL_RE.test(email.trim())) {
      setNote({ text: 'That email looks a little off. Mind checking it?', error: true })
      sfx('caution', 0.45)
      return
    }
    joinWaitlist(email.trim(), interest)
    setEmail('')
    setNote({ text: done })
    toast('You are on the list', { description: 'Collection 01 · April 2027' })
    chime()
    onDone?.()
  }

  return (
    <form onSubmit={submit} noValidate className={className}>
      <div
        className={cn(
          'flex items-center gap-2',
          cta && 'rounded-full border border-berry/25 bg-cream/70 p-1 pl-0 transition-colors focus-within:border-berry',
        )}
      >
        <Label htmlFor={id} className="sr-only">
          Email address
        </Label>
        <Input
          id={id}
          type="email"
          placeholder="Email address"
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          aria-invalid={!!note?.error}
          aria-describedby={`${id}-note`}
          className={cn(
            'h-[46px] flex-1 rounded-full border-berry/25 bg-cream/55 px-5 text-[15px] text-berry shadow-none placeholder:text-berry/45 focus-visible:border-berry focus-visible:ring-0 aria-invalid:border-[#A3263C] aria-invalid:ring-0 md:text-[15px]',
            cta && 'h-10 border-0 bg-transparent focus-visible:border-0',
          )}
        />
        {cta ? (
          <Button type="submit" size="sm" className="h-11 shrink-0 px-6">
            {cta}
          </Button>
        ) : (
          <Button type="submit" size="icon" variant="outline" className="shrink-0 border-berry/25" aria-label="Join the waitlist">
            <ArrowUpRight />
          </Button>
        )}
      </div>
      <p id={`${id}-note`} className={cn('form-note', note?.error && 'form-note--error')} aria-live="polite">
        {note?.text ?? idle}
      </p>
    </form>
  )
}

/** The waitlist dialog, opened from the announcement bar, the footer, the bag and the set pages */
export function WaitlistDialog() {
  const { sheet, closeSheet } = useUI()
  const open = sheet === 'waitlist'
  return (
    <>
      <Dialog open={open} onOpenChange={(o) => !o && closeSheet()}>
        <DialogContent
          className="justify-items-center gap-3 rounded-none bg-[var(--bg)] p-8 pt-10 text-center text-berry shadow-[0_40px_90px_-40px_rgba(70,20,45,.45)] ring-0 sm:max-w-[460px] sm:p-12"
          data-lenis-prevent
        >
          <p className="eyebrow">Collection 01 · April 2027</p>
          <DialogTitle className="h2">
            Be first <em>in the water</em>
          </DialogTitle>
          <DialogDescription className="max-w-[34ch] text-[15px] text-berry/75">
            Join the waitlist for launch news and first pick of Collection 01.
          </DialogDescription>
          <WaitlistForm id="dlg-email" cta="Join" className="mt-2 w-full" />
        </DialogContent>
      </Dialog>
    </>
  )
}
