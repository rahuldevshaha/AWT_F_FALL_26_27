import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.tsx'
import '../src/assets/css/index.css'
import StudentProvider from "./store/StudentContext"


import ThemeProvider from "./store/ThemeContext"
createRoot(document.getElementById('root')!).render(
    <StrictMode>
        <ThemeProvider>
            <StudentProvider>
                <App></App>
            </StudentProvider>
        </ThemeProvider>
    </StrictMode>
)
