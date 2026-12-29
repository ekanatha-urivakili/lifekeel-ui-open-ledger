import type { HTMLAttributes, ReactNode } from 'react'
import { cx } from '../cx.js'

export function Container({ className, ...rest }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cx('lk-container', className)} {...rest} />
}

type Gap = 'small' | 'regular' | 'large'

export function Stack({ gap = 'regular', className, ...rest }: HTMLAttributes<HTMLDivElement> & { gap?: Gap }) {
  return <div className={cx('lk-stack', `lk-gap-${gap}`, className)} {...rest} />
}

/** Side by side, wrapping when there is no room. */
export function Row({ gap = 'regular', between, className, ...rest }: HTMLAttributes<HTMLDivElement> & { gap?: Gap; between?: boolean }) {
  return <div className={cx('lk-row', `lk-gap-${gap}`, between && 'lk-between', className)} {...rest} />
}

/** As many equal columns as fit, each at least `min` pixels wide. */
export function Grid({ min = 280, className, style, ...rest }: HTMLAttributes<HTMLDivElement> & { min?: number }) {
  return <div className={cx('lk-grid', className)} style={{ gridTemplateColumns: `repeat(auto-fill, minmax(min(100%, ${min}px), 1fr))`, ...style }} {...rest} />
}

export function PageHeader({ title, description, back, actions }: { title: string; description?: ReactNode; back?: ReactNode; actions?: ReactNode }) {
  return (
    <header className="lk-page-header">
      {back && <div className="lk-back">{back}</div>}
      <div className="lk-row lk-between">
        <div>
          <h1>{title}</h1>
          {description && <p className="lk-muted">{description}</p>}
        </div>
        {actions && <div className="lk-row lk-gap-small">{actions}</div>}
      </div>
    </header>
  )
}

export function Section({ title, intro, action, children }: { title: string; intro?: ReactNode; action?: ReactNode; children: ReactNode }) {
  return (
    <section className="lk-section">
      <div className="lk-row lk-between">
        <h2>{title}</h2>
        {action}
      </div>
      {intro && <p className="lk-muted lk-section-intro">{intro}</p>}
      {children}
    </section>
  )
}
