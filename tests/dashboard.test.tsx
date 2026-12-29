import { render, screen, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { Dashboard, DashboardColumns, DashboardHero, DashboardMetrics, DashboardPanel, Icon, WorkspaceLayout, buttonClass } from '../src/index.js'

describe('dashboard foundation', () => {
  it('renders an accessible workspace from caller-provided display data and links', () => {
    render(
      <WorkspaceLayout appearance="glossy" brand="LifeKeel" name="Community" groups={[]}>
        <Dashboard>
          <DashboardHero title="Eastside Neighbours" greeting="Welcome back, Rosa" status="Sample data"
            actions={<a className={buttonClass()} href="/demand">View demand</a>} />
          <DashboardMetrics title="Community snapshot" metrics={[
            { label: 'Groups convened', value: '6', hint: 'Across your community', tone: 'violet', icon: 'people' },
          ]} />
          <DashboardColumns>
            <DashboardPanel title="Needs your attention">Record a delivery.</DashboardPanel>
            <DashboardPanel title="Weekly summary" tinted>Two orders are forming.</DashboardPanel>
          </DashboardColumns>
          <DashboardPanel title="Recent activity" action={<a href="/orders">All orders <Icon name="arrowRight" /></a>}>
            No recent orders.
          </DashboardPanel>
        </Dashboard>
      </WorkspaceLayout>,
    )

    expect(screen.getByRole('main').closest('.lk-workspace')).toHaveClass('lk-workspace-glossy')
    expect(screen.getByRole('heading', { level: 1, name: 'Eastside Neighbours' })).toBeVisible()
    expect(screen.getByText('Sample data')).toBeVisible()
    expect(screen.getByRole('link', { name: 'View demand' })).toHaveAttribute('href', '/demand')
    const snapshot = screen.getByRole('region', { name: 'Community snapshot' })
    expect(within(snapshot).getByRole('listitem')).toHaveAttribute('data-tone', 'violet')
    expect(within(snapshot).getByText('6')).toBeVisible()
    expect(screen.getByRole('region', { name: 'Needs your attention' })).toHaveTextContent('Record a delivery.')
    expect(screen.getByRole('link', { name: 'All orders' })).toHaveAttribute('href', '/orders')
  })

  it('offers distinct decorative artwork without adding an accessible image', () => {
    const { container, rerender } = render(<DashboardHero title="Community" />)
    expect(container.querySelector('.lk-glass-art')).toHaveAttribute('aria-hidden', 'true')
    rerender(<DashboardHero title="Operations" artworkStyle="bars" />)
    expect(container.querySelector('.lk-glass-art')).toBeNull()
    expect(container.querySelector('.lk-glass-chart')).toHaveAttribute('aria-hidden', 'true')
    rerender(<DashboardHero title="Orders" artwork={false} />)
    expect(container.querySelector('.lk-glass-chart')).toBeNull()
  })
})
