# LifeKeel UI library

Shared design values, React components, page layouts and login screens for every LifeKeel surface: public site, customer and business workspaces, admin, installed web app (PWA), and design values for iOS and Android.

The package is independent. It has no runtime dependencies beyond React, imports nothing from the Restock repository, and contains no business rules or money maths: pass in amounts already formatted.

## See it

```bash
npm install
npm run catalogue
```

The catalogue shows every part with its code, plus whole screens in light and dark. Open the [tabbed screen preview](http://localhost:6106/preview.html) to switch between the nine screens in one place. Use the arrow keys, Home, or End to move between tabs. The selected screen is saved in the URL. If you open `catalogue/preview.html` directly from your editor, it uses the same local catalogue server.

## Use it

Pack it into one file:

```bash
npm install && npm run build && npm pack
```

Then install that file from the app's folder, for example `Restock/webapp/frontend`:

```bash
npm install ../../../lifekeel-ui-open-ledger/lifekeel-ui-0.1.0.tgz
```

Install the packed file rather than linking this folder: Next.js (Turbopack) only reads files inside its own project root, and this folder is outside it. To update, raise the version in `package.json` and repeat both steps. For other machines or CI, publish the package to a private registry.

```tsx
import { Hanken_Grotesk } from 'next/font/google'
import '@lifekeel/ui/styles.css'

const font = Hanken_Grotesk({ subsets: ['latin'] })

// Put the theme on <html>: light, dark or system.
<html lang="en" data-theme="light" style={{ '--lk-font': font.style.fontFamily } as React.CSSProperties}>
```

```tsx
import Link from 'next/link'
import { Button, buttonClass, OrderCard, SiteHeader, SiteLayout } from '@lifekeel/ui'
```

- Start every page with a layout. They set the font, colours and skip link: `SiteLayout` (public), `WorkspaceLayout` (business and admin), `AppLayout` (phone and PWA), `AuthLayout` (login and signup).
- Pass `linkAs={Link}` to layouts for client-side navigation. In your own markup, use `<Link className={buttonClass()}>`.
- `Button`, fields and layouts work in server components. `PasswordField`, `Quantity`, `Tabs` and `Dialog` run in the browser.
- For a PWA, add `viewport-fit=cover` to the viewport so `AppLayout` can clear the notch. The app still needs its own manifest and service worker.
- Class names start with `lk-`, so the library can sit beside the older `product.css` while pages move across.

## Use the glossy layouts

Light is the catalogue default. The public site uses mint and sunlight bands, Community uses lavender glass discs, Operations uses sky-blue panels and rising columns, the phone app uses a clear sky-blue header, and sign-in uses peach and a single warm halo. Dark mode has its own surface and text colours.

Pass `accent="mint"`, `accent="violet"`, `accent="sky"`, or `accent="peach"` to any of the four layouts to change its palette. A dashboard can use the default orbit artwork, `artworkStyle="bars"`, or `artwork={false}`.

Compose a dashboard with `Dashboard`, `DashboardHero`, `DashboardMetrics`, `DashboardColumns`, and `DashboardPanel`. The existing `Button`, `DataTable`, and `Accordion` work inside the dashboard.

```tsx
<Dashboard>
  <DashboardHero
    title="Community workspace"
    description="Track demand and shared orders."
    actions={<a className={buttonClass()} href="/demand">View demand</a>}
  />
  <DashboardMetrics title="Community snapshot" metrics={[
    { label: 'Households taking part', value: '8', icon: 'home', tone: 'sky' },
  ]} />
  <DashboardPanel title="Needs your attention">Confirm the next delivery.</DashboardPanel>
</Dashboard>
```

The entrance, shine, and floating animations run once and respect reduced motion. The [catalogue](http://localhost:6106/#screens) previews the public site, community and operations workspaces, phone app, and sign-in flows in light and dark.

## House rules

1. One amber (`primary`) button per screen, for the thing you most want people to do. Repeated order cards are the exception.
2. Show the price, the condition and what is still needed before the button.
3. Never use colour alone. Every status has words.
4. Light colours only: no dark backgrounds, footers or dark theme on any page, including new ones. The current design direction is the "liquid" mockups (`catalogue/liquid-*`): slow aurora light, glass surfaces, glossy blue controls and fluid motion that stops for reduced motion, following the look of [MC2 UI](https://mc2ui.dev/). Other mockup pages are earlier explorations. The React library still has its older styles until these move into it.
5. If a page needs something the library lacks, add it here with a catalogue example, not in the page.

## Change a design value

Edit `tokens/tokens.json`, then run `npm run tokens`. That rewrites:

| File | For |
|---|---|
| `src/styles/tokens.css` | Web and PWA |
| `src/tokens.ts` | React Native, charts |
| `generated/ios/LKTokens.swift` | SwiftUI |
| `generated/android/LKTokens.kt` | Jetpack Compose |

The token file follows the Design Tokens Community Group shape, with a light and dark value on each colour and plain numbers and hex strings for readability. Tests fail if a generated file is stale or a colour pair drops below WCAG AA contrast.

## Not here yet

- Native iOS and Android components. The Swift and Kotlin files hold design values only.
- Date picker, searchable dropdown, pop-up toasts, file upload and charts.

## Check it

```bash
npm test && npm run typecheck && npm run build
```
