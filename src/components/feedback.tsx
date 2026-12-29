import type { ReactNode } from 'react'
import { cx } from '../cx.js'
import { Icon, type IconName } from './icon.js'

export type Tone = 'neutral' | 'success' | 'warning' | 'danger'

export function Badge({ tone = 'neutral', children }: { tone?: Tone; children: ReactNode }) {
  return <span className={`lk-badge lk-tone-${tone}`}>{children}</span>
}

const NOTICE_ICON: Record<Tone, IconName> = { neutral: 'info', success: 'check', warning: 'alert', danger: 'alert' }

/**
 * A message in the page. Set `live` when it appears after something the person did:
 * errors then interrupt a screen reader and other tones wait their turn.
 */
export function Notice({ tone = 'neutral', title, live, action, children }: { tone?: Tone; title?: string; live?: boolean; action?: ReactNode; children?: ReactNode }) {
  return (
    <div className={`lk-notice lk-tone-${tone}`} role={live ? (tone === 'danger' ? 'alert' : 'status') : undefined}>
      <Icon name={NOTICE_ICON[tone]} />
      <div className="lk-notice-body">
        {title && <strong>{title}</strong>}
        {children && <div>{children}</div>}
      </div>
      {action}
    </div>
  )
}

/** Progress towards a minimum. Always says what is left in words, not only as a bar. */
export function OrderProgress({ joined, needed, unit = 'joined', label = 'Progress to the minimum' }: { joined: number; needed: number; unit?: string; label?: string }) {
  const left = Math.max(0, needed - joined)
  const text = left === 0 ? 'Minimum met' : `${left} more needed`
  const share = needed > 0 ? Math.min(100, (joined / needed) * 100) : 100
  return (
    <div className={cx('lk-progress', left === 0 && 'lk-progress-met')}>
      <div className="lk-progress-track" role="progressbar" aria-label={label} aria-valuemin={0} aria-valuemax={needed} aria-valuenow={Math.min(joined, needed)} aria-valuetext={`${joined} of ${needed} ${unit}. ${text}.`}>
        <span style={{ width: `${share}%` }} />
      </div>
      <div className="lk-progress-text">
        <strong>{joined} of {needed} {unit}</strong>
        <span>{text}</span>
      </div>
    </div>
  )
}

export function Spinner({ label = 'Loading' }: { label?: string }) {
  return (
    <span role="status" className="lk-loading">
      <span className="lk-spinner" aria-hidden="true" />
      <span>{label}</span>
    </span>
  )
}

/** Grey shapes that hold the layout still while content loads. */
export function Skeleton({ lines = 3, label = 'Loading' }: { lines?: number; label?: string }) {
  return (
    <div className="lk-skeleton" role="status" aria-label={label}>
      {Array.from({ length: lines }, (_, i) => <span key={i} />)}
    </div>
  )
}

export function EmptyState({ icon = 'orders', title, children, action }: { icon?: IconName; title: string; children?: ReactNode; action?: ReactNode }) {
  return (
    <div className="lk-empty">
      <span className="lk-empty-icon"><Icon name={icon} size={26} /></span>
      <h2>{title}</h2>
      {children && <p>{children}</p>}
      {action}
    </div>
  )
}
