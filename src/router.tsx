import { lazy, Suspense, type ComponentType, type LazyExoticComponent } from 'react'
import { createBrowserRouter } from 'react-router'

const KitPage = lazy(() => import('./kit/KitPage'))

function page(C: LazyExoticComponent<ComponentType>) {
  return (
    <Suspense fallback={<div className="min-h-dvh bg-paper" aria-busy="true" />}>
      <C />
    </Suspense>
  )
}

export const router = createBrowserRouter([
  { path: '/', element: page(KitPage) },
  { path: '/kit', element: page(KitPage) },
])
