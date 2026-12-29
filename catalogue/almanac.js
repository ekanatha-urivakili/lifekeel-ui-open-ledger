import './almanac.css'
import { $, $$, assistant, calm, filter } from './dir.js'

const at = (r, deg) => [r * Math.sin((deg * Math.PI) / 180), -r * Math.cos((deg * Math.PI) / 180)].map((n) => n.toFixed(1)).join(' ')
const wedge = (from, to, inner, outer) => `M${at(outer, from)} A${outer} ${outer} 0 0 1 ${at(outer, to)} L${at(inner, to)} A${inner} ${inner} 0 0 0 ${at(inner, from)}Z`

const YEAR = [['Jan', 'Oats & pulses', 'porridge weather'], ['Feb', 'Citrus', 'by the crate'], ['Mar', 'Soap & cleaning', 'spring stock-up'], ['Apr', 'Flour', 'baking month'], ['May', 'Rice', 'sacks of 10 kg'], ['Jun', 'Tinned tomatoes', 'before summer'], ['Jul', 'Sun cream', 'and squash'], ['Aug', 'School basics', 'before term'], ['Sep', 'Apples', 'from two orchards'], ['Oct', 'Olive oil', 'new pressing'], ['Nov', 'Nappies & wipes', 'winter case'], ['Dec', 'Coffee & cocoa', 'for long evenings']]
const dial = $('.dial')
dial.innerHTML = `<g>${YEAR.map(([m], i) => `<g class="month"><path d="${wedge(i * 30 - 14.4, i * 30 + 14.4, 160, 240)}"/><g transform="translate(${at(198, i * 30)})"><text>${m}</text></g></g>`).join('')}</g>`
let month = 0
let turns = 0
const show = () => {
  dial.firstChild.style.rotate = `${-turns * 30}deg`
  $$('.month', dial).forEach((g, i) => g.classList.toggle('now', i === month))
  // Month names stay upright while the ring turns.
  $$('text', dial).forEach((t) => { t.style.rotate = `${turns * 30}deg` })
  const [m, goods, note] = YEAR[month]
  const hub = $('.site .hub')
  $('small', hub).textContent = `In ${m}`
  $('b', hub).textContent = goods
  $('span', hub).textContent = note
}
show()
$('.turn').addEventListener('click', () => { turns += 1; month = turns % 12; show() })

const WEEKS = { 0: ['This week', 'Olive oil, 5 L', 'Collect Sat 2 Jan'], 1: ['Next week', 'Oat milk, 12', 'Collect Sat 9 Jan'], 3: ['In 4 weeks', 'Basmati rice', 'If the order fills'], 6: ['In 7 weeks', 'Washing powder', 'If the order fills'] }
const weeks = $('.weeks')
weeks.innerHTML = Array.from({ length: 8 }, (_, i) => `<g${WEEKS[i] ? ` tabindex="0" role="button" aria-label="${WEEKS[i].join(', ')}" data-w="${i}"` : ' aria-hidden="true"'} class="${WEEKS[i] ? (i < 2 ? 'sure' : 'maybe') : ''}" style="--i:${i}"><path d="${wedge(i * 45 + 1.5, i * 45 + 43.5, 118, 190)}"/><text transform="translate(${at(154, i * 45 + 22.5)})">${i + 1}</text></g>`).join('')
const pick = (i) => {
  const hub = $('.dash .hub')
  ;['small', 'b', 'span'].forEach((tag, n) => { $(tag, hub).textContent = WEEKS[i][n] })
  $$('g', weeks).forEach((g) => g.classList.toggle('now', g.dataset.w === String(i)))
}
pick(0)
for (const event of ['click', 'focusin', 'pointerover']) weeks.addEventListener(event, (e) => { const g = e.target.closest('[data-w]'); if (g) pick(Number(g.dataset.w)) })

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
const PANTRY = [8, 11, 9, 14, 18, 16, 21, 15, 19, 26, 22, 29]
const HOME = [4, 6, 9, 5, 8, 12, 7, 13, 9, 10, 16, 14]
const river = (n) => {
  const a = PANTRY.slice(-n), b = HOME.slice(-n)
  const x = (i) => 20 + (i * 760) / (n - 1)
  const curve = (ys) => ys.map((y, i) => (i ? `C${(x(i - 1) + x(i)) / 2} ${ys[i - 1]} ${(x(i - 1) + x(i)) / 2} ${y} ${x(i)} ${y}` : `${x(0)} ${y}`)).join(' ')
  const band = (up, down) => `M${curve(up)} L${x(n - 1)} ${down.at(-1)} ` + down.map((y, i) => [y, i]).reverse().slice(1).map(([y, i]) => `C${(x(i) + x(i + 1)) / 2} ${down[i + 1]} ${(x(i) + x(i + 1)) / 2} ${y} ${x(i)} ${y}`).join(' ') + 'Z'
  const mid = a.map(() => 88)
  $('.river').innerHTML = `<path class="p" d="${band(a.map((v, i) => mid[i] - v * 2.6), mid)}"/><path class="h" d="${band(mid, b.map((v, i) => mid[i] + v * 2.6))}"/>`
    + MONTHS.slice(-n).map((m, i) => `<text x="${x(i)}" y="195">${m}<title>${m}: £${a[i]} pantry, £${b[i]} household</title></text>`).join('')
  const total = [...a, ...b].reduce((s, v) => s + v, 0)
  $('.total b').textContent = `£${total}`
  $('.total span').textContent = `kept in your pocket over ${n} months`
}
river(6)
filter($('.savings .filters'), (v) => river(Number(v)))

// A slow entrance for the dial; nothing keeps spinning.
if (!calm.matches) dial.animate([{ rotate: '-40deg', opacity: 0 }, { rotate: '0deg', opacity: 1 }], { duration: 1600, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' })

assistant($('.margin'), [
  [/collect/i, 'Olive oil: Saturday 2 January, 10:00 to 13:00, Elm Road Hall. Bring a bag that can hold a 5 litre tin.'],
  [/save/i, '£201 over the last six months, mostly on pantry goods.'],
  [/rice|confirm/i, 'Not yet. 34 of 50 bags are pledged and it closes Friday. You are not charged unless it fills.'],
])
