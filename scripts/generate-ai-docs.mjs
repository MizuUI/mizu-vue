// Generates machine-readable documentation for AI assistants.
//
// Output (published with the package under `ai/`):
//   ai/README.md             Entry point: setup, conventions, component index
//   ai/components/<Name>.md  One page per component
//   ai/components.json       The same data, structured
//
// Component facts (props, events, slots, methods) are read from the source
// components so they cannot drift. Descriptions and examples come from the
// documentation pages.

import { mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs'
import { basename, dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { babelParse, parse as parseSfc } from '@vue/compiler-sfc'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const outDir = join(root, 'ai')
const pkg = JSON.parse(readFileSync(join(root, 'package.json'), 'utf8'))

/* ==========================================
   Helpers
   ========================================== */

function walk(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) =>
    entry.isDirectory()
      ? walk(join(dir, entry.name))
      : [join(dir, entry.name)]
  )
}

function parseScript(source) {
  return babelParse(source, { sourceType: 'module' }).program.body
}

// Evaluates literal-only expressions (the docs tables are plain data)
function literal(node) {
  switch (node?.type) {
    case 'StringLiteral':
    case 'NumericLiteral':
    case 'BooleanLiteral':
      return node.value
    case 'NullLiteral':
      return null
    case 'TemplateLiteral':
      return node.expressions.length
        ? undefined
        : node.quasis.map((q) => q.value.cooked).join('')
    case 'ArrayExpression':
      return node.elements.map(literal)
    case 'ObjectExpression':
      return Object.fromEntries(
        node.properties
          .filter((p) => p.type === 'ObjectProperty')
          .map((p) => [p.key.name ?? p.key.value, literal(p.value)])
      )
    default:
      return undefined
  }
}

function keyName(property) {
  return property.key.name ?? property.key.value
}

function cell(text) {
  return String(text ?? '').replace(/\|/g, '\\|').replace(/\n/g, ' ')
}

function table(headers, rows) {
  if (!rows.length) return ''

  return [
    `| ${headers.join(' | ')} |`,
    `| ${headers.map(() => '---').join(' | ')} |`,
    ...rows.map((row) => `| ${row.map(cell).join(' | ')} |`),
    '',
  ].join('\n')
}

function typeText(node) {
  return node.type === 'ArrayExpression'
    ? node.elements.map((e) => e.name).join(' | ')
    : node.name
}

/* ==========================================
   Component Source
   ========================================== */

function readComponent(file) {
  const source = readFileSync(file, 'utf8')
  const { descriptor } = parseSfc(source)
  const script = descriptor.scriptSetup ?? descriptor.script

  const result = { props: [], emits: [], slots: [], methods: [] }

  if (!script) return result

  const code = script.content

  for (const node of parseScript(code)) {
    const expression =
      node.type === 'VariableDeclaration'
        ? node.declarations[0]?.init
        : node.type === 'ExpressionStatement'
          ? node.expression
          : null

    if (expression?.type !== 'CallExpression') continue

    const callee = expression.callee.name
    const [argument] = expression.arguments

    if (callee === 'defineProps' && argument?.type === 'ObjectExpression') {
      result.props = argument.properties.map((p) => readProp(p, code))
    }

    if (callee === 'defineEmits' && argument?.type === 'ArrayExpression') {
      result.emits = argument.elements.map((e) => e.value)
    }

    if (callee === 'defineExpose' && argument?.type === 'ObjectExpression') {
      result.methods = argument.properties.map(keyName)
    }
  }

  const template = descriptor.template?.content ?? ''

  const names = new Set()

  for (const match of template.matchAll(/<slot\b([^>]*)>/g)) {
    const named = match[1].match(/\bname="([^"]+)"/)
    const dynamic = match[1].match(/:name="([^"]+)"/)

    names.add(named ? named[1] : dynamic ? `{${dynamic[1]}}` : 'default')
  }

  result.slots = [...names]

  return result
}

