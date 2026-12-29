// Shared by the three art-direction mockups: picks the screen and runs the scripted assistant.
const screen = new URLSearchParams(location.search).get('screen') ?? ''
const view = screen.endsWith('-dash') ? 'dash' : 'site'
document.body.dataset.view = view
for (const el of document.querySelectorAll('[data-screen]')) el.hidden = el.dataset.screen !== view

export const $ = (sel, root = document) => root.querySelector(sel)
export const $$ = (sel, root = document) => [...root.querySelectorAll(sel)]
export const calm = matchMedia('(prefers-reduced-motion: reduce)')

// One button of a filter group is pressed at a time.
export function filter(group, apply) {
  group.addEventListener('click', (event) => {
    const button = event.target.closest('button')
    if (!button) return
    for (const other of $$('button', group)) other.setAttribute('aria-pressed', String(other === button))
    apply(button.value)
  })
}

export function assistant(root, answers) {
  const log = $('[data-log]', root)
  const form = $('form', root)
  const say = (who, text) => {
    const line = document.createElement('p')
    line.className = who
    line.textContent = text
    log.append(line)
    log.scrollTop = log.scrollHeight
  }
  const ask = (question) => {
    say('you', question)
    const hit = answers.find(([words]) => words.test(question))
    say('bot', hit ? hit[1] : 'This mockup only knows the suggested questions.')
  }
  root.addEventListener('click', (event) => {
    const chip = event.target.closest('[data-ask]')
    if (chip) ask(chip.dataset.ask)
  })
  form.addEventListener('submit', (event) => {
    event.preventDefault()
    const input = $('input', form)
    if (input.value.trim()) ask(input.value.trim())
    input.value = ''
  })
}
