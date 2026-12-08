import { isRouteErrorResponse, useRouteError } from 'react-router'
import { TransitionLink } from '@/app/transition'
import { PalmLight } from '@/components/art/palm-light'
import { Button } from '@/components/ui/button'
import { useDocumentTitle } from '@/hooks/use-document-title'

function Lost({ label, title, text, cta }: { label: string; title: React.ReactNode; text: string; cta: string }) {
  return (
    <section className="wrap lost">
      <div>
        <p className="label label--dash">{label}</p>
        <h1 className="display">{title}</h1>
        <p className="lede">{text}</p>
        <Button asChild>
          <TransitionLink to="/">{cta}</TransitionLink>
        </Button>
      </div>
      <div className="arch arch--frame lost__arch">
        <PalmLight tone="warm" seed={13} />
      </div>
    </section>
  )
}

export function NotFoundPage() {
  useDocumentTitle('Page not found')
  return (
    <Lost
      label="Error 404"
      title={<>Lost at <em>sea.</em></>}
      text="This page drifted off with the tide. Let us get you back to the beach."
      cta="Back to the shore"
    />
  )
}

/** Route error boundary: 404s get the page above, anything else a gentle note */
export function RouteError() {
  const error = useRouteError()
  if (isRouteErrorResponse(error) && error.status === 404) return <NotFoundPage />
  return (
    <Lost
      label="Something went wrong"
      title={<>A passing <em>cloud.</em></>}
      text="Something did not load as it should. Try again in a moment."
      cta="Back home"
    />
  )
}
