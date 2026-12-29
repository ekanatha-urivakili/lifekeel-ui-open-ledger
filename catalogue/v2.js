// Second dashboard concept, "Bloom". All names, figures and events are made up.
import '@fontsource-variable/hanken-grotesk'
import '../src/styles/index.css'
import './v2.css'
import './agent.css'
import './analytics.css'
import { mountAnalytics } from './charts.js'
import { mountAgent } from './agent.js'
import { countUp, place } from './motion.js'
import { ROLES } from './data.js'

document.documentElement.dataset.theme = 'light'
const root = document.getElementById('root')
const params = () => new URLSearchParams(location.search)
const key = (() => {
  const screen = (params().get('screen') ?? '').replace('v2-', '')
  return ROLES[screen] ? screen : 'workspace'
})()
const role = ROLES[key]

const VIEWS = [
  ['home', 'Overview', 'Everything moving this week, in one place.'],
  ['board', key === 'app' ? 'My orders' : 'Board', 'Drag a card to another stage, or use its menu.'],
  ['calendar', 'Calendar', 'Deliveries, collections and closing dates.'],
  ['analytics', key === 'app' ? 'Savings' : 'Analytics', 'Change a filter and every figure follows.'],
  key === 'app' ? ['settings', 'You', 'Notifications and preferences.'] : ['people', 'People', 'Who is involved and how busy they are.'],
]

const initials = (name) => name.split(' ').slice(0, 2).map((w) => w[0]).join('').toUpperCase()
const href = (view) => `?screen=v2-${key}&view=${view}`
const seg = (label, options) => `<div class="seg" role="group" aria-label="${label}">${options.map((o, i) => `<button type="button" aria-pressed="${!i}" data-filter="${o}">${o}</button>`).join('')}<i aria-hidden="true"></i></div>`

const STATS = {
  workspace: [['Open order value', '£2,220', '4 orders in progress', 'board'], ['Confirmed', '12', '3 more than last month', 'board'], ['Deliveries', '3', 'Booked in December', 'calendar'], ['Exceptions', '1', 'Waiting for a decision', 'board']],
  community: [['Units gathered', '118', '14 more than last week', 'analytics'], ['Groups running', '6', '2 close this week', 'board'], ['Households', '8', 'Counted, never named', 'people'], ['Needs you', '1', 'Confirm a delivery', 'calendar']],
  app: [['You saved', '£84', 'Over 12 weeks', 'analytics'], ['Orders joined', '9', '2 still forming', 'board'], ['Ready to collect', '1', 'Station Library', 'calendar'], ['Items bought', '29', 'Over 12 weeks', 'analytics']],
}

const WEEK = [['Mon', 46], ['Tue', 68], ['Wed', 84], ['Thu', 57], ['Fri', 72, 'next'], ['Sat', 90, 'next'], ['Sun', 38, 'next']]

const STAGES = ['Gathering', 'Terms sent', 'Confirmed', 'Collect']
const CARDS = [
  ['Food', 'Basmati rice, 10 kg', 'Elm Road Hall', 0, 68], ['Baby', 'Nappies, size 4', 'Mill Lane School', 0, 45], ['Pets', 'Dry cat food, 8 kg', 'Park Centre', 0, 38],
  ['Household', 'Washing powder, 6 kg', 'Park Centre', 1, 83], ['Food', 'Oat milk, case of 12', 'Elm Road Hall', 1, 100],
  ['Food', 'Olive oil, 5 L', 'Station Library', 2, 100], ['Household', 'Toilet rolls, 48', 'Elm Road Hall', 2, 87],
  ['Food', 'Porridge oats, 5 kg', 'Station Library', 3, 100],
]

const EVENTS = { 3: [['Olive oil delivery', 'Station Library']], 6: [['Toilet rolls delivery', 'Elm Road Hall']], 11: [['Rice order closes', '16 more needed']], 16: [['Nappies delivery', 'Mill Lane School']], 23: [['Washing powder closes', '5 more needed']], 29: [['Collection, 4 to 7pm', 'Elm Road Hall'], ['Terms review', 'Green Grocer Co']], 30: [['Price check', 'Cat food']] }

const PEOPLE = [['Sam Example', 'Operations lead', 'Online', 70], ['Rosa Delgado', 'Community organiser', 'Online', 45], ['Priya Shah', 'Collection volunteer', 'Away', 30], ['Tom Reed', 'Collection volunteer', 'Offline', 20], ['Green Grocer Co', 'Supplier', 'Online', 85], ['Ana Costa', 'Household', 'Away', 15]]

const orderCard = ([tag, title, place, stage, done]) => `
  <li class="ticket" draggable="true" data-tag="${tag}">
    <span class="tag ${tag}">${tag}</span><strong>${title}</strong><small>${place}</small>
    <span class="meter"><i style="width:${done}%"></i></span>
    <label><span class="lk-sr">Move ${title} to</span><select>${STAGES.map((s, i) => `<option value="${i}"${i === stage ? ' selected' : ''}>${s}</option>`).join('')}</select></label>
  </li>`

