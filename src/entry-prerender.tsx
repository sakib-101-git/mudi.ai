/**
 * Build-time only: renders the landing page to static HTML (scripts/prerender.mjs writes it into
 * dist/index.html). Nothing here runs on a server; the deployed site is static files.
 */
import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router'
import { MotionConfig } from 'motion/react'
import { LangProvider } from './i18n/LangProvider'
import LandingPage from './landing/LandingPage'
import type { Lang } from './types'

export function render(lang: Lang): string {
  return renderToString(
    <StrictMode>
      <LangProvider initial={lang}>
        <MotionConfig reducedMotion="user">
          <StaticRouter location="/">
            <LandingPage />
          </StaticRouter>
        </MotionConfig>
      </LangProvider>
    </StrictMode>,
  )
}
