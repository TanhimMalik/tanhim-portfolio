import { StrictMode, type ReactNode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { Analytics } from '@vercel/analytics/react'
import '@fontsource-variable/bricolage-grotesque/opsz.css'
import '@fontsource-variable/inter'
import '@fontsource-variable/jetbrains-mono'
import './index.css'

// Built pages already contain their HTML (see prerender.tsx), so React takes that over. In
// development the root is empty. While prerendering there is no document, only the tree to render.
export function mount(page: ReactNode) {
  const tree = (
    <StrictMode>
      {page}
      <Analytics />
    </StrictMode>
  )
  if (import.meta.env.SSR) return tree

  const root = document.getElementById('root')!
  if (root.hasChildNodes()) hydrateRoot(root, tree)
  else createRoot(root).render(tree)
}
