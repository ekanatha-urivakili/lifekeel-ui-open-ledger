// Dashboard mockup. All names, figures and messages are made up.
import '@fontsource-variable/hanken-grotesk'
import '../src/styles/index.css'
import './wide.css'
import './agent.css'
import './analytics.css'
import { mountAnalytics } from './charts.js'
import { mountAgent } from './agent.js'
import { countUp, place } from './motion.js'
import { ROLES } from './data.js'

document.documentElement.dataset.theme = 'light'
const root = document.getElementById('root')

const PATHS = {
  grid: 'M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z',
  orders: 'M6 3h12v18l-3-2-3 2-3-2-3 2zM9 8h6M9 12h6',
  card: 'M3 6h18v12H3zM3 10h18',
  chart: 'M5 20v-8M12 20V4M19 20v-5',
  truck: 'M2 6h12v11H2zM14 10h4l4 4v3h-8zM7 17a2 2 0 1 0 0 4 2 2 0 0 0 0-4zM18 17a2 2 0 1 0 0 4 2 2 0 0 0 0-4z',
  people: 'M9 5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7zM2.5 20a6.5 6.5 0 0 1 13 0M16 5.3a3.5 3.5 0 0 1 0 6.4M18 14.4a6.5 6.5 0 0 1 3.5 5.6',
  check: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM8 12.5l3 3 5-6',
  box: 'M12 3l8 4.5v9L12 21l-8-4.5v-9zM4 7.5l8 4.5 8-4.5M12 12v9',
  search: 'M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM16 16l4.5 4.5',
  bell: 'M6 16V11a6 6 0 0 1 12 0v5l2 2H4zM10 21h4',
  settings: 'M4 7h9M19 7h1M4 17h1M11 17h9M16 4.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5zM8 14.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5z',
  menu: 'M4 7h16M4 12h16M4 17h16',
  anchor: 'M12 3a2 2 0 1 0 0 4 2 2 0 0 0 0-4zM12 7v14M5 13c0 5 3 8 7 8s7-3 7-8M8 11h8',
}
const icon = (name) => `<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${PATHS[name]}"/></svg>`

const TONES = { Paid: 'good', Confirmed: 'good', Delivered: 'good', Active: 'good', Partial: 'lime', 'Terms sent': 'lime', 'On the way': 'lime', Pending: 'warn', Forming: 'warn', Exception: 'bad', Refunded: 'calm', Scheduled: 'calm', Invited: 'calm' }
const pill = (text) => `<span class="pill ${TONES[text] ?? 'calm'}">${text}</span>`
const initials = (name) => name.split(' ').slice(0, 2).map((w) => w[0]).join('').toUpperCase()
const chips = (list) => `<div class="chips">${list.map(([label, value]) => `<span>${label} <b>${value}</b></span>`).join('')}</div>`
const seg = (label, options) => `<div class="seg" role="group" aria-label="${label}">${options.map((o, i) => `<button type="button" aria-pressed="${!i}" data-filter="${o}">${o}</button>`).join('')}<i aria-hidden="true"></i></div>`
const count = (value) => `<span data-count="${value}">${value}</span>`
const card = (body, extra = '') => `<section class="card ${extra}">${body}</section>`

const row = ({ name, detail, meta, amount, status, actions = [] }) => `
  <li class="row" data-status="${status}">
    <span class="avatar" aria-hidden="true">${initials(name)}</span>
    <span class="row-name"><strong>${name}</strong><small>${detail}</small></span>
    <span class="row-meta">${meta ?? ''}</span><span class="row-amount">${amount ?? ''}</span>
    ${pill(status)}
    <span class="row-actions">${actions.map(([label, becomes]) => `<button type="button" class="btn-soft" data-set="${becomes}">${label}</button>`).join('')}</span>
  </li>`

