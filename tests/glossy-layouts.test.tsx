import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { AppLayout, AuthLayout, Hero, SiteLayout, WorkspaceLayout } from '../src/index.js'

describe('shared glossy layouts', () => {
  it.each([
    ['mint', <SiteLayout header={null} footer={null}><Hero title="Public site" /></SiteLayout>],
    ['violet', <WorkspaceLayout name="Workspace" brand="LifeKeel" groups={[]}><h1>Workspace</h1></WorkspaceLayout>],
    ['sky', <AppLayout title="Phone app">Orders</AppLayout>],
    ['peach', <AuthLayout title="Sign in" brand="LifeKeel">Form</AuthLayout>],
  ])('applies the %s design to the full page by default', (accent, layout) => {
    render(layout)
    expect(screen.getByRole('main').closest('.lk-page')).toHaveClass('lk-glossy')
    expect(screen.getByRole('main').closest('.lk-page')).toHaveAttribute('data-accent', accent)
  })

  it('lets a workspace select an accent without changing its layout', () => {
    render(<WorkspaceLayout accent="sky" name="Operations" brand="LifeKeel" groups={[]}><h1>Operations</h1></WorkspaceLayout>)
    expect(screen.getByRole('main').closest('.lk-page')).toHaveAttribute('data-accent', 'sky')
    expect(screen.getByRole('heading', { name: 'Operations' })).toBeVisible()
  })
})
