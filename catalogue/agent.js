// A scripted stand-in for the assistant: fixed questions and answers, no model behind it.
const SCRIPTS = {
  workspace: [
    ['What needs my attention today?', 'One exception: oat milk has 22 joined but the supplier agreed to 20. Ask the supplier for 2 more, or close the order at 20.', /attention|today|exception|urgent|oat/i],
    ['Which orders are close to their minimum?', 'Washing powder at Park Centre needs 5 more (25 of 30). Basmati rice at Elm Road Hall needs 16 more (34 of 50).', /close|minimum|need/i],
    ['What is the open order value?', '£2,220.30 across four open orders. Olive oil is the largest at £1,120.00.', /value|worth|total|revenue/i],
    ['Draft a note to the oat milk supplier', 'Draft only, nothing is sent: “22 households have joined our oat milk order and the agreed limit is 20. Can you supply 2 more cases at the same price?”', /draft|note|message|email|supplier/i],
  ],
  community: [
    ['What should I do next?', 'Confirm the olive oil delivery at Station Library. Check the number of packs when it arrives.', /next|do|attention|deliver/i],
    ['How many households are taking part?', 'Eight households across six groups. They are counted, never named.', /household|people|member/i],
    ['Summarise this week', 'Six shared orders are in progress. Three are gathering demand or waiting on terms. 118 units are gathered.', /summar|week/i],
    ['Which item is most in demand?', 'Olive oil met its minimum of 40. Oat milk is over its limit by 2.', /demand|popular|most/i],
  ],
  app: [
    ['When do I pay?', 'Only if the order reaches its minimum, and only after you have seen and agreed the final price.', /pay|charge|cost/i],
    ['What happens if not enough people join?', 'Nothing is bought and nobody pays.', /not enough|fail|minimum/i],
    ['Where do I collect my olive oil?', 'At Station Library. Show your collection code when you arrive.', /collect|where|olive/i],
    ['How much have I saved?', 'This sample basket saves £4.80 on rice and £8.50 on olive oil. Open Analytics for the trend.', /sav/i],
  ],
}

const SPARK = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l2 6 6 2-6 2-2 6-2-6-6-2 6-2z"/></svg>'

export function mountAgent(shell, role) {
  const script = SCRIPTS[role]
  shell.insertAdjacentHTML('beforeend', `
    <button type="button" class="lk-btn lk-btn-secondary ai-open" aria-controls="ai-panel">${SPARK}Ask LifeKeel</button>
    <aside class="ai" id="ai-panel" aria-label="Assistant">
      <header><span class="ai-mark">${SPARK}</span><div><h2>LifeKeel assistant</h2><p>Demo: scripted answers</p></div><button type="button" class="lk-btn lk-btn-quiet lk-btn-small ai-close">Close</button></header>
      <div class="ai-log" role="log" aria-live="polite"></div>
      <div class="ai-chips">${script.map(([q], i) => `<button type="button" data-q="${i}">${q}</button>`).join('')}</div>
      <form><input class="lk-input" name="q" autocomplete="off" aria-label="Ask a question" placeholder="Ask a question" /><button class="lk-btn lk-btn-secondary lk-btn-small">Send</button></form>
    </aside>`)

  const panel = shell.querySelector('.ai')
  const opener = shell.querySelector('.ai-open')
  const log = shell.querySelector('.ai-log')
  const form = panel.querySelector('form')

  const say = (who, text) => {
    const message = document.createElement('p')
    message.className = `ai-msg ai-${who}`
    message.textContent = text
    log.append(message)
    log.scrollTop = log.scrollHeight
  }
  const ask = (question, known) => {
    say('you', question)
    const hit = known ?? script.find(([q, , pattern]) => q === question || pattern.test(question))
    say('bot', hit ? hit[1] : 'This demo only knows the sample questions below. A real assistant would answer from your data.')
  }

  const setOpen = (open, remember = true) => {
    shell.classList.toggle('has-ai', open)
    opener.setAttribute('aria-expanded', String(open))
    if (remember) sessionStorage.setItem('lk-agent', open ? 'open' : 'closed')
  }
  const saved = sessionStorage.getItem('lk-agent')
  // Docked by default only where there is room for it beside the content.
  setOpen(innerWidth >= 1280 && saved !== 'closed', false)

  opener.addEventListener('click', () => { setOpen(true); form.q.focus() })
  panel.querySelector('.ai-close').addEventListener('click', () => { setOpen(false); opener.focus() })
  panel.addEventListener('keydown', (event) => { if (event.key === 'Escape') { setOpen(false); opener.focus() } })
  panel.querySelector('.ai-chips').addEventListener('click', (event) => {
    const chip = event.target.closest('[data-q]')
    if (chip) ask(script[chip.dataset.q][0], script[chip.dataset.q])
  })
  form.addEventListener('submit', (event) => {
    event.preventDefault()
    const question = form.q.value.trim()
    if (question) ask(question)
    form.reset()
  })

  say('bot', 'Hello. Pick a question below or type your own. My answers here are sample data.')
}
