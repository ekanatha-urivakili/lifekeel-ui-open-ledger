// Analytics for the mockup: seeded sample records, filters, and SVG charts. All figures are made up.
const CATEGORIES = ['Food', 'Household', 'Baby', 'Pets']
const POINTS = ['Elm Road Hall', 'Station Library', 'Park Centre', 'Mill Lane School']
const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
const SLOTS = ['Morning', 'Midday', 'Afternoon', 'Evening']
const PERIODS = [['4', '4 weeks'], ['12', '12 weeks'], ['52', '12 months']]

let seed = 7
const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647

// 104 weeks, so every period has an earlier one to compare with.
const RECORDS = []
for (let week = 0; week < 104; week++) {
  POINTS.forEach((point, p) => CATEGORIES.forEach((category, c) => {
    const units = Math.round((14 - c * 2.6 - p * 1.3 + week / 14) * (0.6 + random() * 0.8))
    RECORDS.push({ week, point, category, units, value: units * (9 + c * 3), saving: units * (2 + c * 0.7), households: Math.ceil(units / (2 + random())) })
  }))
}

const money = (n) => `£${Math.round(n).toLocaleString('en-GB')}`
const count = (n) => Math.round(n).toLocaleString('en-GB')
const sum = (rows, key) => rows.reduce((total, row) => total + row[key], 0)

const ROLES = {
  workspace: { trend: ['value', 'Order value', money], tiles: [['value', 'Order value', money], ['units', 'Units committed', count], ['households', 'Household joins', count], ['saving', 'Saved by members', money]] },
  community: { trend: ['households', 'Household joins', count], tiles: [['households', 'Household joins', count], ['units', 'Units gathered', count], ['saving', 'Saved by members', money], ['value', 'Order value', money]] },
  // One household's share of the sample figures.
  app: { share: 0.01, trend: ['saving', 'Your savings', money], tiles: [['saving', 'You saved', money], ['value', 'You spent', money], ['units', 'Items bought', count]] },
}

// Round the top of an axis up to a readable number.
const ceiling = (n) => {
  const step = 10 ** Math.floor(Math.log10(n || 1))
  return ([1, 2, 2.5, 5, 10].find((m) => m * step >= n) ?? 10) * step
}
const axis = (max, width, height, left, format) => [0, 0.5, 1].map((f) => {
  const y = 8 + (height - 30) * (1 - f)
  return `<line class="ch-grid" x1="${left}" x2="${width}" y1="${y}" y2="${y}"/><text x="${left - 8}" y="${y + 4}" text-anchor="end">${format(max * f)}</text>`
}).join('')

// Group weeks into readable columns: weeks, or four-week blocks over a year.
function buckets(rows, from, weeks) {
  const size = weeks === 52 ? 4 : 1
  return Array.from({ length: weeks / size }, (_, i) => ({
    label: `W${i * size + 1}`,
    name: size > 1 ? `Weeks ${i * size + 1} to ${(i + 1) * size}` : `Week ${i + 1}`,
    rows: rows.filter((r) => r.week >= from + i * size && r.week < from + (i + 1) * size),
  }))
}

function line(width, height, data, key, label, format) {
  const left = 52
  const values = data.map((b) => sum(b.rows, key))
  const max = ceiling(Math.max(...values))
  const step = (width - left - 10) / Math.max(1, data.length - 1)
  const points = values.map((v, i) => [left + i * step, 8 + (height - 30) * (1 - v / max)])
  const path = points.map(([x, y], i) => `${i ? 'L' : 'M'}${x},${y}`).join('')
  return `${axis(max, width, height, left, format)}
    <path class="ch-area" d="${path}L${points.at(-1)[0]},${height - 22}L${left},${height - 22}Z"/><path class="ch-line" d="${path}"/>
    ${points.map(([x, y], i) => `<g class="ch-point" data-tip="${data[i].name}: ${format(values[i])} ${label.toLowerCase()}"><rect x="${x - step / 2}" y="0" width="${step}" height="${height - 22}"/><circle cx="${x}" cy="${y}" r="4"/></g>`).join('')}
    ${data.map((b, i) => (i % Math.ceil(data.length / Math.min(12, width / 45)) ? '' : `<text x="${points[i][0]}" y="${height - 6}" text-anchor="middle">${b.label}</text>`)).join('')}`
}

