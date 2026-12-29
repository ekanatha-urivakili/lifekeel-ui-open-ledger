'use client'

import { useId, useState } from 'react'
import { describe, Field, type FieldText } from './field.js'
import { Icon } from './icon.js'

export interface QuantityProps extends FieldText {
  name?: string
  defaultValue?: number
  min?: number
  max?: number
  onValueChange?: (value: number) => void
}

export function Quantity({ label, hint, error, name, defaultValue = 1, min = 1, max = 99, onValueChange }: QuantityProps) {
  const id = useId()
  // Text, not a number, so the box can be emptied while someone retypes it.
  const [text, setText] = useState(String(defaultValue))
  const current = Number.parseInt(text, 10)
  const value = Number.isNaN(current) ? min : current
  const set = (next: number) => {
    const safe = Math.min(max, Math.max(min, next))
    setText(String(safe))
    onValueChange?.(safe)
  }
  return (
    <Field id={id} label={label} hint={hint} error={error}>
      <span className="lk-control lk-quantity">
        <button type="button" className="lk-step" aria-label={`Fewer: ${label}`} disabled={value <= min} onClick={() => set(value - 1)}>
          <Icon name="minus" />
        </button>
        <input
          id={id}
          name={name}
          className="lk-input"
          inputMode="numeric"
          autoComplete="off"
          value={text}
          onChange={(e) => {
            const digits = e.target.value.replace(/\D/g, '')
            setText(digits)
            const n = Number.parseInt(digits, 10)
            if (n >= min && n <= max) onValueChange?.(n)
          }}
          onBlur={() => set(value)}
          {...describe(id, { hint, error })}
        />
        <button type="button" className="lk-step" aria-label={`More: ${label}`} disabled={value >= max} onClick={() => set(value + 1)}>
          <Icon name="plus" />
        </button>
      </span>
    </Field>
  )
}
