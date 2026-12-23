<script setup>
import { ref } from 'vue'
import { Breadcrumb } from '@/index.js'

import Documentation from '../../../views/Documentation.vue'

/* ==========================================
   MizuUI Documentation - Breadcrumb
   ========================================== */

const trail = [
  { label: 'Library', url: '#library' },
  { label: 'Components', url: '#components' },
  { label: 'Breadcrumb' },
]

const home = { icon: 'home', url: '#home', label: 'Home' }

const iconTrail = [
  { label: 'Projects', icon: 'list', url: '#projects' },
  { label: 'Mizu', url: '#mizu' },
  { label: 'Settings', disabled: true, url: '#settings' },
  { label: 'Profile' },
]

const deep = [
  { label: 'Level 1', url: '#1' },
  { label: 'Level 2', url: '#2' },
  { label: 'Level 3', url: '#3' },
  { label: 'Level 4', url: '#4' },
  { label: 'Level 5' },
]

const lastEvent = ref('No item selected yet')

function handleSelect({ item }) {
  lastEvent.value = `Selected: ${item.label}`
}

const commandTrail = [
  { label: 'Dashboard', command: () => {} },
  { label: 'Reports', command: () => {} },
  { label: 'Quarterly' },
]

const sizes = ['sm', 'md', 'lg']

const colors = [
  'mizu',
  'blue',
  'green',
  'red',
  'amber',
  'cyan',
  'purple',
  'gray',
  'black',
  'white',
  'pink',
]

const properties = [
  {
    name: 'model',
    type: 'Array',
    default: '[]',
    description: 'Collection of breadcrumb items.',
  },
  {
    name: 'home',
    type: 'Object',
    default: 'null',
    description: 'Optional leading item, shown before the model.',
  },
  {
    name: 'separator',
    type: 'String',
    default: "''",
    description: 'Separator text. Defaults to a chevron icon.',
  },
  {
    name: 'max',
    type: 'Number',
    default: '0',
    description: 'Collapses the trail to the first item, an ellipsis and the last max - 1 items. 0 disables collapsing.',
  },
  {
    name: 'color',
    type: 'String',
    default: "'mizu'",
    description: 'MizuUI colour: mizu, blue, green, red, amber, cyan, purple, gray, black, white or pink.',
  },
  {
    name: 'size',
    type: 'String',
    default: "'md'",
    description: 'Component size: sm, md or lg.',
  },
  {
    name: 'ariaLabel',
    type: 'String',
    default: "'Breadcrumb'",
    description: 'Accessible label for the navigation landmark.',
  },
]

const events = [
  {
    name: 'item-select',
    payload: '{ item, key, originalEvent }',
    description: 'Emitted when an enabled item is selected.',
  },
]

const slots = [
  {
    name: 'separator',
    props: 'none',
    description: 'Custom separator content.',
  },
]

const methods = [
]

const modelProperties = [
  {
    name: 'key',
    type: 'String | Number',
    description: 'Unique identifier. Defaults to the index.',
  },
  {
    name: 'label',
    type: 'String',
    description: 'Visible text.',
  },
  {
    name: 'icon',
    type: 'String',
    description: 'Optional MizuUI icon.',
  },
  {
    name: 'url',
    type: 'String',
    description: 'Link target rendered as href. Metadata only; no router is used.',
  },
  {
    name: 'to',
    type: 'String',
    description: 'Alternative to url, rendered as href when it is a string.',
  },
  {
    name: 'disabled',
    type: 'Boolean',
    description: 'Prevents selection.',
  },
  {
    name: 'command',
    type: 'Function',
    description: 'Optional callback run when the item is selected. Items with one but no link render as buttons.',
  },
]
</script>