function stacked(width, height, data, categories) {
  const left = 40
  const max = ceiling(Math.max(...data.map((b) => sum(b.rows, 'units'))))
  const slot = (width - left) / data.length
  const bar = Math.min(34, slot * 0.65)
  return axis(max, width, height, left, count) + data.map((b, i) => {
    let base = height - 22
    const x = left + i * slot + (slot - bar) / 2
    return categories.map((category) => {
      const units = sum(b.rows.filter((r) => r.category === category), 'units')
      const size = (units / max) * (height - 30)
      base -= size
      return `<rect class="s${CATEGORIES.indexOf(category)}" x="${x}" y="${base}" width="${bar}" height="${Math.max(0, size - 2)}" rx="2" data-tip="${b.name}, ${category}: ${count(units)} units"/>`
    }).join('') + (i % Math.ceil(data.length / Math.min(12, width / 45)) ? '' : `<text x="${x + bar / 2}" y="${height - 6}" text-anchor="middle">${b.label}</text>`)
  }).join('')
}

function donut(parts, total, format) {
  let offset = 25
  const rings = parts.map(([name, value]) => {
    const share = total ? (value / total) * 100 : 0
    const ring = `<circle class="s${CATEGORIES.indexOf(name)}" cx="21" cy="21" r="15.915" pathLength="100" stroke-dasharray="${Math.max(0, share - 0.8)} ${100 - Math.max(0, share - 0.8)}" stroke-dashoffset="${offset}" data-tip="${name}: ${format(value)}, ${Math.round(share)}%"/>`
    offset -= share
    return ring
  }).join('')
  return `<div class="ch-donut"><svg viewBox="0 0 42 42" role="img" aria-label="Share by category">${rings}</svg>
    <ul>${parts.map(([name, value]) => `<li><i class="s${CATEGORIES.indexOf(name)}"></i><span>${name}</span><strong>${total ? Math.round((value / total) * 100) : 0}%</strong></li>`).join('')}</ul></div>`
}

const bars = (items, format) => {
  const max = Math.max(...items.map(([, v]) => v), 1)
  return `<ul class="ch-bars">${items.map(([name, v]) => `<li data-tip="${name}: ${format(v)}"><span>${name}</span><b><i style="width:${(v / max) * 100}%"></i></b><strong>${format(v)}</strong></li>`).join('')}</ul>`
}

function heatmap(units) {
  const weights = [[3, 5, 4, 8], [3, 4, 4, 7], [4, 6, 5, 9], [3, 5, 6, 10], [4, 7, 8, 11], [9, 12, 8, 6], [7, 8, 5, 9]]
  const all = weights.flat().reduce((a, b) => a + b)
  const cells = weights.map((row) => row.map((w) => Math.round((units * w) / all)))
  const max = Math.max(...cells.flat(), 1)
  return `<div class="ch-heat"><span></span>${SLOTS.map((s) => `<span>${s}</span>`).join('')}${DAYS.map((d, i) => `<span>${d}</span>${cells[i].map((n, j) => `<i style="--heat:${Math.round(12 + (n / max) * 88)}%" data-tip="${d} ${SLOTS[j].toLowerCase()}: ${count(n)} units joined"></i>`).join('')}`).join('')}</div>`
}

