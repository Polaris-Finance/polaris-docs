# Polaris Docs

User documentation for Polaris Finance (the pETH-powered yield layer for DeFi). Nextra 4 on Next.js 16 App Router, statically exported to GitHub Pages.

## Structure

- `content/<topic>/*.mdx` — all docs pages (topics: minting, peth, polar, yield, redemptions-liquidations, stewardship, using-app, resources) plus top-level .mdx pages.
- `_meta.js` in `content/` and each topic folder drives sidebar titles/order; register new pages there.
- `app/` — layout.jsx, `[[...mdxPath]]` catch-all route, site-config.mjs.
- `public/` — assets + generated artifacts (.md mirrors, llms*.txt, sitemap, `_pagefind/`).
- Config: `next.config.mjs`, `mdx-components.js`, eslint/prettier/playwright configs; helpers in `scripts/`.

## Commands

- `npm run dev` — http://localhost:3000/
- `npm run build` — static export to `./out` + Pagefind index (must stay `next build --webpack`)
- `npm run lint`, `npm run lint:content`, `npm run check:links`
- `npm run ci` — PR-speed gate: source checks + build + artifact smoke
- `npm run ci:full` — extended local gate with Google Docs roundtrip and prod audit
- `npm run ci:browser` — optional Lighthouse and sampled Playwright browser checks

## Deploy

Push to `main` → `.github/workflows/deploy.yml` → GitHub Pages at docs.polaris.finance (`BASE_PATH=`). `polaris.finance/docs` is an external redirect to that canonical URL; the docs site itself is not hosted on Cloudflare. `ci.yml` validates PRs.

## Rules

- For a content task, read only the relevant content/<topic>/ folder — never sweep the whole content tree.
- MDX: no `> [!NOTE]` callouts or `<!-- -->` comments; use `> **Note:**` and `{/* ... */}`.
- Keep the `zod` 4.1.12 override in package.json (Nextra 4.6.1 prerender breaks on newer zod).

<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
