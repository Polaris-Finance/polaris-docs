// Builds the Academy copy of the "Any questions?" guide. The Academy is a static
// page outside the Next app, so the same React component is bundled on its own into
// public/academy/ask-guide/ (git-ignored): entry.js, its lazily loaded chunks (the
// launcher shader) and style.css. With no
// ASK_GUIDE_ENDPOINT the bundle renders nothing, exactly as in the docs.
import { readFileSync, rmSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { build } from 'esbuild'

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

const css = ['components/academy/guide-tokens.css', 'app/ask-the-guide.css']
  .map((file) => readFileSync(`${root}${file}`, 'utf8'))
  .join('\n')
writeFileSync(`${outdir}/style.css`, css)
console.log('Built public/academy/ask-guide/')
