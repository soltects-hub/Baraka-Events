import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { captureBootLayout } from './lib/bootScroll'
import { installLeadTracking } from './lib/leadTracking'

// Before React replaces the prerendered page: if a slow-phone visitor has already scrolled it, remember where.
captureBootLayout()

// GA4 generate_lead for WhatsApp / phone / email clicks (see lib/leadTracking.ts).
installLeadTracking()

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
