import { lazy, Suspense, type ComponentType, type LazyExoticComponent } from 'react'
import { createBrowserRouter, Navigate } from 'react-router'

const KitPage = lazy(() => import('./kit/KitPage'))
const AppLayout = lazy(() => import('./app/AppLayout'))
const Home = lazy(() => import('./app/screens/Home'))

function page(C: LazyExoticComponent<ComponentType>) {
  return (
    <Suspense fallback={<div className="min-h-dvh bg-paper" aria-busy="true" />}>
      <C />
    </Suspense>
  )
}

/** First visit in a session goes through onboarding; afterwards /app opens Home. */
function AppIndex() {
  let done = false
  try {
    done = sessionStorage.getItem('mudi.onboarded') === '1'
  } catch {
    /* ignore */
  }
  return <Navigate to={done ? '/app/home' : '/app/onboarding'} replace />
}

export const router = createBrowserRouter([
  { path: '/', element: page(KitPage) },
  { path: '/kit', element: page(KitPage) },
  {
    path: '/app',
    element: page(AppLayout),
    children: [
      { index: true, element: <AppIndex /> },
      { path: 'home', Component: Home },
      { path: '*', element: <Navigate to="/app/home" replace /> },
    ],
  },
])
