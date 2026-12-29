// Sample content for the dashboard mockup. All of it is made up.
const m = (id, label, icon, type, text, extra = {}) => ({ id, label, icon, type, text, ...extra })
const r = (name, detail, meta, amount, status, actions) => ({ name, detail, meta, amount, status, actions })
const months = (values) => ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'].map((label, i) => [label, ...values[i]])

const ORDERS = [
  r('Basmati rice, 10 kg', 'Elm Road Hall', '34 of 50', '£482.80', 'Forming', [['Confirm', 'Confirmed']]),
  r('Olive oil, 5 L', 'Station Library', '40 of 40', '£1,120.00', 'Confirmed'),
  r('Washing powder, 6 kg', 'Park Centre', '25 of 30', '£287.50', 'Terms sent', [['Confirm', 'Confirmed']]),
  r('Oat milk, case of 12', 'Elm Road Hall', '22 of 20', '£330.00', 'Exception', [['Resolve', 'Confirmed']]),
]
const PAYMENTS = [
  r('Sam Example', 'Olive oil, 5 L', '2 Oct', '£28.00', 'Paid'),
  r('Priya Shah', 'Basmati rice, 10 kg', '30 Sep', '£28.40', 'Pending', [['Mark paid', 'Paid']]),
  r('Tom Reed', 'Washing powder, 6 kg', '29 Sep', '£11.50', 'Paid', [['Refund', 'Refunded']]),
  r('Ana Costa', 'Oat milk, case of 12', '28 Sep', '£15.00', 'Refunded'),
]
const NEEDS = [
  ['Basmati rice, 10 kg', 'Elm Road Hall', '£14.20', 34, 50, true],
  ['Olive oil, 5 L', 'Station Library', '£28.00', 40, 40, true],
  ['Washing powder, 6 kg', 'Park Centre', '£11.50', 25, 30, true],
  ['Nappies, size 4', 'Mill Lane School', '£17.90', 18, 40, true],
  ['Dry cat food, 8 kg', 'Park Centre', '£19.40', 9, 24, false],
  ['Toilet rolls, 48', 'Elm Road Hall', '£13.60', 52, 60, true],
]
const BARS = months([[8, 4], [12, 8], [10, 6], [22, 14], [30, 24], [34, 30], [42, 38], [28, 20], [16, 10], [12, 6], [14, 9], [11, 7]])
const SETTINGS = [
  ['Order updates', 'A message when an order reaches its minimum.', true],
  ['Weekly summary', 'A plain-language recap every Monday.', true],
  ['Show the assistant', 'Keep the assistant beside the page.', true],
  ['Marketing email', 'News about new features.', false],
]

