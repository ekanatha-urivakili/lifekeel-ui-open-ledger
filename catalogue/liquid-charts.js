// Small SVG and HTML charts for the mockup workspaces. Every value also has a text label.
const sum = (values) => values.reduce((a, b) => a + b, 0)
const smooth = (points) => points.map(([x, y], i) => {
  if (!i) return `M${x} ${y}`
  const [px, py] = points[i - 1]
  const mid = (px + x) / 2
  return `C${mid} ${py} ${mid} ${y} ${x} ${y}`
}).join(' ')

export function spark(values) {
  const max = Math.max(...values), min = Math.min(...values)
  const d = smooth(values.map((v, i) => [(i * 100) / (values.length - 1), 34 - ((v - min) / (max - min || 1)) * 30]))
  return `<svg class="spark" viewBox="0 0 100 38" preserveAspectRatio="none" aria-hidden="true"><path d="${d} L100 38 L0 38Z"/><path d="${d}" pathLength="1"/></svg>`
}

export function area(labels, series, unit) {
  const max = Math.ceil(Math.max(...series.flatMap((s) => s.values)) * 1.15)
  const x = (i) => 46 + (i * 690) / (labels.length - 1)
  const y = (v) => 230 - (v / max) * 205
  const grid = [0, 0.5, 1].map((t) => `<line x1="46" x2="736" y1="${y(max * t)}" y2="${y(max * t)}"/><text x="38" y="${y(max * t) + 4}" text-anchor="end">${unit}${Math.round(max * t).toLocaleString('en-GB')}</text>`).join('')
  const paths = series.map((s, n) => {
    const d = smooth(s.values.map((v, i) => [x(i), y(v)]))
    return `${n ? '' : `<path class="fill" d="${d} L${x(labels.length - 1)} 230 L46 230Z"/>`}<path class="line s${n}" d="${d}" pathLength="1"/>`
  }).join('')
  const hits = labels.map((label, i) => `<g class="hit" tabindex="0" aria-label="${label}: ${series.map((s) => `${s.name} ${unit}${s.values[i]}`).join(', ')}"><rect x="${x(i) - 345 / (labels.length - 1)}" y="10" width="${690 / (labels.length - 1)}" height="220"/><line x1="${x(i)}" x2="${x(i)}" y1="25" y2="230"/>${series.map((s, n) => `<circle class="s${n}" cx="${x(i)}" cy="${y(s.values[i])}" r="5"/>`).join('')}<text class="tip" x="${Math.min(Math.max(x(i), 140), 640)}" y="16">${label} · ${series.map((s) => `${unit}${s.values[i].toLocaleString('en-GB')}`).join(' / ')}</text></g><text x="${x(i)}" y="252" text-anchor="middle">${label}</text>`).join('')
  return `<svg class="area" viewBox="0 0 750 260" role="group" aria-label="${series.map((s) => s.name).join(' and ')}"><defs><linearGradient id="fill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5a7bff" stop-opacity=".32"/><stop offset="1" stop-color="#00b3c4" stop-opacity="0"/></linearGradient></defs>${grid}${paths}${hits}</svg>
    <p class="key">${series.map((s, n) => `<span class="s${n}">${s.name}</span>`).join('')}</p>`
}

export function bars(labels, values, unit = '') {
  const max = Math.max(...values)
  return `<ol class="bars">${values.map((v, i) => `<li class="${i === values.length - 1 ? 'now' : ''}" style="--v:${v / max};--i:${i}"><b>${unit}${v.toLocaleString('en-GB')}</b><i></i><span>${labels[i]}</span></li>`).join('')}</ol>`
}

export function gauge(value, caption) {
  const ticks = Array.from({ length: 31 }, (_, i) => {
    const a = Math.PI * (1 - i / 30)
    const at = (r) => `${(110 + r * Math.cos(a)).toFixed(1)} ${(112 - r * Math.sin(a)).toFixed(1)}`
    return `<path class="${i / 30 <= value / 100 ? 'on' : ''}" style="--i:${i}" d="M${at(74)} L${at(100)}"/>`
  }).join('')
  return `<div class="gauge"><svg viewBox="0 0 220 124" role="img" aria-label="${value} percent. ${caption}">${ticks}</svg><p><b>${value}%</b>${caption}</p></div>`
}

export function donut(parts) {
  const total = sum(parts.map((p) => p[1]))
  let at = 0
  const rings = parts.map(([name, v], i) => {
    const len = (v / total) * 100
    const ring = `<circle class="c${i}" cx="60" cy="60" r="46" pathLength="100" stroke-dasharray="${Math.max(0, len - 2.5)} ${100 - len + 2.5}" stroke-dashoffset="${-at}"><title>${name}: ${v}</title></circle>`
    at += len
    return ring
  }).join('')
  return `<div class="donut"><svg viewBox="0 0 120 120" aria-hidden="true">${rings}<text x="60" y="66">${Math.round((parts[0][1] / total) * 100)}%</text></svg><ul>${parts.map(([name, v], i) => `<li class="c${i}">${name}<b>${v.toLocaleString('en-GB')}</b></li>`).join('')}</ul></div>`
}

export function heat(rows, cols, values) {
  const max = Math.max(...values.flat())
  return `<table class="heat"><thead><tr><td></td>${cols.map((c) => `<th scope="col">${c}</th>`).join('')}</tr></thead><tbody>${rows.map((r, i) => `<tr><th scope="row">${r}</th>${values[i].map((v) => `<td style="--a:${(0.08 + (v / max) * 0.92).toFixed(2)}" title="${r}: ${v}"><span class="sr">${v}</span></td>`).join('')}</tr>`).join('')}</tbody></table>`
}

export function ranks(rows, unit = '') {
  const max = Math.max(...rows.map((r) => r[1]))
  return `<ul class="ranks">${rows.map(([name, v], i) => `<li style="--v:${v / max}"><span>${name}</span><i class="c${i % 4}"></i><b>${unit}${v.toLocaleString('en-GB')}</b></li>`).join('')}</ul>`
}
