import React from 'react'
import { createRoot } from 'react-dom/client'
import { HashRouter, MemoryRouter } from 'react-router-dom'
import { MotionConfig } from 'framer-motion'
import '@fontsource/inter/latin-400.css'
import '@fontsource/inter/latin-600.css'
import '@fontsource/playfair-display/latin-600.css'
import './index.css'
import App from './App'
// Sandboxed previews (about:srcdoc, blob:, data:) have no usable web address,
// and HashRouter crashes there with "Invalid URL". Keep the route in memory instead.
const Router = ['http:', 'https:', 'file:'].includes(window.location.protocol) ? HashRouter : MemoryRouter
createRoot(document.getElementById('root')).render(
  <Router future={{ v7_startTransition: true, v7_relativeSplatPath: true }}><MotionConfig reducedMotion="user"><App /></MotionConfig></Router>
)
