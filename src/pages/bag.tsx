import { BagView } from '@/components/sections/bag-view'
import { useDocumentTitle } from '@/hooks/use-document-title'

/** The bag as a page, for "View bag page" in the drawer (after Acme Cups' cart page) */
export function BagPage() {
  useDocumentTitle('Your bag')
  return (
    <div className="page wrap">
      <h1 className="sr-only">Your bag</h1>
      <BagView page />
    </div>
  )
}
