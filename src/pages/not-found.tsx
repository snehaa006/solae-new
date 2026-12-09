import { isRouteErrorResponse, useRouteError } from 'react-router'
import pool from '@/assets/photos/scene-coral-pink.webp'
import { TransitionLink } from '@/app/transition'
import { Button } from '@/components/ui/button'
import { useDocumentTitle } from '@/hooks/use-document-title'

function Lost({ label, title, text, cta }: { label: string; title: string; text: string; cta: string }) {
  return (
    <section className="wrap lost page">
      <figure className="lost__photo">
        <img src={pool} alt="The edge of a pool in sun, with folded towels and a straw hat" width={1080} height={1360} />
      </figure>
      <div className="lost__copy">
        <p className="eyebrow">{label}</p>
        <h1 className="h2">{title}</h1>
        <p className="lede">{text}</p>
        <Button asChild>
          <TransitionLink to="/">
            {cta}
          </TransitionLink>
        </Button>
      </div>
    </section>
  )
}

export function NotFoundPage() {
  useDocumentTitle('Page not found')
  return (
    <Lost
      label="Error 404"
      title="Lost at sea."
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
      title="A passing cloud."
      text="Something did not load as it should. Try again in a moment."
      cta="Back home"
    />
  )
}
