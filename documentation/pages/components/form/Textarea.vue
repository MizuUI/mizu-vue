<script setup>
import { computed, ref } from 'vue'
import { Button, FormField, Textarea } from '@/index.js'

import Documentation from '../../../views/Documentation.vue'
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
  Object.fromEntries(
    colors.map((color) => [color, ''])
  )
)

/* ==========================================
   Basic Examples
   ========================================== */

const description = ref('')
const notes = ref('')

/* ==========================================
   Floating Label
   ========================================== */

const floatingNotes = ref('')

/* ==========================================
   Validation
   ========================================== */

const requiredText = ref('')
const submitted = ref(false)
const formResult = ref('Not submitted')

const requiredError = computed(() =>
  submitted.value && !requiredText.value.trim()
    ? 'Required'
    : ''
)

function handleSubmit() {
  submitted.value = true

  if (requiredError.value) {
    formResult.value = 'Please enter some notes.'
    return
  }

  formResult.value = 'Notes submitted successfully.'
}

function resetForm() {
  requiredText.value = ''
  submitted.value = false
  formResult.value = 'Not submitted'
}

/* ==========================================
   States
   ========================================== */

const disabledText = ref('This textarea is disabled.')
const readonlyText = ref('This information cannot be edited.')
</script>

<template>
  <Documentation title="Textarea">
    <template #description>
      <p>
        A multiline text input with MizuUI's signature frosted-glass
        appearance and optional colours. Resizing is disabled by default,
        with support for vertical resizing when needed.
      </p>

      <p>
        Textarea can be used independently or combined with FormField
        for floating labels, required indicators and validation feedback.
      </p>
    </template>

    <template #examples>
      <!-- Default -->
      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Default Glass</h3>

          <p>
            A standard three-row textarea using neutral frosted glass.
            Resizing is disabled by default.
          </p>
        </div>

        <div class="docs-preview">
          <div class="docs-textarea-example">
            <label for="description">Description</label>

            <Textarea
              id="description"
              v-model="description"
              placeholder="Enter a description..."
            />

            <span class="docs-textarea-value">
              {{ description || '(empty)' }}
            </span>
          </div>
        </div>
      </section>

      <!-- Colours -->
      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Colours</h3>

          <p>
            Glass is the default appearance.
            Optional colours apply a translucent tint that becomes
            slightly stronger on hover or focus.
            Mizu uses the signature cyan-to-purple brand gradient.
          </p>
        </div>

        <div class="docs-preview">
          <div
            v-for="color in colors"
            :key="color"
            class="docs-textarea-example"
          >
            <label :for="`textarea-${color}`">
              {{ color }}
            </label>

            <Textarea
              :id="`textarea-${color}`"
              v-model="colorValues[color]"
              :color="color"
              :rows="3"
              :placeholder="`Enter ${color} text...`"
            />
          </div>
        </div>
      </section>

      <!-- Resizable -->
      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Resizable</h3>

          <p>
            Enable vertical resizing with the resizable property.
            The rows property controls the initial height.
          </p>
        </div>

        <div class="docs-preview">
          <div class="docs-textarea-example">
            <label for="notes">Notes</label>

            <Textarea
              id="notes"
              v-model="notes"
              :rows="5"
              resizable
              placeholder="Enter notes..."
            />
          </div>
        </div>
      </section>

      <!-- Floating Label -->
      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Floating Label</h3>

          <p>
            Combine Textarea with FormField to display a floating label.
            The label begins near the top-left corner of the Textarea,
            aligned with the first line of text.
          </p>

          <p>
            When focused, the label moves across the top border.
            Once text has been entered, the label remains raised.
            Clearing the text and leaving the field returns the label
            to its original position.
          </p>

          <p>
            FormField also supports standard and inline labels,
            help text and validation messages.
            See the FormField documentation for more examples.
          </p>
        </div>

        <div class="docs-preview">
          <div class="docs-textarea-example">
            <FormField
              label="Notes"
              variant="floating"
              :model-value="floatingNotes"
            >
              <template #default="{ id }">
                <Textarea
                  :id="id"
                  v-model="floatingNotes"
                  :rows="4"
                />
              </template>
            </FormField>

            <span class="docs-textarea-value">
              {{ floatingNotes || '(empty)' }}
            </span>
          </div>
        </div>
      </section>

      <!-- Required and Validation -->
      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Required and Validation</h3>

          <p>
            Textarea supports native HTML required validation.
            When combined with FormField, the application can
            display consistent MizuUI validation feedback.
          </p>

          <p>
            Try clicking Submit without entering any notes.
            The field will display a red border and a Required message.
            Entering text clears the error automatically.
          </p>
        </div>

        <div class="docs-preview">
          <form
            class="docs-textarea-validation"
            novalidate
            @submit.prevent="handleSubmit"
          >
            <FormField
              label="Required Notes"
              variant="floating"
              :model-value="requiredText"
              required
              :error="requiredError"
            >
              <template
                #default="{ id, invalid, required, describedby }"
              >
                <Textarea
                  :id="id"
                  v-model="requiredText"
                  :rows="4"
                  :invalid="invalid"
                  :required="required"
                  :aria-describedby="describedby"
                />
              </template>
            </FormField>

            <div class="docs-textarea-actions">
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
              class="docs-textarea-value"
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
            Disabled textareas cannot be interacted with.
            Readonly textareas remain focusable but cannot be edited.
          </p>
        </div>

        <div class="docs-preview">
          <div class="docs-textarea-example">
            <label for="disabled-text">Disabled</label>

            <Textarea
              id="disabled-text"
              v-model="disabledText"
              disabled
            />
          </div>

          <div class="docs-textarea-example">
            <label for="readonly-text">Readonly</label>

            <Textarea
              id="readonly-text"
              v-model="readonlyText"
              readonly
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

          <p>
            Available properties for the Textarea component.
          </p>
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
                <td>Value used by v-model</td>
              </tr>

              <tr>
                <td>placeholder</td>
                <td>String</td>
                <td>''</td>
                <td>Placeholder text</td>
              </tr>

              <tr>
                <td>rows</td>
                <td>Number</td>
                <td>3</td>
                <td>Initial number of rows</td>
              </tr>

              <tr>
                <td>resizable</td>
                <td>Boolean</td>
                <td>false</td>
                <td>Enables vertical resizing</td>
              </tr>

              <tr>
                <td>color</td>
                <td>String</td>
                <td>glass</td>
                <td>
                  glass, mizu, blue, green, red, amber, cyan,
                  purple, gray, black, white or pink
                </td>
              </tr>

              <tr>
                <td>invalid</td>
                <td>Boolean</td>
                <td>false</td>
                <td>
                  Displays invalid styling and sets aria-invalid
                  when true
                </td>
              </tr>

              <tr>
                <td>disabled</td>
                <td>Boolean</td>
                <td>false</td>
                <td>Disables interaction</td>
              </tr>

              <tr>
                <td>readonly</td>
                <td>Boolean</td>
                <td>false</td>
                <td>Prevents editing</td>
              </tr>

              <tr>
                <td>required</td>
                <td>Boolean</td>
                <td>false</td>
                <td>Enables native required validation</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </template>
  </Documentation>
</template>

<style scoped>
/* ==========================================
   Textarea Documentation
   ========================================== */

.docs-textarea-example {
  display: flex;
  flex-direction: column;
  gap: 8px;

  width: 100%;
  max-width: 420px;
}

.docs-textarea-example label {
  font-size: 13px;
  font-weight: 600;
  color: var(--mizu-text);
}

.docs-textarea-value {
  font-size: 12px;
  color: var(--mizu-text-muted);
  overflow-wrap: anywhere;
}

/* ==========================================
   Validation
   ========================================== */

.docs-textarea-validation {
  display: flex;
  flex-direction: column;
  gap: 16px;

  width: 100%;
  max-width: 420px;
}

.docs-textarea-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}
</style>