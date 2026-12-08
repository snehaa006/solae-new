import { useState, type FormEvent } from 'react'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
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

type FormProps = { id: string; interest?: string; dark?: boolean; cta?: string; done?: string; idle?: string }

/** Email + square button on a single underline */
export function WaitlistForm({ id, interest, dark, cta = 'Join the waitlist', done = 'You are on the list. See you in the sun this April.', idle = 'Launch news and first pick of Collection 01. Nothing else.' }: FormProps) {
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
  }

  return (
    <form onSubmit={submit} noValidate>
      <div className={cn('field', !dark && 'field--dark')}>
        <Label htmlFor={id} className="sr-only">
          Email address
        </Label>
        <Input
          id={id}
          type="email"
          placeholder="Your email address"
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          aria-invalid={!!note?.error}
          aria-describedby={`${id}-note`}
          className={cn(
            'h-[52px] flex-1 border-0 bg-transparent px-0 text-[16px] font-light shadow-none focus-visible:ring-0 aria-invalid:ring-0 md:text-[16px]',
            dark ? 'text-cream placeholder:text-cream/55' : 'text-berry placeholder:text-berry/50',
          )}
        />
        <Button type="submit" variant={dark ? 'coral' : 'default'}>
          {cta}
        </Button>
      </div>
      <p id={`${id}-note`} className={cn('form-note', dark ? 'text-cream/70' : 'text-berry/70', note?.error && (dark ? '!text-shell' : '!text-[#A3263C]'))} aria-live="polite">
        {note?.text ?? idle}
      </p>
    </form>
  )
}

/** Berry close: join the waitlist */
export function Waitlist() {
  return (
    <section className="waitlist on-dark" id="waitlist">
      <div className="wrap waitlist__grid">
        <div>
          <p className="label" data-reveal>
            April 2027
          </p>
          <h2 className="h2" data-split>
            Be first in <em>the water.</em>
          </h2>
          <p className="lede waitlist__lede" data-reveal>
            Join the waitlist for launch news and first pick of Collection 01.
          </p>
        </div>
        <div data-reveal>
          <WaitlistForm id="wl-email" dark />
        </div>
      </div>
    </section>
  )
}

