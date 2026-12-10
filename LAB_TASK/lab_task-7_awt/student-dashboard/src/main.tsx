import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.tsx'
import '../src/assets/css/index.css'



import ThemeProvider from "./store/ThemeContext"
createRoot(document.getElementById('root')!).render(
  <StrictMode>
      <ThemeProvider>
          <App></App>
      </ThemeProvider>
  </StrictMode>,
)
