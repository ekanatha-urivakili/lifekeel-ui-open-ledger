import type { ReactNode } from 'react'
import type { GlossyAccent } from './glossy.js'
import { NavAnchor, SkipLink, type LinkAs, type NavLink } from './nav.js'

export interface AppLayoutProps {
  title: string
  /** Back button or logo, before the title. */
  leading?: ReactNode
  /** Up to two icon buttons, after the title. */
  trailing?: ReactNode
  /** Three to five destinations. Leave out on a step inside a flow. */
  tabs?: NavLink[]
  /** A main action held above the tabs, within thumb reach. */
  dock?: ReactNode
  linkAs?: LinkAs
  accent?: GlossyAccent
  children: ReactNode
}

/** The installed web app (PWA) and phone layout. Keeps clear of notches and the home bar. */
export function AppLayout({ title, leading, trailing, tabs, dock, linkAs, accent = 'sky', children }: AppLayoutProps) {
  return (
    <div className="lk-page lk-app lk-glossy" data-accent={accent}>
      <SkipLink />
      <header className="lk-app-bar">
        {leading}
        <h1>{title}</h1>
        {trailing}
      </header>
      <main id="main">{children}</main>
      {(dock || tabs) && (
        <div className="lk-app-foot">
          {dock && <div className="lk-app-dock">{dock}</div>}
          {tabs && <nav aria-label="Main" className="lk-tabbar">{tabs.map((t) => <NavAnchor key={t.href} link={t} as={linkAs} />)}</nav>}
        </div>
      )}
    </div>
  )
}
