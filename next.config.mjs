import nextra from 'nextra'
import { PHASE_DEVELOPMENT_SERVER } from 'next/constants.js'
import { BASE_PATH } from './app/site-config.mjs'

const withNextra = nextra({
  // Nextra 4 reads MDX from the `content/` directory and builds the page map
  // automatically. Theme/search options can be added here later.
  defaultShowCopyCode: true,
  search: {
    codeblocks: false
  }
})

// Static export to the root of the docs.polaris.finance custom domain.
const config = withNextra({
  output: 'export',
  basePath: BASE_PATH,
  // The dev server runs in its own dist dir (set in scripts/dev.mjs) so
  // `next build` never clobbers a running dev server's state — interleaving
  // the two in one .next corrupts the dev webpack cache ("X is not exported
  // from react"). Builds keep the default .next → out/ export flow.
  distDir: process.env.NEXT_DIST_DIR ?? '.next',
  images: {
    unoptimized: true
  },
  reactStrictMode: true
})

// The Academy is a static site in public/academy. GitHub Pages serves
// /academy/ from its index.html, but the dev server only serves public files
// by exact path, so in dev /academy/ is rewritten to that file. The trailing
// slash must stay, because the Academy loads its styles and assets with
// relative paths.
export default function nextConfig(phase) {
  if (phase !== PHASE_DEVELOPMENT_SERVER) return config
  return {
    ...config,
    skipTrailingSlashRedirect: true,
    async rewrites() {
      return [{ source: '/academy/', destination: '/academy/index.html' }]
    }
  }
}
