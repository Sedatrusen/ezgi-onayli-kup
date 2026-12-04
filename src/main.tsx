import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'

// Remove pre-rendered head SEO tags before React mounts so React 19 / Helmet
// does not leave duplicate <title>, <meta>, <link>, or JSON-LD tags in <head>.
document.head
  .querySelectorAll('[data-prerender="true"]')
  .forEach((node) => node.remove())

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
