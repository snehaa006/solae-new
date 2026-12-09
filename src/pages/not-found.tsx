import { isRouteErrorResponse, useRouteError } from 'react-router'
import ladder from '@/assets/photos/ladder.webp'
import { TransitionLink } from '@/app/transition'
import { Button, Roll } from '@/components/ui/button'
import { useDocumentTitle } from '@/hooks/use-document-title'

function Lost({ label, title, text, cta }: { label: string; title: string; text: string; cta: string }) {
  return (
    <section className="wrap lost page">
      <figure className="lost__photo">
        <img src={ladder} alt="A pool ladder leading into clear mint water" width={700} height={700} />
      </figure>
      <div className="lost__copy">
        <p className="eyebrow">{label}</p>
        <h1 className="display">{title}</h1>
        <p className="lede">{text}</p>
        <Button asChild>
          <TransitionLink to="/">
            <Roll>{cta}</Roll>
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
      label="error 404"
      title="lost at sea."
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
      label="something went wrong"
      title="a passing cloud."
      text="Something did not load as it should. Try again in a moment."
      cta="Back home"
    />
  )
}
