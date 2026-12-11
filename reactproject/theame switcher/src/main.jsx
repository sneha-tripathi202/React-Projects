import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { TheameProvider } from './context/TheameContext.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
  <TheameProvider>
    <App/>
  </TheameProvider>
  </StrictMode>,
)
