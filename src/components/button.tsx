import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { cx } from '../cx.js'

export type ButtonVariant = 'primary' | 'secondary' | 'quiet' | 'danger'
export type ButtonSize = 'regular' | 'small'

export interface ButtonLook {
  variant?: ButtonVariant
  size?: ButtonSize
  /** Fill the width of the container. */
  block?: boolean
}

/** Button styling for a link: `<Link className={buttonClass({ variant: 'primary' })} href="/start">`. */
export function buttonClass({ variant = 'primary', size = 'regular', block }: ButtonLook = {}): string {
  return cx('lk-btn', `lk-btn-${variant}`, size === 'small' && 'lk-btn-small', block && 'lk-btn-block')
}

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement>, ButtonLook {
  icon?: ReactNode
  /** Shows a spinner and blocks repeat presses. */
  loading?: boolean
  /** Read out and shown while loading. */
  loadingLabel?: string
}

export function Button({ variant, size, block, icon, loading, loadingLabel = 'Working…', disabled, type = 'button', className, children, ...rest }: ButtonProps) {
  return (
    <button type={type} className={cx(buttonClass({ variant, size, block }), className)} disabled={disabled || loading} aria-busy={loading || undefined} {...rest}>
      {loading ? <span className="lk-spinner" aria-hidden="true" /> : icon}
      {loading ? loadingLabel : children}
    </button>
  )
}

/** An icon-only button. The label is required because there is no visible text. */
export function IconButton({ label, icon, className, type = 'button', ...rest }: Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children' | 'aria-label'> & { label: string; icon: ReactNode }) {
  return (
    <button type={type} className={cx('lk-icon-btn', className)} aria-label={label} title={label} {...rest}>
      {icon}
    </button>
  )
}
