// Second public site concept, "Bloom". Orders, prices and dates are made up.
import '@fontsource-variable/hanken-grotesk'
import '../src/styles/index.css'
import './v2-site.css'
import { place, reveal } from './motion.js'

document.documentElement.dataset.theme = 'light'
const auth = (screen) => `./auth.html?screen=${screen}&look=bloom`
const button = (text, href, look = 'main') => `<a class="b-btn ${look}" href="${href}">${text}</a>`

const ITEMS = ['Basmati rice', 'Olive oil', 'Washing powder', 'Nappies', 'Cat food', 'Toilet rolls', 'Porridge oats', 'Oat milk']
const ORDERS = [['Basmati rice, 10 kg', 'Elm Road Hall', '£14.20', '£4.80', 34, 50], ['Olive oil, 5 L', 'Station Library', '£28.00', '£8.50', 40, 40], ['Washing powder, 6 kg', 'Park Centre', '£11.50', '£3.50', 25, 30], ['Nappies, size 4', 'Mill Lane School', '£17.90', '£5.10', 18, 40], ['Dry cat food, 8 kg', 'Park Centre', '£19.40', '£6.20', 9, 24]]
const AUDIENCES = {
  Households: ['Pay less for the things you buy anyway.', ['See the price before you agree', 'Collect close to home', 'Stop before you pay']],
  Communities: ['Run a shared order without spreadsheets.', ['Gather demand in one place', 'Households counted, never named', 'Clear steps for volunteers']],
  Suppliers: ['Plan against confirmed numbers.', ['Set your own limits', 'Send terms once', 'Deliver to one place']],
  Businesses: ['Combine purchasing with your neighbours.', ['Share a minimum order', 'One price for everyone', 'Simple records']],
}
const audience = (name) => `<h3>${AUDIENCES[name][0]}</h3><ul>${AUDIENCES[name][1].map((t, i) => `<li style="--d:${i * 90}ms">${t}</li>`).join('')}</ul>${button('Create a free account', auth('signup'))}`