const VIEWS = {
  overview(role) {
    const { feature, people, gauge, bars, mix, recent } = role.overview
    const top = Math.max(...bars.data.map(([, a, b]) => a + b))
    // One dot for every ten orders in each month.
    const dots = bars.data.map(([, a, b]) => Math.max(1, Math.round((a + b) / 10)))
    const share = Math.max(...mix.columns.map(([, v]) => v))
    return `
    <div class="trio">
      ${card(`<header><h2>${feature.title}</h2><small>${feature.period}</small></header><p class="kicker">${feature.kicker}</p><p class="huge">${count(feature.value)}</p>${chips(feature.chips)}`, 'feature')}
      ${card(`<header><h2>${people.title}</h2><small>2026</small></header>
        <div class="split"><div><p class="muted">${people.text}</p><p class="big">${count(people.value)}</p></div>
        <div class="dots" aria-hidden="true">${dots.map((n, x) => `<span>${Array.from({ length: n }, (_, i) => `<i class="${i < n - 1 ? 'soft' : ''}" style="--d:${x * 30 + i * 40}ms"></i>`).join('')}</span>`).join('')}</div></div>
        ${chips(people.chips)}
        <ul class="trio-stats">${people.stats.map(([l, v]) => `<li><small>${l}</small><strong>${v}</strong></li>`).join('')}</ul>`)}
      ${card(`<p class="big">${count(gauge.value)}</p><p class="muted">${gauge.text}</p>${chips(gauge.chips)}
        <div class="ticks" role="img" aria-label="${gauge.percent}% of 100">${Array.from({ length: 40 }, (_, i) => `<i class="${i < gauge.percent * 0.4 ? 'on' : ''}" style="--d:${i * 14}ms"></i>`).join('')}</div>
        <p class="gauge-foot"><span>0</span><span>${gauge.foot}</span><span>100</span></p>`)}
    </div>
    <div class="duo">
      ${card(`<header><h2>${bars.title}</h2><p class="legend"><span class="a">${bars.series[0]}</span><span class="b">${bars.series[1]}</span></p></header>
        <ol class="bars" style="--top:${top}">${bars.data.map(([label, a, b], i) => `<li style="--d:${i * 45}ms" data-tip="${label}: ${bars.series[0]} ${a}, ${bars.series[1]} ${b}">
          <span class="track" style="--total:${a + b}"><i class="a" style="--v:${a}"></i><i class="b" style="--v:${b}"></i></span><small>${label}</small></li>`).join('')}</ol>`)}
      ${card(`<header><h2>${mix.title}</h2></header><div class="split"><p class="huge dark">${count(mix.columns[0][1])}<em>%</em></p><p class="muted">${mix.text}</p></div>
        <div class="columns">${mix.columns.map(([label, value], i) => `<div style="--h:${(value / share) * 100}%;--d:${i * 90}ms" class="c${i}"><i></i><p><b>${value}%</b><span>${label}</span></p></div>`).join('')}</div>`)}
    </div>
    ${VIEWS.list(role, recent)}`
  },
  list(role, list) {
    return card(`<header class="list-head"><h2>${list.title}</h2>${seg(`Filter ${list.title}`, ['All', ...new Set(list.rows.map((r) => r.status))])}</header>
      <ul class="rows">${list.rows.map(row).join('')}</ul><p class="empty" hidden>Nothing matches this filter.</p>`, 'flush')
  },
  cards(role, { items }) {
    return `${seg('Filter', ['All', 'Live', 'Paused'])}
    <div class="tiles">${items.map(([title, place, price, sold, target, live], i) => `
      <article class="card tile" data-status="${live ? 'Live' : 'Paused'}" style="--d:${i * 60}ms">
        <div class="tile-top t${i % 3}">${icon('box')}<small>${place}</small><h2>${title}</h2></div>
        <p class="tile-price"><b>${price}</b><small>${sold} of ${target} joined</small></p>
        <div class="meter"><i style="width:${Math.min(100, (sold / target) * 100)}%"></i></div>
        <label class="switch-row"><span>${live ? 'Live' : 'Paused'}</span><input type="checkbox" role="switch" class="switch"${live ? ' checked' : ''}/></label>
      </article>`).join('')}</div><p class="empty" hidden>Nothing matches this filter.</p>`
  },
  tasks(role, { items }) {
    return `${seg('Filter tasks', ['Waiting', 'Approved', 'Rejected', 'All'])}
    <ul class="tasks">${items.map(([title, detail], i) => `
      <li class="card task" data-status="Waiting" style="--d:${i * 60}ms"><span class="task-mark" aria-hidden="true">${icon('check')}</span>
        <span class="row-name"><strong>${title}</strong><small>${detail}</small></span>
        <span class="row-actions"><button type="button" class="btn-soft" data-set="Rejected">Reject</button><button type="button" class="btn-main" data-set="Approved">Approve</button></span></li>`).join('')}</ul>
    <p class="empty" hidden>Nothing here.</p>`
  },
  settings(role) {
    return `<div class="duo">
      ${card(role.settings.map(([title, text, on]) => `<label class="switch-row"><span><strong>${title}</strong><small>${text}</small></span><input type="checkbox" role="switch" class="switch"${on ? ' checked' : ''}/></label>`).join(''))}
      ${card(`<p><strong>Assistant tone</strong></p>${seg('Assistant tone', ['Friendly', 'Formal', 'Short'])}
        <label class="range"><span>Reply after <output>30s</output></span><input type="range" min="0" max="120" step="5" value="30"/></label>
        <button type="button" class="btn-main" data-save>Save settings</button><p class="muted" role="status"></p>`)}
    </div>`
  },
  analytics: () => '<div id="analytics"></div>',
}

