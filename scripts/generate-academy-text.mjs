#!/usr/bin/env node
// Builds public/academy/academy.md, a plain Markdown copy of the Academy pages.
// The Academy is a static site (public/academy/index.html), so it is not part of
// the MDX content that generate-llms.mjs reads. Ask the guide loads this file next
// to llms-full.txt so it can answer about the Academy too.
// Usage: node scripts/generate-academy-text.mjs [--check]

import { existsSync, readFileSync, writeFileSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { SITE_BASE_URL } from '../app/site-config.mjs'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const htmlPath = path.join(root, 'public', 'academy', 'index.html')
const outPath = path.join(root, 'public', 'academy', 'academy.md')
const checkOnly = process.argv.includes('--check')

const entities = {
  '&amp;': '&',
  '&lt;': '<',
  '&gt;': '>',
  '&quot;': '"',
  '&#39;': "'",
  '&nbsp;': ' ',
  '&rsquo;': '’',
  '&lsquo;': '‘',
  '&ldquo;': '“',
  '&rdquo;': '”',
  '&mdash;': '—',
  '&ndash;': '–',
  '&times;': '×',
  '&hellip;': '…'
}

function decode(text) {
  return text
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
    .replace(/&[a-z#0-9]+;/gi, (e) => entities[e] ?? e)
}

function inline(html) {
  const text = html
    .replace(/<br\s*\/?>/gi, ' ')
    .replace(/<a\b[^>]*href="([^"]*)"[^>]*>([\s\S]*?)<\/a>/gi, (_, href, label) => {
      const words = inline(label)
      if (!href || href.startsWith('#') || !words) return words
      const url = href.startsWith('/') ? `${SITE_BASE_URL}${href}` : href
      return `[${words}](${url})`
    })
    .replace(/<[^>]+>/g, '')
  return decode(text).replace(/\s+/g, ' ').trim()
}

function table(html) {
  const rows = [...html.matchAll(/<tr\b[^>]*>([\s\S]*?)<\/tr>/gi)]
    .map((row) =>
      [...row[1].matchAll(/<t[hd]\b[^>]*>([\s\S]*?)<\/t[hd]>/gi)].map((cell) =>
        inline(cell[1]).replace(/\|/g, '\\|')
      )
    )
    .filter((cells) => cells.length)
  if (!rows.length) return ''
  const width = Math.max(...rows.map((cells) => cells.length))
  const pad = (cells) => [...cells, ...Array(width - cells.length).fill('')]
  const [head, ...body] = rows
  return [
    `| ${pad(head).join(' | ')} |`,
    `| ${Array(width).fill('---').join(' | ')} |`,
    ...body.map((cells) => `| ${pad(cells).join(' | ')} |`)
  ].join('\n')
}

function pageMarkdown(html) {
  const cleaned = html
    .replace(/<(svg|script|style|video|template|button|figure)\b[\s\S]*?<\/\1>/gi, '')
    .replace(/<!--[\s\S]*?-->/g, '')
  const blocks = []
  const pattern = /<(h[1-4]|p|li|table)\b[^>]*>([\s\S]*?)<\/\1>/gi
  for (const match of cleaned.matchAll(pattern)) {
    const tag = match[1].toLowerCase()
    if (tag === 'table') {
      const md = table(match[0])
      if (md) blocks.push(md)
      continue
    }
    const text = inline(match[2])
    if (!text) continue
    if (tag === 'h1') blocks.push(`## ${text}`)
    else if (tag === 'h2') blocks.push(`### ${text}`)
    else if (tag === 'h3' || tag === 'h4') blocks.push(`#### ${text}`)
    else if (tag === 'li') blocks.push(`- ${text}`)
    else blocks.push(text)
  }
  return blocks.join('\n\n').replace(/\n\n(- )/g, '\n$1')
}

if (!existsSync(htmlPath)) {
  console.error('public/academy/index.html not found.')
  process.exit(1)
}

const html = readFileSync(htmlPath, 'utf8')
const pages = [
  ...html.matchAll(
    /<section class="pg" data-page="([^"]+)" data-title="([^"]+)"[^>]*>([\s\S]*?)<\/section>\s*(?=<section class="pg"|<\/main>|<\/div>\s*<\/main>|$)/g
  )
]

if (!pages.length) {
  console.error('No Academy pages found in public/academy/index.html.')
  process.exit(1)
}

const header = `# Polaris Academy

> Scenario-based guides that show how the parts of Polaris work together. Each page follows one event through the system. Canonical URL: ${SITE_BASE_URL}/academy/
`

const body = pages
  .map(([, slug, title, inner]) => {
    const content = pageMarkdown(inner).replace(/^## [^\n]*\n\n/, '')
    return `## ${decode(title)}\n\nURL: ${SITE_BASE_URL}/academy/#${slug}\n\n${content}`
  })
  .join('\n\n---\n\n')

const output = `${header}\n${body}\n`

if (checkOnly) {
  const current = existsSync(outPath) ? readFileSync(outPath, 'utf8') : ''
  if (current !== output) {
    console.error('public/academy/academy.md is stale. Run: node scripts/generate-academy-text.mjs')
    process.exit(1)
  }
  console.log(`Academy text is fresh (${pages.length} pages).`)
} else {
  writeFileSync(outPath, output)
  console.log(`Wrote public/academy/academy.md (${pages.length} pages).`)
}