function month() {
  const lead = (new Date(2026, 11, 1).getDay() + 6) % 7
  return `${['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((d) => `<span class="dow">${d}</span>`).join('')}${'<span></span>'.repeat(lead)}${Array.from({ length: 31 }, (_, i) => {
    const day = i + 1
    const events = EVENTS[day] ?? []
    return `<button type="button" class="day${day === 29 ? ' today' : ''}" data-day="${day}" aria-pressed="${day === 29}" aria-label="${day} December, ${events.length} events" style="--d:${i * 12}ms">${day}${events.map(([name]) => `<em>${name}</em>`).join('')}</button>`
  }).join('')}`
}

const agenda = (day) => `<h2>${day} December</h2><ul class="agenda">${(EVENTS[day] ?? []).map(([name, where]) => `<li><strong>${name}</strong><small>${where}</small></li>`).join('') || '<li><small>Nothing planned.</small></li>'}</ul>`

const RENDER = {
  home: () => `
    <div class="stats">${STATS[key].map(([label, value, hint, to], i) => `
      <a class="card stat${i ? '' : ' hero'}" href="${href(to)}" data-view="${to}" style="--d:${i * 70}ms"><span>${label}</span><b aria-hidden="true">↗</b><strong data-count="${value}">${value}</strong><small>${hint}</small></a>`).join('')}</div>
    <div class="bento">
      <section class="card wide2"><h2>This week</h2>
        <ol class="pills">${WEEK.map(([day, v, next], i) => `<li class="${next ?? ''}" style="--h:${v}%;--d:${i * 70}ms"><span><i></i><em>${v}%</em></span><small>${day}<span class="lk-sr">: ${v}%${next ? ', forecast' : ''}</span></small></li>`).join('')}</ol></section>
      <section class="card"><h2>Next up</h2><p class="next">${EVENTS[29][0][0]}</p><p class="muted">${EVENTS[29][0][1]}, today</p><a class="btn-main" href="${href('calendar')}" data-view="calendar">Open calendar</a></section>
      <section class="card"><h2>Progress to minimum</h2>
        <svg class="arc" viewBox="0 0 120 68" role="img" aria-label="68% of the way"><path pathLength="100" d="M10 62a50 50 0 0 1 100 0"/><path class="fill" pathLength="100" stroke-dasharray="68 100" d="M10 62a50 50 0 0 1 100 0"/></svg>
        <p class="arc-value"><strong data-count="68%">68%</strong><small>Basmati rice, 34 of 50</small></p></section>
      <section class="card wide2"><h2>Recent activity</h2><ul class="feed">${role.menu.find((m) => m.id === 'payments').rows.map((r) => `<li><span class="avatar" aria-hidden="true">${initials(r.name)}</span><span><strong>${r.name}</strong><small>${r.detail}</small></span><span class="pill ${r.status}">${r.status}</span></li>`).join('')}</ul></section>
      <section class="card timer"><h2>Collection closes in</h2><p class="clock" role="timer">01:24:08</p><button type="button" data-timer>Pause</button></section>
    </div>`,
  board: () => `${seg('Category', ['All', 'Food', 'Household', 'Baby', 'Pets'])}
    <div class="board">${STAGES.map((stage, s) => `<section class="lane" data-stage="${s}" style="--d:${s * 80}ms"><h2><i></i>${stage}<b></b></h2><ul>${CARDS.filter((c) => c[3] === s).map(orderCard).join('')}</ul></section>`).join('')}</div>`,
  calendar: () => `<div class="cal"><section class="card"><h2>December 2026</h2><div class="month">${month()}</div></section><section class="card" id="agenda" aria-live="polite">${agenda(29)}</section></div>`,
  analytics: () => '<div id="analytics"></div>',
  people: () => `${seg('Status', ['All', 'Online', 'Away', 'Offline'])}
    <ul class="people">${PEOPLE.map(([name, job, status, load], i) => `<li class="card" data-tag="${status}" style="--d:${i * 60}ms"><span class="avatar big" aria-hidden="true">${initials(name)}</span><strong>${name}</strong><small>${job}</small><span class="pill ${status}">${status}</span><span class="meter" role="img" aria-label="Workload ${load}%"><i style="width:${load}%"></i></span></li>`).join('')}</ul>`,
  settings: () => `<section class="card prefs">${role.settings.map(([title, text, on]) => `<label><span><strong>${title}</strong><small>${text}</small></span><input type="checkbox" role="switch"${on ? ' checked' : ''}/></label>`).join('')}</section>`,
}

