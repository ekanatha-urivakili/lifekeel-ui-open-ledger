import { $, $$, calm, countUp, logo, money, reveal, segmented, tube } from './liquid.js'
import './liquid-site.css'

const auth = (s) => `./liquid-auth.html?screen=liquid-${s}`
const ORDERS = [
  ['pantry', 'Basmati rice, 10 kg', 'Elm Road Hall', 34, 50, 14.2, 19.8, 'sky', 'Fri'],
  ['pantry', 'Olive oil, 5 L', 'Station Library', 40, 40, 28, 37, 'aqua', 'Mon'],
  ['home', 'Washing powder, 6 kg', 'Park Centre', 25, 30, 11.5, 15.6, 'lilac', 'Thu'],
  ['baby', 'Nappies, size 4', 'Mill Lane School', 18, 40, 17.9, 24.5, 'coral', 'Wed'],
  ['home', 'Toilet rolls, 48', 'Elm Road Hall', 52, 60, 13.6, 18, 'aqua', 'Sat'],
  ['pantry', 'Oats, 5 kg', 'Station Library', 12, 24, 7.8, 11.2, 'lilac', 'Tue'],
]
const card = ([cat, name, hall, have, of, price, shop, hue, day], i) => `
  <li class="glass order" data-cat="${cat}" data-i="${i}">
    <div class="row"><span class="tag ${have >= of ? 'good' : of - have <= 8 ? 'warn' : ''}">${have >= of ? 'Full' : `${of - have} to go`}</span><small>Closes ${day}</small></div>
    <h3>${name}</h3><small>${hall}</small>
    <p class="price"><b>£${price.toFixed(2)}</b> <s>£${shop.toFixed(2)}</s></p>
    ${tube(have, of, hue)}
    <div class="row"><small><b>${have}</b> of ${of}</small><button type="button" class="btn small ${have >= of ? 'soft' : ''}" data-join ${have >= of ? 'disabled' : ''}>${have >= of ? 'Closed' : 'Join'}</button></div>
  </li>`

