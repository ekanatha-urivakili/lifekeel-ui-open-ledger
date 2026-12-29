import { fireEvent, render, screen } from '@testing-library/react'
import axe from 'axe-core'
import { renderToString } from 'react-dom/server'
import { describe, expect, it, vi } from 'vitest'
import * as examples from '../catalogue/examples.js'
import { SCREENS } from '../catalogue/screens.js'
import { Button, CodeForm, DataTable, Dialog, OrderProgress, PasswordField, Quantity, RadioGroup, SignInForm, SignUpForm, SiteHeader, Tabs, TextField } from '../src/index.js'

async function violations(el: Element) {
  // jsdom does no layout, so contrast is checked from the tokens instead.
  const result = await axe.run(el, { rules: { 'color-contrast': { enabled: false } } })
  return result.violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.html).join(' | ')}`)
}

describe('accessibility', () => {
  it.each(Object.entries(examples))('example %s has no axe violations', async (_, Demo) => {
    const { container } = render(<Demo />)
    expect(await violations(container)).toEqual([])
  })
  it.each(Object.entries(SCREENS))('screen %s has no axe violations and renders on the server', async (_, s) => {
    const Screen = s.render
    const { container } = render(<Screen />)
    expect(await violations(container)).toEqual([])
    expect(renderToString(<Screen />)).toContain('id="main"')
  })
})

describe('fields', () => {
  it('ties label, hint and error to the input', () => {
    render(<TextField label="Price" hint="In pounds" error="Enter a price" />)
    const input = screen.getByLabelText('Price')
    expect(input).toBeInvalid()
    expect(input).toHaveAccessibleDescription('In pounds Enter a price')
  })
  it('shows and hides a password', () => {
    render(<PasswordField label="Password" />)
    const input = screen.getByLabelText('Password')
    expect(input).toHaveAttribute('type', 'password')
    fireEvent.click(screen.getByRole('button', { name: 'Show password' }))
    expect(input).toHaveAttribute('type', 'text')
  })
  it('reports the chosen radio', () => {
    const onValueChange = vi.fn()
    render(<RadioGroup name="r" label="Who" options={[{ value: 'a', label: 'A' }, { value: 'b', label: 'B' }]} onValueChange={onValueChange} />)
    fireEvent.click(screen.getByLabelText('B'))
    expect(onValueChange).toHaveBeenCalledWith('b')
  })
  it('keeps a quantity within its limits', () => {
    const onValueChange = vi.fn()
    render(<Quantity label="Bags" name="bags" defaultValue={5} max={6} onValueChange={onValueChange} />)
    const input = screen.getByLabelText('Bags')
    fireEvent.click(screen.getByRole('button', { name: 'More: Bags' }))
    expect(input).toHaveValue('6')
    expect(screen.getByRole('button', { name: 'More: Bags' })).toBeDisabled()
    fireEvent.change(input, { target: { value: '40' } })
    expect(onValueChange).not.toHaveBeenCalledWith(40)
    fireEvent.blur(input)
    expect(input).toHaveValue('6')
    fireEvent.change(input, { target: { value: '' } })
    fireEvent.blur(input)
    expect(input).toHaveValue('1')
  })
})

describe('behaviour', () => {
  it('a loading button cannot be pressed twice', () => {
    const onClick = vi.fn()
    render(<Button loading loadingLabel="Joining" onClick={onClick}>Join</Button>)
    fireEvent.click(screen.getByRole('button', { name: 'Joining' }))
    expect(onClick).not.toHaveBeenCalled()
  })
  it('a button does not submit a form unless asked', () => {
    render(<Button>Plain</Button>)
    expect(screen.getByRole('button')).toHaveAttribute('type', 'button')
  })
  it('says how many more are needed, and never goes negative', () => {
    const { rerender } = render(<OrderProgress joined={34} needed={50} />)
    expect(screen.getByRole('progressbar')).toHaveAttribute('aria-valuetext', '34 of 50 joined. 16 more needed.')
    rerender(<OrderProgress joined={52} needed={50} />)
    expect(screen.getByText('Minimum met')).toBeVisible()
    expect(screen.getByRole('progressbar')).toHaveAttribute('aria-valuenow', '50')
  })
  it('moves between tabs with the arrow keys', () => {
    render(<Tabs label="Views" items={[{ id: 'a', label: 'A', content: 'First' }, { id: 'b', label: 'B', content: 'Second' }]} />)
    fireEvent.keyDown(screen.getByRole('tab', { name: 'A' }), { key: 'ArrowRight' })
    expect(screen.getByRole('tab', { name: 'B' })).toHaveFocus()
    expect(screen.getByText('Second')).toBeVisible()
    expect(screen.getByText('First')).not.toBeVisible()
  })
  it('closes a dialog once per press', () => {
    const onClose = vi.fn()
    render(<Dialog open onClose={onClose} title="Leave?">Body</Dialog>)
    fireEvent.click(screen.getByRole('button', { name: 'Close' }))
    expect(onClose).toHaveBeenCalledTimes(1)
  })
  it('names table rows and shows an empty message', () => {
    const columns = [{ key: 'n', header: 'Order', cell: (r: { n: string }) => r.n }]
    const { rerender } = render(<DataTable caption="Orders" columns={columns} rows={[{ n: 'Rice' }]} rowKey={(r) => r.n} />)
    expect(screen.getByRole('rowheader', { name: 'Rice' })).toBeVisible()
    rerender(<DataTable caption="Orders" columns={columns} rows={[]} rowKey={(r) => r.n} />)
    expect(screen.getByText('Nothing to show yet.')).toBeVisible()
  })
  it('uses the link component it is given', () => {
    const Link = ({ href, children }: { href: string; children: React.ReactNode }) => <a href={`/app${href}`}>{children}</a>
    render(<SiteHeader brand="B" links={[{ href: '/trust', label: 'Trust' }]} linkAs={Link} />)
    expect(screen.getAllByText('Trust')[0]?.closest('a')).toHaveAttribute('href', '/app/trust')
  })
})

describe('login and signup', () => {
  it('sends email and password', () => {
    const seen = vi.fn()
    render(<SignInForm onSubmit={(e) => { e.preventDefault(); seen(Object.fromEntries(new FormData(e.currentTarget))) }}><input type="hidden" name="portal" value="household" /></SignInForm>)
    fireEvent.change(screen.getByLabelText('Email address'), { target: { value: 'sam@example.com' } })
    fireEvent.change(screen.getByLabelText('Password'), { target: { value: 'example words' } })
    fireEvent.click(screen.getByRole('button', { name: 'Sign in' }))
    expect(seen).toHaveBeenCalledWith({ portal: 'household', email: 'sam@example.com', password: 'example words' })
  })
  it('leaves out the password when a code is sent instead', () => {
    render(<SignInForm method="code" />)
    expect(screen.queryByLabelText('Password')).toBeNull()
    expect(screen.getByRole('button', { name: 'Email me a code' })).toBeVisible()
  })
  it('announces a failed sign-in', () => {
    render(<SignInForm error="Those do not match." />)
    expect(screen.getByRole('alert')).toHaveTextContent('Those do not match.')
  })
  it('lets phones fill in the code and password managers save a new password', () => {
    render(<><CodeForm email="sam@example.com" /><SignUpForm terms="I agree" /></>)
    expect(screen.getByLabelText('Sign-in code')).toHaveAttribute('autocomplete', 'one-time-code')
    expect(screen.getByLabelText('Password')).toHaveAttribute('autocomplete', 'new-password')
  })
})
