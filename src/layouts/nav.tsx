import type { ElementType, ReactNode } from 'react'
import { cx } from '../cx.js'

export interface NavLink {
  href: string
  label: string
  icon?: ReactNode
  current?: boolean
}

/** The framework's link, such as Next's Link. A plain `a` when not given. */
export type LinkAs = ElementType

export function NavAnchor({ link, as: As = 'a', className }: { link: NavLink; as?: LinkAs; className?: string }) {
  return (
    <As href={link.href} className={className} aria-current={link.current ? 'page' : undefined}>
      {link.icon}
      <span>{link.label}</span>
    </As>
  )
}

/** Filters and categories that are links, so each view has its own address. */
export function ChipNav({ label, links, linkAs, className }: { label: string; links: NavLink[]; linkAs?: LinkAs; className?: string }) {
  return (
    <nav aria-label={label} className={cx('lk-chips', className)}>
      {links.map((l) => <NavAnchor key={l.href} link={l} as={linkAs} className="lk-chip" />)}
    </nav>
  )
}

export function SkipLink() {
  return <a href="#main" className="lk-skip">Skip to main content</a>
}
