import { createBrowserRouter, createHashRouter, type RouteObject } from 'react-router'
import { RootLayout } from '@/components/layout/root-layout'
import { BagPage } from '@/pages/bag'
import { CollectionPage } from '@/pages/collection'
import { HomePage } from '@/pages/home'
import { NotFoundPage, RouteError } from '@/pages/not-found'
import { SetPage, setLoader } from '@/pages/set'
import { StoryPage } from '@/pages/story'

export const routes: RouteObject[] = [
  {
    path: '/',
    element: <RootLayout />,
    children: [
      {
        errorElement: <RouteError />,
        children: [
          { index: true, element: <HomePage /> },
          { path: 'sets', element: <CollectionPage /> },
          // dynamic route: /sets/berry, /sets/coral-pink, …
          { path: 'sets/:slug', element: <SetPage />, loader: setLoader },
          { path: 'story', element: <StoryPage /> },
          { path: 'bag', element: <BagPage /> },
          { path: '*', element: <NotFoundPage /> },
        ],
      },
    ],
  },
]

// Hash routing for the self-contained preview build (works from any folder).
export const router = __HASH_ROUTER__ ? createHashRouter(routes) : createBrowserRouter(routes)
