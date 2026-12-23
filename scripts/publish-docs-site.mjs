// Post-build step for the documentation site (docs-dist/).
//
// The docs are a client-rendered SPA, which text-only readers (AI agents,
// crawlers) see as an empty page. This script makes every route readable:
//
// - copies the generated ai/ docs into the site and writes /llms.txt
// - writes a static copy of each route (e.g. components/input/index.html) whose
//   fallback content is the matching ai/ markdown, rendered as HTML. Vue
//   replaces it when the app mounts.
// - writes 404.html as the SPA fallback for GitHub Pages deep links
//
// Routes come from documentation/router/index.js and content from ai/, so new
// components are picked up automatically by `npm run docs:build`.

import {
  cpSync,
  existsSync,
  mkdirSync,
  readFileSync,
  readdirSync,
  writeFileSync,
} from 'node:fs'
import { join, resolve, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const site = join(root, 'docs-dist')
const origin = 'https://mizuui.github.io'
const base = '/mizu-vue/'
const pkg = JSON.parse(readFileSync(join(root, 'package.json'), 'utf8'))

/* ==========================================
   ai/ docs and llms.txt
   ========================================== */

cpSync(join(root, 'ai'), join(site, 'ai'), { recursive: true })

const componentFiles = readdirSync(join(root, 'ai/components'))
  .filter((file) => file.endsWith('.md'))
  .map((file) => file.slice(0, -3))

writeFileSync(
  join(site, 'llms.txt'),
  `# ${pkg.name}

> ${pkg.description}. Plain-text reference for AI agents. Every page of the documentation site at ${origin}${base} also contains its content as plain HTML.

- [Setup, conventions and component index](${origin}${base}ai/README.md)
- [All components as JSON](${origin}${base}ai/components.json)

## Components

${componentFiles
  .map((name) => `- [${name}](${origin}${base}ai/components/${name}.md)`)
  .join('\n')}
`
)

/* ==========================================
   Markdown to HTML (headings, fences, tables,
   lists, paragraphs: all the generator emits)
   ========================================== */

const escape = (text) =>
  text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

const inline = (text) =>
  escape(text)
    .replace(/`([^`]+)`/g, '<code>$1</code>')
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
    .replace(
      /\[([^\]]+)\]\(([^)]+)\)/g,
      '<a href="$2">$1</a>'
    )
    .replace(/\\\|/g, '|')

function markdownToHtml(markdown) {
  const out = []
  const lines = markdown.split('\n')
  let i = 0

  while (i < lines.length) {
    const line = lines[i]

    if (line.startsWith('```')) {
      const code = []
      i++

      while (i < lines.length && !lines[i].startsWith('```')) code.push(lines[i++])

      out.push(`<pre><code>${escape(code.join('\n'))}</code></pre>`)
      i++
    } else if (/^#{1,6} /.test(line)) {
      const level = line.match(/^#+/)[0].length
      out.push(`<h${level}>${inline(line.replace(/^#+ /, ''))}</h${level}>`)
      i++
    } else if (line.startsWith('|')) {
      const rows = []

      while (i < lines.length && lines[i].startsWith('|')) rows.push(lines[i++])

      const cells = (row) =>
        row
          .replace(/^\||\|$/g, '')
          .split(/(?<!\\)\|/)
          .map((cell) => cell.trim())

      const [head, , ...body] = rows

      out.push(
        `<table><thead><tr>${cells(head).map((c) => `<th>${inline(c)}</th>`).join('')}</tr></thead><tbody>` +
          body
            .map((row) => `<tr>${cells(row).map((c) => `<td>${inline(c)}</td>`).join('')}</tr>`)
            .join('') +
          '</tbody></table>'
      )
    } else if (/^[-*] /.test(line)) {
      const items = []

      while (i < lines.length && /^[-*] /.test(lines[i])) {
        items.push(`<li>${inline(lines[i++].slice(2))}</li>`)
      }

      out.push(`<ul>${items.join('')}</ul>`)
    } else if (line.trim()) {
      const paragraph = []

      while (
        i < lines.length &&
        lines[i].trim() &&
        !/^(#{1,6} |```|\||[-*] )/.test(lines[i])
      ) {
        paragraph.push(lines[i++])
      }

      out.push(`<p>${inline(paragraph.join(' '))}</p>`)
    } else {
      i++
    }
  }

  return out.join('\n')
}

/* ==========================================
   Static copy of every route
   ========================================== */

const kebab = (name) =>
  name.replace(/([a-z0-9])([A-Z])/g, '$1-$2').toLowerCase()

const componentByRoute = new Map(componentFiles.map((name) => [kebab(name), name]))

const routes = [
  ...readFileSync(join(root, 'documentation/router/index.js'), 'utf8').matchAll(
    /path:\s*'([^']+)'/g
  ),
].map((match) => match[1])

const template = readFileSync(join(site, 'index.html'), 'utf8')

function page(route) {
  const name = route.startsWith('/components/')
    ? componentByRoute.get(route.slice('/components/'.length))
    : undefined

  const source = name ? `ai/components/${name}.md` : 'ai/README.md'
  const markdown = readFileSync(join(root, source), 'utf8')
    // README links are relative to ai/, which breaks when served from a page URL
    .replace(/\]\(components\/(\w+)\.md\)/g, (_, component) =>
      routes.includes(`/components/${kebab(component)}`)
        ? `](${base}components/${kebab(component)}/)`
        : `](${base}ai/components/${component}.md)`
    )
    .replace(/\]\(components\.json\)/g, `](${base}ai/components.json)`)

  let html = template
    .replace(
      /<div id="app">[\s\S]*?<\/div>/,
      `<div id="app">\n${markdownToHtml(markdown)}\n</div>`
    )
    .replace(
      '</head>',
      `  <link rel="alternate" type="text/markdown" href="${base}${source}" />\n  <link rel="canonical" href="${origin}${base}${route.slice(1)}" />\n</head>`
    )

  if (name) {
    html = html.replace(
      /<title>[^<]*<\/title>/,
      `<title>${name} - MizuUI</title>`
    )
  }

  return { html, name }
}

let written = 0
const withoutDocs = []

for (const route of routes) {
  const { html, name } = page(route)

  if (route.startsWith('/components/') && !name) withoutDocs.push(route)

  if (route === '/') continue

  const dir = join(site, route.slice(1))
  mkdirSync(dir, { recursive: true })
  writeFileSync(join(dir, 'index.html'), html)
  written++
}

// Home page keeps the same file; deep-link fallback for unknown paths
writeFileSync(join(site, 'index.html'), page('/').html)
writeFileSync(join(site, '404.html'), page('/').html)

if (!existsSync(join(site, 'llms.txt'))) throw new Error('llms.txt missing')

console.log(`Docs site published: ${written + 1} pages, ${componentFiles.length} AI docs`)

if (withoutDocs.length) {
  console.log(`No AI doc for: ${withoutDocs.join(', ')} (README used instead)`)
}
