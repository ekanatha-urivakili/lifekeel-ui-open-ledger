import { useId, type InputHTMLAttributes, type ReactNode } from 'react'
import { cx } from '../cx.js'
import { describe, FieldError, type FieldText, type Option } from './field.js'

type BoxProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> & { label: ReactNode; hint?: ReactNode; error?: ReactNode }

function Box({ kind, id, label, hint, error, className, ...rest }: BoxProps & { kind: 'checkbox' | 'switch' }) {
  const auto = useId()
  const fieldId = id ?? auto
  return (
    <div className={cx('lk-choice-wrap', className)}>
      <label className={cx('lk-choice', kind === 'switch' && 'lk-choice-switch')} htmlFor={fieldId}>
        <input id={fieldId} type="checkbox" role={kind === 'switch' ? 'switch' : undefined} className={kind === 'switch' ? 'lk-switch' : 'lk-check'} {...rest} {...describe(fieldId, { hint, error })} />
        <span>
          <span className="lk-choice-label">{label}</span>
          {hint && <span className="lk-hint" id={`${fieldId}-hint`}>{hint}</span>}
        </span>
      </label>
      <FieldError id={fieldId}>{error}</FieldError>
    </div>
  )
}

/** A choice that takes effect when the form is sent. */
export function Checkbox(props: BoxProps) {
  return <Box kind="checkbox" {...props} />
}

/** A setting that takes effect straight away. In a form, use Checkbox. */
export function Switch(props: BoxProps) {
  return <Box kind="switch" {...props} />
}

export interface RadioGroupProps extends FieldText {
  name: string
  options: Option[]
  defaultValue?: string
  value?: string
  onValueChange?: (value: string) => void
  required?: boolean
  /** `cards` gives each option an outlined tile, for a few weighty choices. */
  look?: 'plain' | 'cards'
  className?: string
}

export function RadioGroup({ name, label, hint, error, options, defaultValue, value, onValueChange, required, look = 'plain', className }: RadioGroupProps) {
  const id = useId()
  return (
    <fieldset className={cx('lk-fieldset', className)} {...describe(id, { hint, error })}>
      <legend className="lk-label">{label}</legend>
      {hint && <p className="lk-hint" id={`${id}-hint`}>{hint}</p>}
      <div className={cx('lk-radios', look === 'cards' && 'lk-radios-cards')}>
        {options.map((o) => (
          <label className="lk-choice" key={o.value}>
            <input
              type="radio"
              className="lk-radio"
              name={name}
              value={o.value}
              disabled={o.disabled}
              required={required}
              aria-describedby={o.hint ? `${id}-${o.value}` : undefined}
              {...(value === undefined ? { defaultChecked: o.value === defaultValue } : { checked: o.value === value })}
              onChange={() => onValueChange?.(o.value)}
            />
            <span>
              <span className="lk-choice-label">{o.label}</span>
              {o.hint && <span className="lk-hint" id={`${id}-${o.value}`}>{o.hint}</span>}
            </span>
          </label>
        ))}
      </div>
      <FieldError id={id}>{error}</FieldError>
    </fieldset>
  )
}