<template>
  <Documentation title="Breadcrumb">
    <template #description>
      <p>
        Breadcrumb shows where the current page sits in a
        hierarchy, with links back to its parents.
      </p>

      <p>
        It never navigates by itself and does not depend on
        Vue Router; the application handles
        <code>item-select</code> or follows the rendered links.
      </p>
    </template>

    <template #examples>
      <section class="docs-section">
        <h2>Import</h2>

        <pre><code>import { Breadcrumb } from '@mizuui/mizu-vue'</code></pre>
      </section>

      <section class="docs-section">
        <h2>Basic</h2>

        <p>
          Provide a <code>model</code> of items. Items with a
          <code>url</code> or <code>to</code> string render as links;
          the last item is the current page.
        </p>

        <div class="docs-preview">
          <Breadcrumb :model="trail" />
        </div>
      </section>
      <section class="docs-section">
        <h2>Home and Icons</h2>

        <p>
          Use <code>home</code> for a leading item. Items can show an
          <code>icon</code>; disabled items cannot be selected.
        </p>

        <div class="docs-preview docs-preview--stack">
          <Breadcrumb :home="home" :model="iconTrail" />
        </div>
      </section>
      <section class="docs-section">
        <h2>Separator</h2>

        <p>
          The default separator is a chevron icon. Pass a string
          or use the <code>separator</code> slot.
        </p>

        <div class="docs-preview docs-preview--stack">
          <Breadcrumb :model="trail" separator="/" />

          <Breadcrumb :model="trail">
            <template #separator>›</template>
          </Breadcrumb>
        </div>
      </section>
      <section class="docs-section">
        <h2>Collapsing</h2>

        <p>
          Set <code>max</code> to collapse long trails. The first
          item and the most recent items remain; activating the
          ellipsis reveals the rest.
        </p>

        <div class="docs-preview">
          <Breadcrumb :home="home" :model="deep" :max="4" />
        </div>
      </section>
      <section class="docs-section">
        <h2>Events</h2>

        <p>
          Items with a <code>command</code> render as buttons.
          <code>item-select</code> fires for every selection.
        </p>

        <div class="docs-preview docs-preview--stack">
          <Breadcrumb
            :model="commandTrail"
            @item-select="handleSelect"
          />

          <output class="docs-event-output">
            {{ lastEvent }}
          </output>
        </div>
      </section>
      <section class="docs-section">
        <h2>Sizes</h2>

        <p>
          Choose <code>sm</code>, <code>md</code> or <code>lg</code>.
        </p>

        <div class="docs-preview docs-preview--stack">
          <Breadcrumb
            v-for="size in sizes"
            :key="size"
            :model="trail"
            :size="size"
          />
        </div>
      </section>
      <section class="docs-section">
        <h2>Colours</h2>

        <p>
          The colour is used for the hover highlight.
        </p>

        <div class="docs-preview docs-preview--stack">
          <Breadcrumb
            v-for="color in colors"
            :key="color"
            :model="trail"
            :color="color"
          />
        </div>
      </section>

      <section class="docs-section">
        <h2>Model</h2>

        <div class="docs-table-wrapper">
          <table class="docs-table">
            <thead>
              <tr>
                <th>Property</th>
                <th>Type</th>
                <th>Description</th>
              </tr>
            </thead>

            <tbody>
              <tr v-for="row in modelProperties" :key="row.name">
                <td><code>{{ row.name }}</code></td>
                <td>{{ row.type }}</td>
                <td>{{ row.description }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
      <section class="docs-section">
        <h2>Properties</h2>

        <div class="docs-table-wrapper">
          <table class="docs-table">
            <thead>
              <tr>
                <th>Property</th>
                <th>Type</th>
                <th>Default</th>
                <th>Description</th>
              </tr>
            </thead>

            <tbody>
              <tr v-for="row in properties" :key="row.name">
                <td><code>{{ row.name }}</code></td>
                <td>{{ row.type }}</td>
                <td><code>{{ row.default }}</code></td>
                <td>{{ row.description }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
      <section class="docs-section">
        <h2>Event Reference</h2>

        <div class="docs-table-wrapper">
          <table class="docs-table">
            <thead>
              <tr>
                <th>Event</th>
                <th>Payload</th>
                <th>Description</th>
              </tr>
            </thead>

            <tbody>
              <tr v-for="row in events" :key="row.name">
                <td><code>{{ row.name }}</code></td>
                <td><code>{{ row.payload }}</code></td>
                <td>{{ row.description }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
      <section class="docs-section">
        <h2>Slot Reference</h2>

        <div class="docs-table-wrapper">
          <table class="docs-table">
            <thead>
              <tr>
                <th>Slot</th>
                <th>Props</th>
                <th>Description</th>
              </tr>
            </thead>

            <tbody>
              <tr v-for="row in slots" :key="row.name">
                <td><code>{{ row.name }}</code></td>
                <td>{{ row.props }}</td>
                <td>{{ row.description }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </template>

    <template #accessibility>
      <section class="docs-section">
        <h2>Accessibility</h2>

        <ul class="docs-list">
          <li>Uses a navigation landmark labelled <code>Breadcrumb</code> containing an ordered list.</li>

          <li>The last item exposes <code>aria-current="page"</code> and is not a link.</li>

          <li>Items with a URL are native links; items with a command are native buttons.</li>

          <li>Disabled items are marked <code>aria-disabled</code> and cannot be selected.</li>

          <li>Separators are hidden from assistive technology.</li>

          <li>The ellipsis is a button labelled "Show hidden items".</li>

          <li>Focus indicators use <code>--mizu-focus</code>.</li>
        </ul>
      </section>
    </template>
  </Documentation>
</template>

<style scoped>
.docs-section + .docs-section {
  margin-top: 4rem;
}

.docs-preview--stack {
  flex-direction: column;
  align-items: stretch;
  gap: 2rem;
}

.docs-event-output {
  color: var(--mizu-text-muted);
}
</style>
