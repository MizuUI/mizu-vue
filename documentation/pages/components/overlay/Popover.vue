<script setup>
import { ref } from 'vue'
import { Button, Popover } from '@/index.js'

import Documentation from '../../../views/Documentation.vue'

/* ==========================================
   MizuUI Documentation - Popover
   ========================================== */

const basicOpen = ref(false)
const controlled = ref(false)
const manual = ref()

const properties = [
  {
    name: 'modelValue',
    type: 'Boolean',
    default: 'false',
    description: 'Whether the popover is open. Supports v-model.',
  },
  {
    name: 'placement',
    type: 'String',
    default: "'bottom-start'",
    description: 'Alignment to the trigger: bottom-start or bottom-end. Opens above when there is no room below.',
  },
  {
    name: 'closeOnOutside',
    type: 'Boolean',
    default: 'true',
    description: 'Close when the user presses outside the popover and trigger.',
  },
  {
    name: 'ariaLabel',
    type: 'String',
    default: "''",
    description: 'Accessible name for the dialog panel.',
  },
]

const events = [
  {
    name: 'update:modelValue',
    payload: 'Boolean',
    description: 'Emitted when the open state changes.',
  },
  {
    name: 'show',
    payload: 'None',
    description: 'Emitted after the popover opens.',
  },
  {
    name: 'hide',
    payload: 'None',
    description: 'Emitted after the popover closes.',
  },
]

const slots = [
  {
    name: 'default',
    props: 'None',
    description: 'Popover content.',
  },
  {
    name: 'trigger',
    props: '{ open, toggle, attrs }',
    description: 'Element that anchors the popover. Bind attrs to apply aria attributes and the click handler.',
  },
]

const methods = [
  {
    name: 'show',
    signature: 'show(event?)',
    description: 'Opens the popover, anchored to event.currentTarget when given.',
  },
  {
    name: 'hide',
    signature: 'hide()',
    description: 'Closes the popover.',
  },
  {
    name: 'toggle',
    signature: 'toggle(event?)',
    description: 'Toggles the popover.',
  },
  {
    name: 'focus',
    signature: 'focus()',
    description: 'Moves focus to the panel.',
  },
]
</script>

<template>
  <Documentation title="Popover">
    <template #description>
      <p>
        A frosted-glass panel anchored to a trigger. Use it for
        small interactive content such as filters or quick settings.
        For a list of actions, use Menu instead.
      </p>
    </template>

    <template #examples>
      <section class="docs-section">
        <h2>Default</h2>

        <p>
          Bind the slot <code>attrs</code> to your trigger. Press
          Escape or click outside to close.
        </p>

        <div class="docs-preview">
          <Popover v-model="basicOpen" aria-label="Quick settings">
            <template #trigger="{ attrs }">
              <Button v-bind="attrs" label="Open Popover" color="blue" />
            </template>

            <p>Frosted glass content anchored to its trigger.</p>
          </Popover>
        </div>
      </section>

      <section class="docs-section">
        <h2>Placement</h2>

        <p>
          <code>bottom-end</code> aligns the popover's right edge
          with the trigger.
        </p>

        <div class="docs-preview">
          <Popover placement="bottom-end" aria-label="Aligned to end">
            <template #trigger="{ attrs }">
              <Button v-bind="attrs" label="Bottom End" />
            </template>

            <p>Aligned to the end of the trigger.</p>
          </Popover>
        </div>
      </section>

      <section class="docs-section">
        <h2>Controlled</h2>

        <p>
          With <code>closeOnOutside</code> disabled the popover
          closes only with Escape or an explicit action.
        </p>

        <div class="docs-preview">
          <Popover
            v-model="controlled"
            :close-on-outside="false"
            aria-label="Controlled popover"
          >
            <template #trigger="{ attrs }">
              <Button v-bind="attrs" label="Controlled" color="purple" />
            </template>

            <p>Clicking outside will not close this popover.</p>

            <Button label="Done" size="sm" @click="controlled = false" />
          </Popover>
        </div>
      </section>

      <section class="docs-section">
        <h2>Programmatic</h2>

        <p>
          Omit the trigger slot and call <code>toggle(event)</code>
          from any element.
        </p>

        <div class="docs-preview">
          <Button label="Toggle" color="green" @click="manual.toggle($event)" />

          <Popover ref="manual" aria-label="Programmatic popover">
            <p>Opened with <code>toggle(event)</code>.</p>
          </Popover>
        </div>
      </section>
    </template>

    <template #api>
      <section class="docs-section">
        <h2>Properties</h2>

        <div class="docs-table-wrapper">
          <table class="docs-table">
            <thead>
              <tr><th>Property</th><th>Type</th><th>Default</th><th>Description</th></tr>
            </thead>

            <tbody>
              <tr v-for="row in properties" :key="row.name">
                <td><code>{{ row.name }}</code></td>
                <td><code>{{ row.type }}</code></td>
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
              <tr><th>Event</th><th>Payload</th><th>Description</th></tr>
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
        <h2>Slots</h2>

        <div class="docs-table-wrapper">
          <table class="docs-table">
            <thead>
              <tr><th>Slot</th><th>Props</th><th>Description</th></tr>
            </thead>

            <tbody>
              <tr v-for="row in slots" :key="row.name">
                <td><code>{{ row.name }}</code></td>
                <td><code>{{ row.props }}</code></td>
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
              <tr><th>Method</th><th>Signature</th><th>Description</th></tr>
            </thead>

            <tbody>
              <tr v-for="row in methods" :key="row.name">
                <td><code>{{ row.name }}</code></td>
                <td><code>{{ row.signature }}</code></td>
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
          <li>
            The panel has <code>role="dialog"</code>; provide
            <code>ariaLabel</code> to name it.
          </li>

          <li>
            The trigger exposes <code>aria-haspopup="dialog"</code>,
            <code>aria-expanded</code> and <code>aria-controls</code>
            through the slot <code>attrs</code>.
          </li>

          <li>
            Focus moves to the panel on open. Escape closes it and
            returns focus to the trigger.
          </li>

          <li>
            The popover is not modal, so Tab continues through the page.
          </li>

          <li>Fade animation is disabled for reduced motion.</li>
        </ul>
      </section>
    </template>
  </Documentation>
</template>

<style scoped>
.docs-section + .docs-section {
  margin-top: 4rem;
}
</style>
