import { lazy, Suspense, type ComponentType, type LazyExoticComponent } from 'react'
import { createBrowserRouter, Navigate } from 'react-router'
// The landing page is the entry point most visitors see, so it ships in the main bundle;
// /app, /lender and /kit are split out and fetched only when visited.
import LandingPage from './landing/LandingPage'

const KitPage = lazy(() => import('./kit/KitPage'))
const NotFound = lazy(() => import('./landing/NotFound'))
const LenderPage = lazy(() => import('./lender/LenderPage'))
const AppLayout = lazy(() => import('./app/AppLayout'))
const Onboarding = lazy(() => import('./app/screens/Onboarding'))
const Home = lazy(() => import('./app/screens/Home'))
const Voice = lazy(() => import('./app/screens/Voice'))
const BakiList = lazy(() => import('./app/screens/BakiList'))
const CustomerDetail = lazy(() => import('./app/screens/CustomerDetail'))
const Hisab = lazy(() => import('./app/screens/Hisab'))
const Scan = lazy(() => import('./app/screens/Scan'))
const Stock = lazy(() => import('./app/screens/Stock'))
const Forecast = lazy(() => import('./app/screens/Forecast'))
const Score = lazy(() => import('./app/screens/Score'))
const More = lazy(() => import('./app/screens/More'))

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
  { path: '/', element: <LandingPage /> },
  { path: '/kit', element: page(KitPage) },
  { path: '/lender', element: page(LenderPage) },
  {
    path: '/app',
    element: page(AppLayout),
    children: [
      { index: true, element: <AppIndex /> },
      { path: 'onboarding', Component: Onboarding },
      { path: 'home', Component: Home },
      { path: 'voice', Component: Voice },
      { path: 'baki', Component: BakiList },
      { path: 'baki/:id', Component: CustomerDetail },
      { path: 'hisab', Component: Hisab },
      { path: 'scan', Component: Scan },
      { path: 'stock', Component: Stock },
      { path: 'forecast', Component: Forecast },
      { path: 'score', Component: Score },
      { path: 'more', Component: More },
      { path: '*', element: <Navigate to="/app/home" replace /> },
    ],
  },
  { path: '*', element: page(NotFound) },
])
