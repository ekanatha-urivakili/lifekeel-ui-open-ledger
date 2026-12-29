import '@fontsource-variable/hanken-grotesk'
import '../src/styles/index.css'
import './catalogue.css'
import { useState, type ComponentType } from 'react'
import { createRoot } from 'react-dom/client'
import { Button, Icon, ICON_NAMES } from '../src/index.js'
import tokens from '../tokens/tokens.json'
import * as examples from './examples.js'
import source from './examples.tsx?raw'
import { SCREENS } from './screens.js'

const query = new URLSearchParams(location.search)
const startTheme = query.get('theme') === 'dark' ? 'dark' : 'light'
document.documentElement.dataset.theme = startTheme

const code = (name: string) => source.split(`export const ${name} = `)[1]?.split(/\n(?=export const |const )/)[0]?.trim() ?? ''

const GROUPS: [string, [keyof typeof examples, string, string][]][] = [
  ['Actions', [
    ['Buttons', 'Buttons', 'One amber button per screen: the thing you most want people to do. Everything else is outlined or quiet.'],
    ['ButtonStates', 'Sizes and states', 'Loading blocks repeat presses. Links use buttonClass so they stay links.'],
  ]],
  ['Forms', [
    ['TextBoxes', 'Text boxes', 'The label is always visible. Say how to fix an error, not just that there is one.'],
    ['Dropdown', 'Dropdown and search', 'Phones show their own picker. Use radio buttons for four options or fewer.'],
    ['RadioButtons', 'Radio buttons', 'Plain for quick choices, cards for ones that change what happens next.'],
    ['Choices', 'Checkboxes, switches and quantity', 'A checkbox waits for the form to be sent. A switch acts straight away.'],
  ]],
  ['Messages', [
    ['Messages', 'Notices and badges', 'Colour never carries the meaning alone. The words do.'],
    ['Loading', 'Loading and empty', 'Hold the layout still while loading, and give an empty page a first step.'],
    ['PopUp', 'Dialog and phone sheet', 'For a decision that must be made now. Escape closes it and focus returns.'],
  ]],
  ['Content', [
    ['Orders', 'Order card', 'Price first, then the saving, then exactly how many more people are needed.'],
    ['Figures', 'Figures, price and progress', 'Format amounts before passing them in. The library does no money maths.'],
    ['Table', 'Table', 'Turns into labelled blocks on a phone.'],
    ['DetailsAndSteps', 'Details and steps', 'For receipts, terms and order tracking.'],
    ['TabsAndChips', 'Tabs and chips', 'Tabs switch panels in a page. Chips are links to a filtered view.'],
    ['Questions', 'Accordion', 'For questions and optional detail. Never hide a cost or a condition in one.'],
  ]],
]

const slug = (s: string) => s.toLowerCase().replace(/\W+/g, '-')

function Example({ name, title, note }: { name: keyof typeof examples; title: string; note: string }) {
  const Demo = examples[name] as ComponentType
  return (
    <section className="cat-example" id={slug(title)}>
      <h3>{title}</h3>
      <p className="lk-muted">{note}</p>
      <div className="cat-demo"><Demo /></div>
      <details><summary>Code</summary><pre tabIndex={0}><code>{code(name)}</code></pre></details>
    </section>
  )
}

function Catalogue() {
  const [theme, setTheme] = useState<string>(startTheme)
  const toggle = () => {
    const next = theme === 'dark' ? 'light' : 'dark'
    document.documentElement.dataset.theme = next
    setTheme(next)
  }
  return (
    <div className="lk-page lk-glossy cat" data-accent="violet">
      <aside className="cat-nav">
        <strong className="lk-brand">LifeKeel UI</strong>
        <Button variant="secondary" size="small" onClick={toggle}>{theme === 'dark' ? 'Light colours' : 'Dark colours'}</Button>
        <nav aria-label="Catalogue">
          <a href="#colours">Colours</a><a href="#type-and-space">Type and space</a><a href="#icons">Icons</a>
          {GROUPS.map(([group, items]) => <div key={group}><p className="lk-muted">{group}</p>{items.map(([, t]) => <a key={t} href={`#${slug(t)}`}>{t}</a>)}</div>)}
          <a href="#screens">Whole screens</a>
          <a href={`./preview.html?theme=${theme}`}>Tabbed preview</a>
        </nav>
      </aside>
      <main id="main">
        <h1>LifeKeel UI library</h1>
        <p className="lk-muted cat-intro">Every page, form and app screen is built from these parts. Change a value in tokens.json and it changes everywhere. Orders and prices shown are made up.</p>
        <section id="colours" className="cat-example">
          <h2>Colours</h2>
          <p className="lk-muted">Named by job, not by hue, so light and dark both work.</p>
          <div className="cat-swatches">
            {Object.entries(tokens.color).map(([name, c]) => (
              <div key={name}><i style={{ background: `var(--lk-color-${name})` }} /><strong>{name}</strong><span className="lk-muted lk-small">{c.$description}</span></div>
            ))}
          </div>
        </section>
        <section id="type-and-space" className="cat-example">
          <h2>Type and space</h2>
          <div className="cat-type">{Object.entries(tokens.text).reverse().map(([n, t]) => <p key={n} style={{ fontSize: `min(var(--lk-text-${n}), 13vw)`, fontWeight: t.$value > 20 ? 800 : 400 }}>Buy together <span className="lk-muted">{n}, {t.$value}px</span></p>)}</div>
          <div className="cat-space">{Object.entries(tokens.space).map(([n, t]) => <div key={n}><i style={{ width: t.$value }} />{n}: {t.$value}px</div>)}</div>
        </section>
        <section id="icons" className="cat-example">
          <h2>Icons</h2>
          <div className="cat-icons">{ICON_NAMES.map((n) => <div key={n}><Icon name={n} size={26} /><span className="lk-small">{n}</span></div>)}</div>
        </section>
        {GROUPS.map(([group, items]) => <div key={group}><h2 className="cat-group">{group}</h2>{items.map(([n, t, note]) => <Example key={n} name={n} title={t} note={note} />)}</div>)}
        <h2 className="cat-group" id="screens">Whole screens</h2>
        <a href={`./preview.html?theme=${theme}`}>Open the tabbed preview</a>
        <div className="cat-screens">
          {Object.entries(SCREENS).map(([id, s]) => (
            <figure key={id} className={s.phone ? 'cat-phone' : undefined}>
              <figcaption><a href={`?screen=${id}&theme=${theme}`}>{s.title}</a></figcaption>
              <div><iframe key={theme} src={`?screen=${id}&theme=${theme}`} title={s.title} loading="lazy" /></div>
            </figure>
          ))}
        </div>
      </main>
    </div>
  )
}

const Screen = SCREENS[query.get('screen') ?? '']?.render
createRoot(document.getElementById('root')!).render(Screen ? <Screen /> : <Catalogue />)
