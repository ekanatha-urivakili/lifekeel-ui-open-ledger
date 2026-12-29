import type { ReactNode } from 'react'
import { Icon } from '../components/icon.js'
import { Container } from './basics.js'
import type { GlossyAccent } from './glossy.js'
import { NavAnchor, SkipLink, type LinkAs, type NavLink } from './nav.js'

export interface SiteHeaderProps {
  brand: ReactNode
  links: NavLink[]
  /** Usually one Sign in button. Stays visible on phones. */
  actions?: ReactNode
  linkAs?: LinkAs
}

export function SiteHeader({ brand, links, actions, linkAs }: SiteHeaderProps) {
  const list = links.map((l) => <NavAnchor key={l.href} link={l} as={linkAs} />)
  return (
    <header className="lk-site-header">
      <Container className="lk-site-bar">
        <div className="lk-brand">{brand}</div>
        <nav aria-label="Main" className="lk-site-nav">{list}</nav>
        {actions && <div className="lk-row lk-gap-small">{actions}</div>}
        {/* A details element opens without JavaScript, so the menu works before the page has loaded fully. */}
        <details className="lk-site-menu">
          <summary aria-label="Menu"><Icon name="menu" size={24} /></summary>
          <nav aria-label="Main menu">{list}</nav>
        </details>
      </Container>
    </header>
  )
}

export function SiteFooter({ brand, note, groups, legal, linkAs }: { brand: ReactNode; note?: ReactNode; groups: { title: string; links: NavLink[] }[]; legal?: ReactNode; linkAs?: LinkAs }) {
  return (
    <footer className="lk-site-footer lk-on-brand">
      <Container>
        <div className="lk-footer-grid">
          <div>
            <div className="lk-brand">{brand}</div>
            {note && <p>{note}</p>}
          </div>
          {groups.map((g) => (
            <div key={g.title}>
              <h2>{g.title}</h2>
              <ul>{g.links.map((l) => <li key={l.href}><NavAnchor link={l} as={linkAs} /></li>)}</ul>
            </div>
          ))}
        </div>
        {legal && <div className="lk-footer-legal">{legal}</div>}
      </Container>
    </footer>
  )
}

/** The top of a public page. `aside` holds the thing itself, such as an OrderCard. */
export function Hero({ title, children, actions, aside }: { title: string; children?: ReactNode; actions?: ReactNode; aside?: ReactNode }) {
  return (
    <div className="lk-hero-wrap">
      <div className={`lk-hero lk-glass-feature lk-on-brand${aside ? ' lk-hero-split' : ''}`}>
        <div className="lk-hero-copy">
          <h1>{title}</h1>
          {children && <div className="lk-hero-text">{children}</div>}
          {actions && <div className="lk-row lk-gap-small">{actions}</div>}
        </div>
        {aside && <div className="lk-hero-aside">{aside}</div>}
      </div>
    </div>
  )
}

/** Header, body and footer for every public page. */
export function SiteLayout({ header, footer, children, accent = 'mint' }: { header: ReactNode; footer: ReactNode; children: ReactNode; accent?: GlossyAccent }) {
  return (
    <div className="lk-page lk-site lk-glossy" data-accent={accent}>
      <SkipLink />
      {header}
      <main id="main">{children}</main>
      {footer}
    </div>
  )
}
