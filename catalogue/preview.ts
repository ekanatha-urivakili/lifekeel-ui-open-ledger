// The <link> in preview.html only resolves when the file is opened directly.
import '../src/styles/index.css'
import './preview.css'

const tabs = [...document.querySelectorAll<HTMLAnchorElement>('#screen-tabs a')]
const tabList = document.getElementById('screen-tabs')
const panel = document.getElementById('screen-panel')
const frame = document.querySelector<HTMLIFrameElement>('#screen-preview')
const catalogue = document.querySelector<HTMLAnchorElement>('#catalogue-link')

if (tabList && panel && frame && catalogue && tabs.length) {
  const url = new URL(location.href)
  const theme = 'light'
  document.documentElement.dataset.theme = theme

  const catalogueUrl = new URL(catalogue.href)
  catalogueUrl.searchParams.set('theme', theme)
  catalogue.href = catalogueUrl.href

  tabList.setAttribute('role', 'tablist')
  panel.setAttribute('role', 'tabpanel')
  panel.tabIndex = 0

  const select = (activeTab: HTMLAnchorElement) => {
    for (const tab of tabs) {
      const active = tab === activeTab
      tab.setAttribute('aria-selected', String(active))
      tab.tabIndex = active ? 0 : -1
    }

    const target = new URL(activeTab.href)
    frame.title = `${activeTab.textContent?.trim()} preview`
    panel.setAttribute('aria-labelledby', activeTab.id)
    activeTab.scrollIntoView({ block: 'nearest', inline: 'nearest' })
    if (frame.src !== target.href) frame.src = target.href

    url.searchParams.set('screen', target.searchParams.get('screen') ?? 'home')
    history.replaceState(null, '', url)
  }

  tabs.forEach((tab, index) => {
    const target = new URL(tab.href)
    target.searchParams.set('theme', theme)
    tab.href = target.href
    tab.removeAttribute('aria-current')
    tab.setAttribute('role', 'tab')
    tab.setAttribute('aria-controls', panel.id)

    tab.addEventListener('click', (event) => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
      event.preventDefault()
      select(tab)
    })

    tab.addEventListener('keydown', (event) => {
      let next: HTMLAnchorElement | undefined
      switch (event.key) {
        case 'ArrowLeft': next = tabs[(index - 1 + tabs.length) % tabs.length]; break
        case 'ArrowRight': next = tabs[(index + 1) % tabs.length]; break
        case 'Home': next = tabs[0]; break
        case 'End': next = tabs.at(-1); break
        case ' ':
        case 'Enter': next = tab; break
        default: return
      }
      event.preventDefault()
      if (next) {
        select(next)
        next.focus()
      }
    })
  })

  const initial = tabs.find((tab) => new URL(tab.href).searchParams.get('screen') === url.searchParams.get('screen')) ?? tabs[0]
  if (initial) select(initial)
}
