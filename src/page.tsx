// Entry for the legal / support pages (privacy/, terms/, refund/, delete-account/, contact/). Each page's HTML says
// which page it is in <body data-page="…">, so every page is a real file any static host can serve.
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { LegalPage, type LegalKey } from './pages/LegalPage'
import { ContactPage, DeleteAccountPage } from './pages/SupportPages'

const page = document.body.dataset.page ?? ''

const content =
  page === 'delete-account' ? <DeleteAccountPage /> : page === 'contact' ? <ContactPage /> : <LegalPage doc={page as LegalKey} />

createRoot(document.getElementById('root')!).render(<StrictMode>{content}</StrictMode>)
