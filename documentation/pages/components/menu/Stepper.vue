<script setup>
import { computed, ref } from 'vue'
import { Stepper, Input, FormField } from '@/index.js'

import Documentation from '../../../views/Documentation.vue'

/* ==========================================
   MizuUI Documentation - Stepper
   ========================================== */

/* Basic */

const basicSteps = [
  { key: 'details', label: 'Details' },
  { key: 'address', label: 'Address' },
  { key: 'review', label: 'Review' },
]

const basicStep = ref('details')
const name = ref('')
const city = ref('')
const basicFinished = ref(false)

/* Linear with validation */

const linearStep = ref('account')
const email = ref('')
const displayName = ref('')
const linearFinished = ref(false)

const emailError = computed(() =>
  attempted.value === 'account' && !email.value.includes('@')
    ? 'Enter a valid email address.'
    : ''
)

const nameError = computed(() =>
  attempted.value === 'profile' && !displayName.value.trim()
    ? 'Required'
    : ''
)

const attempted = ref('')

const linearSteps = computed(() => [
  {
    key: 'account',
    label: 'Account',
    description: 'Email address',
    error: Boolean(emailError.value),
  },
  {
    key: 'profile',
    label: 'Profile',
    description: 'Display name',
    error: Boolean(nameError.value),
  },
  { key: 'done', label: 'Done' },
])

// The application decides what is valid
function validate({ from }) {
  attempted.value = from

  if (from === 'account') {
    return email.value.includes('@')
  }

  if (from === 'profile') {
    return displayName.value.trim().length > 0
  }

  return true
}

function resetLinear(stepper) {
  email.value = ''
  displayName.value = ''
  attempted.value = ''
  linearFinished.value = false
  stepper.reset()
}

const linearRef = ref(null)

/* Async validation */

const asyncSteps = [
  { key: 'code', label: 'Code' },
  { key: 'confirm', label: 'Confirm' },
]

const asyncStep = ref('code')
const asyncCode = ref('')
const asyncMessage = ref('')

async function checkCode() {
  asyncMessage.value = 'Checking…'

  await new Promise((resolve) => setTimeout(resolve, 800))

  const valid = asyncCode.value === '1234'

  asyncMessage.value = valid
    ? 'Code accepted.'
    : 'Incorrect code. Try 1234.'

  return valid
}

/* Vertical */

const verticalSteps = [
  {
    key: 'plan',
    label: 'Choose a plan',
    description: 'Pick what suits you',
  },
  {
    key: 'billing',
    label: 'Billing',
    optional: true,
  },
  { key: 'confirm', label: 'Confirm' },
]

const verticalStep = ref('plan')

/* Icons, optional and error */

const richSteps = [
  { key: 'one', label: 'Account', icon: 'home' },
  {
    key: 'two',
    label: 'Preferences',
    icon: 'list',
    optional: true,
  },
  {
    key: 'three',
    label: 'Payment',
    icon: 'envelope',
    error: true,
  },
  {
    key: 'four',
    label: 'Locked',
    disabled: true,
  },
]

const richStep = ref('one')

/* Events */

const lastEvent = ref('No change yet')

function handleChange({ from, to }) {
  lastEvent.value = `${from} → ${to}`
}

/* Colours */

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

const colorStep = ref('b')

const colorSteps = [
  { key: 'a', label: 'One' },
  { key: 'b', label: 'Two' },
  { key: 'c', label: 'Three' },
]

