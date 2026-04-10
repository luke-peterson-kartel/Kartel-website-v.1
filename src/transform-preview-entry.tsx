import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { TransformVisual } from './components/TransformVisual'
import './index.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <TransformVisual />
  </StrictMode>,
)
