// Shared "liquid glass" behaviour for the public site, account pages and workspaces.
import './liquid.css'

export const $ = (sel, root = document) => root.querySelector(sel)
export const $$ = (sel, root = document) => [...root.querySelectorAll(sel)]
export const calm = matchMedia('(prefers-reduced-motion: reduce)')
export const screen = new URLSearchParams(location.search).get('screen') ?? ''
export const money = (n) => `£${Math.round(n).toLocaleString('en-GB')}`

export const logo = `<a class="logo" href="./liquid-site.html?screen=liquid-site"><i aria-hidden="true"></i>LifeKeel</a>`

// Light follows the pointer across any glass surface.
document.addEventListener('pointermove', (event) => {
  const el = event.target.closest?.('.glass, .btn')
  if (!el) return
  const box = el.getBoundingClientRect()
  el.style.setProperty('--x', `${event.clientX - box.left}px`)
  el.style.setProperty('--y', `${event.clientY - box.top}px`)
})

// A segmented control with a liquid pill that slides to the chosen option.
export function segmented(root, apply) {
  const buttons = $$('button, a', root)
  const pill = document.createElement('i')
  pill.className = 'pill'
  pill.setAttribute('aria-hidden', 'true')
  root.prepend(pill)
  const move = () => {
    const on = buttons.find((b) => b.getAttribute('aria-pressed') === 'true' || b.hasAttribute('aria-current'))
    pill.style.opacity = on ? 1 : 0
    if (on) Object.assign(pill.style, { width: `${on.offsetWidth}px`, height: `${on.offsetHeight}px`, transform: `translate(${on.offsetLeft}px, ${on.offsetTop}px)` })
  }
  root.addEventListener('click', (event) => {
    const button = event.target.closest('button')
    if (!button || !apply) return
    for (const other of buttons) other.setAttribute('aria-pressed', String(other === button))
    move()
    apply(button.value)
  })
  new ResizeObserver(move).observe(root)
  document.fonts.ready.then(move)
  move()
  return move
}

// Sections rise into view once. Content stays visible if motion is reduced.
export function reveal(root = document) {
  if (calm.matches) return
  const seen = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue
      entry.target.classList.add('in')
      seen.unobserve(entry.target)
    }
  }, { rootMargin: '0px 0px 12% 0px' })
  for (const el of $$('[data-reveal]', root)) {
    el.classList.add('wait')
    seen.observe(el)
  }
}

export function countUp(el, to, format = (n) => Math.round(n).toLocaleString('en-GB')) {
  if (calm.matches) return void (el.textContent = format(to))
  const from = Number(el.dataset.value ?? 0)
  const start = performance.now()
  el.dataset.value = to
  const step = (now) => {
    const t = Math.min(1, (now - start) / 700)
    el.textContent = format(from + (to - from) * (1 - (1 - t) ** 3))
    if (t < 1 && Number(el.dataset.value) === to) requestAnimationFrame(step)
  }
  requestAnimationFrame(step)
}

// A tube that fills with moving liquid.
export const tube = (have, of, hue = 'sky') =>
  `<span class="tube ${hue}" role="img" aria-label="${have} of ${of} pledged"><i style="--f:${Math.min(1, have / of)}"></i></span>`
