import { $, $$, logo, screen, tube } from './liquid.js'
import './liquid-auth.css'

const kind = screen.replace('liquid-', '') || 'signin'
const to = (s) => `./liquid-auth.html?screen=liquid-${s}`
const field = (label, name, type, extra = '') => `<label class="field">${label}<input name="${name}" type="${type}" required ${extra} /></label>`
const password = (label, complete, extra = '') => `<label class="field">${label}<span class="pw"><input name="password" type="password" required autocomplete="${complete}" ${extra} /><button type="button" aria-pressed="false">Show</button></span></label>`

const PAGES = {
  signin: {
    title: 'Welcome back', text: 'Your orders and collection times are waiting.', action: 'Sign in',
    fields: field('Email', 'email', 'email', 'autocomplete="email" placeholder="you@example.com"') + password('Password', 'current-password') + `<p class="row"><label><input type="checkbox" checked /> Keep me signed in</label><a href="${to('forgot')}">Forgot password?</a></p>`,
    foot: `New here? <a href="${to('signup')}">Create an account</a>`,
    done: () => location.assign('./liquid-app.html?screen=liquid-customer'),
  },
  signup: {
    title: 'Join your street', text: 'Free for households. You pay only when an order fills.', action: 'Create account',
    fields: `<fieldset><legend>I am joining as</legend>${['A household', 'A coordinator', 'An operator'].map((r, i) => `<label class="role"><input type="radio" name="role" value="${i}" ${i ? '' : 'checked'} /><span>${r}</span></label>`).join('')}</fieldset>`
      + field('Name', 'name', 'text', 'autocomplete="name"') + field('Email', 'email', 'email', 'autocomplete="email" placeholder="you@example.com"') + password('Password', 'new-password', 'minlength="10"')
      + `<div class="strength">${tube(0, 4, 'coral')}<small role="status">Use 10 characters or more.</small></div>`,
    foot: `Have an account? <a href="${to('signin')}">Sign in</a>`,
    done: (form) => location.assign(`./liquid-app.html?screen=liquid-${['customer', 'community', 'ops'][form.role.value]}`),
  },
  forgot: {
    title: 'Reset your password', text: 'We will email a link that works for 30 minutes.', action: 'Send reset link',
    fields: field('Email', 'email', 'email', 'autocomplete="email" placeholder="you@example.com"'),
    foot: `Remembered it? <a href="${to('signin')}">Back to sign in</a>`,
    done: (form) => {
      const card = $('.card')
      card.innerHTML = `<i class="orb" aria-hidden="true"></i><h1>Check your inbox</h1><p role="status"></p><a class="btn" href="${to('signin')}">Back to sign in</a><small>Mockup only: no email is sent.</small>`
      $('p', card).textContent = `If an account exists for ${form.email.value}, a reset link is on its way.`
    },
  },
}
const page = PAGES[kind] ?? PAGES.signin

$('#root').innerHTML = `
<main class="split">
  <section class="story">
    ${logo}
    <div class="glass quote"><p>“We fill the rice order by Wednesday now. I stopped carrying sacks home on the bus.”</p><small>Priya, sample member at Elm Road Hall</small></div>
    <div class="glass live"><p><b>Basmati rice, 10 kg</b><small>34 of 50 pledged</small></p>${tube(34, 50)}</div>
  </section>
  <section class="side">
    <div class="glass card">
      <h1>${page.title}</h1><p>${page.text}</p>
      <form>${page.fields}<button class="btn">${page.action}</button></form>
      <p class="foot">${page.foot}</p>
      <small>Mockup only: nothing you type is stored or sent.</small>
    </div>
  </section>
</main>`

const form = $('form')
form.addEventListener('submit', (event) => {
  event.preventDefault()
  page.done(form)
})
const toggle = $('.pw button')
toggle?.addEventListener('click', () => {
  const show = toggle.getAttribute('aria-pressed') !== 'true'
  toggle.setAttribute('aria-pressed', String(show))
  toggle.textContent = show ? 'Hide' : 'Show'
  $('.pw input').type = show ? 'text' : 'password'
})
if (kind === 'signup') {
  $('.pw input').addEventListener('input', ({ target }) => {
    const v = target.value
    const score = [v.length >= 10, v.length >= 14, /\d/.test(v), /[^a-z0-9]/i.test(v)].filter(Boolean).length
    const bar = $('.strength .tube')
    bar.className = `tube ${['coral', 'coral', 'lilac', 'sky', 'aqua'][score]}`
    $('i', bar).style.setProperty('--f', score / 4)
    bar.setAttribute('aria-label', `Password strength ${score} of 4`)
    $('.strength small').textContent = v.length < 10 ? `${10 - v.length} more characters needed.` : ['', 'Fair.', 'Good.', 'Strong.', 'Very strong.'][score]
  })
}
