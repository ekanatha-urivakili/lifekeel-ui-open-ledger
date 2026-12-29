import type { ElementType, HTMLAttributes, ReactNode } from 'react'
import { cx } from '../cx.js'
import { OrderProgress } from './feedback.js'

export function Card({ as: As = 'div', look = 'plain', className, ...rest }: HTMLAttributes<HTMLElement> & { as?: ElementType; look?: 'plain' | 'sunken' | 'brand' }) {
  return <As className={cx('lk-card', look !== 'plain' && `lk-card-${look}`, look === 'brand' && 'lk-on-brand', className)} {...rest} />
}

/** The group price first, then what it would cost alone, then the saving. Pass amounts already formatted. */
export function Price({ amount, was, saving, per, size = 'large' }: { amount: string; was?: string; saving?: string; per?: string; size?: 'large' | 'small' }) {
  return (
    <div className={cx('lk-price', size === 'small' && 'lk-price-small')}>
      <p className="lk-price-amount">{amount}{per && <span className="lk-price-per"> {per}</span>}</p>
      {(was || saving) && (
        <p className="lk-muted">
          {was && <>{was} on your own. </>}
          {saving && <strong className="lk-saving">You save {saving}.</strong>}
        </p>
      )}
    </div>
  )
}

export interface OrderCardProps {
  title: string
  place?: string
  price: string
  was?: string
  saving?: string
  joined: number
  needed: number
  status?: ReactNode
  action?: ReactNode
  /** What happens if the minimum is not met. */
  condition?: ReactNode
  headingLevel?: 2 | 3 | 4
}

export function OrderCard({ title, place, price, was, saving, joined, needed, status, action, condition, headingLevel = 3 }: OrderCardProps) {
  const Heading = `h${headingLevel}` as const
  return (
    <Card as="article" className="lk-order">
      <div className="lk-order-head">
        <div>
          <Heading>{title}</Heading>
          {place && <p className="lk-muted">{place}</p>}
        </div>
        {status}
      </div>
      <Price amount={price} was={was} saving={saving} />
      <OrderProgress joined={joined} needed={needed} />
      {action}
      {condition && <p className="lk-small lk-muted">{condition}</p>}
    </Card>
  )
}

export function Stat({ value, label, hint }: { value: string; label: string; hint?: string }) {
  return (
    <div className="lk-stat">
      <span className="lk-stat-value">{value}</span>
      <span className="lk-stat-label">{label}</span>
      {hint && <span className="lk-hint">{hint}</span>}
    </div>
  )
}

export interface Column<Row> {
  key: string
  header: string
  cell: (row: Row) => ReactNode
  /** Right-aligned, with figures that line up. */
  numeric?: boolean
}

/** A real table on wide screens. On phones each row becomes a labelled block. The first column names the row. */
export function DataTable<Row>({ caption, columns, rows, rowKey, empty = 'Nothing to show yet.' }: { caption: string; columns: Column<Row>[]; rows: Row[]; rowKey: (row: Row) => string; empty?: ReactNode }) {
  return (
    <div className="lk-table-wrap">
      {/* The roles look redundant, but CSS display changes on phones would otherwise remove them. */}
      <table className="lk-table" role="table">
        <caption className="lk-sr">{caption}</caption>
        <thead role="rowgroup">
          <tr role="row">
            {columns.map((c) => <th key={c.key} scope="col" role="columnheader" className={c.numeric ? 'lk-num' : undefined}>{c.header}</th>)}
          </tr>
        </thead>
        <tbody role="rowgroup">
          {rows.length === 0 && <tr role="row"><td role="cell" colSpan={columns.length} className="lk-table-empty">{empty}</td></tr>}
          {rows.map((row) => (
            <tr key={rowKey(row)} role="row">
              {columns.map((c, i) => i === 0
                ? <th key={c.key} scope="row" role="rowheader">{c.cell(row)}</th>
                : <td key={c.key} role="cell" data-label={c.header} className={c.numeric ? 'lk-num' : undefined}>{c.cell(row)}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export function Details({ items }: { items: { term: string; value: ReactNode }[] }) {
  return (
    <dl className="lk-details">
      {items.map((i) => <div key={i.term}><dt>{i.term}</dt><dd>{i.value}</dd></div>)}
    </dl>
  )
}

export function Accordion({ items }: { items: { title: string; body: ReactNode }[] }) {
  return (
    <div className="lk-accordion">
      {items.map((i) => <details key={i.title}><summary>{i.title}</summary><div>{i.body}</div></details>)}
    </div>
  )
}

/** Where something has got to. `current` is the index of the step happening now. */
export function Steps({ items, current }: { items: { title: string; detail?: ReactNode }[]; current: number }) {
  return (
    <ol className="lk-steps">
      {items.map((s, i) => (
        <li key={s.title} className={i < current ? 'lk-done' : undefined} aria-current={i === current ? 'step' : undefined}>
          <strong>{s.title}{i < current && <span className="lk-sr"> (done)</span>}</strong>
          {s.detail && <span className="lk-muted">{s.detail}</span>}
        </li>
      ))}
    </ol>
  )
}