function readProp(property, code) {
  const value = property.value
  const prop = { name: keyName(property), type: '', default: '', values: [], required: false }

  // Shorthand: `size: String` or `value: [String, Number]`
  if (value.type === 'Identifier' || value.type === 'ArrayExpression') {
    prop.type = typeText(value)
    return prop
  }

  for (const field of value.properties ?? []) {
    const key = keyName(field)
    const text = code.slice(field.value.start, field.value.end)

    if (key === 'type') prop.type = typeText(field.value)
    if (key === 'default') prop.default = text.replace(/^\(\)\s*=>\s*/, '')
    if (key === 'required') prop.required = text === 'true'

    // Allowed values are the string literals inside the validator
    if (key === 'validator') {
      prop.values = [...text.matchAll(/'([^']+)'/g)].map((m) => m[1])
    }
  }

  return prop
}

/* ==========================================
   Documentation Page
   ========================================== */

function readPage(file) {
  const { descriptor } = parseSfc(readFileSync(file, 'utf8'))

  const tables = { properties: [], events: [], slots: [], methods: [], models: [] }

  if (descriptor.scriptSetup) {
    for (const node of parseScript(descriptor.scriptSetup.content)) {
      if (node.type !== 'VariableDeclaration') continue

      const declaration = node.declarations[0]
      const rows = literal(declaration?.init)

      if (!Array.isArray(rows) || !rows.length) continue
      if (!rows.every((r) => r && typeof r === 'object' && r.name && r.description)) continue

      const id = declaration.id.name ?? ''
      const first = rows[0]

      if ('payload' in first) tables.events.push(...rows)
      else if ('default' in first) tables.properties.push(...rows)
      else if (/method/i.test(id)) tables.methods.push(...rows)
      else if (/slot/i.test(id)) tables.slots.push(...rows)
      else if ('type' in first) tables.models.push(...rows)
    }
  }


  const template = descriptor.template?.content ?? ''

  // Hand-written HTML tables: Property, Event, Slot and Method
  for (const table of template.matchAll(/<table class="docs-table"[^>]*>([\s\S]*?)<\/table>/g)) {
    const cells = (html, tag) =>
      [...html.matchAll(new RegExp(`<${tag}[^>]*>([\\s\\S]*?)</${tag}>`, 'g'))].map((m) =>
        m[1]
          .replace(/<[^>]+>/g, '')
          .replace(/&lt;/g, '<')
          .replace(/&gt;/g, '>')
          .replace(/&amp;/g, '&')
          .replace(/\s+/g, ' ')
          .trim()
      )

    const headers = cells(table[1], 'th').map((h) => h.toLowerCase())
    const kind = { property: 'properties', event: 'events', slot: 'slots', method: 'methods' }[headers[0]]
    if (!kind) continue

    const col = (row, name) => (headers.includes(name) ? row[headers.indexOf(name)] ?? '' : '')

    for (const row of table[1].matchAll(/<tr[^>]*>([\s\S]*?)<\/tr>/g)) {
      const values = cells(row[1], 'td')
      if (!values.length || values[0].includes('{{')) continue

      const name = values[0]
        .replace(/\s*\(v-model\)$/, '')
        .replace(/-([a-z])/g, (_, c) => c.toUpperCase())

      const section = [...template.slice(0, table.index).matchAll(/<h[23][^>]*>([^<]*)<\/h[23]>/g)].at(-1)?.[1].trim() ?? ''

      const entry = { section, name, description: col(values, 'description') }
      if (kind === 'properties') Object.assign(entry, { type: col(values, 'type'), default: col(values, 'default') })
      if (kind === 'events') entry.payload = col(values, 'payload')

      for (const part of name.split(' / ')) {
        const item = { ...entry, name: part }

        if (item.description && !tables[kind].some((r) => r.name === part && r.section === section)) {
          tables[kind].push(item)
        }
      }
    }
  }

  const description = (
    template.match(/<template #description>([\s\S]*?)<\/template>/)?.[1] ?? ''
  )
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()

  // Live example markup, taken from the first few previews
  const examples = []

  for (const start of template.matchAll(/<div class="docs-preview[^"]*"[^>]*>/g)) {
    // Walk to the matching closing tag so nested divs stay intact
    let depth = 1
    let position = start.index + start[0].length

    for (const tag of template.slice(position).matchAll(/<(\/?)div\b[^>]*>/g)) {
      depth += tag[1] ? -1 : 1

      if (depth === 0) {
        const text = dedent(template.slice(position, position + tag.index))
        if (text.length > 0 && text.length < 1500) examples.push(text)
        break
      }
    }

    if (examples.length === 3) break
  }

  return { description, examples, tables }
}

function dedent(text) {
  const lines = text.replace(/^\n+|\s+$/g, '').split('\n')

  const indent = Math.min(
    ...lines
      .filter((line) => line.trim())
      .map((line) => line.match(/^ */)[0].length)
  )

  return lines.map((line) => line.slice(indent)).join('\n')
}

/* ==========================================
   Collect Components
   ========================================== */

const index = readFileSync(join(root, 'src/index.js'), 'utf8')

const pages = new Map(
  walk(join(root, 'documentation/pages/components'))
    .filter((file) => file.endsWith('.vue'))
    .map((file) => [basename(file, '.vue'), file])
)

function mergeEvents(emits, documented) {
  const byName = new Map(documented.map((row) => [row.name, row]))

  return emits.map((name) => ({
    name,
    payload: byName.get(name)?.payload ?? '',
    description:
      byName.get(name)?.description ??
      (name.startsWith('update:')
        ? `Emitted when ${name.slice(7)} changes; used by v-model${name === 'update:modelValue' ? '' : ':' + name.slice(7)}`
        : ''),
  }))
}

function mergeSlots(slots, documented) {
  const byName = new Map(documented.map((row) => [row.name, row.description]))

  return slots.map((name) => ({ name, description: byName.get(name) ?? '' }))
}

// Sub-components documented on their parent's page, under "<Name> Properties"
const pageAlias = { AccordionPanel: 'Accordion', Column: 'DataTable', AvatarGroup: 'Avatar', Label: 'FormField' }

const components = [
  ...index.matchAll(
    /export \{ default as (\w+) \} from '(\.\/components\/[^']+\.vue)'/g
  ),
].map(([, name, path]) => {
  const page = pages.get(name) ?? pages.get(pageAlias[name])
  const source = readComponent(join(root, 'src', path))
  const docs = page ? readPage(page) : null

  const own = `${name} Properties`
  const documented = docs?.tables.properties ?? []
  const scoped = documented.filter((row) => row.section === own)

  const described = new Map(
    (scoped.length
      ? scoped
      : documented.filter((row) => !/^[A-Z]\w+ Properties$/.test(row.section ?? ''))
    ).map((row) => [row.name, row.description])
  )

  return {
    name,
    group: page ? basename(dirname(page)) : 'other',
    source: path.replace('./', 'src/'),
    description: docs?.description ?? '',
    props: source.props.map((prop) => ({
      ...prop,
      description: described.get(prop.name) ?? '',
    })),
    events: mergeEvents(source.emits, docs?.tables.events ?? []),
    slots: mergeSlots(source.slots, docs?.tables.slots ?? []),
    methods: source.methods,
    itemProperties: docs?.tables.models ?? [],
    examples: docs?.examples ?? [],
  }
})

