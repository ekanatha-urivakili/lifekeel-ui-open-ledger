// Whole pages, opened on their own at ?screen=name. All content is made up.
import type { ReactNode } from 'react'
import {
  Accordion, AppLayout, AuthLayout, Badge, Button, buttonClass, Card, ChipNav, CodeForm, Container, Dashboard, DashboardColumns, DashboardHero, DashboardMetrics, DashboardPanel, DataTable, Details, Grid, Hero, Icon, IconButton, Notice,
  OrderCard, Section, SignInForm, SignUpForm, SiteFooter, SiteHeader, SiteLayout, Stack, Steps, WorkspaceLayout, type NavLink,
} from '../src/index.js'

const brand = <a href="?screen=home">LifeKeel</a>
const stay = { onSubmit: (e: { preventDefault(): void }) => e.preventDefault() }
const link = (label: string, href = `#${label.toLowerCase().replace(/\W+/g, '-')}`): NavLink => ({ label, href })

const rice = (action: ReactNode, headingLevel: 2 | 3 = 3) => (
  <OrderCard headingLevel={headingLevel} title="Basmati rice, 10 kg" place="Example order, Elm Road Hall" price="£14.20" was="£19.00" saving="£4.80" joined={34} needed={50} action={action} condition="If 50 is not reached, nobody pays." />
)

const oil = (action: ReactNode, headingLevel: 2 | 3 = 3) => (
  <OrderCard headingLevel={headingLevel} title="Olive oil, 5 L" place="Station Library" price="£28.00" was="£36.50" saving="£8.50" joined={40} needed={40} status={<Badge tone="success">Confirmed</Badge>} action={action} />
)

function Home() {
  return (
    <SiteLayout
      header={<SiteHeader brand={brand} links={[link('Households'), link('Communities'), link('Suppliers'), link('Businesses')]} actions={<a className={buttonClass({ variant: 'secondary', size: 'small' })} href="?screen=signin">Sign in</a>} />}
      footer={
        <SiteFooter
          brand={brand}
          note="Everyday needs, bought together."
          groups={[
            { title: 'Who it is for', links: [link('Households', '#f1'), link('Communities', '#f2'), link('Suppliers', '#f3')] },
            { title: 'Learn', links: [link('How it works'), link('Trust and safeguards'), link('Questions')] },
            { title: 'Get involved', links: [link('Organisers'), link('Supplier partners'), link('Contact')] },
          ]}
          legal="Pre-launch. No live orders yet."
        />
      }
    >
      <Hero title="What could you buy together?" aside={rice(<Button block>Join this order</Button>, 2)} actions={<><Button>Tell us one thing you buy</Button><Button variant="secondary">How it works</Button></>}>
        <p>Join neighbours, share one bulk order, and see the price before you agree.</p>
      </Hero>
      <Container>
        <Section title="Orders forming nearby" intro="Every card shows the price, the saving and how many more people are needed.">
          <Stack>
            <ChipNav label="Categories" links={[{ ...link('All'), current: true }, link('Food'), link('Household'), link('Baby'), link('Pets')]} />
            <Grid min={300}>
              {rice(<Button block>Join this order</Button>)}
              {oil(<Button block variant="secondary">See the order</Button>)}
              <OrderCard title="Washing powder, 6 kg" place="Park Centre" price="£11.50" was="£15.00" saving="£3.50" joined={25} needed={30} status={<Badge tone="warning">Closes soon</Badge>} action={<Button block>Join this order</Button>} />
            </Grid>
          </Stack>
        </Section>
        <Section title="Common questions">
          <Accordion items={[{ title: 'What if not enough people join?', body: 'Nothing is bought and nobody pays.' }, { title: 'When am I charged?', body: 'Only after you have seen and agreed the final price.' }]} />
        </Section>
      </Container>
    </SiteLayout>
  )
}

const authAside = (
  <>
    <h2>See the price before you agree.</h2>
    {rice(null)}
  </>
)

const SignIn = () => (
  <AuthLayout brand={brand} title="Sign in" aside={authAside} switcher={<>New here? <a href="?screen=signup">Create an account</a></>}>
    <SignInForm {...stay} forgot={<a href="?screen=code">Email me a code instead</a>} />
  </AuthLayout>
)

const SignInError = () => (
  <AuthLayout brand={brand} title="Sign in" switcher={<>New here? <a href="?screen=signup">Create an account</a></>}>
    <SignInForm {...stay} email="sam@example.com" error="That email and password do not match. Try again, or ask for a code." forgot={<a href="?screen=code">Email me a code instead</a>} />
  </AuthLayout>
)

