import './press.css'
import { $, $$, assistant, calm, filter } from './dir.js'

// Tally marks in fives, one stroke per unit; faint strokes are still needed.
const tally = (el) => {
  const { count, of } = el.dataset
  el.innerHTML = Array.from({ length: Math.ceil(of / 5) }, (_, g) =>
    `<span>${Array.from({ length: Math.min(5, of - g * 5) }, (_, i) => `<i${g * 5 + i < count ? '' : ' class="no"'} style="--i:${g * 5 + i}"></i>`).join('')}</span>`).join('')
}
$$('.tally').forEach(tally)

const button = $('.stampbtn')
button.addEventListener('click', () => {
  const bar = $('.slip .tally')
  bar.dataset.count = 35
  tally(bar)
  bar.classList.add('settled')
  $('[data-have]').textContent = 35
  $('[data-need]').textContent = 15
  button.disabled = true
  $('.stamp').hidden = false
})

filter($('.ledger .filters'), (value) => {
  for (const row of $$('.orders li')) row.hidden = value !== 'all' && row.dataset.s !== value
})

// The ticker repeats once so the loop has no gap.
const ticker = $('.ticker p')
if (!calm.matches) ticker.append(...$$('span', ticker).map((s) => Object.assign(s.cloneNode(true), { ariaHidden: 'true' })))

assistant($('.wire'), [
  [/need|today/i, 'One thing: the oat milk supplier is 4 cases short. Offer the 4 latest pledges a refund or move them to next week.'],
  [/first|close/i, 'Washing powder at Park Centre closes Thursday and needs 5 more.'],
  [/unpaid|pending/i, '£927.96 is pending, 22% of the £4,218 pledged this week.'],
])
