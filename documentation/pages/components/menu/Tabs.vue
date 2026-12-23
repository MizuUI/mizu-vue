<script setup>
import { ref } from 'vue'
import { Tabs } from '@/index.js'

import Documentation from '../../../views/Documentation.vue'

/* ==========================================
   MizuUI Documentation - Tabs
   ========================================== */

const tabs = [
  { key: 'overview', label: 'Overview', icon: 'home' },
  { key: 'details', label: 'Details', icon: 'list' },
  { key: 'activity', label: 'Activity', badge: 3 },
  { key: 'archived', label: 'Archived', disabled: true },
]

const active = ref('overview')
const verticalActive = ref('overview')

const lastEvent = ref('No tab change yet')

function handleChange({ key, previousKey }) {
  lastEvent.value = `Changed from ${previousKey} to ${key}`
}

const keepAlive = ref('first')
const lazyActive = ref('first')

const simple = [
  { key: 'first', label: 'First' },
  { key: 'second', label: 'Second' },
  { key: 'third', label: 'Third' },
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
    description: 'Collection of tabs.',
  },
  {
    name: 'modelValue',
    type: 'String | Number',
    default: 'null',
    description: 'Key of the active tab. Supports v-model. Falls back to the first enabled tab.',
  },
  {
    name: 'orientation',
    type: 'String',
    default: "'horizontal'",
    description: 'horizontal or vertical.',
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
    name: 'lazy',
    type: 'Boolean',
    default: 'false',
    description: 'Mounts each panel on its first visit instead of immediately.',
  },
  {
    name: 'disabled',
    type: 'Boolean',
    default: 'false',
    description: 'Disables all tabs.',
  },
  {
    name: 'ariaLabel',
    type: 'String',
    default: "'Tabs'",
    description: 'Accessible label for the tab list.',
  },
]

const events = [
  {
    name: 'update:modelValue',
    payload: 'String | Number',
    description: 'Emitted when a different tab becomes active.',
  },
  {
    name: 'tab-change',
    payload: '{ item, key, previousKey, originalEvent }',
    description: 'Emitted when the active tab changes.',
  },
]

const slots = [
  {
    name: 'tab-{key}',
    props: '{ item, index }',
    description: 'Panel content for the tab with that key.',
  },
]

const methods = [
  {
    name: 'focus()',
    description: 'Moves focus to the active tab.',
  },
]

const modelProperties = [
  {
    name: 'key',
    type: 'String | Number',
    description: 'Unique identifier. Defaults to the index. Names the tab-{key} slot.',
  },
  {
    name: 'label',
    type: 'String',
    description: 'Visible tab text.',
  },
  {
    name: 'icon',
    type: 'String',
    description: 'Optional MizuUI icon.',
  },
  {
    name: 'badge',
    type: 'String | Number',
    description: 'Optional count or short text shown after the label.',
  },
  {
    name: 'disabled',
    type: 'Boolean',
    description: 'Prevents selection.',
  },
  {
    name: 'command',
    type: 'Function',
    description: 'Optional callback run when the tab is selected.',
  },
]
</script>

<template>
  <Documentation title="Tabs">
    <template #description>
      <p>
        Tabs switch between content panels. Panel content is
        supplied through <code>tab-{key}</code> slots.
      </p>

      <p>
        For navigation-only tabs that do not own content, use
        TabMenu.
      </p>
    </template>

    <template #examples>
      <section class="docs-section">
        <h2>Import</h2>

        <pre><code>import { Tabs } from '@mizuui/mizu-vue'</code></pre>
      </section>

      <section class="docs-section">
        <h2>Basic</h2>

        <p>
          Provide a <code>model</code>, bind the active key with
          <code>v-model</code> and supply each panel through a
          <code>tab-{key}</code> slot.
        </p>

        <div class="docs-preview">
          <Tabs v-model="active" :model="tabs">
            <template #tab-overview>Overview content.</template>
            <template #tab-details="{ item, index }">
              Details content for {{ item.label }} (tab {{ index + 1 }}).
            </template>
            <template #tab-activity>Activity content.</template>
          </Tabs>
        </div>
      </section>
      <section class="docs-section">
        <h2>Events</h2>

        <p>
          <code>tab-change</code> fires when the active tab changes.
        </p>

        <div class="docs-preview docs-preview--stack">
          <Tabs :model="simple" @tab-change="handleChange">
            <template #tab-first>First panel.</template>
            <template #tab-second>Second panel.</template>
            <template #tab-third>Third panel.</template>
          </Tabs>

          <output class="docs-event-output">{{ lastEvent }}</output>
        </div>
      </section>
      <section class="docs-section">
        <h2>Vertical</h2>

        <p>
          Set <code>orientation</code> to vertical. Up and Down
          arrows move between tabs.
        </p>

        <div class="docs-preview">
          <Tabs v-model="verticalActive" :model="tabs" orientation="vertical">
            <template #tab-overview>Overview content.</template>
            <template #tab-details>Details content.</template>
            <template #tab-activity>Activity content.</template>
          </Tabs>
        </div>
      </section>
      <section class="docs-section">
        <h2>Lazy Panels</h2>

        <p>
          Visited panels stay mounted and keep their state. With
          <code>lazy</code>, a panel is mounted only on its first
          visit. Type in the field, switch tabs and return.
        </p>

        <div class="docs-preview">
          <Tabs v-model="lazyActive" :model="simple" lazy>
            <template #tab-first><input placeholder="Kept while hidden" /></template>
            <template #tab-second>Mounted on first visit.</template>
            <template #tab-third>Mounted on first visit.</template>
          </Tabs>
        </div>
      </section>
      <section class="docs-section">
        <h2>Sizes</h2>

        <p>
          Choose <code>sm</code>, <code>md</code> or <code>lg</code>.
        </p>

        <div class="docs-preview docs-preview--stack">
          <Tabs v-for="size in sizes" :key="size" :model="simple" :size="size">
            <template #tab-first>{{ size }} panel.</template>
          </Tabs>
        </div>
      </section>
      <section class="docs-section">
        <h2>Colours</h2>

        <p>
          The colour is used for the active tab and indicator.
        </p>

        <div class="docs-preview docs-preview--stack">
          <Tabs v-for="color in colors" :key="color" :model="simple" :color="color">
            <template #tab-first>{{ color }} panel.</template>
          </Tabs>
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
      <section class="docs-section">
        <h2>Methods</h2>

        <div class="docs-table-wrapper">
          <table class="docs-table">
            <thead>
              <tr>
                <th>Method</th>
                <th>Description</th>
              </tr>
            </thead>

            <tbody>
              <tr v-for="row in methods" :key="row.name">
                <td><code>{{ row.name }}</code></td>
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
          <li>Uses <code>role="tablist"</code>, <code>tab</code> and <code>tabpanel</code> with <code>aria-selected</code>, <code>aria-controls</code> and <code>aria-labelledby</code>.</li>

          <li>Roving tabindex: only the active tab is in the Tab order.</li>

          <li>Arrow keys (Left/Right, or Up/Down when vertical) move between enabled tabs and activate them; Home and End jump to the first and last.</li>

          <li>Disabled tabs are skipped and not focusable.</li>

          <li>Hidden panels use <code>display: none</code>, so they are removed from the accessibility tree.</li>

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
