import type { ReactNode } from 'react'
import { ArrowLeft } from 'lucide-react'
import paisaLogo from '../assets/logo.png'
import { DISCLAIMER, business, legalLinks } from '../config/site'

const YEAR = new Date().getFullYear()

export function Logo({ compact = false }: { compact?: boolean }) {
  return <a className="brand" href="/" aria-label="Paisa Coach home"><span className="brand-mark"><img src={paisaLogo} alt="" /></span>{!compact && <span className="brand-name">PAISA <b>COACH</b></span>}</a>
}

/** Footer on every page: explore, legal pages, contact, disclaimer. */
export function SiteFooter() {
  return <footer className="footer" id="contact">
    <div className="footer-main">
      <div className="footer-brand"><Logo /><p>An AI-powered companion for a healthier relationship with money.</p></div>
      <div className="footer-column"><strong>Explore</strong><a href="/#home">Home</a><a href="/#features">Features</a><a href="/#about">About</a><a href="/#pricing">Pricing</a></div>
      <div className="footer-column"><strong>Legal</strong>{legalLinks.map(l => <a key={l.href} href={l.href}>{l.label}</a>)}</div>
      <div className="footer-column"><strong>Contact</strong><a href={`mailto:${business.supportEmail}`}>{business.supportEmail}</a><a href="/#download">Download App</a></div>
    </div>
    <p className="footer-disclaimer">{DISCLAIMER}</p>
    <div className="footer-bottom"><span>© {YEAR} {business.legalName ?? 'Paisa Coach'}. All rights reserved.</span><span>Made for your financial future</span></div>
  </footer>
}

/** Layout for the legal / support pages: simple header with the logo, a back link, the page, and the footer. */
export function PageShell({ children }: { children: ReactNode }) {
  return <main>
    <nav className="nav nav-scrolled" aria-label="Primary navigation">
      <div className="nav-inner"><Logo /><a className="nav-cta page-back" href="/"><ArrowLeft size={15} /> Back to home</a></div>
    </nav>
    <div className="page">{children}</div>
    <SiteFooter />
  </main>
}

/** A value the owner still has to add (null in config/site.ts): shown plainly, never guessed. */
export function Pending({ value, what }: { value: string | null; what: string }) {
  return value ? <>{value}</> : <mark className="pending">{what} — to be added</mark>
}
