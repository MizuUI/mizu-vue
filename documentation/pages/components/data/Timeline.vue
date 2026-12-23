<script setup>
import { Timeline } from '@/index.js'

import Documentation from '../../../views/Documentation.vue'

/* ==========================================
   MizuUI Documentation - Timeline
   ========================================== */

const steps = [
  { key: 'ordered', title: 'Ordered', description: 'Order received.', date: '15 Jan' },
  { key: 'shipped', title: 'Shipped', description: 'On its way.', date: '16 Jan' },
  { key: 'delivered', title: 'Delivered', description: 'Left at the front door.', date: '18 Jan' },
]

const statusEvents = [
  { title: 'Submitted', date: '09:00', status: 'complete', color: 'green' },
  { title: 'In review', date: '11:30', status: 'active' },
  { title: 'Approved', date: 'Pending', status: 'pending' },
]

const iconEvents = [
  { title: 'Created', icon: 'plus-circle', color: 'blue', date: 'Mon' },
  { title: 'Updated', icon: 'check', color: 'green', date: 'Tue' },
  { title: 'Alert', icon: 'exclamation-triangle', color: 'amber', date: 'Wed' },
]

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
    description: 'Collection of events.',
  },
  {
    name: 'align',
    type: 'String',
    default: "'left'",
    description: 'Content side: left (after the marker), right or alternate.',
  },
  {
    name: 'orientation',
    type: 'String',
    default: "'vertical'",
    description: 'vertical or horizontal.',
  },
  {
    name: 'color',
    type: 'String',
    default: "'mizu'",
    description: 'MizuUI colour: mizu, blue, green, red, amber, cyan, purple, gray, black, white or pink.',
  },
  {
    name: 'ariaLabel',
    type: 'String',
    default: "''",
    description: 'Optional accessible label for the list.',
  },
]

const events = [
]

const slots = [
  {
    name: 'marker',
    props: '{ item, index }',
    description: 'Replaces the marker content.',
  },
  {
    name: 'content',
    props: '{ item, index }',
    description: 'Replaces the title and description.',
  },
  {
    name: 'opposite',
    props: '{ item, index }',
    description: 'Replaces the date on the opposite side.',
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
    name: 'title',
    type: 'String',
    description: 'Event heading.',
  },
  {
    name: 'description',
    type: 'String',
    description: 'Supporting text.',
  },
  {
    name: 'date',
    type: 'String',
    description: 'Text shown on the opposite side.',
  },
  {
    name: 'icon',
    type: 'String',
    description: 'Optional MizuUI icon shown in the marker.',
  },
  {
    name: 'color',
    type: 'String',
    description: 'Overrides the marker colour for this event.',
  },
  {
    name: 'status',
    type: 'String',
    description: 'complete, active or pending. Active exposes aria-current="step".',
  },
]
</script>

<template>
  <Documentation title="Timeline">
    <template #description>
      <p>
        Timeline lists events in order, each with a marker joined
        to the next by a connector line.
      </p>

      <p>
        It is display-only; use slots for custom markers and
        content.
      </p>
    </template>

    <template #examples>
      <section class="docs-section">
        <h2>Import</h2>

        <pre><code>import { Timeline } from '@mizuui/mizu-vue'</code></pre>
      </section>

      <section class="docs-section">
        <h2>Basic</h2>

        <p>
          Each event has a marker joined to the next by a connector.
          <code>date</code> appears on the opposite side.
        </p>

        <div class="docs-preview">
          <Timeline :model="steps" />
        </div>
      </section>
      <section class="docs-section">
        <h2>Alignment</h2>

        <p>
          Use <code>align</code> to place content on the right or
          left of the markers, or alternate between them.
        </p>

        <div class="docs-preview docs-preview--stack">
          <Timeline :model="steps" align="right" />

          <Timeline :model="steps" align="alternate" />
        </div>
      </section>
      <section class="docs-section">
        <h2>Horizontal</h2>

        <p>
          Set <code>orientation</code> to horizontal.
        </p>

        <div class="docs-preview docs-preview--stack">
          <Timeline :model="steps" orientation="horizontal" />

          <Timeline :model="steps" orientation="horizontal" align="alternate" />
        </div>
      </section>
      <section class="docs-section">
        <h2>Status and Icons</h2>

        <p>
          A <code>status</code> of complete, active or pending sets
          the marker style; complete events show a check. An
          <code>icon</code> replaces the dot and each event can have
          its own <code>color</code>.
        </p>

        <div class="docs-preview docs-preview--stack">
          <Timeline :model="statusEvents" />

          <Timeline :model="iconEvents" />
        </div>
      </section>
      <section class="docs-section">
        <h2>Slots</h2>

        <p>
          Customise the <code>marker</code>, <code>content</code> and
          <code>opposite</code> slots. Each receives <code>item</code> and <code>index</code>.
        </p>

        <div class="docs-preview">
          <Timeline :model="steps">
            <template #opposite="{ item }"><strong>{{ item.date }}</strong></template>
            <template #content="{ item, index }">
              {{ index + 1 }}. {{ item.title }}
            </template>
          </Timeline>
        </div>
      </section>
      <section class="docs-section">
        <h2>Colours</h2>

        <p>
          The default marker colour. Mizu uses the signature gradient.
        </p>

        <div class="docs-preview docs-preview--stack">
          <Timeline
            v-for="color in colors"
            :key="color"
            :model="steps.slice(0, 2)"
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
          <li>Rendered as an ordered list, so the sequence is announced.</li>

          <li>Markers are decorative and hidden from assistive technology.</li>

          <li>The active event exposes <code>aria-current="step"</code>.</li>

          <li>Status is also conveyed by the check icon and neutral marker styling, not by colour alone; add text in the content for other states.</li>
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