root.innerHTML = `
  <div class="lk-page shell bloom">
    <a class="lk-skip" href="#main">Skip to content</a>
    <div class="body">
      <header class="bar">
        <a class="mark" href="./v2-site.html"><i aria-hidden="true"></i>LifeKeel</a>
        <nav aria-label="${role.name}">${VIEWS.map(([id, label]) => `<a href="${href(id)}" data-view="${id}">${label}</a>`).join('')}<i aria-hidden="true"></i></nav>
        <span class="avatar" title="${role.user[0]}, ${role.user[1]}">${initials(role.user[0])}<span class="lk-sr">${role.user[0]}, ${role.user[1]}</span></span>
      </header>
      <header class="title"><div><p class="muted">${role.name} · Sample data</p><h1></h1><p class="muted sub"></p></div></header>
      <main id="main" tabindex="-1"></main>
    </div>
  </div>`
const shell = root.firstElementChild
const main = shell.querySelector('#main')
const nav = shell.querySelector('.bar nav')
mountAgent(shell, key)

function slide() {
  const on = nav.querySelector('[aria-current]')
  const thumb = nav.querySelector('i')
  thumb.style.width = `${on.offsetWidth}px`
  thumb.style.transform = `translateX(${on.offsetLeft}px)`
  on.scrollIntoView({ block: 'nearest', inline: 'nearest' })
}

const counts = () => main.querySelectorAll('.lane').forEach((lane) => (lane.querySelector('h2 b').textContent = lane.querySelectorAll('.ticket:not([hidden])').length))

function show() {
  const [id, label, text] = VIEWS.find((v) => v[0] === params().get('view')) ?? VIEWS[0]
  shell.querySelector('h1').textContent = label
  shell.querySelector('.sub').textContent = text
  document.title = `${label}, ${role.name}`
  for (const a of nav.querySelectorAll('a')) a.toggleAttribute('aria-current', a.dataset.view === id)
  main.innerHTML = `<div class="view">${RENDER[id]()}</div>`
  if (id === 'analytics') mountAnalytics(main.querySelector('#analytics'), key)
  main.querySelectorAll('[data-count]').forEach(countUp)
  main.querySelectorAll('.seg').forEach(place)
  counts()
  slide()
}
show()
addEventListener('popstate', show)
addEventListener('resize', slide)
document.fonts.ready.then(slide)

const move = (ticket, stage) => {
  main.querySelector(`.lane[data-stage="${stage}"] ul`).append(ticket)
  ticket.querySelector('select').value = stage
  counts()
}

let paused = false
let left = 1 * 3600 + 24 * 60 + 8
setInterval(() => {
  if (paused || left === 0) return
  left -= 1
  const clock = main.querySelector('.clock')
  if (clock) clock.textContent = [left / 3600, (left / 60) % 60, left % 60].map((n) => String(Math.floor(n)).padStart(2, '0')).join(':')
}, 1000)

shell.addEventListener('click', (event) => {
  const link = event.target.closest('a[data-view]')
  if (link && !(event.metaKey || event.ctrlKey || event.shiftKey)) {
    event.preventDefault()
    history.pushState(null, '', link.getAttribute('href'))
    show()
    window.scrollTo(0, 0)
    return main.focus({ preventScroll: true })
  }
  const option = event.target.closest('.seg button')
  if (option) {
    for (const b of option.parentElement.querySelectorAll('button')) b.setAttribute('aria-pressed', String(b === option))
    place(option.parentElement)
    for (const item of main.querySelectorAll('[data-tag]')) item.hidden = option.dataset.filter !== 'All' && item.dataset.tag !== option.dataset.filter
    return counts()
  }
  const day = event.target.closest('[data-day]')
  if (day) {
    for (const d of main.querySelectorAll('[data-day]')) d.setAttribute('aria-pressed', String(d === day))
    main.querySelector('#agenda').innerHTML = agenda(Number(day.dataset.day))
  }
  const timer = event.target.closest('[data-timer]')
  if (timer) {
    paused = !paused
    timer.textContent = paused ? 'Resume' : 'Pause'
  }
})
shell.addEventListener('change', (event) => {
  const ticket = event.target.closest('.ticket')
  if (ticket) move(ticket, event.target.value)
})
let dragged
shell.addEventListener('dragstart', (event) => {
  dragged = event.target.closest('.ticket')
  if (!dragged) return
  event.dataTransfer.setData('text/plain', '')
  dragged.classList.add('dragging')
})
shell.addEventListener('dragend', () => {
  dragged?.classList.remove('dragging')
  main.querySelectorAll('.lane').forEach((l) => l.classList.remove('over'))
})
shell.addEventListener('dragover', (event) => {
  const lane = event.target.closest('.lane')
  if (!lane || !dragged) return
  event.preventDefault()
  main.querySelectorAll('.lane').forEach((l) => l.classList.toggle('over', l === lane))
})
shell.addEventListener('drop', (event) => {
  const lane = event.target.closest('.lane')
  if (!lane || !dragged) return
  event.preventDefault()
  move(dragged, lane.dataset.stage)
})