const Code = () => (
  <AuthLayout brand={brand} title="Check your email" switcher={<a href="?screen=signin">Use a different email</a>}>
    <CodeForm {...stay} autoFocus={window.self === window.top} email="sam@example.com" resend={<a href="#resend">Send another code</a>} />
  </AuthLayout>
)

const SignUp = () => (
  <AuthLayout brand={brand} title="Create your account" intro="Free to join. You only pay when an order you agreed to goes ahead." aside={authAside} switcher={<>Already have an account? <a href="?screen=signin">Sign in</a></>}>
    <SignUpForm
      {...stay}
      audiences={[{ value: 'household', label: 'A household' }, { value: 'community', label: 'A community' }, { value: 'supplier', label: 'A supplier' }, { value: 'business', label: 'A business' }]}
      terms={<>I agree to the <a href="#terms">terms</a> and <a href="#privacy">privacy notice</a>.</>}
    />
  </AuthLayout>
)

const ROWS = [
  { name: 'Basmati rice, 10 kg', place: 'Elm Road Hall', joined: '34 of 50', value: '£482.80', status: <Badge>Forming</Badge> },
  { name: 'Olive oil, 5 L', place: 'Station Library', joined: '40 of 40', value: '£1,120.00', status: <Badge tone="success">Confirmed</Badge> },
  { name: 'Washing powder, 6 kg', place: 'Park Centre', joined: '25 of 30', value: '£287.50', status: <Badge tone="warning">Terms sent</Badge> },
  { name: 'Oat milk, case of 12', place: 'Elm Road Hall', joined: '22 of 20', value: '£330.00', status: <Badge tone="danger">Exception</Badge> },
]

const Workspace = () => (
  <WorkspaceLayout
    brand={brand}
    name="Operations"
    accent="sky"
    groups={[
      { links: [{ ...link('Overview'), icon: <Icon name="home" />, current: true }, { ...link('Orders'), icon: <Icon name="orders" /> }, { ...link('Deliveries'), icon: <Icon name="truck" /> }, { ...link('Exceptions'), icon: <Icon name="alert" /> }] },
      { title: 'Manage', links: [{ ...link('Accounts'), icon: <Icon name="people" /> }, { ...link('Reports'), icon: <Icon name="chart" /> }, { ...link('Settings'), icon: <Icon name="settings" /> }] },
    ]}
    account={<Stack gap="small"><span>Sam Example</span><Button variant="secondary" size="small">Sign out</Button></Stack>}
  >
    <Dashboard>
      <DashboardHero
        title="Operations overview"
        artworkStyle="bars"
        status="Sample data"
        description="Four open orders. One needs a decision today."
        actions={<a className={buttonClass()} href="#open-orders">Review orders <Icon name="arrowRight" size={18} /></a>}
      />
      <Notice tone="danger" title="Oat milk is over its supplier limit">22 joined, but the supplier agreed to 20.</Notice>
      <DashboardMetrics title="Order snapshot" metrics={[
        { value: '£2,220.30', label: 'Open order value', icon: 'chart', tone: 'sky' },
        { value: '121', label: 'Units committed', icon: 'orders', tone: 'mint' },
        { value: '1', label: 'Exception', hint: 'Oldest: 3 hours', icon: 'alert', tone: 'peach' },
      ]} />
      <DashboardPanel id="open-orders" title="Open orders">
        <DataTable
          caption="Open orders"
          rows={ROWS}
          rowKey={(r) => r.name}
          columns={[
            { key: 'n', header: 'Order', cell: (r) => r.name },
            { key: 'p', header: 'Collection point', cell: (r) => r.place },
            { key: 'j', header: 'Joined', cell: (r) => r.joined, numeric: true },
            { key: 'v', header: 'Value', cell: (r) => r.value, numeric: true },
            { key: 's', header: 'Status', cell: (r) => r.status },
          ]}
        />
      </DashboardPanel>
    </Dashboard>
  </WorkspaceLayout>
)

