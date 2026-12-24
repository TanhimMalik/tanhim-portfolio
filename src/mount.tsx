import { StrictMode, type ReactNode } from 'react'
import { createRoot } from 'react-dom/client'
import { Analytics } from '@vercel/analytics/react'
import '@fontsource-variable/bricolage-grotesque/opsz.css'
import '@fontsource-variable/inter'
import '@fontsource-variable/jetbrains-mono'
import './index.css'
import { initSpotlight } from './spotlight'

export function mount(page: ReactNode) {
  initSpotlight()

  createRoot(document.getElementById('root')!).render(
    <StrictMode>
      {page}
      <Analytics />
    </StrictMode>,
  )
}