const params = () => new URLSearchParams(location.search)
let shell
let roleKey

const route = () => {
  const screen = params().get('screen') ?? 'workspace'
  const key = screen.startsWith('app') ? 'app' : ROLES[screen] ? screen : 'workspace'
  const role = ROLES[key]
  const wanted = screen === 'app-order' ? 'orders' : params().get('view')
  return { key, role, item: role.menu.find((m) => m.id === wanted) ?? role.menu[0] }
}
const href = (id) => `?screen=${roleKey}&view=${id}`

const link = (m) => `<a href="${href(m.id)}" data-view="${m.id}">${icon(m.icon)}<span>${m.label}</span>${m.badge ? `<b>${m.badge}</b>` : ''}</a>`

function frame() {
  const { key, role } = route()
  roleKey = key
  const groups = [['Menu', role.menu.filter((m) => !m.tool)], ['Tools', role.menu.filter((m) => m.tool)]]
  root.innerHTML = `
  <div class="lk-page shell wide${role.tabs ? ' has-tabs' : ''}">
    <a class="lk-skip" href="#main">Skip to content</a>
    <aside class="side" id="side">
      <div class="logo"><span>${icon('anchor')}</span><p><strong>LifeKeel</strong><small>${role.name}</small></p></div>
      <button type="button" class="find" data-find>${icon('search')}<span>Search</span><kbd>Ctrl K</kbd></button>
      <nav aria-label="${role.name}">${groups.map(([title, items]) => `<p>${title}</p>${items.map(link).join('')}`).join('')}</nav>
      <div class="quick"><strong>${role.quick[0]}</strong><a class="btn-main" href="${href(role.quick[2])}" data-view="${role.quick[2]}">${role.quick[1]}</a></div>
    </aside>
    <div class="body">
      <header class="top">
        <button type="button" class="round menu-btn" aria-label="Menu" aria-controls="side" aria-expanded="false">${icon('menu')}</button>
        <div class="title"><h1></h1><p></p></div>
        <span class="live">Sample data</span>
        <details class="notes"><summary class="round" aria-label="Notifications">${icon('bell')}<b>${role.notes.length}</b></summary><ul>${role.notes.map(([text, to]) => `<li><a href="${href(to)}" data-view="${to}">${text}</a></li>`).join('')}</ul></details>
        <div class="me"><span class="avatar" aria-hidden="true">${initials(role.user[0])}</span><p><strong>${role.user[0]}</strong><small>${role.user[1]}</small></p></div>
      </header>
      <main id="main" tabindex="-1"></main>
      ${role.tabs ? `<nav class="tabbar" aria-label="Main">${role.menu.filter((m) => !m.tool).slice(0, 4).map(link).join('')}</nav>` : ''}
    </div>
    <dialog class="palette" aria-label="Search"><input type="search" placeholder="Go to…" aria-label="Go to page"/><ul></ul></dialog>
    <div class="tip" hidden></div>
  </div>`
  shell = root.firstElementChild
  mountAgent(shell, key)
}

function applyFilter(main) {
  const active = main.querySelector('.seg [data-filter][aria-pressed="true"]')?.dataset.filter
  const items = main.querySelectorAll('[data-status]')
  if (!active || !items.length) return
  let shown = 0
  for (const item of items) {
    item.hidden = active !== 'All' && item.dataset.status !== active
    if (!item.hidden) shown++
  }
  const empty = main.querySelector('.empty')
  if (empty) empty.hidden = shown > 0
}

