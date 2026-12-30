// Starts the page in the browser. The words are already in the HTML (see tools/prerender.mjs).
import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { Frame } from './parts/Frame'
import { routeFor } from './routes'
import '@fontsource-variable/fraunces/opsz.css'
import '@fontsource-variable/fraunces/opsz-italic.css'
import '@fontsource-variable/archivo/wght.css'
import './styles/tokens.css'
import './styles/base.css'
import './styles/parts.css'

const root = document.getElementById('root')
const app = (
  <StrictMode>
    <Frame route={routeFor(window.location.pathname)} />
  </StrictMode>
)

// `npm run dev` serves the empty shell, so there's nothing to take over.
if (root.firstElementChild) hydrateRoot(root, app)
else createRoot(root).render(app)
