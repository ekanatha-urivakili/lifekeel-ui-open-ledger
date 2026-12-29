// Each export is shown in the catalogue together with its own source text.
import { useState } from 'react'
import {
  Accordion, Badge, Button, buttonClass, Card, Checkbox, ChipNav, CodeField, DataTable, Details, Dialog, EmptyState, Grid, Icon, IconButton,
  Notice, OrderCard, OrderProgress, PasswordField, Price, Quantity, RadioGroup, Row, SearchField, Select, Skeleton, Spinner, Stack, Stat, Steps,
  Switch, Tabs, TextArea, TextField,
} from '../src/index.js'

export const Buttons = () => (
  <Row>
    <Button>Join this order</Button>
    <Button variant="secondary">See the terms</Button>
    <Button variant="quiet">Not now</Button>
    <Button variant="danger">Cancel order</Button>
  </Row>
)

export const ButtonStates = () => (
  <Row>
    <Button size="small">Small</Button>
    <Button loading loadingLabel="Joining…">Join</Button>
    <Button disabled>Closed</Button>
    <a className={buttonClass({ variant: 'secondary' })} href="#buttons">A link that looks like a button</a>
    <IconButton label="Search" icon={<Icon name="search" />} />
  </Row>
)

export const TextBoxes = () => (
  <Grid>
    <TextField label="Your name" autoComplete="name" />
    <TextField label="Pack size" suffix="kg" defaultValue="10" inputMode="decimal" hint="The size you usually buy." />
    <TextField label="Price you pay now" prefix="£" defaultValue="0" error="Enter a price above £0." />
    <PasswordField label="Password" autoComplete="off" defaultValue="example words" />
    <TextArea label="Anything we should know?" optional rows={3} />
    <CodeField hint="Six digits, sent by email." />
  </Grid>
)

export const Dropdown = () => (
  <Grid>
    <Select
      label="Collection point"
      placeholder="Choose one"
      options={[
        { value: 'elm', label: 'Elm Road Hall' },
        { value: 'station', label: 'Station Library' },
        { value: 'park', label: 'Park Centre (full)', disabled: true },
      ]}
    />
    <SearchField label="Search orders" />
  </Grid>
)

export const RadioButtons = () => (
  <Grid>
    <RadioGroup
      name="collect"
      label="Who will collect?"
      defaultValue="me"
      options={[{ value: 'me', label: 'I will' }, { value: 'neighbour', label: 'A neighbour', hint: 'They will need your code.' }]}
    />
    <RadioGroup
      name="as"
      label="I am joining as"
      look="cards"
      defaultValue="household"
      options={[{ value: 'household', label: 'A household' }, { value: 'supplier', label: 'A supplier' }]}
    />
  </Grid>
)

export const Choices = () => (
  <Grid>
    <Stack gap="small">
      <Checkbox label="Remind me on collection day" defaultChecked />
      <Checkbox label="I agree to the terms" error="Tick this to continue." />
    </Stack>
    <Stack gap="small">
      <Switch label="Email updates" hint="Saved straight away." defaultChecked />
      <Switch label="Text messages" />
    </Stack>
    <Quantity label="How many bags?" defaultValue={2} max={6} hint="Up to 6 per household." />
  </Grid>
)

export const Messages = () => (
  <Stack gap="small">
    <Notice title="Pre-launch">There are no live orders yet.</Notice>
    <Notice tone="success" title="You have joined">We will tell you when the minimum is met.</Notice>
    <Notice tone="warning" title="Closes tomorrow">4 more households are needed by 18:00.</Notice>
    <Notice tone="danger" title="Payment not taken">Your bank declined it. Try another card.</Notice>
    <Row gap="small">
      <Badge>Forming</Badge>
      <Badge tone="success">Confirmed</Badge>
      <Badge tone="warning">Terms sent</Badge>
      <Badge tone="danger">Exception</Badge>
    </Row>
  </Stack>
)

export const Loading = () => (
  <Grid>
    <Card><Skeleton /></Card>
    <Card><Spinner label="Checking orders" /></Card>
    <EmptyState title="No orders yet" action={<Button>Tell us what you buy</Button>}>When a shared order forms near you, it appears here.</EmptyState>
  </Grid>
)