/* ==========================================
   Markdown
   ========================================== */

function componentMarkdown(component) {
  const lines = [`# ${component.name}`, '']

  if (component.description) lines.push(component.description, '')

  lines.push('```js', `import { ${component.name} } from '${pkg.name}'`, '```', '')

  if (component.examples.length) {
    lines.push('## Examples', '')

    for (const example of component.examples) {
      lines.push('```vue', example, '```', '')
    }
  }

  lines.push('## Props', '')

  if (component.props.length) {
    lines.push(
      table(
        ['Prop', 'Type', 'Default', 'Allowed values', 'Description'],
        component.props.map((p) => [
          p.name,
          p.type,
          p.required ? 'required' : p.default,
          p.values.join(', '),
          p.description,
        ])
      )
    )
  } else {
    lines.push('No props.', '')
  }

  if (component.itemProperties.length) {
    lines.push(
      '## Item properties',
      '',
      table(
        ['Property', 'Type', 'Description'],
        component.itemProperties.map((r) => [r.name, r.type, r.description])
      )
    )
  }

  if (component.events.length) {
    lines.push(
      '## Events',
      '',
      table(
        ['Event', 'Payload', 'Description'],
        component.events.map((e) => [e.name, e.payload, e.description])
      )
    )
  }

  if (component.slots.length) {
    lines.push(
      '## Slots',
      '',
      table(
        ['Slot', 'Description'],
        component.slots.map((s) => [s.name, s.description])
      )
    )
  }

  if (component.methods.length) {
    lines.push(
      '## Exposed methods',
      '',
      'Available through a template ref.',
      '',
      component.methods.map((m) => `- \`${m}\``).join('\n'),
      ''
    )
  }

  return lines.join('\n')
}

