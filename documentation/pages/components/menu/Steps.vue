<script setup>
import { ref } from 'vue'
import { Steps } from '@/index.js'

import Documentation from '../../../views/Documentation.vue'

/* ==========================================
   MizuUI Documentation - Steps
   ========================================== */

const workflow = [
  { label: 'Personal Info' },
  { label: 'Reservation' },
  { label: 'Review' },
]

const basicActive = ref(0)

const iconItems = [
  { label: 'Account', icon: 'home' },
  { label: 'Payment', icon: 'list' },
  { label: 'Confirm', icon: 'envelope' },
]

const iconActive = ref(1)

const interactiveActive = ref(1)
const lastEvent = ref('No step selected yet')

function handleStepSelect({ item, key }) {
  lastEvent.value = `Selected: ${item.label} (${key})`
}

const disabledItems = [
  { key: 'details', label: 'Details' },
  { key: 'shipping', label: 'Shipping' },
  { key: 'payment', label: 'Payment', disabled: true },
  { key: 'review', label: 'Review', disabled: true },
]

const disabledActive = ref('details')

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
    description: 'Collection of steps.',
  },
  {
    name: 'modelValue',
    type: 'String | Number',
    default: 'null',
    description: 'Key of the active step. Supports v-model. Falls back to the first step.',
  },
  {
    name: 'readonly',
    type: 'Boolean',
    default: 'true',
    description: 'Displays progress only. Set to false to let users select steps.',
  },
  {
    name: 'color',
    type: 'String',
    default: "'mizu'",
    description: 'MizuUI colour used for the active and completed steps.',
  },
  {
    name: 'size',
    type: 'String',
    default: "'md'",
    description: 'Component size: sm, md or lg.',
  },
  {
    name: 'disabled',
    type: 'Boolean',
    default: 'false',
    description: 'Disables the entire Steps component.',
  },
  {
    name: 'ariaLabel',
    type: 'String',
    default: "'Progress'",
    description: 'Accessible label for the navigation landmark.',
  },
]

const events = [
  {
    name: 'update:modelValue',
    payload: 'String | Number',
    description: 'Emitted when a different step is selected.',
  },
  {
    name: 'step-select',
    payload: '{ item, key, originalEvent }',
    description: 'Emitted when a step is selected.',
  },
]

const modelProperties = [
  {
    name: 'key',
    type: 'String | Number',
    description: 'Unique identifier. Defaults to the step index.',
  },
  {
    name: 'label',
    type: 'String',
    description: 'Visible step text.',
  },
  {
    name: 'icon',
    type: 'String',
    description: 'Optional MizuUI icon shown instead of the step number.',
  },
  {
    name: 'disabled',
    type: 'Boolean',
    description: 'Prevents an individual step from being selected.',
  },
  {
    name: 'command',
    type: 'Function',
    description: 'Optional callback executed when the step is selected.',
  },
]
</script>

<template>
  <Documentation title="Steps">
    <template #description>
      <p>
        Steps is an indicator for the stages of a
        workflow. Steps before the active one are
        shown as complete, joined by a progress line.
      </p>

      <p>
        Steps manages the indicator only. It does not
        render step content or depend on Vue Router;
        the application decides what each step shows.
        It is the foundation for a future Stepper.
      </p>
    </template>

    <template #examples>
      <section class="docs-section">
        <h2>Import</h2>

        <pre><code>import { Steps } from '@mizuui/mizu-vue'</code></pre>
      </section>

      <section class="docs-section">
        <h2>Basic</h2>

        <p>
          Provide an array of steps and use
          <code>v-model</code> to set the active step.
          Without a <code>key</code>, each step is
          identified by its index.
        </p>

        <div class="docs-preview docs-preview--stack">
          <Steps v-model="basicActive" :model="workflow" />

          <div class="docs-actions">
            <button
              type="button"
              class="docs-step-button"
              :disabled="basicActive === 0"
              @click="basicActive--"
            >
              Back
            </button>

            <button
              type="button"
              class="docs-step-button"
              :disabled="basicActive === workflow.length - 1"
              @click="basicActive++"
            >
              Next
            </button>
          </div>
        </div>
      </section>

      <section class="docs-section">
        <h2>Icons</h2>

        <p>
          Add an <code>icon</code> to show a MizuUI icon
          instead of the step number. Completed steps
          always show a check.
        </p>

        <div class="docs-preview">
          <Steps v-model="iconActive" :model="iconItems" />
        </div>
      </section>

      <section class="docs-section">
        <h2>Interactive</h2>

        <p>
          Set <code>readonly</code> to false to let users
          select a step. Disabled steps cannot be selected.
        </p>

        <div class="docs-preview docs-preview--stack">
          <Steps
            v-model="interactiveActive"
            :model="workflow"
            :readonly="false"
            @step-select="handleStepSelect"
          />

          <output class="docs-event-output">
            {{ lastEvent }}
          </output>
        </div>

        <div class="docs-preview">
          <Steps
            v-model="disabledActive"
            :model="disabledItems"
            :readonly="false"
          />
        </div>
      </section>

      <section class="docs-section">
        <h2>Sizes</h2>

        <div class="docs-preview docs-preview--stack">
          <Steps
            v-for="size in sizes"
            :key="size"
            :model="workflow"
            :model-value="1"
            :size="size"
          />
        </div>
      </section>

      <section class="docs-section">
        <h2>Colours</h2>

        <p>
          Glass markers stay visible at rest. The active
          step and progress line use the chosen colour;
          Mizu uses the signature gradient.
        </p>

        <div class="docs-preview docs-preview--stack">
          <Steps
            v-for="color in colors"
            :key="color"
            :model="workflow"
            :model-value="1"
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
              <tr
                v-for="property in modelProperties"
                :key="property.name"
              >
                <td><code>{{ property.name }}</code></td>
                <td>{{ property.type }}</td>
                <td>{{ property.description }}</td>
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
              <tr
                v-for="property in properties"
                :key="property.name"
              >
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
              <tr
                v-for="event in events"
                :key="event.name"
              >
                <td><code>{{ event.name }}</code></td>
                <td><code>{{ event.payload }}</code></td>
                <td>{{ event.description }}</td>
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
          <li>Uses a navigation landmark containing an ordered list.</li>

          <li>
            The active step exposes
            <code>aria-current="step"</code>.
          </li>

          <li>
            Steps are native buttons only when
            <code>readonly</code> is false, so keyboard
            users can Tab to them and press Enter or Space.
          </li>

          <li>
            Disabled steps are marked
            <code>aria-disabled</code> and are not focusable.
          </li>

          <li>
            Completion is conveyed by a check icon, not
            by colour alone.
          </li>

          <li>
            Focus indicators use <code>--mizu-focus</code>.
          </li>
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

.docs-actions {
  display: flex;
  justify-content: center;
  gap: 0.75rem;
}

.docs-step-button {
  padding: 0.4rem 1rem;

  border: 1px solid var(--mizu-border);
  border-radius: 0.5rem;

  background: var(--mizu-glass-bg);
  color: var(--mizu-text);

  font: inherit;
  cursor: pointer;
}

.docs-step-button:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}

.docs-event-output {
  text-align: center;
  color: var(--mizu-text-muted);
}
</style>
