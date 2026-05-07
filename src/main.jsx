import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { RetailOutletsProvider } from './context/RetailOutletsContext'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RetailOutletsProvider>
      <App />
    </RetailOutletsProvider>
  </StrictMode>,
)
