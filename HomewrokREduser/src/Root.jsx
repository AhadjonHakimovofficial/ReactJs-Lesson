import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Parentt from './Parent'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Parentt />
  </StrictMode>,
)
