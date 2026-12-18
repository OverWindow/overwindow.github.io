import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import App from './App.tsx'
import './style.css'

const root = document.getElementById('root')!
const pathname = window.location.pathname.replace(/index\.html$/, '')
const english = /^\/en(\/|$)/.test(pathname)
const path = english ? pathname.slice(3) || '/' : pathname
const year = Number(root.dataset.year) || new Date().getFullYear()
const app = (
  <StrictMode>
    <App path={path} initialLang={english ? 'en' : 'ko'} year={year} />
  </StrictMode>
)

if (root.hasChildNodes()) hydrateRoot(root, app)
else createRoot(root).render(app)
