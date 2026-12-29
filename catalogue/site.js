// Public site mockup. Orders, prices and places are made up.
import '@fontsource-variable/hanken-grotesk'
import '../src/styles/index.css'
import './site.css'
import { countUp, place, reveal } from './motion.js'

// Light only: the site has no dark colours.
const theme = 'light'
document.documentElement.dataset.theme = theme
const auth = (screen) => `./auth.html?screen=${screen}&theme=${theme}`
const button = (text, href, look = 'primary') => `<a class="lk-btn lk-btn-${look}" href="${href}">${text}</a>`

const ORDERS = [
  ['Food', 'Basmati rice, 10 kg', 'Elm Road Hall', '£14.20', '£4.80', 34, 50],
  ['Food', 'Olive oil, 5 L', 'Station Library', '£28.00', '£8.50', 40, 40],
  ['Household', 'Washing powder, 6 kg', 'Park Centre', '£11.50', '£3.50', 25, 30],
  ['Baby', 'Nappies, size 4, 120', 'Mill Lane School', '£17.90', '£5.10', 18, 40],
  ['Pets', 'Dry cat food, 8 kg', 'Park Centre', '£19.40', '£6.20', 9, 24],
  ['Household', 'Toilet rolls, 48', 'Elm Road Hall', '£13.60', '£4.40', 52, 60],
]

const order = ([category, title, place, price, saving, joined, needed]) => `
  <article class="lk-card lk-order" data-category="${category}">
    <div class="lk-order-head"><div><h3>${title}</h3><p class="lk-muted">${place}</p></div><span class="lk-badge lk-tone-${joined >= needed ? 'success' : 'neutral'}">${joined >= needed ? 'Confirmed' : category}</span></div>
    <div class="lk-price"><p class="lk-price-amount">${price}</p><p class="lk-muted"><strong class="lk-saving">You save ${saving}.</strong></p></div>
    <div class="lk-progress${joined >= needed ? ' lk-progress-met' : ''}">
      <div class="lk-progress-track" role="progressbar" aria-label="Progress to the minimum" aria-valuemin="0" aria-valuemax="${needed}" aria-valuenow="${joined}"><span style="width:${(joined / needed) * 100}%"></span></div>
      <div class="lk-progress-text"><strong>${joined} of ${needed} joined</strong><span>${joined >= needed ? 'Minimum met' : `${needed - joined} more needed`}</span></div>
    </div>
    <a class="lk-btn lk-btn-secondary lk-btn-block" href="${auth('signup')}">${joined >= needed ? 'See the order' : 'Join this order'}</a>
  </article>`

const band = (id, title, intro, body) => `
  <section class="site-band" id="${id}"><div class="site-inner">
    <h2>${title}</h2>${intro ? `<p class="site-intro">${intro}</p>` : ''}${body}
  </div></section>`
const cards = (className, items) => `<ul class="${className}">${items.map(([title, text]) => `<li><h3>${title}</h3><p>${text}</p></li>`).join('')}</ul>`

const NAV = [['How it works', 'how'], ['Orders', 'orders'], ['Who it is for', 'who'], ['Trust', 'trust'], ['Questions', 'questions']]
const links = NAV.map(([label, id]) => `<a href="#${id}">${label}</a>`).join('')

