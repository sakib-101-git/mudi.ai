import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './styles/fonts'
import './styles/index.css'

const root = document.getElementById('root')
if (!root) throw new Error('#root missing')

createRoot(root).render(
  <StrictMode>
    <main className="paper-grain grid min-h-dvh place-items-center bg-paper p-6">
      <h1 lang="bn" className="font-bn-display text-5xl text-lal">বলুন, হিসাব হবে</h1>
    </main>
  </StrictMode>,
)
