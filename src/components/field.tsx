import { useId, type InputHTMLAttributes, type ReactNode, type SelectHTMLAttributes, type TextareaHTMLAttributes } from 'react'
import { cx } from '../cx.js'
import { Icon } from './icon.js'

export interface FieldText {
  label: string
  /** Help shown before anything goes wrong. */
  hint?: ReactNode
  /** What is wrong and how to fix it. Marks the control invalid. */
  error?: ReactNode
}

/** Joins a control to its hint and error so screen readers announce both. */
export function describe(id: string, { hint, error }: Pick<FieldText, 'hint' | 'error'>, extra?: string) {
  const ids = cx(extra, hint ? `${id}-hint` : '', error ? `${id}-error` : '')
  return { 'aria-describedby': ids || undefined, 'aria-invalid': error ? true : undefined }
}

export function Field({ id, label, hint, error, optional, className, children }: FieldText & { id: string; optional?: boolean; className?: string; children: ReactNode }) {
  return (
    <div className={cx('lk-field', className)}>
      <label className="lk-label" htmlFor={id}>
        {label}
        {optional && <span className="lk-optional"> (optional)</span>}
      </label>
      {hint && <p className="lk-hint" id={`${id}-hint`}>{hint}</p>}
      {children}
      <FieldError id={id}>{error}</FieldError>
    </div>
  )
}

export function FieldError({ id, children }: { id: string; children?: ReactNode }) {
  if (!children) return null
  return (
    <p className="lk-error" id={`${id}-error`}>
      <Icon name="alert" size={16} />
      <span>{children}</span>
    </p>
  )
}

export interface TextFieldProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'prefix'>, FieldText {
  optional?: boolean
  /** Short unit before the value, such as £. */
  prefix?: string
  /** Short unit after the value, such as kg. */
  suffix?: string
}

export function TextField({ id, label, hint, error, optional, prefix, suffix, className, 'aria-describedby': by, ...rest }: TextFieldProps) {
  const auto = useId()
  const fieldId = id ?? auto
  return (
    <Field id={fieldId} label={label} hint={hint} error={error} optional={optional} className={className}>
      <span className="lk-control">
        {prefix && <span className="lk-affix">{prefix}</span>}
        <input id={fieldId} className="lk-input" {...rest} {...describe(fieldId, { hint, error }, by)} />
        {suffix && <span className="lk-affix">{suffix}</span>}
      </span>
    </Field>
  )
}

export function TextArea({ id, label, hint, error, optional, className, rows = 4, 'aria-describedby': by, ...rest }: TextareaHTMLAttributes<HTMLTextAreaElement> & FieldText & { optional?: boolean }) {
  const auto = useId()
  const fieldId = id ?? auto
  return (
    <Field id={fieldId} label={label} hint={hint} error={error} optional={optional} className={className}>
      <span className="lk-control">
        <textarea id={fieldId} rows={rows} className="lk-input lk-textarea" {...rest} {...describe(fieldId, { hint, error }, by)} />
      </span>
    </Field>
  )
}

export interface Option {
  value: string
  label: string
  hint?: string
  disabled?: boolean
}

/** The browser's own dropdown, so phones show their native picker. */
export function Select({ id, label, hint, error, optional, options, placeholder, className, 'aria-describedby': by, ...rest }: SelectHTMLAttributes<HTMLSelectElement> & FieldText & { options: Option[]; placeholder?: string; optional?: boolean }) {
  const auto = useId()
  const fieldId = id ?? auto
  const initial = placeholder && rest.value === undefined && rest.defaultValue === undefined ? { defaultValue: '' } : {}
  return (
    <Field id={fieldId} label={label} hint={hint} error={error} optional={optional} className={className}>
      <span className="lk-control">
        <select id={fieldId} className="lk-input lk-select" {...initial} {...rest} {...describe(fieldId, { hint, error }, by)}>
          {placeholder && <option value="" disabled={!optional}>{placeholder}</option>}
          {options.map((o) => (
            <option key={o.value} value={o.value} disabled={o.disabled}>{o.label}</option>
          ))}
        </select>
        <Icon name="chevronDown" className="lk-select-icon" />
      </span>
    </Field>
  )
}

export function SearchField({ label = 'Search', className, ...rest }: InputHTMLAttributes<HTMLInputElement> & { label?: string }) {
  return (
    <span className={cx('lk-control lk-search', className)}>
      <Icon name="search" />
      <input type="search" className="lk-input" aria-label={label} placeholder={label} {...rest} />
    </span>
  )
}

/** For the 6-digit sign-in code. One box, so paste and phone autofill both work. */
export function CodeField({ length = 6, label = 'Sign-in code', ...rest }: Partial<TextFieldProps> & { length?: number }) {
  return (
    <TextField label={label} name="code" inputMode="numeric" autoComplete="one-time-code" pattern={`\\d{${length}}`} maxLength={length} required {...rest} className={cx('lk-code', rest.className)} />
  )
}
