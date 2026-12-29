// Generated from tokens/tokens.json by scripts/build-tokens.mjs. Do not edit.
// Plain values for code that cannot read CSS variables, such as React Native or a chart.
export const colors = {
  light: {
    dashboardShell: '#211a36',
    dashboardViolet: '#58378a',
    dashboardSky: '#215685',
    dashboardMint: '#176449',
    dashboardPeach: '#884027',
    dashboardGlassViolet: '#a974f4',
    dashboardGlassSky: '#79bdff',
    dashboardGlassSun: '#ffdb82',
    dashboardGlassMint: '#55daba',
    dashboardGlassCoral: '#f691a7',
    bg: '#ffffff',
    surface: '#ffffff',
    sunken: '#f1f6f5',
    ink: '#0b2a2d',
    inkMuted: '#4a6062',
    line: '#cfdad9',
    control: '#6b8283',
    brand: '#0b3a3d',
    onBrand: '#ffffff',
    onBrandMuted: '#c5dcda',
    action: '#ffc24b',
    actionHover: '#f5b02d',
    onAction: '#2b1c00',
    accent: '#14777a',
    onAccent: '#ffffff',
    accentSoft: '#e2f0ee',
    success: '#14532d',
    successSoft: '#dcf2e3',
    warning: '#734800',
    warningSoft: '#fff0cf',
    danger: '#a32018',
    dangerSoft: '#fde4e0',
    onDanger: '#ffffff',
    focus: '#14777a',
  },
  dark: {
    dashboardShell: '#19142a',
    dashboardViolet: '#d4b8ff',
    dashboardSky: '#90cbff',
    dashboardMint: '#87e7c4',
    dashboardPeach: '#ffc0a4',
    dashboardGlassViolet: '#a974f4',
    dashboardGlassSky: '#90cbff',
    dashboardGlassSun: '#ffc470',
    dashboardGlassMint: '#55daba',
    dashboardGlassCoral: '#f691a7',
    bg: '#071a1c',
    surface: '#0e282b',
    sunken: '#0a2124',
    ink: '#eaf4f3',
    inkMuted: '#a5bdbd',
    line: '#28484b',
    control: '#7d9a9b',
    brand: '#0f4448',
    onBrand: '#ffffff',
    onBrandMuted: '#c5dcda',
    action: '#ffc24b',
    actionHover: '#ffd07a',
    onAction: '#2b1c00',
    accent: '#5cc9c5',
    onAccent: '#05191b',
    accentSoft: '#143b3e',
    success: '#8fdcab',
    successSoft: '#123a26',
    warning: '#ffd07a',
    warningSoft: '#3d2f0e',
    danger: '#ffb0a6',
    dangerSoft: '#4a1a16',
    onDanger: '#3a0703',
    focus: '#ffc24b',
  },
} as const

export const space = {
  '1': 4,
  '2': 8,
  '3': 12,
  '4': 16,
  '5': 20,
  '6': 24,
  '8': 32,
  '10': 40,
  '12': 48,
  '16': 64,
  '20': 80,
} as const

export const radius = {
  sm: 8,
  control: 12,
  card: 20,
  block: 28,
  pill: 999,
} as const

export const size = {
  target: 44,
  control: 48,
  content: 1200,
  reading: 680,
  form: 420,
  sidebar: 256,
} as const

export const text = {
  xs: 13,
  sm: 14,
  base: 16,
  lg: 18,
  xl: 22,
  '2xl': 28,
  '3xl': 36,
  '4xl': 48,
  display: 68,
} as const

export const weight = {
  regular: 400,
  strong: 600,
  heading: 800,
  figure: 900,
} as const

export const duration = {
  dashboardEnter: 480,
  dashboardShine: 1450,
  dashboardFloat: 4600,
  quick: 120,
  calm: 220,
} as const

export const fontFamily = 'Hanken Grotesk'

export type ColorName = keyof typeof colors.light
