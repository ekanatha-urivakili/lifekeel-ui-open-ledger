import './line.css'
import { $, $$, assistant, filter } from './dir.js'

const ORDERS = [
  { code: 'R1', colour: '#0b62e0', name: 'Basmati rice, 10 kg', hall: 'Elm Road Hall', have: 34, of: 50, closes: 'Fri 18:00', status: 'Boarding' },
  { code: 'O2', colour: '#d92d3a', name: 'Olive oil, 5 L', hall: 'Station Library', have: 40, of: 40, closes: 'Mon 12:00', status: 'Departed' },
  { code: 'W3', colour: '#00806f', name: 'Washing powder, 6 kg', hall: 'Park Centre', have: 25, of: 30, closes: 'Thu 20:00', status: 'Last call' },
  { code: 'M4', colour: '#a2387f', name: 'Oat milk, 12', hall: 'Elm Road Hall', have: 22, of: 20, closes: 'Sat 10:00', status: 'Ready' },
]

// A line with ten stops; each stop is a tenth of the minimum.
const track = (o) => {
  const filled = Math.min(10, Math.floor((o.have / o.of) * 10))
  return `<span class="track" style="--c:${o.colour};--p:${filled > 1 ? (filled - 1) / 9 : 0}" role="img" aria-label="${o.have} of ${o.of}">${Array.from({ length: 10 }, (_, i) => `<i class="${i < filled ? 'on' : ''}" style="--i:${i}"></i>`).join('')}</span>`
}
const badge = (o) => `<b class="badge" style="background:${o.colour}">${o.code}</b>`

const lines = $('.lines')
const drawMap = () => {
  lines.innerHTML = ORDERS.slice(0, 3).map((o) => `<div class="route">${badge(o)}<div><p><strong>${o.name}</strong> to ${o.hall}</p>${track(o)}</div><p class="count"><strong>${o.have}/${o.of}</strong>${o.have >= o.of ? 'full' : `${o.of - o.have} to go`}</p></div>`).join('')
}
drawMap()

const board = $('.board')
board.addEventListener('click', () => {
  ORDERS[0].have += 1
  drawMap()
  board.disabled = true
  $('.said').textContent = `You're aboard: ${ORDERS[0].have} of ${ORDERS[0].of}. No payment until the line is full.`
})

const body = $('.deps tbody')
const depart = (hall) => {
  body.innerHTML = ORDERS.filter((o) => hall === 'all' || o.hall === hall).map((o, row) =>
    `<tr style="--row:${row}"><td>${badge(o)}</td><th scope="row">${o.name}<small>${o.hall}</small></th><td>${track(o)}<small>${o.have} of ${o.of}</small></td><td class="time">${o.closes}</td><td><em class="${o.status.replace(' ', '')}">${o.status}</em></td></tr>`).join('')
}
depart('all')
filter($('.concourse .filters'), depart)

const joined = [6, 9, 11, 16, 18, 22, 29, 31, 34, 40, 46, 49, 55, 58]
const x = (i) => 30 + i * 47
const y = (v) => 180 - v * 2.6
$('.step').innerHTML = [0, 20, 40, 60].map((v) => `<line x1="30" x2="690" y1="${y(v)}" y2="${y(v)}"/><text x="0" y="${y(v) + 4}">${v}</text>`).join('')
  + `<path d="M${joined.map((v, i) => `${i ? `H${x(i)} V` : `${x(0)} `}${y(v)}`).join(' ')} h40" pathLength="1"/>`
  + [0, 6, 13].map((i) => `<circle cx="${x(i)}" cy="${y(joined[i])}" r="6"><title>Day ${i + 1}: ${joined[i]} households</title></circle><text x="${x(i) - 4}" y="${y(joined[i]) - 12}">${joined[i]}</text>`).join('')

assistant($('.help'), [
  [/next|leaves/i, 'Washing powder (W3) closes Thursday 20:00 and needs 5 more households.'],
  [/nudge/i, '9 Park Centre members ordered powder last time and have not pledged yet. I can draft a note for you to check.'],
  [/saved|saving/i, 'This month Elm Road saved £612 against shop prices across 4 orders.'],
])
