import { useId, type HTMLAttributes, type ReactNode } from 'react'
import { Card, Stat } from '../components/content.js'
import { Icon, type IconName } from '../components/icon.js'
import { cx } from '../cx.js'
import { GlassArtwork } from './glossy.js'

export function Dashboard({ className, ...rest }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cx('lk-dashboard', className)} {...rest} />
}

export function DashboardHero({ title, description, greeting, status, actions, artwork = true, artworkStyle = 'orbit' }: {
  title: string
  description?: ReactNode
  greeting?: string
  status?: string
  actions?: ReactNode
  artwork?: boolean
  artworkStyle?: 'orbit' | 'bars'
}) {
  return (
    <header className={cx('lk-dashboard-hero lk-glass-feature lk-on-brand', artwork && 'lk-dashboard-hero-art')}>
      <div className="lk-dashboard-copy">
        {(greeting || status) && (
          <div className="lk-row lk-gap-small">
            {greeting && <p className="lk-small lk-muted">{greeting}</p>}
            {status && <span className="lk-dashboard-status">{status}</span>}
          </div>
        )}
        <h1>{title}</h1>
        {description && <p className="lk-muted">{description}</p>}
        {actions && <div className="lk-row lk-gap-small lk-dashboard-actions">{actions}</div>}
      </div>
      {artwork && <GlassArtwork style={artworkStyle} />}
    </header>
  )
}

export interface DashboardMetric {
  label: string
  value: string
  hint?: string
  tone?: 'violet' | 'sky' | 'mint' | 'peach'
  icon?: IconName
}

export function DashboardMetrics({ title, metrics }: { title: string; metrics: readonly DashboardMetric[] }) {
  const titleId = useId()
  if (!metrics.length) return null

  return (
    <section className="lk-dashboard-snapshot" aria-labelledby={titleId}>
      <h2 id={titleId}>{title}</h2>
      <ul className="lk-dashboard-metrics" role="list">
        {metrics.map(({ label, value, hint, tone = 'violet', icon }) => (
          <Card as="li" className="lk-dashboard-metric" data-tone={tone} key={label}>
            {icon && <span className="lk-dashboard-metric-icon"><Icon name={icon} size={19} /></span>}
            <Stat label={label} value={value} hint={hint} />
          </Card>
        ))}
      </ul>
    </section>
  )
}

export function DashboardColumns({ className, ...rest }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cx('lk-dashboard-columns', className)} {...rest} />
}

export function DashboardPanel({ title, action, tinted = false, className, children, ...rest }: HTMLAttributes<HTMLElement> & {
  title: string
  action?: ReactNode
  tinted?: boolean
}) {
  const titleId = useId()
  return (
    <Card as="section" className={cx('lk-dashboard-panel', tinted && 'lk-dashboard-panel-tinted', className)} aria-labelledby={titleId} {...rest}>
      <div className="lk-row lk-between lk-gap-small">
        <h2 id={titleId}>{title}</h2>
        {action}
      </div>
      {children}
    </Card>
  )
}
