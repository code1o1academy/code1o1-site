import { StrictMode } from 'react'
import '@fontsource-variable/instrument-sans/wdth.css'
import '@fontsource-variable/jetbrains-mono/wght.css'
import { createRoot, hydrateRoot } from 'react-dom/client'
import App from './App.jsx'
import { pageFromPath } from './seo.js'

const container = document.getElementById('root')
const app = (
  <StrictMode>
    <App initialPage={pageFromPath(window.location.pathname)} />
  </StrictMode>
)

// Pages are pre-rendered at build time; attach to that HTML when it is there.
if (container.hasChildNodes()) {
  hydrateRoot(container, app)
} else {
  createRoot(container).render(app)
}
