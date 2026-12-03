// Builds the Academy copies of the docs search and the "Any questions?" guide. The
// Academy is a static page outside the Next app, so the same React components are
// bundled on their own into
// public/academy/ask-guide/ (git-ignored): entry.js, its lazily loaded chunks (the
// launcher shader) and style.css. With no
// ASK_GUIDE_ENDPOINT the bundle renders nothing, exactly as in the docs.
import { readFileSync, rmSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { build } from 'esbuild'
import postcss from 'postcss'

const root = fileURLToPath(new URL('..', import.meta.url))
const env = {}
for (const key of [
  'ASK_GUIDE_ENDPOINT',
  'NEXT_PUBLIC_ASK_GUIDE_ENDPOINT',
  'SITE_URL',
  'NEXT_PUBLIC_SITE_URL',
  'BASE_PATH',
  'NEXT_PUBLIC_BASE_PATH',
  'SITE_SEARCH_URL_TEMPLATE',
  'NEXT_PUBLIC_SITE_SEARCH_URL_TEMPLATE'
]) {
  if (process.env[key] !== undefined) env[key] = process.env[key]
}

const outdir = `${root}public/academy/ask-guide`
rmSync(outdir, { recursive: true, force: true })

await build({
  entryPoints: { entry: `${root}components/academy/guide-entry.jsx` },
  outdir,
  entryNames: '[name]',
  chunkNames: 'chunk-[hash]',
  bundle: true,
  splitting: true,
  minify: true,
  format: 'esm',
  target: 'es2020',
  jsx: 'automatic',
  loader: { '.js': 'jsx' },
  alias: { 'next/navigation': `${root}components/academy/next-navigation.js` },
  define: { 'process.env.NODE_ENV': '"production"' },
  banner: { js: `var process={env:${JSON.stringify(env)}};` },
  legalComments: 'none',
  logLevel: 'warning'
})

// The search dialog's rules live in app/globals.css next to the whole docs theme; keep
// only the rules for the dialog and its rows (and the at-rules wrapping them).
const SEARCH_RULES = /pl-search|pl-docs-overlay|pl-overlay-|pl-icon-tone-|pl-sr-only/
const globals = postcss.parse(readFileSync(`${root}app/globals.css`, 'utf8'))
globals.walkRules((rule) => {
  if (rule.parent?.type === 'atrule' && /keyframes/.test(rule.parent.name)) return
  if (!SEARCH_RULES.test(rule.selector)) rule.remove()
})
globals.walkAtRules((atRule) => {
  if (/keyframes/.test(atRule.name) ? !usedKeyframe(atRule.params) : atRule.nodes?.length === 0)
    atRule.remove()
})
globals.walkComments((comment) => comment.remove())
function usedKeyframe(name) {
  let used = false
  globals.walkDecls(/animation/, (decl) => {
    if (decl.value.includes(name)) used = true
  })
  return used
}

const css = [
  readFileSync(`${root}components/academy/guide-tokens.css`, 'utf8'),
  globals.toString(),
  readFileSync(`${root}app/ask-the-guide.css`, 'utf8')
].join('\n')
writeFileSync(`${outdir}/style.css`, css)
console.log('Built public/academy/ask-guide/')
