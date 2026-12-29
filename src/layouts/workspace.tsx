import type { ReactNode } from 'react'
import { Icon } from '../components/icon.js'
import { NavAnchor, SkipLink, type LinkAs, type NavLink } from './nav.js'

export interface WorkspaceLayoutProps {
  brand: ReactNode
  /** Which workspace this is, such as Operations. */
  name: string
  groups: { title?: string; links: NavLink[] }[]
  /** Who is signed in, and signing out. */
  account?: ReactNode
  linkAs?: LinkAs
  children: ReactNode
}

/** Signed-in pages for businesses, suppliers and admin. The side menu folds into a Menu button on small screens. */
export function WorkspaceLayout({ brand, name, groups, account, linkAs, children }: WorkspaceLayoutProps) {
  const menu = (label: string) => (
    <>
      <nav aria-label={label}>
        {groups.map((g, i) => (
          <div key={g.title ?? i} className="lk-side-group">
            {g.title && <p>{g.title}</p>}
            <ul>{g.links.map((l) => <li key={l.href}><NavAnchor link={l} as={linkAs} /></li>)}</ul>
          </div>
        ))}
      </nav>
      {account && <div className="lk-side-account">{account}</div>}
    </>
  )
  return (
    <div className="lk-page lk-workspace">
      <SkipLink />
      <aside className="lk-side lk-on-brand">
        <div className="lk-side-head"><div className="lk-brand">{brand}</div><span>{name}</span></div>
        {menu(name)}
      </aside>
      <div className="lk-workspace-main">
        <div className="lk-workspace-bar lk-on-brand">
          <div className="lk-brand">{brand}</div>
          <details>
            <summary><Icon name="menu" />Menu</summary>
            <div className="lk-side-menu">{menu(`${name} menu`)}</div>
          </details>
        </div>
        <main id="main">{children}</main>
      </div>
    </div>
  )
}