document.getElementById('root').innerHTML = `
<div class="lk-page site">
  <a class="lk-skip" href="#main">Skip to main content</a>
  <header class="site-header"><div class="site-inner">
    <a class="lk-brand" href="#main">LifeKeel</a>
    <nav aria-label="Main">${links}</nav>
    ${button('Sign in', auth('signin'), 'secondary')}
    <details><summary>Menu</summary><nav aria-label="Main menu">${links}</nav></details>
  </div></header>
  <main id="main">
    <section class="site-band site-hero"><div class="site-inner">
      <div>
        <p class="site-kicker">Pre-launch preview</p>
        <h1>What could you buy together?</h1>
        <p class="site-intro">Join neighbours, share one bulk order, and see the price before you agree.</p>
        <div class="lk-row lk-gap-small">${button('Create a free account', auth('signup'))}${button('How it works', '#how', 'secondary')}</div>
      </div>
      <div class="stage">
        <div class="feature">
          <p class="kicker">Forming near you</p>
          <p class="huge"><span data-count="34">34</span><em> of 50 joined</em></p>
          <div class="ticks" aria-hidden="true">${Array.from({ length: 40 }, (_, i) => `<i class="${i < 27 ? 'on' : ''}" style="--d:${i * 18}ms"></i>`).join('')}</div>
          ${order(ORDERS[0])}
        </div>
        <p class="float one">You save <strong>£4.80</strong></p>
        <p class="float two"><strong>16</strong> more needed</p>
      </div>
    </div></section>
    <section class="site-strip" aria-label="Our promises"><div class="site-inner">
      ${cards('site-tiles site-grid', [['Free to join', 'No membership fee.'], ['Price first', 'You see it before you agree.'], ['No minimum, no charge', 'If too few join, nobody pays.'], ['Collect locally', 'From a place near you.']])}
    </div></section>
    ${band('how', 'How it works', 'Four steps, and you can stop before paying.', `<ol class="site-steps">${[['Say what you buy', 'Tell us one thing your home uses often.'], ['Neighbours join', 'An order fills towards its minimum.'], ['Agree the price', 'You see the final price and decide.'], ['Collect', 'Pick it up with your collection code.']].map(([t, d]) => `<li><h3>${t}</h3><p>${d}</p></li>`).join('')}</ol>`)}
    ${band('orders', 'Orders forming nearby', 'Example orders. Every card shows the price, the saving and how many more people are needed.', `
      <div class="site-chips" role="group" aria-label="Category">${['All', 'Food', 'Household', 'Baby', 'Pets'].map((c, i) => `<button type="button" aria-pressed="${!i}">${c}</button>`).join('')}<i aria-hidden="true"></i></div>
      <div class="site-grid site-orders">${ORDERS.map(order).join('')}</div>`)}
    ${band('savings', 'On your own, or together', 'An example basket, priced both ways.', `<div class="site-compare">${[['Basmati rice, 10 kg', 19, 14.2], ['Olive oil, 5 L', 36.5, 28], ['Washing powder, 6 kg', 15, 11.5]].map(([name, alone, together]) => `<div><h3>${name}</h3><p><span style="width:${(alone / 36.5) * 100}%" class="alone"></span>On your own £${alone.toFixed(2)}</p><p><span style="width:${(together / 36.5) * 100}%"></span>Together £${together.toFixed(2)}</p></div>`).join('')}</div>`)}
    ${band('who', 'Who it is for', '', cards('site-tiles site-grid site-who', [['Households', 'Pay less for the things you buy anyway.'], ['Communities', 'Gather demand and run a shared order without spreadsheets.'], ['Suppliers', 'Plan against confirmed numbers, not guesses.'], ['Businesses', 'Combine purchasing with others on your street.']]))}
    ${band('trust', 'Trust and safeguards', 'What we promise before any money moves.', cards('site-tiles site-grid', [['You agree first', 'Nothing is charged without your yes to a final price.'], ['Counted, never named', 'Organisers see numbers of households, not who they are.'], ['Clear conditions', 'Each order says what happens if it falls short.']]))}
    ${band('week', 'A week in a shared order', 'An example timeline.', `<ol class="site-timeline">${[['Monday', 'Order opens at Elm Road Hall.'], ['Wednesday', 'Halfway to the minimum.'], ['Friday', 'Minimum met. Final price sent.'], ['Saturday', 'You agree, and the supplier prepares it.'], ['Next week', 'Collect with your code.']].map(([d, t]) => `<li><strong>${d}</strong><span>${t}</span></li>`).join('')}</ol>`)}
    ${band('questions', 'Common questions', '', `<div class="lk-accordion">${[['What if not enough people join?', 'Nothing is bought and nobody pays.'], ['When am I charged?', 'Only after you have seen and agreed the final price.'], ['Do I need to organise anything?', 'No. Join an order, or start one if you want to.'], ['Is LifeKeel live?', 'Not yet. This is a preview with example orders.']].map(([q, a]) => `<details><summary>${q}</summary><div>${a}</div></details>`).join('')}</div>`)}
    ${band('start', 'Start with one thing you buy', 'It takes a minute, and joining is free.', button('Create a free account', auth('signup')))}
  </main>
  <footer class="site-footer"><div class="site-inner">
    <div><strong class="lk-brand">LifeKeel</strong><p>Everyday needs, bought together.</p></div>
    <nav aria-label="Footer">${links}</nav>
    <p>Pre-launch. No live orders yet.</p>
  </div></footer>
</div>`

document.querySelector('.site-chips').addEventListener('click', (event) => {
  const chip = event.target.closest('button')
  if (!chip) return
  const group = event.currentTarget
  for (const other of group.querySelectorAll('button')) other.setAttribute('aria-pressed', String(other === chip))
  place(group)
  for (const card of document.querySelectorAll('.site-orders > article')) card.hidden = chip.textContent !== 'All' && card.dataset.category !== chip.textContent
})
document.querySelector('.site-header details').addEventListener('click', (event) => {
  if (event.target.closest('a')) event.currentTarget.open = false
})

document.querySelector('.stage [data-count]') && countUp(document.querySelector('.stage [data-count]'))
place(document.querySelector('.site-chips'))
addEventListener('resize', () => place(document.querySelector('.site-chips')))
document.fonts.ready.then(() => place(document.querySelector('.site-chips')))
reveal(document.querySelectorAll('.site-band:not(.site-hero) h2, .site-band:not(.site-hero) .site-intro + *, .site-tiles li, .site-steps li, .site-orders > article, .site-compare > div, .site-timeline li, .lk-accordion details, #start .lk-btn'))
