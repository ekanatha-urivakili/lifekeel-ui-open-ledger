// @vitest-environment node
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { describe, expect, it } from 'vitest'
// @ts-expect-error plain script without types
import { render } from '../scripts/build-tokens.mjs'
import tokens from '../tokens/tokens.json'

const read = (p: string) => readFileSync(fileURLToPath(new URL(`../${p}`, import.meta.url)), 'utf8')

type Mode = 'light' | 'dark'
type Name = keyof typeof tokens.color

function luminance(hex: string) {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const c = Number.parseInt(hex.slice(i, i + 2), 16) / 255
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4
  }) as [number, number, number]
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}
function contrast(a: Name, b: Name, mode: Mode) {
  const [hi, lo] = [luminance(tokens.color[a][mode].$value), luminance(tokens.color[b][mode].$value)].sort((x, y) => y - x) as [number, number]
  return (hi + 0.05) / (lo + 0.05)
}

const TEXT: [Name, Name][] = [
  ['ink', 'bg'], ['ink', 'surface'], ['ink', 'sunken'], ['ink', 'accent-soft'],
  ['ink-muted', 'bg'], ['ink-muted', 'surface'], ['ink-muted', 'sunken'], ['ink-muted', 'accent-soft'],
  ['on-brand', 'dashboard-shell'], ['on-brand', 'brand'], ['on-brand-muted', 'brand'], ['on-action', 'action'], ['on-action', 'action-hover'],
  ['accent', 'bg'], ['accent', 'surface'], ['accent', 'sunken'], ['on-accent', 'accent'], ['on-danger', 'danger'],
  ['success', 'success-soft'], ['success', 'surface'], ['warning', 'warning-soft'], ['danger', 'danger-soft'], ['danger', 'surface'], ['danger', 'bg'],
]
const SHAPES: [Name, Name][] = [
  ['control', 'surface'], ['control', 'bg'], ['control', 'sunken'], ['accent', 'accent-soft'], ['success', 'accent-soft'],
  ['focus', 'bg'], ['focus', 'surface'], ['focus', 'sunken'], ['action', 'brand'],
]

describe('tokens', () => {
  it('generated files match the source', () => {
    for (const [name, text] of Object.entries(render(tokens) as Record<string, string>)) expect(read(name), name).toBe(text)
  })

  describe.each<Mode>(['light', 'dark'])('%s contrast', (mode) => {
    it.each(TEXT)('%s text on %s reaches 4.5:1', (a, b) => expect(contrast(a, b, mode)).toBeGreaterThanOrEqual(4.5))
    it.each(SHAPES)('%s shape on %s reaches 3:1', (a, b) => expect(contrast(a, b, mode)).toBeGreaterThanOrEqual(3))
  })

  it('styles use only tokens that exist, and no raw hex colours', () => {
    const css = ['base', 'components', 'layouts', 'glossy', 'dashboard'].map((f) => read(`src/styles/${f}.css`)).join('\n')
    const defined = new Set([...read('src/styles/tokens.css').matchAll(/(--lk-[\w-]+):/g)].map((m) => m[1]))
    const missing = [...css.matchAll(/var\((--lk-[\w-]+)/g)].map((m) => m[1]).filter((n) => !defined.has(n))
    expect(missing).toEqual([])
    expect(css.match(/#[0-9a-f]{3,8}\b/gi)).toBeNull()
  })
})