/* Reference */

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
    name: 'orientation',
    type: 'String',
    default: "'horizontal'",
    description: 'horizontal or vertical. Vertical places each step\'s content beneath its heading.',
  },
  {
    name: 'linear',
    type: 'Boolean',
    default: 'false',
    description: 'Requires steps to be completed in order. Users can always go back.',
  },
  {
    name: 'beforeChange',
    type: 'Function',
    default: 'null',
    description: 'Called with { from, to, direction } before a change. Return false, or a promise of false, to block it. "to" is null when finishing.',
  },
  {
    name: 'controls',
    type: 'Boolean',
    default: 'true',
    description: 'Shows the Back and Next / Finish buttons.',
  },
  {
    name: 'backLabel',
    type: 'String',
    default: "'Back'",
    description: 'Back button text.',
  },
  {
    name: 'nextLabel',
    type: 'String',
    default: "'Next'",
    description: 'Next button text.',
  },
  {
    name: 'finishLabel',
    type: 'String',
    default: "'Finish'",
    description: 'Button text on the last step.',
  },
  {
    name: 'optionalLabel',
    type: 'String',
    default: "'Optional'",
    description: 'Text shown under steps marked optional.',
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
    description: 'Disables the entire Stepper.',
  },
  {
    name: 'ariaLabel',
    type: 'String',
    default: "'Steps'",
    description: 'Accessible label for the step list.',
  },
]

const modelProperties = [
  {
    name: 'key',
    type: 'String | Number',
    description: 'Unique identifier. Defaults to the step index. Also names the step-{key} slot.',
  },
  {
    name: 'label',
    type: 'String',
    description: 'Visible step title.',
  },
  {
    name: 'description',
    type: 'String',
    description: 'Optional smaller text under the label.',
  },
  {
    name: 'icon',
    type: 'String',
    description: 'Optional MizuUI icon shown instead of the step number.',
  },
  {
    name: 'optional',
    type: 'Boolean',
    description: 'Shows the optional label when no description is set.',
  },
  {
    name: 'completed',
    type: 'Boolean',
    description: 'Forces the completed state, for example when restoring saved progress.',
  },
  {
    name: 'error',
    type: 'Boolean',
    description: 'Marks the step as invalid. Set by the application.',
  },
  {
    name: 'disabled',
    type: 'Boolean',
    description: 'Prevents the step from being selected.',
  },
]

const events = [
  {
    name: 'update:modelValue',
    payload: 'String | Number',
    description: 'Emitted when the active step changes.',
  },
  {
    name: 'step-change',
    payload: '{ from, to }',
    description: 'Emitted with the previous and new step keys after a change.',
  },
  {
    name: 'finish',
    payload: 'none',
    description: 'Emitted when Finish is pressed on the last step and beforeChange allows it.',
  },
]

const slots = [
  {
    name: 'step-{key}',
    description: 'Content for the step with that key. Receives { item, index, isFirst, isLast, pending, back, next, goTo }.',
  },
  {
    name: 'controls',
    description: 'Replaces the Back and Next buttons. Receives the same scope as the step slots.',
  },
]

const methods = [
  {
    name: 'next()',
    description: 'Moves to the next enabled step, or finishes on the last step.',
  },
  {
    name: 'back()',
    description: 'Moves to the previous enabled step.',
  },
  {
    name: 'goTo(key)',
    description: 'Moves to a step, subject to linear mode and beforeChange.',
  },
  {
    name: 'reset()',
    description: 'Clears progress and returns to the first step.',
  },
]
</script>

