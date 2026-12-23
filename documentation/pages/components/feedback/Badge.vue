<script setup>
import { Avatar, Badge, Button } from '@/index.js'

import Documentation from '../../../views/Documentation.vue'

/* ==========================================
   MizuUI Documentation - Badge
   ========================================== */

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

const positions = ['top-right', 'top-left', 'bottom-right', 'bottom-left']

const properties = [
  { name: 'value', type: 'Number | String', default: "''", description: 'Badge content.' },
  { name: 'max', type: 'Number', default: '0', description: 'Caps a numeric value, showing e.g. 99+. 0 disables the cap.' },
  { name: 'dot', type: 'Boolean', default: 'false', description: 'Shows a small dot instead of a value.' },
  { name: 'showZero', type: 'Boolean', default: 'false', description: 'Shows a wrapping badge when the value is 0.' },
  { name: 'position', type: 'String', default: "'top-right'", description: 'Corner when wrapping content: top-right, top-left, bottom-right or bottom-left.' },
  { name: 'color', type: 'String', default: "'glass'", description: 'Glass or one of the MizuUI colours.' },
  { name: 'size', type: 'String', default: "'md'", description: 'Badge size: sm, md or lg.' },
  { name: 'label', type: 'String', default: "''", description: 'Accessible name, announced as a status. Recommended for dots.' },
]

const events = []

const slots = [
  { name: 'default', type: '-', default: '-', description: 'Content to overlay the badge on. Without it the badge is an inline pill.' },
]
</script>

<template>
  <Documentation title="Badge">
    <template #description>
      <p>
        Badge is a small count or status indicator. Use it
        as an inline pill, or wrap content to show it as a
        corner indicator.
      </p>
    </template>

    <template #examples>
      <section class="docs-section">
        <h2>Import</h2>

        <pre><code>import { Badge } from '@mizuui/mizu-vue'</code></pre>
      </section>

      <section class="docs-section">
        <h2>Standalone</h2>

        <div class="docs-preview">
          <Badge value="2" />
          <Badge value="New" color="mizu" />
          <Badge :value="150" :max="99" color="red" />
          <Badge dot color="green" label="Online" />
        </div>
      </section>

      <section class="docs-section">
        <h2>Overlay</h2>

        <p>
          Wrap content to place the badge on a corner. It is
          hidden when the value is 0 or empty unless
          <code>showZero</code> is set.
        </p>

        <div class="docs-preview">
          <Badge :value="5" color="red">
            <Button label="Inbox" icon="envelope" />
          </Badge>

          <Badge :value="120" :max="99" color="mizu">
            <Avatar label="Ada Lovelace" />
          </Badge>

          <Badge dot color="green" label="Online">
            <Avatar label="Grace Hopper" />
          </Badge>

          <Badge :value="0" show-zero>
            <Avatar label="Zero" />
          </Badge>

          <Badge :value="0" color="red">
            <Avatar label="Hidden" />
          </Badge>
        </div>
      </section>

      <section class="docs-section">
        <h2>Position</h2>

        <div class="docs-preview">
          <Badge
            v-for="position in positions"
            :key="position"
            :value="3"
            :position="position"
            color="blue"
          >
            <Avatar :label="position" shape="square" size="lg" />
          </Badge>
        </div>
      </section>

      <section class="docs-section">
        <h2>Sizes</h2>

        <div class="docs-preview">
          <Badge v-for="size in sizes" :key="size" :value="8" :size="size" />
          <Badge v-for="size in sizes" :key="`d-${size}`" dot :size="size" color="blue" />
        </div>
      </section>

      <section class="docs-section">
        <h2>Colours</h2>

        <div class="docs-preview">
          <Badge value="Glass" />
          <Badge v-for="color in colors" :key="color" :value="color" :color="color" />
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
              <tr v-for="property in properties" :key="property.name">
                <td><code>{{ property.name }}</code></td>
                <td>{{ property.type }}</td>
                <td><code>{{ property.default }}</code></td>
                <td>{{ property.description }}</td>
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
              <tr>
                <th>Slot</th>
                <th>Type</th>
                <th>Default</th>
                <th>Description</th>
              </tr>
            </thead>

            <tbody>
              <tr v-for="slot in slots" :key="slot.name">
                <td><code>{{ slot.name }}</code></td>
                <td>{{ slot.type }}</td>
                <td>{{ slot.default }}</td>
                <td>{{ slot.description }}</td>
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
            Badge text is real text, so counts are read by
            assistive technology in context.
          </li>

          <li>
            Dots carry no text. Provide <code>label</code> to
            expose a status name; without it they are hidden
            from assistive technology.
          </li>

          <li>
            Do not rely on colour alone to convey meaning;
            pair a dot with visible or accessible text.
          </li>

          <li>Badges are not interactive.</li>
        </ul>
      </section>
    </template>
  </Documentation>
</template>
