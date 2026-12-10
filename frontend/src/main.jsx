import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '../../TRACE_Complete_Branding/tokens/trace-brand-tokens.css'
import './common/trace-theme.css'
import traceIcon from '../../TRACE_Complete_Branding/assets/logos/svg/trace-hologram.svg'
import App from './App.jsx'

document.querySelector('link[rel="icon"]').href = traceIcon

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