function show() {
  const { key, role, item } = route()
  const main = shell.querySelector('#main')
  shell.querySelector('h1').textContent = item.label
  shell.querySelector('.title p').textContent = item.text
  document.title = `${item.label}, ${role.name}`
  for (const a of shell.querySelectorAll('.side nav a, .tabbar a')) a.toggleAttribute('aria-current', a.dataset.view === item.id)
  main.innerHTML = `<div class="view">${VIEWS[item.type](role, item)}</div>`
  if (item.type === 'analytics') mountAnalytics(main.querySelector('#analytics'), key)
  main.querySelectorAll('[data-count]').forEach(countUp)
  main.querySelectorAll('.seg').forEach(place)
  applyFilter(main)
}

const go = (url) => {
  history.pushState(null, '', url)
  closeMenu()
  shell.querySelector('.notes').open = false
  show()
  window.scrollTo(0, 0)
  shell.querySelector('#main').focus({ preventScroll: true })
}
const closeMenu = () => {
  shell.classList.remove('menu-open')
  shell.querySelector('.menu-btn').setAttribute('aria-expanded', 'false')
}

frame()
show()
addEventListener('popstate', show)

const palette = shell.querySelector('.palette')
const search = palette.querySelector('input')
const results = () => {
  const text = search.value.trim().toLowerCase()
  palette.querySelector('ul').innerHTML = route().role.menu.filter((m) => m.label.toLowerCase().includes(text)).map((m) => `<li>${link(m)}</li>`).join('') || '<li class="empty">No page found.</li>'
}
const openSearch = () => {
  search.value = ''
  results()
  palette.showModal()
}
search.addEventListener('input', results)
search.addEventListener('keydown', (event) => {
  if (event.key === 'Enter') { event.preventDefault(); palette.querySelector('a')?.click() }
})

addEventListener('keydown', (event) => {
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') { event.preventDefault(); if (!palette.open) openSearch() }
  if (event.key === 'Escape') { closeMenu(); shell.querySelector('.notes').open = false }
})

shell.addEventListener('click', (event) => {
  const target = event.target
  const nav = target.closest('a[data-view]')
  if (nav) {
    if (event.metaKey || event.ctrlKey || event.shiftKey) return
    event.preventDefault()
    palette.close()
    return go(nav.getAttribute('href'))
  }
  if (target === palette) return palette.close()
  if (target.closest('[data-find]')) return openSearch()
  const menu = target.closest('.menu-btn')
  if (menu) return menu.setAttribute('aria-expanded', String(shell.classList.toggle('menu-open')))
  if (shell.classList.contains('menu-open') && !target.closest('.side')) closeMenu()
  if (!target.closest('.notes')) shell.querySelector('.notes').open = false

  const main = shell.querySelector('#main')
  const option = target.closest('.seg button')
  if (option) {
    const group = option.parentElement
    for (const b of group.querySelectorAll('button')) b.setAttribute('aria-pressed', String(b === option))
    place(group)
    return applyFilter(main)
  }
  const set = target.closest('[data-set]')
  if (set) {
    const item = set.closest('[data-status]')
    item.dataset.status = set.dataset.set
    const badge = item.querySelector('.pill')
    if (badge) badge.outerHTML = pill(set.dataset.set)
    else item.querySelector('small').textContent = `${set.dataset.set} just now (demo only)`
    item.querySelector('.row-actions').innerHTML = ''
    return applyFilter(main)
  }
  if (target.closest('[data-save]')) main.querySelector('[role="status"]').textContent = 'Saved for this demo only.'
})

shell.addEventListener('input', (event) => {
  if (event.target.type === 'range') event.target.closest('label').querySelector('output').textContent = `${event.target.value}s`
})
shell.addEventListener('change', (event) => {
  if (!event.target.classList.contains('switch')) return
  const tile = event.target.closest('.tile')
  if (!tile) return
  tile.dataset.status = event.target.checked ? 'Live' : 'Paused'
  tile.querySelector('.switch-row span').textContent = tile.dataset.status
  applyFilter(shell.querySelector('#main'))
})

const tip = shell.querySelector('.tip')
shell.addEventListener('pointermove', (event) => {
  const mark = event.target.closest('.bars [data-tip]')
  tip.hidden = !mark
  if (!mark) return
  tip.textContent = mark.dataset.tip
  tip.style.left = `${Math.min(event.clientX + 12, innerWidth - tip.offsetWidth - 8)}px`
  tip.style.top = `${event.clientY + 14}px`
})
