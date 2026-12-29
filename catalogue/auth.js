// Account screens mockup. Nothing typed here is sent or stored.
import '@fontsource-variable/hanken-grotesk'
import '../src/styles/index.css'
import './site.css'
import './bloom-auth.css'
import { countUp } from './motion.js'

let query = new URLSearchParams(location.search)
// Light only: the site has no dark colours.
const theme = 'light'
document.documentElement.dataset.theme = theme
// ?look=bloom dresses these screens as the second concept.
const bloom = query.get('look') === 'bloom'
if (bloom) document.documentElement.dataset.look = 'bloom'
const url = (screen, extra = '') => `./auth.html?screen=${screen}&theme=${theme}${extra}`
const dashboard = (screen) => (bloom ? `./v2.html?screen=v2-${screen}` : `./wide.html?screen=${screen}&theme=${theme}`)

const field = (id, label, type, autocomplete, extra = '') => `
  <div class="lk-field"><label class="lk-label" for="${id}">${label}</label><span class="lk-control">
    <input class="lk-input" id="${id}" name="${id}" type="${type}" autocomplete="${autocomplete}" required ${extra} />
    ${type === 'password' ? `<button type="button" class="lk-reveal" aria-controls="${id}" aria-label="Show password">Show</button>` : ''}
  </span></div>`
const email = field('email', 'Email', 'email', 'email')
const submit = (label) => `<button class="lk-btn lk-btn-primary lk-btn-block">${label}</button>`
const notice = (tone, text) => `<div class="lk-notice lk-tone-${tone}" role="status"><div class="lk-notice-body">${text}</div></div>`
const strength = '<div><div class="strength" aria-hidden="true"></div><p class="lk-hint" aria-live="polite">10 more characters needed</p></div>'
const newPassword = field('password', 'New password', 'password', 'new-password', 'minlength="10"') + strength

const signIn = (message) => ({
    title: 'Sign in',
  body: `${message}<form data-next="${dashboard('app')}">${email}${field('password', 'Password', 'password', 'current-password')}
    <div class="auth-links"><a href="${url('forgot')}">Forgot password?</a><a href="${url('code')}">Email me a code instead</a></div>${submit('Sign in')}</form>
    <p>New here? <a href="${url('signup')}">Create an account</a></p>`,
})

const SCREENS = {
  signin: () => signIn(query.has('reset') ? notice('success', 'Password changed. Sign in with the new one.') : ''),
  'signin-error': () => signIn(notice('danger', 'That email and password do not match. Try again, or reset your password.')),
  signup: {
    title: 'Create your account',
    body: `<p class="lk-muted">Free to join. You only pay when an order you agreed to goes ahead.</p>
      <form data-next="${dashboard('app')}">
        <fieldset><legend>I am joining as</legend>${[['app', 'A household'], ['community', 'A community'], ['workspace', 'A supplier'], ['workspace', 'A business']].map(([to, label], i) => `<label class="auth-pick"><input type="radio" name="as" value="${to}"${i ? '' : ' checked'}/>${label}</label>`).join('')}</fieldset>
        ${field('name', 'Your name', 'text', 'name')}${email}${field('password', 'Password (10 characters or more)', 'password', 'new-password', 'minlength="10"')}${strength}
        <label class="lk-row lk-gap-small"><input type="checkbox" required /> I agree to the terms and privacy notice.</label>${submit('Create account')}
      </form><p>Already have an account? <a href="${url('signin')}">Sign in</a></p>`,
  },
  forgot: {
    title: 'Forgot your password?',
    body: `<p class="lk-muted">Enter your email and we will send a link to set a new one.</p><form data-next="${url('sent')}">${email}${submit('Send reset link')}</form><p><a href="${url('signin')}">Back to sign in</a></p>`,
  },
  sent: {
    title: 'Check your email',
    body: `<p>If an account uses that address, a reset link is on its way.</p><a class="lk-btn lk-btn-secondary lk-btn-block" href="${url('reset')}">Demo: open the reset link</a><p><a href="${url('forgot')}">Use a different email</a></p>`,
  },
  reset: {
    title: 'Set a new password',
    body: `<form data-next="${url('signin', '&reset=1')}">${newPassword}${field('confirm', 'Repeat the new password', 'password', 'new-password')}${submit('Save password')}</form>`,
  },
  code: {
    title: 'Check your email',
    body: `<p class="lk-muted">Enter the 6-digit code we sent you.</p><form data-next="${dashboard('app')}">${field('code', 'Sign-in code', 'text', 'one-time-code', 'inputmode="numeric" pattern="\\d{6}" maxlength="6"')}${submit('Sign in')}</form><p><a href="${url('signin')}">Use a password instead</a></p>`,
  },
}

