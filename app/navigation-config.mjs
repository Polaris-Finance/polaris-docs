import { ORGANIZATION_URL } from './site-config.mjs'

export const EXTERNAL_LINKS = Object.freeze({
  website: ORGANIZATION_URL,
  testnetApp: 'https://testnet.polaris.finance/',
  github: 'https://github.com/Polaris-Finance',
  x: 'https://x.com/polarisfnd'
})

/* Icon tones. Each nav group carries a hue, folders may override it, and pages
   inherit from the nearest ancestor. The icon glyph still carries the meaning —
   colour is decorative, so this does not encode meaning in colour alone. */

export const NAV_TONES = Object.freeze(['gold', 'blue', 'violet', 'teal', 'green', 'rust'])

export const NAVIGATION_GROUPS = [
  {
    id: 'introduction',
    type: 'group',
    label: 'Introduction',
    tone: 'gold',
    children: [
      {
        id: 'docs-home',
        type: 'page',
        metaKey: 'index',
        label: 'Overview',
        route: '/',
        icon: 'ph:house-simple',
        theme: { copyPage: false, pagination: false },
        kind: 'concept'
      },
      page('polaris-101', 'polaris-101', 'Polaris 101', '/polaris-101', 'ph:book-open-text'),
      {
        id: 'overview',
        type: 'folder',
        metaKey: 'overview',
        label: 'Foundation',
        routePrefix: '/overview',
        icon: 'ph:star-four',
        children: [
          page('manifesto', 'manifesto', 'Manifesto', '/overview/manifesto', 'ph:scroll'),
          page('why-peth', 'why-peth', 'Why pETH', '/overview/why-peth', 'ph:diamond'),
          page('vision', 'vision', 'Vision', '/overview/vision', 'Telescope')
        ]
      }
    ]
  },
  {
    id: 'protocol',
    type: 'group',
    label: 'Protocol',
    tone: 'violet',
    children: [
      {
        id: 'core-assets',
        type: 'folder',
        metaKey: 'core-assets',
        label: 'Core Assets',
        routePrefix: '/core-assets',
        icon: 'Coins',
        tone: 'blue',
        children: [
          page('peth', 'peth', 'pETH', '/core-assets/peth', 'asset:peth'),
          page('usdp', 'usdp', 'USDp', '/core-assets/usdp', 'asset:usdp'),
          page('goldp', 'goldp', 'GOLDp', '/core-assets/goldp', 'asset:goldp'),
          page('polar', 'polar', 'POLAR', '/core-assets/polar', 'asset:polar'),
          page('fpeth', 'fpeth', 'fpETH', '/core-assets/fpeth', 'asset:fpeth'),
          page('vpeth-asset', 'vpeth', 'vpETH', '/core-assets/vpeth', 'asset:vpeth')
        ]
      },
      {
        id: 'architecture',
        type: 'folder',
        metaKey: 'architecture',
        label: 'Core Architecture',
        routePrefix: '/architecture',
        icon: 'ph:cube',
        children: [
          page(
            'bonding-curve',
            'bonding-curve',
            'Bonding Curve',
            '/architecture/bonding-curve',
            'ph:chart-line'
          ),
          page(
            'passet-minting',
            'passet-minting',
            'pAsset Minting',
            '/architecture/passet-minting',
            'SlidersHorizontal'
          ),
          page(
            'passet-markets',
            'passet-markets',
            'pAsset Markets',
            '/architecture/passet-markets',
            'ph:storefront'
          ),
          page('earn-pools', 'earn-pools', 'Earn Pools', '/architecture/earn-pools', 'Vault'),
          page(
            'reserve-loans',
            'reserve-loans',
            'Floor Loans',
            '/architecture/reserve-loans',
            'ph:hand-coins'
          ),
          page(
            'stewardship',
            'stewardship',
            'Stewardship',
            '/architecture/stewardship',
            'ph:scales'
          ),
          page('flows', 'flows', 'Flows', '/architecture/flows', 'ph:flow-arrow'),
          page(
            'tokenomics',
            'tokenomics',
            'Tokenomics',
            '/architecture/tokenomics',
            'ph:chart-pie-slice'
          )
        ]
      },
      {
        id: 'design',
        type: 'folder',
        metaKey: 'design',
        label: 'Protocol Mechanics',
        routePrefix: '/design',
        icon: 'Cog',
        tone: 'teal',
        children: [
          page('fee-router', 'fee-router', 'Fee Router', '/design/fee-router', 'ph:path'),
          page(
            'revenue-model',
            'revenue-model',
            'Revenue Model',
            '/design/revenue-model',
            'ph:currency-circle-dollar'
          ),
          page(
            'adaptive-peg-defence',
            'adaptive-peg-defence',
            'Adaptive Peg Defense',
            '/design/adaptive-peg-defence',
            'ShieldCheck'
          ),
          page(
            'spike-and-decay-fees',
            'spike-and-decay-fees',
            'Spike-and-Decay Pricing',
            '/design/spike-and-decay-fees',
            'ph:pulse'
          ),
          page(
            'interest-rates',
            'interest-rates',
            'Interest Rates',
            '/design/interest-rates',
            'ph:percent'
          ),
          page(
            'conversions',
            'conversions',
            'Conversions',
            '/design/conversions',
            'ph:arrows-clockwise'
          ),
          page('liquidations', 'liquidations', 'Liquidations', '/design/liquidations', 'ph:gavel'),
          page('oracles', 'oracles', 'Oracles', '/design/oracles', 'ph:broadcast'),
          page(
            'defensive-mode',
            'defensive-mode',
            'Defensive Mode',
            '/design/defensive-mode',
            'ph:shield-warning'
          ),
          page(
            'recovery-mode',
            'recovery-mode',
            'Recovery Mode',
            '/design/recovery-mode',
            'ph:lifebuoy'
          )
        ]
      }
    ]
  },
  {
    id: 'use-polaris',
    type: 'group',
    label: 'Use Polaris',
    tone: 'green',
    children: [
      {
        id: 'testnet',
        type: 'folder',
        metaKey: 'testnet',
        label: 'Testnet Guide',
        routePrefix: '/testnet',
        icon: 'ph:play-circle',
        children: [
          page(
            'dashboard',
            'dashboard',
            'Dashboard',
            '/testnet/dashboard',
            'ph:squares-four',
            'app'
          ),
          page('guide', 'guide', 'Guide', '/testnet/guide', 'ph:map-trifold', 'app'),
          page('swap', 'swap', 'Swap', '/testnet/swap', 'ph:arrows-left-right', 'app'),
          page('mint', 'mint', 'Mint', '/testnet/mint', 'Stamp', 'app'),
          page(
            'reserve-loan',
            'reserve-loan',
            'Floor Loan',
            '/testnet/reserve-loan',
            'ph:hand-coins',
            'app'
          ),
          page('earn', 'earn', 'Earn', '/testnet/earn', 'ph:trend-up', 'app'),
          page('split', 'split', 'Split', '/testnet/split', 'ph:arrows-split', 'app'),
          page('spolar', 'sPOLAR', 'sPOLAR', '/testnet/sPOLAR', 'ph:check-square-offset', 'app'),
          page('liquidity', 'liquidity', 'Liquidity', '/testnet/liquidity', 'ph:drop', 'app'),
          page('vpeth-testnet', 'vpeth', 'vpETH', '/testnet/vpeth', 'ph:seal-check', 'app'),
          page(
            'advanced',
            'advanced',
            'Advanced',
            '/testnet/advanced',
            'ph:sliders-horizontal',
            'app'
          ),
          page('analytics', 'analytics', 'Analytics', '/testnet/analytics', 'ph:chart-bar', 'app')
        ]
      }
    ]
  },
  {
    id: 'reference',
    type: 'group',
    label: 'Security',
    tone: 'rust',
    children: [
      {
        id: 'risks',
        type: 'folder',
        metaKey: 'risks',
        label: 'Risks',
        routePrefix: '/risks',
        icon: 'ph:shield',
        children: [
          page('risks-overview', 'index', 'Overview', '/risks', 'ph:warning', 'reference'),
          page(
            'security-properties',
            'security-properties',
            'Security Guarantees',
            '/risks/security-properties',
            'ph:shield-check',
            'reference'
          )
        ]
      }
    ]
  }
]

