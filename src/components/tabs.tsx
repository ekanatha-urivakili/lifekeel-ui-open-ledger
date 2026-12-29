'use client'

import { useId, useRef, useState, type KeyboardEvent, type ReactNode } from 'react'

export interface TabItem {
  id: string
  label: string
  content: ReactNode
}

/** Switches panels within a page. For moving between pages, use ChipNav. */
export function Tabs({ label, items, defaultTab }: { label: string; items: TabItem[]; defaultTab?: string }) {
  const base = useId()
  const [active, setActive] = useState(defaultTab ?? items[0]?.id)
  const refs = useRef(new Map<string, HTMLButtonElement | null>())
  const onKey = (e: KeyboardEvent, index: number) => {
    const last = items.length - 1
    const next = { ArrowRight: index === last ? 0 : index + 1, ArrowLeft: index === 0 ? last : index - 1, Home: 0, End: last }[e.key]
    const item = next === undefined ? undefined : items[next]
    if (!item) return
    e.preventDefault()
    setActive(item.id)
    refs.current.get(item.id)?.focus()
  }
  return (
    <div className="lk-tabs">
      <div role="tablist" aria-label={label} className="lk-tablist">
        {items.map((item, i) => (
          <button
            key={item.id}
            ref={(el) => { refs.current.set(item.id, el) }}
            type="button"
            role="tab"
            id={`${base}-${item.id}-tab`}
            aria-controls={`${base}-${item.id}`}
            aria-selected={item.id === active}
            tabIndex={item.id === active ? 0 : -1}
            onClick={() => setActive(item.id)}
            onKeyDown={(e) => onKey(e, i)}
          >
            {item.label}
          </button>
        ))}
      </div>
      {items.map((item) => (
        <div key={item.id} role="tabpanel" id={`${base}-${item.id}`} aria-labelledby={`${base}-${item.id}-tab`} hidden={item.id !== active} tabIndex={0}>
          {item.content}
        </div>
      ))}
    </div>
  )
}
