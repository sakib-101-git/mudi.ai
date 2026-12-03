import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { RouterProvider } from 'react-router'
import { MotionConfig } from 'motion/react'
import './styles/fonts'
import './styles/index.css'
import { LangProvider } from './i18n/LangProvider'
import { router } from './router'

const root = document.getElementById('root')
if (!root) throw new Error('#root missing')

createRoot(root).render(
  <StrictMode>
    <LangProvider>
      {/* reducedMotion="user": transforms are dropped when the OS asks for reduced motion */}
      <MotionConfig reducedMotion="user">
        <RouterProvider router={router} />
      </MotionConfig>
    </LangProvider>
  </StrictMode>,
)