const root = document.getElementById('root')
root.innerHTML = `
  <div class="lk-page auth">
    <div class="auth-frame">
      <aside class="auth-aside feature">
        <h2>See the price before you agree.</h2>
        <p class="huge"><span data-count="£84">£84</span></p>
        <p class="kicker">Saved by one example household in 12 weeks</p>
        <div class="mini" aria-hidden="true">${[28, 40, 34, 55, 68, 62, 86, 74].map((h, i) => `<i style="--h:${h}%;--d:${i * 70}ms"></i>`).join('')}</div>
        <ul><li><strong>Free to join.</strong> No membership fee.</li><li><strong>No surprise charges.</strong> You agree the final price first.</li><li><strong>Collect locally.</strong> From a place near you.</li></ul>
      </aside>
      <main id="main" tabindex="-1"><div class="auth-box"></div></main>
    </div>
  </div>`
countUp(root.querySelector('[data-count]'))

function show() {
  query = new URLSearchParams(location.search)
  const entry = SCREENS[query.get('screen')] ?? SCREENS.signin
  const screen = typeof entry === 'function' ? entry() : entry
  // A new element each time, so the entrance runs again.
  const box = document.createElement('div')
  box.className = 'auth-box'
  box.innerHTML = `<a class="lk-brand" href="${bloom ? './v2-site.html' : `./site.html?theme=${theme}`}">LifeKeel</a><h1>${screen.title}</h1>${screen.body}`
  root.querySelector('#main').replaceChildren(box)
  document.title = `${screen.title}, LifeKeel`
  const form = box.querySelector('form')
  form?.addEventListener('input', () => {
    form.elements.confirm?.setCustomValidity(form.elements.confirm.value === form.elements.password.value ? '' : 'The passwords do not match.')
    // How far a new password is towards the 10 characters needed.
    const meter = form.querySelector('.strength')
    if (meter) {
      const length = form.elements.password.value.length
      meter.style.setProperty('--fill', `${Math.min(100, length * 10)}%`)
      meter.nextElementSibling.textContent = length >= 10 ? 'Long enough' : `${10 - length} more characters needed`
    }
  })
  form?.addEventListener('submit', (event) => {
    event.preventDefault()
    const role = form.elements.as?.value
    if (role) location.href = dashboard(role)
    else go(form.dataset.next)
  })
}

// Account screens swap in place. Anything else is an ordinary page load.
function go(next) {
  if (!next.startsWith('./auth.html')) { location.href = next; return }
  history.pushState(null, '', next)
  show()
  root.querySelector('#main').focus({ preventScroll: true })
}

show()
addEventListener('popstate', show)
root.addEventListener('click', (event) => {
  const link = event.target.closest('a[href^="./auth.html"]')
  if (!link || event.metaKey || event.ctrlKey || event.shiftKey) return
  event.preventDefault()
  go(link.getAttribute('href'))
})

document.getElementById('root').addEventListener('click', (event) => {
  const reveal = event.target.closest('.lk-reveal')
  if (!reveal) return
  const input = document.getElementById(reveal.getAttribute('aria-controls'))
  const show = input.type === 'password'
  input.type = show ? 'text' : 'password'
  reveal.textContent = show ? 'Hide' : 'Show'
  reveal.setAttribute('aria-label', show ? 'Hide password' : 'Show password')
})

