import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { AvatarProvider } from './context/AvatarContext'
import { PawsonalityProvider } from './context/PawsonalityContext'
import './index.css'
import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <PawsonalityProvider>
        <AvatarProvider>
          <App />
        </AvatarProvider>
      </PawsonalityProvider>
    </BrowserRouter>
  </StrictMode>,
)
