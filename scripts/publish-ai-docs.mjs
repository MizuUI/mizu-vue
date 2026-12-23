// Copies the generated ai/ docs into the built documentation site and writes
// /llms.txt so AI agents can discover them from the site URL.

import { cpSync, readFileSync, readdirSync, writeFileSync } from 'node:fs'
import { join, resolve, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const site = join(root, 'docs-dist')
const base = 'https://mizuui.github.io/mizu-vue'
const pkg = JSON.parse(readFileSync(join(root, 'package.json'), 'utf8'))

cpSync(join(root, 'ai'), join(site, 'ai'), { recursive: true })

const components = readdirSync(join(root, 'ai/components'))
  .filter((file) => file.endsWith('.md'))
  .map((file) => `- [${file.slice(0, -3)}](${base}/ai/components/${file})`)

writeFileSync(
  join(site, 'llms.txt'),
  `# ${pkg.name}

> ${pkg.description}. Plain-text reference for AI agents. The human documentation at ${base}/ is a client-rendered app and cannot be read without a browser.

- [Setup, conventions and component index](${base}/ai/README.md)
- [All components as JSON](${base}/ai/components.json)

## Components

${components.join('\n')}
`
)

console.log('AI docs published to docs-dist/')
