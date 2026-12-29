// Turns tokens/tokens.json into the files each platform reads.
// `--check` writes nothing and fails if a generated file is out of date.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import path from 'node:path'

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..')

const NOTE = 'Generated from tokens/tokens.json by scripts/build-tokens.mjs. Do not edit.'
const camel = (s) => s.replace(/-(\w)/g, (_, c) => c.toUpperCase())
const values = (group) => Object.entries(group).map(([name, token]) => [name, token.$value])

export function render(t) {
  const colors = Object.entries(t.color)
  const fonts = t.font.family.$value

  const cssColors = (mode, pad) => colors.map(([n, c]) => `${pad}--lk-color-${n}: ${c[mode].$value};`).join('\n')
  const px = (group) => values(t[group]).map(([n, v]) => `  --lk-${group}-${n}: ${v}px;`)
  const css = `/* ${NOTE} */
:root,
[data-theme='light'] {
  color-scheme: light;
${cssColors('light', '  ')}
${[
  ...px('space'),
  ...px('radius'),
  ...px('size'),
  ...values(t.text).map(([n, v]) => `  --lk-text-${n}: ${v / 16}rem;`),
  ...values(t.weight).map(([n, v]) => `  --lk-weight-${n}: ${v};`),
  ...values(t.duration).map(([n, v]) => `  --lk-duration-${n}: ${v}ms;`),
  `  --lk-font: ${fonts.map((f) => (/\s/.test(f) ? `"${f}"` : f)).join(', ')};`,
].join('\n')}
}

[data-theme='dark'] {
  color-scheme: dark;
${cssColors('dark', '  ')}
}

@media (prefers-color-scheme: dark) {
  [data-theme='system'] {
    color-scheme: dark;
${cssColors('dark', '    ')}
  }
}
`

  const obj = (entries) => entries.map(([n, v]) => `  ${/^[a-z]\w*$/.test(camel(n)) ? camel(n) : `'${n}'`}: ${JSON.stringify(v).replace(/"/g, "'")},`).join('\n')
  const ts = `// ${NOTE}
// Plain values for code that cannot read CSS variables, such as React Native or a chart.
export const colors = {
  light: {
${obj(colors.map(([n, c]) => [n, c.light.$value])).replace(/^/gm, '  ')}
  },
  dark: {
${obj(colors.map(([n, c]) => [n, c.dark.$value])).replace(/^/gm, '  ')}
  },
} as const
${['space', 'radius', 'size', 'text', 'weight', 'duration'].map((g) => `\nexport const ${g} = {\n${obj(values(t[g]))}\n} as const`).join('\n')}

export const fontFamily = '${fonts[0]}'

export type ColorName = keyof typeof colors.light
`

  const id = (n) => (/^\d/.test(n) ? `x${n}` : camel(n))
  const swiftNumbers = (name, group) => `    public enum ${name} {\n${values(t[group]).map(([n, v]) => `        public static let ${id(n)}: CGFloat = ${v}`).join('\n')}\n    }`
  const swift = `// ${NOTE}
import SwiftUI
import UIKit

public enum LKTokens {
    public enum Colors {
${colors.map(([n, c]) => `        /// ${c.$description}\n        public static let ${id(n)} = dynamic(0x${c.light.$value.slice(1)}, 0x${c.dark.$value.slice(1)})`).join('\n')}

        private static func dynamic(_ light: UInt32, _ dark: UInt32) -> Color {
            Color(UIColor { $0.userInterfaceStyle == .dark ? rgb(dark) : rgb(light) })
        }

        private static func rgb(_ hex: UInt32) -> UIColor {
            UIColor(
                red: CGFloat((hex >> 16) & 0xff) / 255,
                green: CGFloat((hex >> 8) & 0xff) / 255,
                blue: CGFloat(hex & 0xff) / 255,
                alpha: 1
            )
        }
    }

${swiftNumbers('Space', 'space')}

${swiftNumbers('Radius', 'radius')}

${swiftNumbers('Size', 'size')}

${swiftNumbers('TextSize', 'text')}

    public static let fontFamily = "${fonts[0]}"
}
`

  const kColor = (hex) => `Color(0xFF${hex.slice(1).toUpperCase()})`
  const kNumbers = (name, group, unit) => `object ${name} {\n${values(t[group]).map(([n, v]) => `    val ${id(n)} = ${v}.${unit}`).join('\n')}\n}`
  const kotlin = `// ${NOTE}
package com.lifekeel.ui

import androidx.compose.ui.graphics.Color
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp

data class LKColors(
${colors.map(([n]) => `    val ${id(n)}: Color,`).join('\n')}
)

${['light', 'dark'].map((m) => `val LK${m === 'light' ? 'Light' : 'Dark'}Colors = LKColors(\n${colors.map(([n, c]) => `    ${id(n)} = ${kColor(c[m].$value)},`).join('\n')}\n)`).join('\n\n')}

${kNumbers('LKSpace', 'space', 'dp')}

${kNumbers('LKRadius', 'radius', 'dp')}

${kNumbers('LKSize', 'size', 'dp')}

${kNumbers('LKTextSize', 'text', 'sp')}

const val LK_FONT_FAMILY = "${fonts[0]}"
`

  return {
    'src/styles/tokens.css': css,
    'src/tokens.ts': ts,
    'generated/ios/LKTokens.swift': swift,
    'generated/android/LKTokens.kt': kotlin,
  }
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const files = render(JSON.parse(readFileSync(path.join(root, 'tokens/tokens.json'), 'utf8')))
  const check = process.argv.includes('--check')
  for (const [name, text] of Object.entries(files)) {
    const file = path.join(root, name)
    if (check) {
      let current = ''
      try { current = readFileSync(file, 'utf8') } catch {}
      if (current !== text) {
        console.error(`${name} is out of date. Run npm run tokens.`)
        process.exitCode = 1
      }
    } else {
      mkdirSync(path.dirname(file), { recursive: true })
      writeFileSync(file, text)
      console.log(`wrote ${name}`)
    }
  }
}
