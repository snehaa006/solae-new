import { Badge } from '@/components/brand/badge'
import { WaitlistForm } from '@/components/sections/waitlist'

/** Shell panel: a turning stamp, the line, the email field (after the Kava newsletter block) */
export function Signup() {
  return (
    <section className="signup wrap" data-float-hide>
      <div className="signup__panel">
        <span className="signup__shade" aria-hidden="true" />
        <Badge text="first pick of collection 01 · join the list · " />
        <h2 className="h2" data-split>
          be first <em>in the water.</em>
        </h2>
        <div className="signup__form" data-reveal>
          <p className="lede">Launch news and first pick of Collection 01 in April 2027. Nothing else, promise.</p>
          <WaitlistForm id="home-email" cta="join" idle="No spam, just the sun." />
        </div>
      </div>
    </section>
  )
}