<template>
  <Documentation title="Stepper">
    <template #description>
      <p>
        Stepper guides users through a multi-step workflow. It combines a
        step header, one content panel per step and Back / Next controls.
      </p>

      <p>
        Content is supplied through <code>step-{key}</code> slots.
        Stepper coordinates navigation but never validates business
        rules: use <code>beforeChange</code> to allow or block a move, and
        set <code>error</code> on a step to show it as invalid. Use
        <strong>Steps</strong> when you only need a progress indicator.
      </p>
    </template>

    <template #examples>
      <section class="docs-section">
        <h2>Import</h2>

        <pre><code>import { Stepper } from '@mizuui/mizu-vue'</code></pre>
      </section>

      <section class="docs-section">
        <h2>Basic</h2>

        <p>
          Provide the steps and a slot for each key. Panels that have
          been shown stay mounted, so typed values are kept when users
          go back.
        </p>

        <div class="docs-preview docs-preview--stack">
          <Stepper
            v-model="basicStep"
            :model="basicSteps"
            @finish="basicFinished = true"
          >
            <template #step-details>
              <Input v-model="name" placeholder="Full name" />
            </template>

            <template #step-address>
              <Input v-model="city" placeholder="City" />
            </template>

            <template #step-review>
              <p class="docs-summary">
                {{ name || 'No name' }} from {{ city || 'nowhere' }}
              </p>
            </template>
          </Stepper>

          <output class="docs-event-output">
            {{ basicFinished ? 'Finished' : 'In progress' }}
          </output>
        </div>
      </section>

      <section class="docs-section">
        <h2>Linear with Validation</h2>

        <p>
          Set <code>linear</code> so users cannot skip ahead, and supply
          <code>beforeChange</code> to decide whether a step is complete.
          Returning false blocks the move. Mark the step with
          <code>error</code> and show your own messages, for example with
          FormField.
        </p>

        <div class="docs-preview docs-preview--stack">
          <Stepper
            ref="linearRef"
            v-model="linearStep"
            :model="linearSteps"
            linear
            :before-change="validate"
            @finish="linearFinished = true"
          >
            <template #step-account>
              <FormField
                label="Email"
                :error="emailError"
                :model-value="email"
              >
                <template #default="{ id, invalid, describedby }">
                  <Input
                    :id="id"
                    v-model="email"
                    type="email"
                    :invalid="invalid"
                    :aria-describedby="describedby"
                  />
                </template>
              </FormField>
            </template>

            <template #step-profile>
              <FormField
                label="Display name"
                :error="nameError"
                :model-value="displayName"
              >
                <template #default="{ id, invalid, describedby }">
                  <Input
                    :id="id"
                    v-model="displayName"
                    :invalid="invalid"
                    :aria-describedby="describedby"
                  />
                </template>
              </FormField>
            </template>

            <template #step-done>
              <p class="docs-summary">
                {{ linearFinished ? 'All done.' : 'Press Finish to complete.' }}
              </p>
            </template>
          </Stepper>

          <button
            type="button"
            class="docs-step-button"
            @click="resetLinear(linearRef)"
          >
            Reset
          </button>
        </div>
      </section>

      <section class="docs-section">
        <h2>Async Validation</h2>

        <p>
          <code>beforeChange</code> may return a promise. Next shows a
          loading state while it runs, and the header is locked.
        </p>

        <div class="docs-preview docs-preview--stack">
          <Stepper
            v-model="asyncStep"
            :model="asyncSteps"
            :before-change="({ from }) => from === 'code' ? checkCode() : true"
          >
            <template #step-code>
              <Input v-model="asyncCode" placeholder="Enter 1234" />

              <p class="docs-summary" role="status">
                {{ asyncMessage }}
              </p>
            </template>

            <template #step-confirm>
              <p class="docs-summary">Verified.</p>
            </template>
          </Stepper>
        </div>
      </section>

      <section class="docs-section">
        <h2>Vertical</h2>

        <p>
          Vertical places each step's content beneath its heading, which
          suits narrow screens and long forms.
        </p>

        <div class="docs-preview">
          <Stepper
            v-model="verticalStep"
            :model="verticalSteps"
            orientation="vertical"
          >
            <template #step-plan>
              <p class="docs-summary">Choose Free or Pro.</p>
            </template>

            <template #step-billing>
              <p class="docs-summary">Billing details are optional.</p>
            </template>

            <template #step-confirm>
              <p class="docs-summary">Review and confirm.</p>
            </template>
          </Stepper>
        </div>
      </section>

      <section class="docs-section">
        <h2>Icons, Optional, Error and Disabled</h2>

        <p>
          Steps can show icons, an optional label, an error state or be
          disabled. Disabled steps are skipped by Next and Back.
        </p>

        <div class="docs-preview">
          <Stepper
            v-model="richStep"
            :model="richSteps"
          >
            <template #step-one>
              <p class="docs-summary">Account.</p>
            </template>

            <template #step-two>
              <p class="docs-summary">Preferences.</p>
            </template>

            <template #step-three>
              <p class="docs-summary">Payment needs attention.</p>
            </template>
          </Stepper>
        </div>
      </section>

      <section class="docs-section">
        <h2>Custom Controls and Events</h2>

        <p>
          Replace the buttons with the <code>controls</code> slot, or hide
          them with <code>:controls="false"</code> and use the exposed
          methods. <code>step-change</code> reports each move.
        </p>

        <div class="docs-preview docs-preview--stack">
          <Stepper
            :model="basicSteps"
            model-value="details"
            :controls="false"
            @step-change="handleChange"
          >
            <template #step-details>
              <p class="docs-summary">Details.</p>
            </template>

            <template #step-address>
              <p class="docs-summary">Address.</p>
            </template>

            <template #step-review>
              <p class="docs-summary">Review.</p>
            </template>

            <template #controls="{ back, next, isFirst, isLast }">
              <button
                type="button"
                class="docs-step-button"
                :disabled="isFirst"
                @click="back"
              >
                Previous
              </button>

              <button
                type="button"
                class="docs-step-button"
                :disabled="isLast"
                @click="next"
              >
                Continue
              </button>
            </template>
          </Stepper>

          <output class="docs-event-output">
            {{ lastEvent }}
          </output>
        </div>
      </section>

      <section class="docs-section">
        <h2>Colours</h2>

        <div class="docs-preview docs-preview--stack">
          <Stepper
            v-for="color in colors"
            :key="color"
            v-model="colorStep"
            :model="colorSteps"
            :color="color"
            size="sm"
            :controls="false"
          />
        </div>
      </section>

      <section class="docs-section">
        <h2>Step Model</h2>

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
        <h2>Events</h2>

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
        <h2>Slots</h2>

        <div class="docs-table-wrapper">
          <table class="docs-table">
            <thead>
              <tr>
                <th>Slot</th>
                <th>Description</th>
              </tr>
            </thead>

            <tbody>
              <tr v-for="row in slots" :key="row.name">
                <td><code>{{ row.name }}</code></td>
                <td>{{ row.description }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section class="docs-section">
        <h2>Methods</h2>

        <p>Available through a template ref.</p>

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
        <h2>Keyboard Navigation</h2>

        <div class="docs-table-wrapper">
          <table class="docs-table">
            <thead>
              <tr>
                <th>Key</th>
                <th>Behaviour</th>
              </tr>
            </thead>

            <tbody>
              <tr>
                <td><code>Tab</code></td>
                <td>Moves focus to the active step, then into its content.</td>
              </tr>

              <tr>
                <td><code>ArrowRight</code> / <code>ArrowDown</code></td>
                <td>Moves focus to the next enabled step (Right in horizontal, Down in vertical).</td>
              </tr>

              <tr>
                <td><code>ArrowLeft</code> / <code>ArrowUp</code></td>
                <td>Moves focus to the previous enabled step.</td>
              </tr>

              <tr>
                <td><code>Home</code> / <code>End</code></td>
                <td>Moves focus to the first or last enabled step.</td>
              </tr>

              <tr>
                <td><code>Enter</code> / <code>Space</code></td>
                <td>Selects the focused step, subject to linear mode and beforeChange.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section class="docs-section">
        <h2>Accessibility</h2>

        <ul class="docs-list">
          <li>
            Steps use the tab pattern: <code>tablist</code>,
            <code>tab</code> and <code>tabpanel</code>, linked with
            <code>aria-controls</code> and <code>aria-labelledby</code>.
          </li>

          <li>
            Steps that cannot be reached yet are marked
            <code>aria-disabled</code>.
          </li>

          <li>
            Completion and errors are shown by a check or
            exclamation mark, not by colour alone. Pair an
            <code>error</code> step with a visible message.
          </li>

          <li>
            Only the active panel is visible; panels that were shown
            stay mounted but hidden.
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

.docs-summary {
  margin: 0.75rem 0 0;
  color: var(--mizu-text-muted);
}

.docs-step-button {
  align-self: center;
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
