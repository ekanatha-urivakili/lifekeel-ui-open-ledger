'use client'

import { useId, useState } from 'react'
import { describe, Field, type TextFieldProps } from './field.js'

export function PasswordField({ id, label, hint, error, className, 'aria-describedby': by, ...rest }: Omit<TextFieldProps, 'type' | 'prefix' | 'suffix' | 'optional'>) {
  const auto = useId()
  const fieldId = id ?? auto
  const [shown, setShown] = useState(false)
  return (
    <Field id={fieldId} label={label} hint={hint} error={error} className={className}>
      <span className="lk-control">
        <input id={fieldId} className="lk-input" autoCapitalize="none" spellCheck={false} {...rest} type={shown ? 'text' : 'password'} {...describe(fieldId, { hint, error }, by)} />
        <button type="button" className="lk-reveal" aria-controls={fieldId} aria-label={shown ? 'Hide password' : 'Show password'} onClick={() => setShown(!shown)}>
          {shown ? 'Hide' : 'Show'}
        </button>
      </span>
    </Field>
  )
}
