import Link from 'next/link'
import { ChevronRight } from 'lucide-react'
import { pathWithBase } from '../app/site-config.mjs'
import { Glyph } from './icons/Glyph.js'
import { TEXTURE, TEXTURE_WITH_DEFS } from './landing-texture.js'

const entryPoints = [
  {
    label: 'Polaris 101',
    description: 'An intro to the ecosystem',
    route: '/polaris-101',
    glyph: 'BookOpen',
    tone: 'gold'
  },
  {
    label: 'The Foundation',
    description: 'Learn about the principles',
    route: '/overview/manifesto',
    glyph: 'Compass',
    tone: 'gold'
  },
  {
    label: 'Core Assets',
    description: 'Explore each asset',
    route: '/core-assets/peth',
    glyph: 'Coins',
    tone: 'blue'
  },
  {
    label: 'Core Architecture',
    description: 'Understand the structure',
    route: '/architecture/bonding-curve',
    glyph: 'Network',
    tone: 'violet'
  },
  {
    label: 'Protocol Mechanics',
    description: 'Learn how the system works',
    route: '/design/fee-router',
    glyph: 'Cog',
    tone: 'teal'
  },
  {
    label: 'Risks',
    description: 'Review guarantees and risks',
    route: '/risks',
    glyph: 'ShieldAlert',
    tone: 'rust'
  },
  {
    label: 'Use Polaris',
    description: 'Learn about testnet',
    route: '/testnet/guide',
    glyph: 'FlaskConical',
    tone: 'green'
  }
]

function LandingCard({ item }) {
  const { label, description, route, glyph, tone } = item

  return (
    <Link className={`pl-docs-card-link pl-motion pl-icon-tone-${tone}`} href={pathWithBase(route)}>
      <span className="pl-docs-link-icon">
        <Glyph name={glyph} size={32} />
      </span>
      <span className="pl-docs-link-copy">
        <strong className="pl-docs-card-title">
          {label}
          <ChevronRight aria-hidden="true" className="pl-docs-title-chevron" />
        </strong>
        <span>{description}</span>
      </span>
    </Link>
  )
}

function FeaturedLandingCard({ item }) {
  const { label, description, route } = item

  return (
    <Link className="pl-docs-card-link pl-docs-featured-card" href={pathWithBase(route)}>
      <span className="pl-docs-featured-copy">
        <h2 className="pl-docs-card-title">
          {label}
          <ChevronRight aria-hidden="true" className="pl-docs-title-chevron" />
        </h2>
        <p>{description}</p>
      </span>
      <span
        className="pl-tex"
        aria-hidden="true"
        dangerouslySetInnerHTML={{ __html: TEXTURE_WITH_DEFS }}
      />
    </Link>
  )
}

// The Academy is a static site served from public/academy, so a plain link
// (not next/link) loads it as a full page.
function AcademyCard() {
  return (
    <a
      className="pl-docs-card-link pl-docs-featured-card pl-academy-card"
      href={pathWithBase('/academy/')}
    >
      <span className="pl-docs-featured-copy">
        <h2 className="pl-docs-card-title">
          Polaris Academy
          <ChevronRight aria-hidden="true" className="pl-docs-title-chevron" />
        </h2>
        <p>
          Once you know the theory behind each mechanism, the Academy lets you practice how they
          all work together
        </p>
      </span>
      <span className="pl-tex" aria-hidden="true" dangerouslySetInnerHTML={{ __html: TEXTURE }} />
    </a>
  )
}

export function DocsLanding() {
  const [featuredEntryPoint, ...entryPointCards] = entryPoints

  return (
    <nav className="pl-docs-home" aria-label="Explore Polaris documentation">
      <div className="pl-docs-entry-grid">
        <FeaturedLandingCard item={featuredEntryPoint} />
        <AcademyCard />
        {entryPointCards.map((item) => (
          <LandingCard key={item.route} item={item} />
        ))}
      </div>
    </nav>
  )
}