export const ROLES = {
  workspace: {
    name: 'Operations', user: ['Sam Example', 'Operations lead'], settings: SETTINGS,
    quick: ['Needs a decision', 'Review tasks', 'tasks'],
    notes: [['Oat milk is over its supplier limit', 'tasks'], ['2 orders close this week', 'orders'], ['1 payment is pending', 'payments']],
    menu: [
      m('overview', 'Dashboard', 'grid', 'overview', 'Track orders, payments and demand.'),
      m('orders', 'Orders', 'orders', 'list', 'Every order in progress. Confirm or resolve them here.', { title: 'All orders', rows: ORDERS, badge: 4 }),
      m('payments', 'Payments', 'card', 'list', 'Collections, open balances and refunds.', { title: 'All payments', rows: PAYMENTS }),
      m('analytics', 'Analytics', 'chart', 'analytics', 'Trends and breakdowns. Change a filter and every figure follows.'),
      m('catalogue', 'Order catalogue', 'box', 'cards', 'What members can join. Pause one to hide it.', { items: NEEDS }),
      m('deliveries', 'Deliveries', 'truck', 'list', 'What is due at each collection point.', { title: 'Deliveries', rows: [r('Olive oil, 5 L', 'Station Library', '3 Oct', '40 packs', 'On the way', [['Received', 'Delivered']]), r('Toilet rolls, 48', 'Elm Road Hall', '6 Oct', '52 packs', 'Scheduled'), r('Basmati rice, 10 kg', 'Elm Road Hall', '24 Sep', '48 bags', 'Delivered')] }),
      m('accounts', 'Accounts', 'people', 'list', 'Communities and suppliers on LifeKeel.', { title: 'Accounts', rows: [r('Eastside Neighbours', 'Community', '8 households', '', 'Active'), r('Green Grocer Co', 'Supplier', '3 products', '', 'Active'), r('Mill Lane School', 'Collection point', 'Invited 1 Oct', '', 'Invited')] }),
      m('tasks', 'Tasks and approvals', 'check', 'tasks', 'Changes waiting for a decision.', { badge: 3, items: [['Ask supplier for 2 more oat milk cases', '22 joined, agreed limit is 20'], ['Refund for Ana Costa', 'Requested yesterday, £15.00'], ['Move nappies order to 16 October', 'Requested by Mill Lane School']] }),
      m('settings', 'Settings', 'settings', 'settings', 'Notifications and the assistant.', { tool: true }),
    ],
    overview: {
      feature: { title: 'Open order value', period: 'This week', kicker: 'Across four open orders', value: '£2,220', chips: [['Units committed', '121'], ['Closing soon', '2']] },
      people: { title: 'Households', text: 'Households joining this year', value: '1,288', chips: [['Per order', '32'], ['Biggest', '52']], stats: [['Elm Road', '486'], ['Station', '402'], ['Park', '400']] },
      gauge: { value: '74', text: 'Percent of orders that reached their minimum', chips: [['Orders run', '46'], ['Fell short', '12']], percent: 74, foot: 'Target 80%' },
      bars: { title: 'Orders and collections', series: ['Confirmed', 'Forming'], data: BARS },
      mix: { title: 'Category mix', text: 'Food leads this year.', columns: [['Food', 52], ['Household', 33], ['Baby', 15]] },
      recent: { title: 'Recent payments', rows: PAYMENTS },
    },
  },
  community: {
    name: 'Community', user: ['Rosa Delgado', 'Organiser'], settings: SETTINGS,
    quick: ['Gather demand', 'See group needs', 'needs'],
    notes: [['Confirm the olive oil delivery', 'tasks'], ['Basmati rice needs 16 more', 'needs']],
    menu: [
      m('overview', 'Dashboard', 'grid', 'overview', 'Eastside Neighbours Network. Welcome back, Rosa.'),
      m('needs', 'Group needs', 'box', 'cards', 'What your community is gathering demand for.', { items: NEEDS }),
      m('orders', 'Orders', 'orders', 'list', 'Shared orders your community has joined.', { title: 'Community orders', rows: ORDERS.map((o) => ({ ...o, actions: [] })) }),
      m('analytics', 'Analytics', 'chart', 'analytics', 'Trends and breakdowns. Change a filter and every figure follows.'),
      m('households', 'Households', 'people', 'list', 'Counted, never named.', { title: 'Streets', rows: [r('Elm Road', 'Street group', '3 households', '', 'Active'), r('Station Terrace', 'Street group', '3 households', '', 'Active'), r('Park View', 'Street group', '2 households', '', 'Invited')] }),
      m('tasks', 'Tasks and approvals', 'check', 'tasks', 'Steps waiting on you.', { badge: 1, items: [['Confirm delivery received', 'Olive oil at Station Library']] }),
      m('settings', 'Settings', 'settings', 'settings', 'Notifications and the assistant.', { tool: true }),
    ],
    overview: {
      feature: { title: 'Units gathered', period: 'This month', kicker: 'Across all your groups', value: '118', chips: [['Groups', '6'], ['Waiting on you', '1']] },
      people: { title: 'Households', text: 'Household joins this year', value: '214', chips: [['Per group', '3'], ['Streets', '3']], stats: [['Elm Road', '92'], ['Station', '71'], ['Park', '51']] },
      gauge: { value: '68', text: 'Percent of your groups that reached their minimum', chips: [['Groups run', '22'], ['Fell short', '7']], percent: 68, foot: 'Target 75%' },
      bars: { title: 'Demand by month', series: ['Confirmed', 'Forming'], data: BARS },
      mix: { title: 'What you buy', text: 'Food is most of your demand.', columns: [['Food', 61], ['Household', 27], ['Baby', 12]] },
      recent: { title: 'Recent activity', rows: ORDERS.map((o) => ({ ...o, actions: [] })) },
    },
  },
  app: {
    name: 'Your orders', user: ['Sam Example', 'Household'], settings: SETTINGS, tabs: true,
    quick: ['Find something to buy', 'Browse orders', 'orders'],
    notes: [['Your olive oil is ready on 3 October', 'overview'], ['Basmati rice needs 16 more', 'orders']],
    menu: [
      m('overview', 'Home', 'grid', 'overview', 'Your orders and savings.'),
      m('orders', 'Orders', 'box', 'cards', 'Orders you can join. Turn one off to stop seeing it.', { items: NEEDS }),
      m('payments', 'Payments', 'card', 'list', 'What you have paid and been refunded.', { title: 'Your payments', rows: PAYMENTS.map((p) => ({ ...p, name: p.detail, detail: 'Card', actions: [] })) }),
      m('analytics', 'Analytics', 'chart', 'analytics', 'Your savings and spending over time.'),
      m('settings', 'You', 'settings', 'settings', 'Your notifications and preferences.', { tool: true }),
    ],
    overview: {
      feature: { title: 'You saved', period: 'Last 12 weeks', kicker: 'Compared with buying on your own', value: '£84', chips: [['Orders joined', '9'], ['Ready to collect', '1']] },
      people: { title: 'Items', text: 'Items bought this year', value: '126', chips: [['Per order', '3'], ['Biggest', '8']], stats: [['Food', '74'], ['Household', '39'], ['Baby', '13']] },
      gauge: { value: '68', text: 'Percent of the way to the rice minimum', chips: [['Joined', '34'], ['Needed', '50']], percent: 68, foot: '16 more' },
      bars: { title: 'Spending and savings', series: ['Spent', 'Saved'], data: BARS },
      mix: { title: 'Your basket', text: 'Mostly food.', columns: [['Food', 58], ['Household', 31], ['Baby', 11]] },
      recent: { title: 'Recent payments', rows: PAYMENTS.map((p) => ({ ...p, name: p.detail, detail: 'Card', actions: [] })) },
    },
  },
}