function summary(component) {
  const first = component.description.split(/(?<=\.)\s/)[0]

  return `- [${component.name}](components/${component.name}.md)${first ? `: ${first}` : ''}`
}

function guideMarkdown() {
  const groups = new Map()

  for (const component of components) {
    groups.set(component.group, [...(groups.get(component.group) ?? []), component])
  }

  const list = [...groups]
    .map(([group, items]) =>
      [`### ${group[0].toUpperCase()}${group.slice(1)}`, '', ...items.map(summary), ''].join('\n')
    )
    .join('\n')

  return `# ${pkg.name} for AI assistants

${pkg.description}. Version ${pkg.version}.

This folder is generated from the library source. Read it from
\`node_modules/${pkg.name}/ai/\` to see exactly which components are installed
and how to use them. Prefer these files over memory: props and defaults change
between versions.

- \`components/<Name>.md\`: props, events, slots, methods and examples for one component
- \`components.json\`: the same information as JSON

## Setup

\`\`\`js
// main.js
import { createApp } from 'vue'
import { createMizuUI } from '${pkg.name}'
import '${pkg.name}/styles.css'

createApp(App).use(createMizuUI()).mount('#app')
\`\`\`

\`createMizuUI\` registers every component globally, plus the \`v-tooltip\`
directive. To override prop defaults for the whole app:

\`\`\`js
app.use(createMizuUI({ color: 'blue', defaults: { Button: { variant: 'solid' } } }))
\`\`\`

Components can also be imported individually, for example
\`import { Button } from '${pkg.name}'\`. Vue 3 is a peer dependency.

## Conventions

- **Glass is the default appearance.** Do not set \`color\` unless a colour is wanted.
- **Colours** (\`color\` prop): \`mizu\` (brand gradient), \`blue\`, \`green\`, \`red\`, \`amber\`, \`cyan\`, \`purple\`, \`gray\`, \`black\`, \`white\`, \`pink\`.
- **Form controls** use \`v-model\` (\`modelValue\` / \`update:modelValue\`). Native \`change\` events are preserved where supported.
- **Validation is the application's job.** Pass \`invalid\` to a control and an \`error\` message to \`FormField\`. Components never validate business rules. Use \`novalidate\` on forms and show your own messages.
- **Labels:** wrap a control in \`FormField\` for a label, help text and error. Variants: \`standard\`, \`inline\`, \`floating\`. Checkbox, Radio and ToggleSwitch have their own adjacent labels and do not use floating labels.
- **Dates and times** are strings: \`YYYY-MM-DD\` and \`HH:mm\`, with no time-zone conversion.
- **Navigation:** menu components do not depend on Vue Router. Handle navigation in item \`command\` callbacks or events.
- **Theming** uses CSS custom properties (\`--mizu-*\`) and follows \`prefers-color-scheme\` and \`prefers-reduced-motion\`.
- Pass native attributes (\`id\`, \`aria-*\`, \`name\`) to a component; they reach the interactive element.

## Non-component exports

- \`useToast()\`: returns \`{ toasts, add, remove, clear }\`. Render \`<Toast />\` once near the app root.
- \`Tooltip\` directive: \`v-tooltip="'Text'"\`, registered by \`createMizuUI\`.
- \`createMizuUI(options)\`: the Vue plugin described above.

## Components

${list}`
}

/* ==========================================
   Write Output
   ========================================== */

rmSync(outDir, { recursive: true, force: true })
mkdirSync(join(outDir, 'components'), { recursive: true })

for (const component of components) {
  writeFileSync(
    join(outDir, 'components', `${component.name}.md`),
    componentMarkdown(component)
  )
}

writeFileSync(join(outDir, 'README.md'), guideMarkdown())

writeFileSync(
  join(outDir, 'components.json'),
  JSON.stringify({ name: pkg.name, version: pkg.version, components }, null, 2) + '\n'
)

console.log(`AI docs: ${components.length} components written to ai/`)
