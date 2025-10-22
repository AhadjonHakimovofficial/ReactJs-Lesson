import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import ReduserCom from './Components'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ReduserCom/>
  </StrictMode>,
)