export const FOOTER_LINKS = [
  { type: 'external', label: 'Website', href: EXTERNAL_LINKS.website },
  { type: 'artifact', label: 'LLMs.txt', href: '/llms.txt' },
  { type: 'external', label: 'GitHub', href: EXTERNAL_LINKS.github, icon: 'github' },
  { type: 'external', label: 'X', href: EXTERNAL_LINKS.x, icon: 'x' }
]

function page(id, metaKey, label, route, icon, kind = 'concept') {
  return { id, type: 'page', metaKey, label, route, icon, kind }
}

function walk(nodes, visit, ancestors = []) {
  for (const node of nodes) {
    if (visit(node, ancestors) === false) return false
    if (node.children && walk(node.children, visit, [...ancestors, node]) === false) return false
  }
  return true
}

export function allNavigationNodes() {
  const nodes = []
  walk(NAVIGATION_GROUPS, (node) => nodes.push(node))
  return nodes
}

export function allPageNodes() {
  return allNavigationNodes().filter((node) => node.type === 'page')
}

export function allVisiblePageNodes() {
  return allPageNodes().filter((node) => node.display !== 'hidden')
}

export function findNodeById(id) {
  return allNavigationNodes().find((node) => node.id === id) ?? null
}

export function findPageByRoute(route) {
  const normalized = normalizeRoute(route)
  return allPageNodes().find((node) => node.route === normalized) ?? null
}

