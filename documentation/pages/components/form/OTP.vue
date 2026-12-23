<script setup>
import { computed, ref } from 'vue'
import { Button, OTP, Tag, ToggleSwitch } from '@/index.js'
import Documentation from '../../../views/Documentation.vue'

/* ==========================================
   MizuUI - OTP Documentation
   ========================================== */

/* ==========================================
   Colours
   ========================================== */

const colors = [
  'glass',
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

const colorValues = ref(
  Object.fromEntries(colors.map((color) => [color, '']))
)

/* ==========================================
   Default
   ========================================== */

const defaultCode = ref('')
const mizuCode = ref('')

/* ==========================================
   Length
   ========================================== */

const code4 = ref('')
const code6 = ref('')
const code8 = ref('')

/* ==========================================
   Masking
   ========================================== */

const maskedCode = ref('')
const masked = ref(true)

/* ==========================================
   Input Behaviour
   ========================================== */

const inputCode = ref('')

function fillExample() {
  inputCode.value = '482913'
}

/* ==========================================
   Completion
   ========================================== */

const completionCode = ref('')
const completedValue = ref('Not completed')
const completeCount = ref(0)

function handleComplete(value) {
  completeCount.value += 1
  completedValue.value = `Completed: ${value}`
}

function resetCompletion() {
  completionCode.value = ''
  completedValue.value = 'Not completed'
  completeCount.value = 0
}

/* ==========================================
   Validation
   ========================================== */

const requiredCode = ref('')
const submitted = ref(false)
const formResult = ref('Not submitted')

const requiredError = computed(() =>
  submitted.value && requiredCode.value.length !== 6
    ? 'Required'
    : ''
)

function handleSubmit() {
  submitted.value = true

  if (requiredError.value) {
    formResult.value = 'Please enter all six digits.'
    return
  }

  formResult.value = 'Code format validated successfully.'
}

function resetForm() {
  requiredCode.value = ''
  submitted.value = false
  formResult.value = 'Not submitted'
}

/* ==========================================
   States
   ========================================== */

const disabledCode = ref('123456')

/* ==========================================
   Usage Example
   ========================================== */

const usageCode = `<script setup>
import { ref } from 'vue'
import { OTP, Button } from '@mizuui/mizu-vue'

const code = ref('')

function verify() {
  if (code.value.length !== 6) return

  // Verify the code in your application.
}
<\/script>

<template>
  <form @submit.prevent="verify">
    <OTP
      v-model="code"
      :length="6"
      color="mizu"
      name="verificationCode"
      aria-label="Verification code"
      required
      @complete="verify"
    />

    <!-- Optional: hide entered digits -->
    <OTP v-model="code" mask />

    <Button
      label="Verify"
      type="submit"
      color="mizu"
      :disabled="code.length !== 6"
    />
  </form>
</template>`
</script>

<template>
  <Documentation title="OTP">
    <template #description>
      <p>
        A one-time password input featuring MizuUI's
        frosted-glass styling, twelve colours, configurable
        lengths and optional masking.
      </p>

      <p>
        Each digit moves you to the next box automatically.
        Behind the boxes is a single native input, so typing,
        pasting, mobile numeric keyboards and one-time-code
        autofill all work as normal.
      </p>

      <p>
        OTP captures the code but does not verify it.
        Validation and authentication belong to the
        consuming application.
      </p>
    </template>

    <template #examples>
      <!-- Usage -->
      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Usage</h3>

          <p>
            Import OTP and bind its value with v-model.
            The value is always a string of digits.
          </p>
        </div>

        <pre class="docs-otp-code"><code>{{ usageCode }}</code></pre>
      </section>

      <!-- Default Glass -->
      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Default Glass</h3>

          <p>
            OTP uses MizuUI's frosted glass by default, with six
            digits. The active box is highlighted and shows a
            caret, so it is always clear where the next digit goes.
          </p>

          <p>
            Mizu uses the signature brand gradient.
          </p>
        </div>

        <div class="docs-preview">
          <div class="docs-otp-pair">
            <div class="docs-otp-example">
              <span class="docs-otp-label">Glass</span>

              <OTP
                v-model="defaultCode"
                aria-label="Glass six-digit code"
              />

              <span class="docs-otp-value">
                Value: {{ defaultCode || '(empty)' }}
              </span>
            </div>

            <div class="docs-otp-example">
              <span class="docs-otp-label">Mizu</span>

              <OTP
                v-model="mizuCode"
                color="mizu"
                aria-label="Mizu six-digit code"
              />

              <span class="docs-otp-value">
                Value: {{ mizuCode || '(empty)' }}
              </span>
            </div>
          </div>
        </div>
      </section>

      <!-- Colours -->
      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Colours</h3>

          <p>
            Twelve colours are supported. Glass is the default;
            other colours tint the frosted digit boxes while
            keeping the shared glass material and focus styling.
          </p>
        </div>

        <div class="docs-preview">
          <div class="docs-otp-grid">
            <div
              v-for="color in colors"
              :key="color"
              class="docs-otp-example"
            >
              <span class="docs-otp-label docs-otp-label--capitalise">
                {{ color }}
              </span>

              <OTP
                v-model="colorValues[color]"
                :color="color"
                :length="4"
                :aria-label="`${color} four-digit code`"
              />
            </div>
          </div>
        </div>
      </section>

      <!-- Length -->
      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Length</h3>

          <p>
            Set length from 1 to 12. Six is the default.
            The value never exceeds the configured length.
          </p>
        </div>

        <div class="docs-preview">
          <div class="docs-otp-stack">
            <div class="docs-otp-example">
              <span class="docs-otp-label">4 digits</span>

              <OTP
                v-model="code4"
                :length="4"
                color="blue"
                aria-label="Four-digit code"
              />
            </div>

            <div class="docs-otp-example">
              <span class="docs-otp-label">6 digits</span>

              <OTP
                v-model="code6"
                :length="6"
                color="purple"
                aria-label="Six-digit code"
              />
            </div>

            <div class="docs-otp-example">
              <span class="docs-otp-label">8 digits</span>

              <OTP
                v-model="code8"
                :length="8"
                color="mizu"
                aria-label="Eight-digit code"
              />
            </div>
          </div>
        </div>
      </section>

      <!-- Masking -->
      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Masking</h3>

          <p>
            Add mask to show a dot instead of each entered digit.
            Only the display changes: the value is still the
            real digits.
          </p>

          <p>
            Masking is off by default. Verification codes are
            short-lived, and seeing the digits makes typing
            mistakes easier to spot. Use mask for PIN-style entry.
          </p>
        </div>

        <div class="docs-preview">
          <div class="docs-otp-example">
            <ToggleSwitch
              v-model="masked"
              label="Mask digits"
            />

            <OTP
              v-model="maskedCode"
              :mask="masked"
              color="mizu"
              aria-label="Masked code"
            />

            <span class="docs-otp-value">
              Value: {{ maskedCode || '(empty)' }}
            </span>
          </div>
        </div>
      </section>

      <!-- Input Behaviour -->
      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Input Behaviour</h3>

          <p>
            Typing a digit fills the active box and moves to the
            next. Click any box to move there; if it already holds
            a digit, typing replaces it.
          </p>

          <p>
            Letters and symbols are removed, so pasting
            "48-29-13" gives 482913. Extra digits beyond the
            length are ignored.
          </p>
        </div>

        <div class="docs-preview">
          <div class="docs-otp-example">
            <OTP
              v-model="inputCode"
              color="cyan"
              aria-label="Input behaviour example"
            />

            <span class="docs-otp-value">
              Value: {{ inputCode || '(empty)' }}
              ({{ inputCode.length }} / 6)
            </span>

            <div class="docs-otp-actions">
              <Button
                label="Fill example"
                color="cyan"
                @click="fillExample"
              />

              <Button
                label="Clear"
                color="gray"
                @click="inputCode = ''"
              />
            </div>
          </div>
        </div>
      </section>

      <!-- Completion -->
      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Completion</h3>

          <p>
            OTP emits complete once, when the code becomes full.
            Editing a digit in a full code does not emit it again,
            so it is safe to start verification from this event.
          </p>
        </div>

        <div class="docs-preview">
          <div class="docs-otp-example">
            <OTP
              v-model="completionCode"
              color="green"
              aria-label="Completion example"
              @complete="handleComplete"
            />

            <Tag
              v-if="completionCode.length === 6"
              label="Complete"
              color="green"
            />

            <span
              class="docs-otp-value"
              role="status"
              aria-live="polite"
            >
              {{ completedValue }}
              (complete emitted {{ completeCount }}
              {{ completeCount === 1 ? 'time' : 'times' }})
            </span>

            <div class="docs-otp-actions">
              <Button
                label="Reset"
                @click="resetCompletion"
              />
            </div>
          </div>
        </div>
      </section>

      <!-- Validation -->
      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Required and Validation</h3>

          <p>
            OTP supports required and invalid. Invalid shows
            MizuUI's red border and glow and sets aria-invalid.
            The application decides when a code is invalid.
          </p>

          <p>
            This example only checks that six digits were entered.
            Submit an incomplete code to see the invalid state.
          </p>
        </div>

        <div class="docs-preview">
          <form
            class="docs-otp-example"
            novalidate
            @submit.prevent="handleSubmit"
          >
            <label
              class="docs-otp-label"
              for="otp-required"
            >
              Verification code
            </label>

            <OTP
              id="otp-required"
              v-model="requiredCode"
              color="blue"
              name="verificationCode"
              required
              :invalid="Boolean(requiredError)"
              :aria-describedby="requiredError ? 'otp-required-error' : undefined"
            />

            <span
              v-if="requiredError"
              id="otp-required-error"
              class="docs-otp-error"
            >
              {{ requiredError }}
            </span>

            <div class="docs-otp-actions">
              <Button
                label="Submit"
                type="submit"
                color="blue"
              />

              <Button
                label="Reset"
                type="button"
                @click="resetForm"
              />
            </div>

            <span
              class="docs-otp-value"
              role="status"
              aria-live="polite"
            >
              {{ formResult }}
            </span>
          </form>
        </div>
      </section>

      <!-- States -->
      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>States</h3>

          <p>
            Disabled OTPs cannot be focused or edited.
            Existing values stay visible.
          </p>
        </div>

        <div class="docs-preview">
          <div class="docs-otp-example">
            <OTP
              v-model="disabledCode"
              disabled
              aria-label="Disabled verification code"
            />
          </div>
        </div>
      </section>
    </template>

    <template #api>
      <!-- Properties -->
      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Properties</h3>
        </div>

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
              <tr>
                <td>modelValue</td>
                <td>String</td>
                <td>''</td>
                <td>The code, digits only</td>
              </tr>

              <tr>
                <td>length</td>
                <td>Number</td>
                <td>6</td>
                <td>Number of digits, from 1 to 12</td>
              </tr>

              <tr>
                <td>mask</td>
                <td>Boolean</td>
                <td>false</td>
                <td>Shows • for entered digits. The value is unchanged.</td>
              </tr>

              <tr>
                <td>color</td>
                <td>String</td>
                <td>glass</td>
                <td>
                  glass, mizu, blue, green, red, amber,
                  cyan, purple, gray, black, white or pink
                </td>
              </tr>

              <tr>
                <td>invalid</td>
                <td>Boolean</td>
                <td>false</td>
                <td>Invalid styling and aria-invalid</td>
              </tr>

              <tr>
                <td>disabled</td>
                <td>Boolean</td>
                <td>false</td>
                <td>Disables the input</td>
              </tr>

              <tr>
                <td>required</td>
                <td>Boolean</td>
                <td>false</td>
                <td>Native required attribute</td>
              </tr>
            </tbody>
          </table>
        </div>

        <p class="docs-otp-note">
          Other attributes such as id, name and aria-describedby
          are passed to the native input.
        </p>
      </section>

      <!-- Events and Methods -->
      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Events and Methods</h3>
        </div>

        <div class="docs-table-wrapper">
          <table class="docs-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Type</th>
                <th>Description</th>
              </tr>
            </thead>

            <tbody>
              <tr>
                <td>update:modelValue</td>
                <td>Event (String)</td>
                <td>Emitted when the code changes</td>
              </tr>

              <tr>
                <td>complete</td>
                <td>Event (String)</td>
                <td>Emitted once, when the code becomes full</td>
              </tr>

              <tr>
                <td>focus()</td>
                <td>Method</td>
                <td>Focuses the OTP input</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </template>

    <template #accessibility>
      <!-- Keyboard -->
      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Keyboard</h3>
        </div>

        <div class="docs-table-wrapper">
          <table class="docs-table">
            <thead>
              <tr>
                <th>Key</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              <tr>
                <td>0–9</td>
                <td>Fills the active box and moves to the next</td>
              </tr>

              <tr>
                <td>Arrow Left / Right</td>
                <td>Moves to the previous or next box</td>
              </tr>

              <tr>
                <td>Home / End</td>
                <td>Moves to the first or last box</td>
              </tr>

              <tr>
                <td>Backspace</td>
                <td>
                  Clears the active digit; on an empty box,
                  clears the previous one
                </td>
              </tr>

              <tr>
                <td>Paste</td>
                <td>Fills the code, keeping digits only</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <!-- Accessibility -->
      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Accessibility</h3>

          <p>
            Screen readers see one text input, not separate boxes.
            Label it with a label element, aria-label or
            aria-labelledby. If none is given, it is named
            "Verification code".
          </p>

          <p>
            The input uses inputmode="numeric" and
            autocomplete="one-time-code", so mobile devices show
            a number pad and can offer codes received by SMS.
          </p>
        </div>
      </section>
    </template>
  </Documentation>
</template>

<style scoped>
/* ==========================================
   OTP Documentation - demo layout only
   ========================================== */

.docs-otp-example {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 0.75rem;

  min-width: 0;
}

.docs-otp-pair {
  display: flex;
  flex-wrap: wrap;
  gap: 2rem;

  width: 100%;
}

.docs-otp-stack {
  display: flex;
  flex-direction: column;
  gap: 1.75rem;

  width: 100%;
}

.docs-otp-grid {
  display: grid;
  grid-template-columns: repeat(
    auto-fill,
    minmax(min(100%, 220px), 1fr)
  );
  gap: 1.5rem;

  width: 100%;
}

.docs-otp-label {
  font-size: 0.875rem;
  font-weight: 600;
  color: var(--mizu-text);
}

.docs-otp-label--capitalise {
  text-transform: capitalize;
}

.docs-otp-value {
  font-size: 0.8rem;
  color: var(--mizu-text-muted);
  overflow-wrap: anywhere;
}

.docs-otp-error {
  font-size: 0.8rem;
  font-weight: 500;
  color: var(--mizu-red);
}

.docs-otp-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
}

.docs-otp-note {
  margin: 0.75rem 0 0;

  font-size: 0.85rem;
  color: var(--mizu-text-muted);
}

.docs-otp-code {
  width: 100%;
  margin: 0;
  padding: 1rem 1.25rem;

  overflow-x: auto;

  border: 1px solid var(--mizu-glass-border);
  border-radius: 0.75rem;

  background: var(--mizu-glass-bg);
  color: var(--mizu-text);

  font-family: ui-monospace, SFMono-Regular, Consolas, monospace;
  font-size: 0.8rem;
  line-height: 1.65;

  white-space: pre;
  tab-size: 2;
}

.docs-otp-code code {
  font: inherit;
}
</style>