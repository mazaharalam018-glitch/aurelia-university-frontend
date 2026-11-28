import React from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import App from './App.jsx'
import ProgramsPage from './ProgramsPage.jsx'
import PortalPage from './PortalPage.jsx'
import './index.css'

createRoot(document.getElementById('root')).render(
  <React.StrictMode><BrowserRouter><Routes><Route path="/" element={<App />} /><Route path="/programs" element={<ProgramsPage />} /><Route path="/portal" element={<PortalPage />} /></Routes></BrowserRouter></React.StrictMode>,
)