$('#root').innerHTML = `
<a class="sr" href="#main">Skip to content</a>
<header class="nav glass">${logo}
  <nav class="seg" aria-label="Sections"><a href="#how">How it works</a><a href="#orders">Live orders</a><a href="#savings">Savings</a><a href="#halls">Halls</a><a href="#questions">Questions</a></nav>
  <span class="row"><a class="signin" href="${auth('signin')}">Sign in</a><a class="btn small" href="${auth('signup')}">Join free</a></span>
</header>
<main id="main">
  <section class="hero">
    <svg class="strokes" viewBox="0 0 1440 700" preserveAspectRatio="none" aria-hidden="true">
      ${[['#0a6cff', 'M-40 520C240 420 380 180 700 220S1180 520 1500 180'], ['#8b6cf6', 'M-40 220C200 80 520 420 820 380S1220 80 1500 300'], ['#00b3c4', 'M-40 620C320 660 460 360 760 470S1240 640 1500 420'], ['#f4617f', 'M-40 90C300 240 540 40 900 130S1300 360 1500 60'], ['#d98a00', 'M-40 400C260 260 620 620 960 540S1300 260 1500 520']].map(([c, d], i) => `<path d="${d}" stroke="${c}" pathLength="1" style="--i:${i}"/>`).join('')}
    </svg>
    <p class="tag good">Four orders filling near you</p>
    <h1>Buy in bulk,<br /><span>together.</span></h1>
    <p class="lede">Neighbours pledge what they need. When the minimum fills, one delivery arrives at your hall at the wholesale price.</p>
    <p class="actions"><a class="btn" href="${auth('signup')}">Start with your street</a><a class="btn soft" href="#orders">See live orders</a></p>
    <article class="glass float" aria-label="A live order">
      <div class="row"><span><h2>Basmati rice, 10 kg</h2><small>Elm Road Hall · closes Friday</small></span><p class="price"><b>£14.20</b> <s>£19.80</s></p></div>
      ${tube(34, 50)}
      <div class="row"><span class="faces" aria-hidden="true"><i>PS</i><i>SE</i><i>TR</i><i>AC</i><i>+30</i></span><p><b class="have">34</b> of 50 pledged</p><button type="button" class="btn small hero-join">Count me in</button></div>
    </article>
  </section>

  <div class="marquee" aria-hidden="true"><p>${['Olive oil · full', 'Oat milk · 2 over', 'Nappies · 22 to go', 'Washing powder · 5 to go', 'Toilet rolls · 8 to go', 'Oats · 12 to go'].map((t) => `<span class="glass">${t}</span>`).join('')}</p></div>

  <section id="how" class="block">
    <header data-reveal><h2>Three steps, no stockroom</h2><p>You only pay when the order is certain to happen.</p></header>
    <ol class="steps">
      ${[['Pledge', 'Pick what your household needs. Nothing is charged yet.', 'sky', 12], ['Fill', 'Neighbours join. Everyone watches the same count rise.', 'lilac', 34], ['Collect', 'One delivery, one hall, a two hour window to pick it up.', 'aqua', 50]].map(([t, d, hue, n], i) => `<li class="glass" data-reveal><b>${i + 1}</b><h3>${t}</h3><p>${d}</p>${tube(n, 50, hue)}</li>`).join('')}
    </ol>
  </section>

  <section id="orders" class="block">
    <header data-reveal><h2>Live orders</h2><p>Join one that is nearly there, or start your own.</p>
      <div class="seg cats" role="group" aria-label="Category">${[['all', 'Everything'], ['pantry', 'Pantry'], ['home', 'Household'], ['baby', 'Baby']].map(([v, l], i) => `<button type="button" value="${v}" aria-pressed="${!i}">${l}</button>`).join('')}</div>
    </header>
    <ul class="orders" data-reveal>${ORDERS.map(card).join('')}</ul>
    <p class="sr" role="status" id="said"></p>
  </section>

  <section id="savings" class="block savings glass" data-reveal>
    <div><h2>What would your home keep?</h2><p>Move the slider to your monthly spend on staples.</p>
      <label class="slider"><span class="sr">Monthly spend on staples</span><output></output><input type="range" min="40" max="600" step="10" value="220" /></label>
      <small>Estimate at 27% under shop prices, the average across these sample orders.</small></div>
    <dl><div><dt>Kept each month</dt><dd class="month"></dd></div><div><dt>Kept each year</dt><dd class="year"></dd></div></dl>
  </section>

  <section id="halls" class="block">
    <header data-reveal><h2>Collect close to home</h2><p>Open a folder to see what a hall is collecting this month.</p></header>
    <ul class="halls">
      ${[['Elm Road Hall', 'Saturday 10:00 to 13:00', ['Basmati rice', 'Toilet rolls', 'Oat milk'], 'sky'], ['Station Library', 'Monday 17:00 to 19:00', ['Olive oil', 'Oats'], 'lilac'], ['Park Centre', 'Thursday 18:00 to 20:00', ['Washing powder', 'Cat food'], 'coral']].map(([n, t, items, hue]) => `<li data-reveal><button type="button" class="folder ${hue}" aria-expanded="false"><span class="sheets" aria-hidden="true">${items.map((x) => `<i>${x}</i>`).join('')}</span><span class="front glass"><strong>${n}</strong><small>${t}</small><em>${items.length} orders</em></span></button></li>`).join('')}
    </ul>
  </section>

  <section class="block figures">
    ${[[1840, 'households pledging', ''], [62, 'halls collecting', ''], [214000, 'kept by members this year', '£'], [96, 'of orders reach their minimum', '%']].map(([n, l, u]) => `<p class="glass" data-reveal><b data-to="${n}" data-unit="${u}">0</b>${l}</p>`).join('')}
  </section>

  <section class="block split">
    <div data-reveal><h2>Run it for your community</h2><p>Coordinators see who has pledged, who has paid and what arrives when. Operators watch every hall at once, with an assistant beside the numbers.</p>
      <p class="actions"><a class="btn" href="./liquid-app.html?screen=liquid-community">Community workspace</a><a class="btn soft" href="./liquid-app.html?screen=liquid-ops">Operations</a></p></div>
    <figure class="glass peek" data-reveal><figcaption>Units pledged, last 8 weeks</figcaption><ol>${[38, 52, 47, 61, 71, 88, 96, 82].map((v, i) => `<li style="--v:${v};--i:${i}"><span class="sr">Week ${i + 1}: ${v}</span></li>`).join('')}</ol></figure>
  </section>

  <section id="questions" class="block faq">
    <header data-reveal><h2>Fair questions</h2></header>
    ${[['When do I pay?', 'Only after the minimum is reached and the supplier confirms. If the order does not fill, nothing is charged.'], ['What if the supplier runs short?', 'The latest pledges are offered a refund or a place in the next order. You are told which before anything changes.'], ['Can I start an order?', 'Yes. Choose a product and a hall, and share the link. The order opens once a coordinator checks the terms.'], ['Is this data real?', 'No. This is a design mockup and every name and figure is made up.']].map(([q, a]) => `<details class="glass" data-reveal><summary>${q}</summary><p>${a}</p></details>`).join('')}
  </section>

  <section class="block cta glass" data-reveal><h2>Your street already buys rice.<br />Buy it once.</h2><p class="actions"><a class="btn" href="${auth('signup')}">Create a free account</a></p></section>
</main>
<footer>${logo}<p>Sample content for a design mockup.</p><p><a href="#how">How it works</a> · <a href="#questions">Questions</a> · <a href="${auth('signin')}">Sign in</a></p></footer>`

