import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

/* AOS Animation */
import AOS from 'aos'
import 'aos/dist/aos.css'

AOS.init({
  duration: 1200,
  once: false,
})

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)