export const Orders = () => (
  <Grid min={300}>
    <OrderCard
      title="Basmati rice, 10 kg"
      place="Collect at Elm Road Hall"
      price="£14.20"
      was="£19.00"
      saving="£4.80"
      joined={34}
      needed={50}
      status={<Badge>Forming</Badge>}
      action={<Button block>Join this order</Button>}
      condition="If 50 is not reached, nothing is bought and nobody pays."
    />
    <OrderCard
      title="Olive oil, 5 L"
      place="Collect at Station Library"
      price="£28.00"
      was="£36.50"
      saving="£8.50"
      joined={40}
      needed={40}
      status={<Badge tone="success">Confirmed</Badge>}
      action={<Button block variant="secondary">See your order</Button>}
    />
  </Grid>
)

export const Figures = () => (
  <Grid min={240}>
    <Card><Stat value="£2,220.30" label="Open order value" hint="4 orders" /></Card>
    <Card><Price amount="£14.20" per="a bag" was="£19.00" saving="£4.80" /></Card>
    <Card><OrderProgress joined={25} needed={30} /></Card>
  </Grid>
)

const ROWS = [
  { name: 'Basmati rice, 10 kg', joined: '34 of 50', value: '£482.80', status: <Badge>Forming</Badge> },
  { name: 'Olive oil, 5 L', joined: '40 of 40', value: '£1,120.00', status: <Badge tone="success">Confirmed</Badge> },
  { name: 'Washing powder, 6 kg', joined: '25 of 30', value: '£287.50', status: <Badge tone="warning">Terms sent</Badge> },
  { name: 'Oat milk, case of 12', joined: '22 of 20', value: '£330.00', status: <Badge tone="danger">Exception</Badge> },
]

export const Table = () => (
  <DataTable
    caption="Open orders"
    rows={ROWS}
    rowKey={(r) => r.name}
    columns={[
      { key: 'name', header: 'Order', cell: (r) => r.name },
      { key: 'joined', header: 'Joined', cell: (r) => r.joined, numeric: true },
      { key: 'value', header: 'Value', cell: (r) => r.value, numeric: true },
      { key: 'status', header: 'Status', cell: (r) => r.status },
    ]}
  />
)

export const DetailsAndSteps = () => (
  <Grid>
    <Card>
      <Details items={[{ term: 'Bags', value: '2' }, { term: 'Price each', value: '£14.20' }, { term: 'Total if it goes ahead', value: '£28.40' }]} />
    </Card>
    <Card>
      <Steps
        current={2}
        items={[
          { title: 'You joined', detail: 'Monday' },
          { title: 'Minimum met', detail: '50 of 50' },
          { title: 'Supplier is preparing it', detail: 'Expected Thursday' },
          { title: 'Ready to collect' },
        ]}
      />
    </Card>
  </Grid>
)

export const TabsAndChips = () => (
  <Stack gap="large">
    <Tabs
      label="Order views"
      items={[
        { id: 'forming', label: 'Forming', content: 'Two orders are forming near you.' },
        { id: 'collect', label: 'To collect', content: 'Olive oil is ready on Friday.' },
        { id: 'past', label: 'Past', content: 'Nothing here yet.' },
      ]}
    />
    <ChipNav label="Categories" links={[{ href: '#all', label: 'All', current: true }, { href: '#food', label: 'Food' }, { href: '#home', label: 'Household' }]} />
  </Stack>
)

export const Questions = () => (
  <Accordion
    items={[
      { title: 'What if not enough people join?', body: 'Nothing is bought and nobody pays.' },
      { title: 'When am I charged?', body: 'Only after you have seen and agreed the final price.' },
    ]}
  />
)

export const PopUp = () => {
  const [look, setLook] = useState<'dialog' | 'sheet' | null>(null)
  const close = () => setLook(null)
  return (
    <Row>
      <Button variant="secondary" onClick={() => setLook('dialog')}>Open dialog</Button>
      <Button variant="secondary" onClick={() => setLook('sheet')}>Open phone sheet</Button>
      <Dialog
        open={look !== null}
        look={look ?? 'dialog'}
        onClose={close}
        title="Leave this order?"
        actions={<><Button variant="danger" onClick={close}>Leave order</Button><Button variant="secondary" onClick={close}>Stay in</Button></>}
      >
        <p>The group will need one more household to reach the minimum. You will not be charged.</p>
      </Dialog>
    </Row>
  )
}
