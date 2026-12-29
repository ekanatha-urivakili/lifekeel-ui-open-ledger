import { $, $$, calm, countUp, logo, money, reveal, screen, segmented, tube } from './liquid.js'
import './liquid-app.css'
import { area, bars, donut, gauge, heat, ranks, spark } from './liquid-charts.js'

const role = ['ops', 'community', 'customer'].find((r) => screen === `liquid-${r}`) ?? 'ops'

// All sample data is made up. Halls scale the same shapes so filters stay consistent.
const HALLS = ['All halls', 'Elm Road Hall', 'Station Library', 'Park Centre']
const SHARE = [1, 0.46, 0.31, 0.23]
const PERIODS = {
  '4w': { name: 'last 4 weeks', labels: ['Wk 49', 'Wk 50', 'Wk 51', 'Wk 52'], value: [3120, 3860, 4210, 4218], saved: [820, 1010, 1130, 1105], units: [71, 88, 96, 84], weeks: 4 },
  '6m': { name: 'last 6 months', labels: ['Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'], value: [9400, 8700, 11800, 13900, 13100, 15400], saved: [2400, 2150, 3100, 3700, 3450, 4165], units: [212, 188, 264, 301, 288, 339], weeks: 26 },
  '12m': { name: 'last 12 months', labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'], value: [5200, 5900, 6800, 7400, 8100, 9000, 9400, 8700, 11800, 13900, 13100, 15400], saved: [1300, 1500, 1750, 1900, 2150, 2350, 2400, 2150, 3100, 3700, 3450, 4165], units: [122, 140, 158, 171, 190, 204, 212, 188, 264, 301, 288, 339], weeks: 52 },
}
const ORDERS = [
  { name: 'Basmati rice, 10 kg', hall: 1, have: 34, of: 50, price: 14.2, day: 'Fri', status: 'Forming', hue: 'sky' },
  { name: 'Olive oil, 5 L', hall: 2, have: 40, of: 40, price: 28, day: 'Mon', status: 'Confirmed', hue: 'aqua' },
  { name: 'Washing powder, 6 kg', hall: 3, have: 25, of: 30, price: 11.5, day: 'Thu', status: 'Forming', hue: 'lilac' },
  { name: 'Oat milk, case of 12', hall: 1, have: 22, of: 20, price: 15, day: 'Sat', status: 'Needs you', hue: 'coral' },
  { name: 'Nappies, size 4', hall: 2, have: 18, of: 40, price: 17.9, day: 'Wed', status: 'Forming', hue: 'sky' },
  { name: 'Dry cat food, 8 kg', hall: 3, have: 24, of: 24, price: 19.4, day: 'Tue', status: 'Confirmed', hue: 'aqua' },
]
const TONE = { Forming: '', Confirmed: 'good', 'Needs you': 'bad' }
// Households see a plain word for the one status that is a staff task.
const shownStatus = (s) => (role === 'customer' && s === 'Needs you' ? 'Delayed' : s)

const state = { period: '6m', hall: 0, status: 'All', search: '' }
const scoped = () => {
  const p = PERIODS[state.period]
  const k = SHARE[state.hall]
  const scale = (list) => list.map((v) => Math.round(v * k))
  return { ...p, value: scale(p.value), saved: scale(p.saved), units: scale(p.units), k }
}
const total = (list) => list.reduce((a, b) => a + b, 0)
const inHall = () => ORDERS.filter((o) => !state.hall || o.hall === state.hall)

const panel = (title, body, cls = '', note = '') => `<section class="glass panel ${cls}" data-reveal><header><h2>${title}</h2>${note ? `<small>${note}</small>` : ''}</header>${body}</section>`

const ROLES = {
  ops: {
    title: 'Operations', who: 'RK', sub: (d) => `${HALLS[state.hall]}, ${d.name}`,
    kpis: (d) => [['Order value', total(d.value), '£', d.value], ['Households pledging', Math.round(183 * d.k), '', d.units], ['Orders open', inHall().length, '', [3, 4, 4, 5, 5, inHall().length]], ['Saved for members', total(d.saved), '£', d.saved]],
    charts: (d) => panel('Order value and member savings', area(d.labels, [{ name: 'Order value', values: d.value }, { name: 'Saved', values: d.saved }], '£'), 'wide')
      + panel('Orders reaching minimum', gauge([96, 94, 98, 91][state.hall], 'filled on time'))
      + panel('Payments', donut([['Paid', Math.round(125 * d.k)], ['Pending', Math.round(41 * d.k)], ['Refunded', Math.round(17 * d.k)]]))
      + panel('Units pledged', bars(d.labels, d.units), 'wide')
      + panel('When households pledge', heat(['Morning', 'Midday', 'Afternoon', 'Evening'], ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'], [[4, 6, 5, 7, 9, 18, 14], [8, 7, 9, 8, 12, 22, 19], [6, 9, 7, 11, 16, 15, 12], [21, 24, 26, 31, 19, 9, 17]]), 'half', 'Busiest: Thursday evening')
      + panel('Supplier delivery, on time %', ranks([['Northfield Wholesale', 98], ['Harbour Foods', 93], ['Clean Co-op', 89], ['Little Steps', 82]]), 'half'),
    list: { title: 'Order book', head: ['Order', 'Progress', 'Value', 'Closes', 'Status', ''], action: (o) => (o.status === 'Needs you' ? 'Resolve' : o.status === 'Forming' ? 'Nudge' : '') },
    ask: {
      'What needs me today?': () => (inHall().some((o) => o.status === 'Needs you') ? 'Oat milk at Elm Road: 22 pledged but the supplier has 18. Offer the 4 latest pledges a refund or a place next week.' : `Nothing is blocked at ${HALLS[state.hall]}.`),
      'Which order closes first?': () => { const o = inHall().find((x) => x.status === 'Forming'); return o ? `${o.name} needs ${o.of - o.have} more and closes ${o.day}.` : 'No forming orders in this view.' },
      'How much did members save?': () => `${money(total(scoped().saved))} against shop prices, ${HALLS[state.hall].toLowerCase()}, ${scoped().name}.`,
    },
    hello: 'One order needs a decision today. I read whatever the filters show.',
  },
  community: {
    title: 'Elm Road community', who: 'AC', sub: (d) => `Coordinator view · ${HALLS[state.hall]}, ${d.name}`,
    kpis: (d) => [['Households taking part', Math.round(58 * d.k), '', d.units], ['Pledges made', total(d.units), '', d.units], ['Saved together', total(d.saved), '£', d.saved], ['Collected on time', 92, '%', [84, 86, 88, 87, 91, 92]]],
    charts: (d) => panel('Saved together', area(d.labels, [{ name: 'Saved', values: d.saved }], '£'), 'wide')
      + panel('Next delivery', gauge(Math.round((inHall().filter((o) => o.status === 'Confirmed').length / Math.max(1, inHall().length)) * 100), 'of orders confirmed'))
      + panel('How people join', donut([['Shared link', Math.round(34 * d.k)], ['Hall poster', Math.round(15 * d.k)], ['Invite', Math.round(9 * d.k)]]))
      + panel('Pledges over time', bars(d.labels, d.units), 'wide')
      + panel('Collection slots filled', heat(['10:00', '11:00', '12:00'], ['2 Jan', '9 Jan', '16 Jan', '23 Jan', '30 Jan'], [[14, 9, 5, 3, 2], [18, 12, 8, 4, 1], [7, 6, 3, 2, 1]]), 'half', 'Saturdays at the hall')
      + panel('Most wanted next', ranks([['Coffee, 1 kg', 31], ['Tinned tomatoes', 27], ['Dish soap, 5 L', 19], ['Brown flour', 12]]), 'half', 'Votes from members'),
    list: { title: 'Our orders', head: ['Order', 'Progress', 'Value', 'Closes', 'Status', ''], action: (o) => (o.status === 'Forming' ? 'Nudge' : '') },
    ask: {
      'Who should I nudge?': () => '9 members ordered washing powder last time and have not pledged yet. I can draft a note for you to check before anything is sent.',
      'What leaves next?': () => { const o = inHall().filter((x) => x.status === 'Forming').sort((a, b) => a.of - a.have - (b.of - b.have))[0]; return o ? `${o.name}: ${o.of - o.have} more and it is confirmed. Closes ${o.day}.` : 'Everything in this view is already confirmed.' },
      'How are we doing?': () => `${money(total(scoped().saved))} saved over the ${scoped().name}, from ${total(scoped().units).toLocaleString('en-GB')} pledges.`,
    },
    hello: 'Washing powder is five short. Ask me who usually joins.',
  },
  customer: {
    title: 'Good morning, Priya', who: 'PS', sub: (d) => `Your household · ${d.name}`,
    kpis: (d) => [['You saved', total(d.saved) / 40, '£', d.saved], ['Items ordered', total(d.units) / 30, '', d.units], ['Open pledges', inHall().filter((o) => o.status !== 'Confirmed').length, '', [1, 2, 2, 3, 2, 3]], ['To pay when filled', 43, '£', [20, 32, 28, 44, 39, 43]]],
    charts: (d) => panel('Your spend against shop prices', area(d.labels, [{ name: 'You paid', values: d.saved.map((v) => Math.round(v / 14)) }, { name: 'Shop price', values: d.saved.map((v) => Math.round(v / 14 + v / 40)) }], '£'), 'wide')
      + panel('Next collection', gauge(80, 'packed and ready') + '<p class="when"><b>Saturday 2 January</b><small>10:00 to 13:00, Elm Road Hall</small></p>')
      + panel('Where your money goes', donut([['Pantry', 62], ['Household', 26], ['Baby', 12]]))
      + panel('What you saved', bars(d.labels, d.saved.map((v) => Math.round(v / 40)), '£'), 'wide')
      + panel('Your usual items, £ kept', ranks([['Olive oil', 36], ['Basmati rice', 28], ['Washing powder', 16], ['Oat milk', 9]], '£'), 'half')
      + panel('Weeks you collected', heat(['Dec', 'Nov', 'Oct'], ['Wk 1', 'Wk 2', 'Wk 3', 'Wk 4'], [[1, 0, 2, 0], [0, 2, 0, 1], [2, 0, 1, 0]]), 'half'),
    list: { title: 'Orders near you', head: ['Order', 'Progress', 'Price', 'Closes', 'Status', ''], action: (o) => (o.status === 'Forming' ? 'Join' : '') },
    ask: {
      'When do I collect?': () => 'Saturday 2 January, 10:00 to 13:00 at Elm Road Hall. Bring a bag for a 5 litre tin of olive oil.',
      'What did I save?': () => `${money(total(scoped().saved) / 40)} against shop prices over the ${scoped().name}.`,
      'Is the rice confirmed?': () => 'Not yet. 34 of 50 bags are pledged and it closes Friday. You are not charged unless it fills.',
    },
    hello: 'Your olive oil is ready on Saturday.',
  },
}
const view = ROLES[role]

const DOCK = [['top', 'Overview', 'M4 11.5 12 5l8 6.5V20h-5v-5H9v5H4z'], ['orders', 'Orders', 'M6 6h15l-2 9H8zM6 6 5 3H2M9 20h.01M18 20h.01'], ['insights', 'Insights', 'M5 20v-7M12 20V4M19 20v-11'], ['assistant', 'Assistant', 'M12 3l2.2 6.8L21 12l-6.8 2.2L12 21l-2.2-6.8L3 12l6.8-2.2z']]

$('#root').innerHTML = `
<a class="sr" href="#main">Skip to content</a>
<header class="bar glass">${logo}
  <nav class="seg roles" aria-label="Workspace">${[['ops', 'Operations'], ['community', 'Community'], ['customer', 'Household']].map(([r, l]) => `<a href="./liquid-app.html?screen=liquid-${r}" ${r === role ? 'aria-current="page"' : ''}>${l}</a>`).join('')}</nav>
  <span class="me"><a href="./liquid-auth.html?screen=liquid-signin">Sign out</a><i aria-hidden="true">${view.who}</i></span>
</header>
<div class="layout">
  <main id="main">
    <div class="head" id="top">
      <div><h1>${view.title}</h1><p id="sub"></p></div>
      <div class="filters">
        <div class="seg periods" role="group" aria-label="Period">${[['4w', '4 weeks'], ['6m', '6 months'], ['12m', '12 months']].map(([v, l]) => `<button type="button" value="${v}" aria-pressed="${v === state.period}">${l}</button>`).join('')}</div>
        <label class="hall"><span class="sr">Hall</span><select>${HALLS.map((h, i) => `<option value="${i}">${h}</option>`).join('')}</select></label>
      </div>
    </div>
    <ul class="kpis">${view.kpis(scoped()).map(([label]) => `<li class="glass"><small>${label}</small><b></b><span></span></li>`).join('')}</ul>
    <section id="orders" class="glass panel list" data-reveal>
      <header><h2>${view.list.title}</h2>
        <input class="input search" type="search" placeholder="Search orders" aria-label="Search orders" />
        <div class="seg statuses" role="group" aria-label="Status">${['All', 'Forming', 'Confirmed', 'Needs you'].map((s, i) => `<button type="button" value="${s}" aria-pressed="${!i}">${shownStatus(s)}</button>`).join('')}</div>
      </header>
      <table><thead><tr>${view.list.head.map((h) => `<th scope="col">${h || '<span class="sr">Action</span>'}</th>`).join('')}</tr></thead><tbody></tbody></table>
      <p class="empty" hidden>No orders match. Clear the search or pick another status.</p>
    </section>
    <div class="grid" id="insights"></div>
  </main>
  <aside class="glass assistant" id="assistant" aria-label="Assistant">
    <header><i class="orb" aria-hidden="true"></i><span><h2>Keel</h2><small>Scripted assistant · mockup</small></span></header>
    <div class="log" aria-live="polite"></div>
    <div class="chips">${Object.keys(view.ask).map((q) => `<button type="button">${q}</button>`).join('')}</div>
    <form><input class="input" aria-label="Ask Keel" placeholder="Ask about these numbers" /><button class="btn small">Send</button></form>
  </aside>
</div>
<nav class="dock glass" aria-label="On this page">${DOCK.map(([id, label, d]) => `<a href="#${id}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg><span>${label}</span></a>`).join('')}</nav>`

const rows = () => {
  const shown = inHall().filter((o) => (state.status === 'All' || o.status === state.status) && o.name.toLowerCase().includes(state.search))
  $('.list tbody').innerHTML = shown.map((o) => {
    const action = o.done ? '' : view.list.action(o)
    return `<tr><th scope="row">${o.name}<small>${HALLS[o.hall]}</small></th><td>${tube(o.have, o.of, o.hue)}<small>${o.have} of ${o.of}</small></td><td>${role === 'customer' ? `£${o.price.toFixed(2)}` : money(o.have * o.price)}</td><td>${o.day}</td><td><span class="tag ${TONE[o.status]}">${shownStatus(o.status)}</span></td><td>${action ? `<button type="button" class="btn small soft" data-act="${ORDERS.indexOf(o)}">${action}</button>` : o.done ? `<small>${o.done}</small>` : ''}</td></tr>`
  }).join('')
  $('.list .empty').hidden = shown.length > 0
  $('.list table').hidden = !shown.length
}

const draw = () => {
  const d = scoped()
  $('#sub').textContent = view.sub(d)
  view.kpis(d).forEach(([, value, unit, trend], i) => {
    const card = $$('.kpis li')[i]
    countUp($('b', card), value, (n) => `${unit === '£' ? '£' : ''}${Math.round(n).toLocaleString('en-GB')}${unit === '%' ? '%' : ''}`)
    $('span', card).innerHTML = spark(trend)
  })
  $('#insights').innerHTML = view.charts(d)
  reveal($('#insights'))
  rows()
}

segmented($('.roles'))
segmented($('.periods'), (v) => { state.period = v; draw() })
segmented($('.statuses'), (v) => { state.status = v; rows() })
$('.hall select').addEventListener('change', (e) => { state.hall = Number(e.target.value); draw() })
$('.search').addEventListener('input', (e) => { state.search = e.target.value.trim().toLowerCase(); rows() })
$('.list tbody').addEventListener('click', (event) => {
  const button = event.target.closest('[data-act]')
  if (!button) return
  const o = ORDERS[button.dataset.act]
  const verb = button.textContent
  if (verb === 'Join') { o.have += 1; o.done = 'You joined' }
  else if (verb === 'Nudge') o.done = 'Reminder drafted'
  else { o.status = 'Confirmed'; o.done = 'Refunds offered' }
  draw()
})
draw()
reveal($('#orders').parentElement)

// The assistant answers from whatever the filters currently show.
const log = $('.log')
const say = (who, text) => {
  const p = document.createElement('p')
  p.className = who
  p.textContent = text
  log.append(p)
  log.scrollTop = log.scrollHeight
  return p
}
say('bot', view.hello)
const ask = (question) => {
  say('you', question)
  const answer = Object.entries(view.ask).find(([q]) => q.toLowerCase() === question.toLowerCase())?.[1]
  const reply = () => (answer ? answer() : 'This mockup only knows the three suggested questions.')
  if (calm.matches) return void say('bot', reply())
  const p = say('bot', '')
  const orb = $('.orb')
  p.innerHTML = '<span class="dots"><i></i><i></i><i></i></span>'
  orb.classList.add('busy')
  setTimeout(() => {
    p.textContent = reply()
    orb.classList.remove('busy')
    log.scrollTop = log.scrollHeight
  }, 700)
}
$('.chips').addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) ask(b.textContent) })
$('.assistant form').addEventListener('submit', (e) => {
  e.preventDefault()
  const input = $('input', e.target)
  if (input.value.trim()) ask(input.value.trim())
  input.value = ''
})

// The dock grows toward the pointer, and marks the part of the page in view.
const dock = $$('.dock a')
if (!calm.matches && matchMedia('(hover: hover)').matches) {
  $('.dock').addEventListener('pointermove', (e) => {
    for (const a of dock) {
      const box = a.getBoundingClientRect()
      const near = Math.max(0, 1 - Math.abs(e.clientX - box.left - box.width / 2) / 130)
      a.style.setProperty('--z', 1 + near * 0.35)
    }
  })
  $('.dock').addEventListener('pointerleave', () => dock.forEach((a) => a.style.removeProperty('--z')))
}
const spy = () => {
  const current = dock.filter((a) => a.hash !== '#assistant' || innerWidth <= 1100).filter((a) => $(a.hash).getBoundingClientRect().top < innerHeight * 0.4).at(-1) ?? dock[0]
  dock.forEach((a) => a.toggleAttribute('aria-current', a === current))
}
addEventListener('scroll', spy, { passive: true })
spy()
