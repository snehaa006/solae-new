import { useEffect, useState, type FormEvent } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { toast } from 'sonner'
import { useUI } from '@/app/ui'
import { Sun } from '@/components/brand/sun'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { cn } from '@/lib/utils'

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
      return
    }
    joinWaitlist(email.trim(), interest)
    setEmail('')
    setNote({ text: done })
    toast('You are on the list', { description: 'Collection 01 · April 2027' })
    onDone?.()
  }

  return (
    <form onSubmit={submit} noValidate className={className}>
      <div
        className={cn(
          'flex items-center gap-2',
          cta && 'rounded-full border border-berry/25 bg-white/60 p-1 pl-0 transition-colors focus-within:border-berry',
        )}
      >
        <Label htmlFor={id} className="sr-only">
          Email address
        </Label>
        <Input
          id={id}
          type="email"
          placeholder="enter your email"
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          aria-invalid={!!note?.error}
          aria-describedby={`${id}-note`}
          className={cn(
            'h-[46px] flex-1 rounded-full border-berry/25 bg-white/55 px-5 text-[15px] text-berry shadow-none placeholder:text-berry/45 focus-visible:border-berry focus-visible:ring-0 aria-invalid:border-[#A3263C] aria-invalid:ring-0 md:text-[15px]',
            cta && 'h-10 border-0 bg-transparent focus-visible:border-0',
          )}
        />
        {cta ? (
          <Button type="submit" size="sm" className="shrink-0">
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

/** Floating "join the waitlist" pill + its dialog (after K2O's rewards button) */
export function WaitlistDialog() {
  const { sheet, openSheet, closeSheet, menuOpen } = useUI()
  const open = sheet === 'waitlist'
  const [footer, setFooter] = useState(false)

  // step aside once the footer (with its own sign-up) is on screen
  useEffect(() => {
    const el = document.getElementById('footer')
    if (!el) return
    const io = new IntersectionObserver(([e]) => setFooter(e.isIntersecting), { rootMargin: '0px 0px -10% 0px' })
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return (
    <>
      <button
        type="button"
        className={cn('float-cta', (menuOpen || open || footer) && 'is-hidden')}
        onClick={() => openSheet('waitlist')}
      >
        <span className="float-cta__sun" aria-hidden="true">
          <Sun />
        </span>
        <span>
          <span className="float-cta__long">join the </span>waitlist
        </span>
      </button>
      <Dialog open={open} onOpenChange={(o) => !o && closeSheet()}>
        <DialogContent
          className="justify-items-center gap-3 rounded-[28px] bg-[var(--bg)] p-8 pt-10 text-center text-berry shadow-[0_40px_90px_-40px_rgba(70,20,45,.5)] ring-0 sm:max-w-[460px] sm:p-10"
          data-lenis-prevent
        >
          <Sun className="waitlist-dialog__sun" />
          <p className="eyebrow">collection 01 · april 2027</p>
          <DialogTitle className="font-serif text-[clamp(30px,4vw,40px)] leading-[1.08] font-medium italic">be first in the water</DialogTitle>
          <DialogDescription className="max-w-[34ch] text-[15px] text-berry/75">
            Join the waitlist for launch news and first pick of Collection 01.
          </DialogDescription>
          <WaitlistForm id="dlg-email" cta="join" className="mt-2 w-full" />
        </DialogContent>
      </Dialog>
    </>
  )
}
