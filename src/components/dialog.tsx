'use client'

import { useEffect, useId, useRef, type ReactNode } from 'react'
import { cx } from '../cx.js'
import { IconButton } from './button.js'
import { Icon } from './icon.js'

export interface DialogProps {
  open: boolean
  onClose: () => void
  title: string
  children: ReactNode
  /** Buttons, main action first. */
  actions?: ReactNode
  /** `sheet` slides up from the bottom edge on phones. */
  look?: 'dialog' | 'sheet'
}

/** Uses the browser's modal dialog, which traps focus, closes on Escape and returns focus. */
export function Dialog({ open, onClose, title, children, actions, look = 'dialog' }: DialogProps) {
  const ref = useRef<HTMLDialogElement>(null)
  const id = useId()
  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (open && !el.open) el.showModal()
    if (!open && el.open) el.close()
  }, [open])
  return (
    <dialog
      ref={ref}
      className={cx('lk-dialog', look === 'sheet' && 'lk-sheet')}
      aria-labelledby={id}
      onClose={() => { if (open) onClose() }}
      onClick={(e) => { if (e.target === e.currentTarget) onClose() }}
    >
      <div className="lk-dialog-body">
        <div className="lk-dialog-head">
          <h2 id={id}>{title}</h2>
          <IconButton label="Close" icon={<Icon name="close" />} onClick={onClose} />
        </div>
        {children}
        {actions && <div className="lk-dialog-actions">{actions}</div>}
      </div>
    </dialog>
  )
}
