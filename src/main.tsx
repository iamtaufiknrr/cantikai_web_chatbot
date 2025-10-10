// src/main.tsx (FINAL)
import React from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import './index.css'
import { initRemoveBoltBadge } from './removeBoltBadgeSafe'

// Inisialisasi remover watermark setelah DOM tersedia
initRemoveBoltBadge()

createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
)
