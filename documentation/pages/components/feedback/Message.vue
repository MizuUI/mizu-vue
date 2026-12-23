<script setup>
import { ref } from 'vue'
import { Button, Message } from '@/index.js'

import Documentation from '../../../views/Documentation.vue'

/* ==========================================
   MizuUI Documentation - Message
   ========================================== */

const severities = ['info', 'success', 'warn', 'error']
const variants = ['glass', 'solid', 'outlined']

const visible = ref(true)
const lastEvent = ref('Not closed yet')

function handleClose() {
  lastEvent.value = 'close emitted'
}

const properties = [
  { name: 'severity', type: 'String', default: "'info'", description: 'info, success, warn or error.' },
  { name: 'title', type: 'String', default: "''", description: 'Optional bold heading above the body.' },
  { name: 'icon', type: 'String | Boolean', default: 'severity icon', description: 'MizuUI icon name. Defaults per severity; false hides the icon.' },
  { name: 'closable', type: 'Boolean', default: 'false', description: 'Shows a close button.' },
  { name: 'visible', type: 'Boolean', default: 'true', description: 'Controls visibility. Supports v-model:visible.' },
  { name: 'variant', type: 'String', default: "'glass'", description: 'glass, solid or outlined.' },
  { name: 'closeLabel', type: 'String', default: "'Close'", description: 'Accessible label for the close button.' },
]

const events = [
  { name: 'update:visible', payload: 'Boolean', description: 'Emitted with false when the close button is pressed.' },
  { name: 'close', payload: '-', description: 'Emitted when the close button is pressed.' },
]

const slots = [
  { name: 'default', type: '-', default: '-', description: 'Message body.' },
]
</script>

<template>
  <Documentation title="Message">
    <template #description>
      <p>
        Message is an inline, persistent banner that stays
        in the page flow. Use Toast for transient feedback.
      </p>
    </template>

    <template #examples>
      <section class="docs-section">
        <h2>Import</h2>

        <pre><code>import { Message } from '@mizuui/mizu-vue'</code></pre>
      </section>

      <section class="docs-section">
        <h2>Severity</h2>

        <div class="docs-preview docs-preview--stack">
          <Message severity="info">Your trial ends in 3 days.</Message>
          <Message severity="success">Changes saved successfully.</Message>
          <Message severity="warn">Your session is about to expire.</Message>
          <Message severity="error">The payment could not be processed.</Message>
        </div>
      </section>

      <section class="docs-section">
        <h2>Title</h2>

        <div class="docs-preview docs-preview--stack">
          <Message severity="error" title="Upload failed">
            The file is larger than the 10 MB limit.
          </Message>
          <Message severity="info" title="Title only" />
        </div>
      </section>

      <section class="docs-section">
        <h2>Variants</h2>

        <div class="docs-preview docs-preview--stack">
          <template v-for="variant in variants" :key="variant">
            <Message
              v-for="severity in severities"
              :key="`${variant}-${severity}`"
              :variant="variant"
              :severity="severity"
              :title="variant"
            >
              A {{ severity }} message.
            </Message>
          </template>
        </div>
      </section>

      <section class="docs-section">
        <h2>Icon</h2>

        <p>Set <code>icon</code> to a MizuUI icon, or <code>false</code> to hide it.</p>

        <div class="docs-preview docs-preview--stack">
          <Message icon="bell">Custom icon.</Message>
          <Message :icon="false">No icon.</Message>
        </div>
      </section>

      <section class="docs-section">
        <h2>Closable</h2>

        <p>
          Use <code>v-model:visible</code> to control the message.
        </p>

        <div class="docs-preview docs-preview--stack">
          <Message
            v-model:visible="visible"
            severity="warn"
            title="Heads up"
            closable
            @close="handleClose"
          >
            Dismiss this message with the close button.
          </Message>

          <div>
            <Button label="Show again" size="sm" @click="visible = true" />
          </div>

          <output class="docs-event-output">{{ lastEvent }}</output>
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
              <tr v-for="event in events" :key="event.name">
                <td><code>{{ event.name }}</code></td>
                <td><code>{{ event.payload }}</code></td>
                <td>{{ event.description }}</td>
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
            Error and warning messages use <code>role="alert"</code>
            so they are announced immediately; info and success use
            <code>role="status"</code>.
          </li>

          <li>
            Severity is conveyed by icon as well as colour.
          </li>

          <li>
            The close button is a native button with an accessible
            label and a visible focus indicator.
          </li>
        </ul>
      </section>
    </template>
  </Documentation>
</template>
