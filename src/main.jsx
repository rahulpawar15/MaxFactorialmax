import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import MaxNumber from './MaxNumber.jsx';
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
    <MaxNumber></MaxNumber>
  </StrictMode>,
)