const Community = () => (
  <WorkspaceLayout
    appearance="glossy"
    brand={brand}
    name="Community workspace"
    groups={[
      { links: [
        { ...link('Overview', '?screen=community'), icon: <Icon name="home" />, current: true },
        { ...link('Demand', '#demand'), icon: <Icon name="search" /> },
        { ...link('Group needs', '#group-needs'), icon: <Icon name="people" /> },
        { ...link('Orders', '#demand'), icon: <Icon name="orders" /> },
      ] },
    ]}
    account={<Stack gap="small"><strong>Rosa Delgado</strong><span>Eastside Neighbours Network</span></Stack>}
  >
    <Dashboard>
      <DashboardHero
        title="Eastside Neighbours Network"
        greeting="Welcome back, Rosa"
        status="Sample data"
        description="Track shared demand and see what needs your attention."
        actions={<>
          <a className={buttonClass()} href="#demand">View demand <Icon name="arrowRight" size={18} /></a>
          <a className={buttonClass({ variant: 'secondary' })} href="#group-needs">Group needs</a>
        </>}
      />
      <DashboardMetrics title="Community snapshot" metrics={[
        { label: 'Groups convened', value: '6', hint: 'Opportunities your community leads', icon: 'people', tone: 'violet' },
        { label: 'Households taking part', value: '8', hint: 'Counted, never named', icon: 'home', tone: 'sky' },
        { label: 'Units gathered', value: '118', hint: 'Across all your groups', icon: 'orders', tone: 'mint' },
        { label: 'Needs your attention', value: '1', hint: 'Steps waiting on you', icon: 'alert', tone: 'peach' },
      ]} />
      <DashboardColumns>
        <DashboardPanel title="Needs your attention">
          <Accordion items={[{
            title: 'Confirm delivery received',
            body: 'The olive oil delivery is due at Station Library. Check the number of packs when it arrives.',
          }]} />
        </DashboardPanel>
        <DashboardPanel id="group-needs" title="This week in plain language" tinted>
          <p>Six shared orders are in progress. Three are gathering demand or waiting on terms.</p>
          <Accordion items={[{ title: 'What this is based on', body: 'Sample totals from the community workspace.' }]} />
        </DashboardPanel>
      </DashboardColumns>
      <DashboardPanel id="demand" title="Recent activity">
        <DataTable
          caption="Recent community orders"
          rows={ROWS}
          rowKey={(row) => row.name}
          columns={[
            { key: 'order', header: 'Order', cell: (row) => row.name },
            { key: 'place', header: 'Collection point', cell: (row) => row.place },
            { key: 'joined', header: 'Demand', cell: (row) => row.joined },
            { key: 'status', header: 'Stage', cell: (row) => row.status },
          ]}
        />
      </DashboardPanel>
    </Dashboard>
  </WorkspaceLayout>
)

const tabs = (current: string): NavLink[] => [
  { label: 'Home', href: '?screen=app', icon: <Icon name="home" size={24} /> },
  { label: 'Orders', href: '?screen=app#orders', icon: <Icon name="orders" size={24} /> },
  { label: 'Savings', href: '?screen=app#savings', icon: <Icon name="chart" size={24} /> },
  { label: 'You', href: '?screen=app#you', icon: <Icon name="person" size={24} /> },
].map((t) => ({ ...t, current: t.label === current }))

const PhoneApp = () => (
  <AppLayout title="Your orders" trailing={<IconButton label="Search" icon={<Icon name="search" />} />} tabs={tabs('Orders')}>
    <Stack>
      {rice(<a className={buttonClass({ block: true })} href="?screen=app-order">Join this order</a>, 2)}
      {oil(<Button block variant="secondary">Show my collection code</Button>, 2)}
    </Stack>
  </AppLayout>
)

const PhoneOrder = () => (
  <AppLayout title="Basmati rice" leading={<IconButton label="Back" icon={<Icon name="back" />} onClick={() => history.back()} />} dock={<Button block>Agree and join, £28.40</Button>}>
    <Stack>
      <Card><Details items={[{ term: 'Bags', value: '2' }, { term: 'Price each', value: '£14.20' }, { term: 'Total if it goes ahead', value: '£28.40' }]} /></Card>
      <Notice>You are charged only if 50 people join.</Notice>
      <Card><Steps current={0} items={[{ title: 'Forming', detail: '16 more needed' }, { title: 'Supplier prepares it' }, { title: 'Collect at Elm Road Hall' }]} /></Card>
    </Stack>
  </AppLayout>
)

export const SCREENS: Record<string, { title: string; phone?: boolean; render: () => ReactNode }> = {
  home: { title: 'Public page: header, body, footer', render: Home },
  signin: { title: 'Sign in', render: SignIn },
  signup: { title: 'Sign up', render: SignUp },
  workspace: { title: 'Admin and business workspace', render: Workspace },
  community: { title: 'Glossy community workspace', render: Community },
  app: { title: 'Phone app, tab screen', phone: true, render: PhoneApp },
  'app-order': { title: 'Phone app, step in a flow', phone: true, render: PhoneOrder },
  code: { title: 'Sign-in code', phone: true, render: Code },
  'signin-error': { title: 'Sign in, with an error', phone: true, render: SignInError },
}