segmented($('.nav nav'))
segmented($('.cats'), (cat) => {
  for (const li of $$('.order')) li.hidden = cat !== 'all' && li.dataset.cat !== cat
})

// Highlight the section being read in the glass navigation.
const links = $$('.nav nav a')
const mark = () => {
  const current = links.filter((a) => $(a.hash).getBoundingClientRect().top < innerHeight * 0.45).at(-1)
  if (current?.hasAttribute('aria-current')) return
  for (const a of links) a.toggleAttribute('aria-current', a === current)
  const pill = $('.nav nav .pill')
  pill.style.opacity = current ? 1 : 0
  if (current) Object.assign(pill.style, { width: `${current.offsetWidth}px`, height: `${current.offsetHeight}px`, transform: `translate(${current.offsetLeft}px, ${current.offsetTop}px)` })
}
addEventListener('scroll', mark, { passive: true })
mark()

$('.hero-join').addEventListener('click', (event) => {
  event.target.disabled = true
  event.target.textContent = "You're in"
  $('.float .have').textContent = 35
  $('.float .tube i').style.setProperty('--f', 0.7)
})

$('.orders').addEventListener('click', (event) => {
  const button = event.target.closest('[data-join]')
  if (!button) return
  const li = button.closest('.order')
  const order = ORDERS[li.dataset.i]
  order[3] += 1
  li.querySelector('.tube i').style.setProperty('--f', Math.min(1, order[3] / order[4]))
  li.querySelector('.row:last-child small b').textContent = order[3]
  const tag = li.querySelector('.tag')
  tag.textContent = order[3] >= order[4] ? 'Full' : `${order[4] - order[3]} to go`
  button.textContent = 'Joined'
  button.disabled = true
  $('#said').textContent = `You joined ${order[1]}. ${order[3]} of ${order[4]} pledged.`
})

const range = $('.slider input')
const estimate = () => {
  const spend = Number(range.value)
  range.style.setProperty('--p', (spend - 40) / 560)
  const out = $('.slider output')
  out.textContent = money(spend)
  out.style.setProperty('--p', (spend - 40) / 560)
  countUp($('.month'), spend * 0.27, money)
  countUp($('.year'), spend * 0.27 * 12, money)
}
range.addEventListener('input', estimate)
estimate()

for (const folder of $$('.folder')) folder.addEventListener('click', () => folder.setAttribute('aria-expanded', String(folder.getAttribute('aria-expanded') !== 'true')))

const counted = new IntersectionObserver((entries) => {
  for (const { isIntersecting, target } of entries) {
    if (!isIntersecting) continue
    const unit = target.dataset.unit
    countUp(target, Number(target.dataset.to), (n) => `${unit === '£' ? '£' : ''}${Math.round(n).toLocaleString('en-GB')}${unit === '%' ? '%' : ''}`)
    counted.unobserve(target)
  }
})
for (const el of $$('[data-to]')) counted.observe(el)

const track = $('.marquee p')
if (!calm.matches) track.append(...$$('span', track).map((s) => s.cloneNode(true)))
reveal()