document.getElementById('root').innerHTML = `
<div class="lk-page b-site">
  <a class="lk-skip" href="#main">Skip to main content</a>
  <header class="b-bar">
    <a class="b-mark" href="#main"><i aria-hidden="true"></i>LifeKeel</a>
    <nav aria-label="Main"><a href="#how">How it works</a><a href="#orders">Orders</a><a href="#who">Who it is for</a><a href="#questions">Questions</a></nav>
    ${button('Sign in', auth('signin'), 'ghost')}
  </header>
  <main id="main">
    <section class="b-hero">
      <p class="b-chip">Pre-launch preview</p>
      <h1>Buy together.<br /><span>Pay less.</span></h1>
      <p class="b-lead">Join neighbours, share one bulk order, and see the price before you agree.</p>
      <p class="b-actions">${button('Create a free account', auth('signup'))}${button('See how it works', '#how', 'ghost')}</p>
      <div class="b-trio">
        <article class="b-card"><p>Basmati rice, 10 kg</p>
          <svg viewBox="0 0 120 120" role="img" aria-label="34 of 50 joined"><circle cx="60" cy="60" r="48" pathLength="100"/><circle class="fill" cx="60" cy="60" r="48" pathLength="100" stroke-dasharray="68 100"/></svg>
          <strong>34 of 50</strong><small>16 more needed</small></article>
        <article class="b-card lift"><p>Your example saving</p><strong class="b-big">£4.80</strong><small>on one bag of rice</small>
          <div class="b-mini" aria-hidden="true">${[30, 44, 38, 60, 52, 76, 92].map((h, i) => `<i style="--h:${h}%;--d:${i * 70}ms"></i>`).join('')}</div></article>
        <article class="b-card"><p>Collection week</p>
          <ul class="b-week">${[['Mon', 'Order opens'], ['Wed', 'Halfway'], ['Fri', 'Price sent'], ['Sat', 'You agree'], ['Next', 'Collect']].map(([d, t], i) => `<li style="--d:${i * 110}ms"><b>${d}</b>${t}</li>`).join('')}</ul></article>
      </div>
    </section>
    <div class="b-marquee" aria-hidden="true"><div>${[...ITEMS, ...ITEMS].map((t) => `<span>${t}</span>`).join('')}</div></div>
    <section class="b-section" id="how"><h2>Four steps, one order</h2>
      <ol class="b-stack">${[['Say what you buy', 'Tell us one thing your home uses often.'], ['Neighbours join', 'The order fills towards its minimum.'], ['Agree the price', 'You see the final price and decide. No minimum, no charge.'], ['Collect', 'Pick it up nearby with your collection code.']].map(([t, d], i) => `<li style="--i:${i}"><span>${i + 1}</span><h3>${t}</h3><p>${d}</p></li>`).join('')}</ol></section>
    <section class="b-section" id="orders">
      <div class="b-head"><h2>Orders forming nearby</h2><p><button type="button" class="b-arrow" data-scroll="-1" aria-label="Previous orders">←</button><button type="button" class="b-arrow" data-scroll="1" aria-label="More orders">→</button></p></div>
      <div class="b-rail" tabindex="0" role="region" aria-label="Example orders">${ORDERS.map(([title, place, price, saving, joined, needed]) => `
        <article class="b-card"><small>${place}</small><h3>${title}</h3><p class="b-price">${price} <em>save ${saving}</em></p>
          <span class="b-meter"><i style="width:${(joined / needed) * 100}%"></i></span><small>${joined} of ${needed} joined. ${joined >= needed ? 'Minimum met.' : `${needed - joined} more needed.`}</small>
          ${button(joined >= needed ? 'See the order' : 'Join this order', auth('signup'), 'ghost')}</article>`).join('')}</div></section>
    <section class="b-section"><div class="b-calc">
      <div><h2>What could your basket save?</h2><p class="b-lead">An illustration only, based on one example saving of £4.80 per bag of rice.</p>
        <label for="bags">Bags of rice a year: <output id="bags-out">6</output></label><input id="bags" type="range" min="1" max="24" value="6" /></div>
      <p class="b-result" role="status"><small>Example yearly saving</small><strong id="saved">£28.80</strong></p></div></section>
    <section class="b-section" id="who"><h2>Who it is for</h2>
      <div class="b-seg" role="group" aria-label="Audience">${Object.keys(AUDIENCES).map((n, i) => `<button type="button" aria-pressed="${!i}">${n}</button>`).join('')}<i aria-hidden="true"></i></div>
      <div class="b-panel" aria-live="polite">${audience('Households')}</div></section>
    <section class="b-section" id="questions"><h2>Common questions</h2>
      <div class="b-faq">${[['What if not enough people join?', 'Nothing is bought and nobody pays.'], ['When am I charged?', 'Only after you have seen and agreed the final price.'], ['Is LifeKeel live?', 'Not yet. This is a preview with example orders.'], ['Do I need to organise anything?', 'No. Join an order, or start one if you want to.']].map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join('')}</div></section>
    <section class="b-section"><div class="b-cta"><h2>Start with one thing you buy</h2><p>Joining is free.</p>${button('Create a free account', auth('signup'), 'white')}</div></section>
  </main>
  <footer class="b-footer"><strong>LifeKeel</strong><span>Everyday needs, bought together.</span><span>Pre-launch. No live orders yet.</span></footer>
</div>`

const seg = document.querySelector('.b-seg')
const settle = () => place(seg)
settle()
addEventListener('resize', settle)
document.fonts.ready.then(settle)
seg.addEventListener('click', (event) => {
  const chosen = event.target.closest('button')
  if (!chosen) return
  for (const b of seg.querySelectorAll('button')) b.setAttribute('aria-pressed', String(b === chosen))
  settle()
  const panel = document.querySelector('.b-panel')
  const next = panel.cloneNode(false)
  next.innerHTML = audience(chosen.textContent)
  panel.replaceWith(next)
})
document.querySelector('.b-site').addEventListener('click', (event) => {
  const arrow = event.target.closest('[data-scroll]')
  if (arrow) document.querySelector('.b-rail').scrollBy({ left: Number(arrow.dataset.scroll) * 320, behavior: 'smooth' })
})
document.getElementById('bags').addEventListener('input', (event) => {
  document.getElementById('bags-out').textContent = event.target.value
  document.getElementById('saved').textContent = `£${(event.target.value * 4.8).toFixed(2)}`
})
reveal(document.querySelectorAll('.b-section h2, .b-rail > article, .b-calc, .b-faq details, .b-cta'))
