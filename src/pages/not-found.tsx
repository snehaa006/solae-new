import { isRouteErrorResponse, useRouteError } from 'react-router'
import { TransitionLink } from '@/app/transition'
import { Sun } from '@/components/brand/sun'
import { Button } from '@/components/ui/button'
import { useDocumentTitle } from '@/hooks/use-document-title'

/** 404 — the sun has drifted out to sea */
export function NotFoundPage() {
  useDocumentTitle('Lost at sea')
  return (
    <section className="lost">
      <div className="lost__copy">
        <p className="lost__code">Error 404</p>
        <h1>
          Lost at <em>sea</em>
        </h1>
        <p className="max-w-[34ch]">This page drifted off with the tide. Let us get you back to the beach.</p>
        <Button variant="coral" size="lg" asChild className="mt-2">
          <TransitionLink to="/" label="Good morning">
            <span className="relative">Back to shore</span>
          </TransitionLink>
        </Button>
      </div>
      <Sun className="lost__sun" />
      <div className="lost__sea" aria-hidden="true" />
    </section>
  )
}

/** Route error boundary: 404s get the sea, anything else a gentle note */
export function RouteError() {
  const error = useRouteError()
  if (isRouteErrorResponse(error) && error.status === 404) return <NotFoundPage />
  return (
    <section className="lost">
      <div className="lost__copy">
        <p className="lost__code">Something went wrong</p>
        <h1>
          A little <em>cloud</em>
        </h1>
        <Button variant="coral" size="lg" asChild>
          <TransitionLink to="/">
            <span className="relative">Back home</span>
          </TransitionLink>
        </Button>
      </div>
      <div className="lost__sea" aria-hidden="true" />
    </section>
  )
}
