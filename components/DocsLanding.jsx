import Link from 'next/link'
import { ChevronRight } from 'lucide-react'
import { pathWithBase } from '../app/site-config.mjs'
import { TEXTURE, TEXTURE_WITH_DEFS } from './landing-texture.js'

// The landing shows two entry points: Polaris 101 and the Academy. The sidebar
// already lists every section, so the smaller section cards were removed.
const intro = {
  label: 'Polaris 101',
  description: 'An intro to the ecosystem',
  route: '/polaris-101'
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
          Once you know the theory behind each mechanism, the Academy lets you practice how they all
          work together
        </p>
      </span>
      <span className="pl-tex" aria-hidden="true" dangerouslySetInnerHTML={{ __html: TEXTURE }} />
    </a>
  )
}

export function DocsLanding() {
  return (
    <nav className="pl-docs-home" aria-label="Explore Polaris documentation">
      <div className="pl-docs-entry-grid">
        <FeaturedLandingCard item={intro} />
        <AcademyCard />
      </div>
    </nav>
  )
}