const table = (headers, rows) => `<details class="ch-table"><summary>View as table</summary><div><table><thead><tr>${headers.map((h) => `<th scope="col">${h}</th>`).join('')}</tr></thead><tbody>${rows.map(([first, ...rest]) => `<tr><th scope="row">${first}</th>${rest.map((c) => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div></details>`

const card = (title, body, wide) => `<section class="lk-card ch-card${wide ? ' ch-wide' : ''}"><h2>${title}</h2>${body}</section>`
const options = (all, list) => `<option value="">${all}</option>${list.map((v) => `<option>${v}</option>`).join('')}`

export function mountAnalytics(root, role) {
  const { trend: [trendKey, trendLabel, trendFormat], tiles, share = 1 } = ROLES[role]
  const state = { weeks: 12, point: '', category: '' }

  root.innerHTML = `
    <form class="ch-filters" aria-label="Filters">
      <fieldset><legend>Period</legend>${PERIODS.map(([v, label]) => `<label><input type="radio" name="weeks" value="${v}"${v === '12' ? ' checked' : ''}/><span>${label}</span></label>`).join('')}</fieldset>
      <label class="ch-select"><span>Collection point</span><select name="point">${options('All points', POINTS)}</select></label>
      <label class="ch-select"><span>Category</span><select name="category">${options('All categories', CATEGORIES)}</select></label>
      <button type="reset" class="lk-btn lk-btn-quiet lk-btn-small">Reset</button>
    </form>
    <p class="lk-sr" aria-live="polite" id="ch-status"></p>
    <div id="ch-body"></div>
    <div class="ch-tip" hidden></div>`

  const form = root.querySelector('form')
  const body = root.querySelector('#ch-body')
  const tip = root.querySelector('.ch-tip')

  const draw = () => {
    const weeks = state.weeks
    const match = RECORDS.filter((r) => (!state.point || r.point === state.point) && (!state.category || r.category === state.category))
      .map((r) => ({ ...r, value: r.value * share, units: r.units * share, saving: r.saving * share, households: r.households * share }))
    const rows = match.filter((r) => r.week >= 104 - weeks)
    const before = match.filter((r) => r.week >= 104 - weeks * 2 && r.week < 104 - weeks)
    const data = buckets(rows, 104 - weeks, weeks)
    const categories = state.category ? [state.category] : CATEGORIES
    const byCategory = categories.map((c) => [c, sum(rows.filter((r) => r.category === c), trendKey)])
    const byPoint = (state.point ? [state.point] : POINTS).map((p) => [p, sum(rows.filter((r) => r.point === p), trendKey)]).sort((a, b) => b[1] - a[1])
    const legend = `<ul class="ch-legend">${categories.map((c) => `<li><i class="s${CATEGORIES.indexOf(c)}"></i>${c}</li>`).join('')}</ul>`

    body.innerHTML = `
      <ul class="ch-tiles">${tiles.map(([key, label, format]) => {
        const now = sum(rows, key)
        const change = Math.round((now / sum(before, key) - 1) * 100)
        return `<li class="lk-card"><span>${label}</span><strong>${format(now)}</strong><small class="${change < 0 ? 'down' : 'up'}">${change < 0 ? '▼' : '▲'} ${Math.abs(change)}% on the period before</small></li>`
      }).join('')}</ul>
      <div class="ch-grid-cards">
        ${card(`${trendLabel} over time`, `<svg data-chart="line" role="img" aria-label="${trendLabel} over time"></svg>${table(['Period', trendLabel], data.map((b) => [b.name, trendFormat(sum(b.rows, trendKey))]))}`, true)}
        ${card('Share by category', donut(byCategory, sum(rows, trendKey), trendFormat) + table(['Category', trendLabel], byCategory.map(([n, v]) => [n, trendFormat(v)])))}
        ${card('Units by category', `${legend}<svg data-chart="stacked" role="img" aria-label="Units by category"></svg>${table(['Period', ...categories], data.map((b) => [b.name, ...categories.map((c) => count(sum(b.rows.filter((r) => r.category === c), 'units')))]))}`, true)}
        ${card('By collection point', bars(byPoint, trendFormat))}
        ${role === 'app' ? '' : card('When people join', heatmap(sum(rows, 'units')), true)}
      </div>`

    for (const svg of body.querySelectorAll('svg[data-chart]')) {
      const width = Math.max(260, svg.clientWidth)
      const height = 240
      svg.setAttribute('viewBox', `0 0 ${width} ${height}`)
      svg.setAttribute('height', height)
      svg.innerHTML = svg.dataset.chart === 'line' ? line(width, height, data, trendKey, trendLabel, trendFormat) : stacked(width, height, data, categories)
    }
    root.querySelector('#ch-status').textContent = `Showing ${PERIODS.find(([v]) => Number(v) === weeks)[1]}, ${state.point || 'all points'}, ${state.category || 'all categories'}.`
  }

  const read = () => {
    const values = new FormData(form)
    Object.assign(state, { weeks: Number(values.get('weeks')), point: values.get('point'), category: values.get('category') })
    draw()
  }
  form.addEventListener('change', read)
  // The fields are reset after the event, so read them on the next tick.
  form.addEventListener('reset', () => setTimeout(read))
  form.addEventListener('submit', (event) => event.preventDefault())

  root.addEventListener('pointermove', (event) => {
    const mark = event.target.closest('[data-tip]')
    tip.hidden = !mark
    if (!mark) return
    tip.textContent = mark.dataset.tip
    tip.style.left = `${Math.min(event.clientX + 12, innerWidth - tip.offsetWidth - 8)}px`
    tip.style.top = `${event.clientY + 14}px`
  })
  root.addEventListener('pointerleave', () => (tip.hidden = true))

  // Charts are drawn to the width available, so redraw when the menu or assistant changes it.
  let last = 0
  new ResizeObserver(([entry]) => {
    const width = Math.round(entry.contentRect.width)
    if (width !== last) { last = width; draw() }
  }).observe(root)
}