export function findTrailByRoute(route) {
  const normalized = normalizeRoute(route)
  let result = []
  walk(NAVIGATION_GROUPS, (node, ancestors) => {
    if (node.type === 'page' && node.route === normalized) {
      result = [...ancestors, node]
      return false
    }
    return true
  })
  return result
}

export function navigationSectionForRoute(route) {
  const trail = findTrailByRoute(route)
  const folder = [...trail].reverse().find((node) => node.type === 'folder')
  return folder?.label ?? trail.find((node) => node.type === 'group')?.label ?? 'Introduction'
}

export function navigationKindForRoute(route) {
  return findPageByRoute(route)?.kind ?? 'concept'
}

export function metaEntriesForDirectory(directory = '/') {
  const normalized = normalizeRoute(directory)
  if (normalized === '/') {
    return NAVIGATION_GROUPS.flatMap((group) => [
      { type: 'separator', metaKey: `---${group.id}`, label: group.label },
      ...group.children.map((child) => withInheritedTone(child, group.tone))
    ])
  }

  const folder = allNavigationNodes().find(
    (node) => node.type === 'folder' && node.routePrefix === normalized
  )
  if (!folder) return []
  return folder.children.map((child) => withInheritedTone(child, toneForNodeId(folder.id)))
}

function withInheritedTone(node, parentTone) {
  return node.tone ? node : { ...node, tone: parentTone }
}

/* Nearest-ancestor tone lookup. Groups always carry a tone and folders may
   override it, so a page inherits whichever sits closest to it. */

export function toneForRoute(route) {
  const normalized = normalizeRoute(route)
  return resolveTone((node) => node.type === 'page' && node.route === normalized)
}

export function toneForNodeId(id) {
  return resolveTone((node) => node.id === id)
}

function resolveTone(matches) {
  let tone = null

  walk(NAVIGATION_GROUPS, (node, ancestors) => {
    if (!matches(node)) return true
    // walk() hands back ancestors outermost-first, so the last tone wins.
    tone = [...ancestors, node].reduce((current, entry) => entry.tone ?? current, null)
    return false
  })

  return tone ?? 'gold'
}

export function routeBelongsToNode(route, node) {
  const normalized = normalizeRoute(route)
  if (node.type === 'page') return node.route === normalized
  let belongs = false
  walk(node.children ?? [], (child) => {
    if (child.type === 'page' && child.route === normalized) {
      belongs = true
      return false
    }
    return true
  })
  return belongs
}

export function normalizeRoute(route = '/') {
  const path = route.split('#')[0].split('?')[0]
  if (!path || path === '/') return '/'
  return `/${path.replace(/^\/+|\/+$/g, '')}`
}
