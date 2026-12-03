import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { RouterProvider } from 'react-router'
import { MotionConfig } from 'motion/react'
import './styles/fonts'
import './styles/index.css'
import { LangProvider } from './i18n/LangProvider'
import { router } from './router'

const root = document.getElementById('root')
if (!root) throw new Error('#root missing')

const app = (
  <StrictMode>
    <LangProvider>
      {/* reducedMotion="user": transforms are dropped when the OS asks for reduced motion */}
      <MotionConfig reducedMotion="user">
        <RouterProvider router={router} />
      </MotionConfig>
    </LangProvider>
  </StrictMode>
)

// "/" ships prerendered Bangla HTML (scripts/prerender.mjs): take it over. English readers and every
// other route start from an empty #root (an inline script in index.html clears it).
if (location.pathname === '/' && root.firstElementChild) hydrateRoot(root, app)
else {
  root.replaceChildren()
  createRoot(root).render(app)
}
