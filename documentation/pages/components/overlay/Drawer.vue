<script setup>
import { ref } from 'vue'
import { Button, Drawer } from '@/index.js'

import Documentation from '../../../views/Documentation.vue'

/* ==========================================
   MizuUI Documentation - Drawer
   ========================================== */

const positions = ['right', 'left', 'top', 'bottom']
const sizes = ['sm', 'md', 'lg', 'full']

const position = ref('right')
const size = ref('md')
const open = ref(false)
const nonModal = ref(false)
const locked = ref(false)

function openAt(value, newSize = 'md') {
  position.value = value
  size.value = newSize
  open.value = true
}

const properties = [
  {
    name: 'modelValue',
    type: 'Boolean',
    default: 'false',
    description: 'Whether the drawer is open. Supports v-model.',
  },
  {
    name: 'position',
    type: 'String',
    default: "'right'",
    description: 'Edge the drawer slides from: left, right, top or bottom.',
  },
  {
    name: 'size',
    type: 'String',
    default: "'md'",
    description: 'Width (left/right) or height (top/bottom): sm, md, lg or full.',
  },
  {
    name: 'title',
    type: 'String',
    default: "''",
    description: 'Heading text. Use the header slot for custom content.',
  },
  {
    name: 'closable',
    type: 'Boolean',
    default: 'true',
    description: 'Shows the close button and allows Escape and backdrop dismissal.',
  },
  {
    name: 'closeOnBackdrop',
    type: 'Boolean',
    default: 'true',
    description: 'Close when the backdrop is clicked (requires closable).',
  },
  {
    name: 'modal',
    type: 'Boolean',
    default: 'true',
    description: 'Shows the frosted backdrop, traps focus and locks page scrolling. When false the page stays interactive.',
  },
]

const events = [
  {
    name: 'update:modelValue',
    payload: 'Boolean',
    description: 'Emitted when the user requests the drawer to close.',
  },
  {
    name: 'show',
    payload: 'None',
    description: 'Emitted after the drawer opens.',
  },
  {
    name: 'hide',
    payload: 'None',
    description: 'Emitted after the drawer has closed.',
  },
]

const slots = [
  {
    name: 'default',
    props: 'None',
    description: 'Scrollable drawer content.',
  },
  {
    name: 'header',
    props: 'None',
    description: 'Replaces the title text.',
  },
  {
    name: 'footer',
    props: 'None',
    description: 'Fixed actions beneath the content.',
  },
]

</script>

<template>
  <Documentation title="Drawer">
    <template #description>
      <p>
        A frosted-glass side sheet that slides in from any edge.
        Use it for detail panels, filters and secondary forms.
      </p>
    </template>

    <template #examples>
      <section class="docs-section">
        <h2>Position</h2>

        <p>Slide the drawer in from any edge.</p>

        <div class="docs-preview">
          <Button
            v-for="item in positions"
            :key="item"
            :label="item"
            @click="openAt(item)"
          />
        </div>
      </section>

      <section class="docs-section">
        <h2>Size</h2>

        <p>Sizes apply to the width, or the height for top and bottom.</p>

        <div class="docs-preview">
          <Button
            v-for="item in sizes"
            :key="item"
            :label="item"
            color="blue"
            @click="openAt('right', item)"
          />
        </div>
      </section>

      <section class="docs-section">
        <h2>Without Backdrop</h2>

        <p>
          With <code>modal</code> disabled the page behind remains
          interactive and scrollable.
        </p>

        <div class="docs-preview">
          <Button label="Non-modal" color="green" @click="nonModal = true" />
        </div>
      </section>

      <section class="docs-section">
        <h2>Controlled Closing</h2>

        <p>
          Setting <code>closable</code> to false disables the close
          button, Escape and backdrop dismissal.
        </p>

        <div class="docs-preview">
          <Button label="Locked Drawer" color="purple" @click="locked = true" />
        </div>
      </section>

      <Drawer v-model="open" :position="position" :size="size" title="Customer Details">
        <p>Content scrolls when it exceeds the available space.</p>

        <template #footer>
          <Button label="Cancel" @click="open = false" />
          <Button label="Save" color="blue" @click="open = false" />
        </template>
      </Drawer>

      <Drawer v-model="nonModal" :modal="false" title="Notes">
        <p>The page behind is still usable.</p>
      </Drawer>

      <Drawer v-model="locked" :closable="false" title="Required Step">
        <p>This drawer can only be closed with the button below.</p>

        <template #footer>
          <Button label="Continue" color="purple" @click="locked = false" />
        </template>
      </Drawer>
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
    </template>

    <template #accessibility>
      <section class="docs-section">
        <h2>Accessibility</h2>

        <ul class="docs-list">
          <li>
            Built on a native <code>dialog</code>, labelled by its
            title (or "Drawer" when untitled).
          </li>

          <li>
            Modal drawers trap focus, close with Escape and return
            focus to the element that opened them.
          </li>

          <li>
            Non-modal drawers also close with Escape and restore
            focus, but do not trap it.
          </li>

          <li>
            Page scrolling is locked while a modal drawer is open
            and restored when the last open overlay closes.
          </li>

          <li>Slide animation is disabled for reduced motion.</li>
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
