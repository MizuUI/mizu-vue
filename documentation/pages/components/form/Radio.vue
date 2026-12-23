<script setup>
import { computed, ref } from 'vue'
import { Button, FormField, Radio } from '@/index.js'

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

/* ==========================================
   Basic Examples
   ========================================== */

const choice = ref('option1')
const selectedColor = ref('glass')
const numberValue = ref(1)

/* ==========================================
   States
   ========================================== */

const disabledValue = ref('a')

/* ==========================================
   Validation
   ========================================== */

const requiredValue = ref(null)
const submitted = ref(false)
const formResult = ref('Not submitted')

const requiredError = computed(() =>
  submitted.value && requiredValue.value === null
    ? 'Required'
    : ''
)

function handleSubmit() {
  submitted.value = true

  if (requiredError.value) {
    formResult.value = 'Please select a contact method.'
    return
  }

  formResult.value =
    `Contact method selected: ${requiredValue.value}`
}

function resetForm() {
  requiredValue.value = null
  submitted.value = false
  formResult.value = 'Not submitted'
}
</script>

<template>
  <Documentation title="Radio">
    <template #description>
      <p>
        A native HTML radio button with MizuUI's signature
        frosted-glass appearance and optional colours.
        Radios that share a name and v-model form a group.
      </p>

      <p>
        Radio supports native required validation and integrates
        with FormField for consistent validation feedback.
      </p>
    </template>

    <template #examples>
      <!-- Default -->
      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Default Glass</h3>

          <p>
            Radios use neutral frosted glass by default.
            Bind each option to the same v-model and give them
            the same name.
          </p>
        </div>

        <div class="docs-preview">
          <Radio
            v-model="choice"
            name="choice"
            value="option1"
            label="Option 1"
          />

          <Radio
            v-model="choice"
            name="choice"
            value="option2"
            label="Option 2"
          />

          <Radio
            v-model="choice"
            name="choice"
            value="option3"
            label="Option 3"
          />

          <span
            class="docs-interaction"
            aria-live="polite"
          >
            Selected: {{ choice }}
          </span>
        </div>
      </section>

      <!-- Colours -->
      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Colours</h3>

          <p>
            Twelve colour options are available, including glass
            and MizuUI's signature gradient.
            Select an option to see its colour.
          </p>
        </div>

        <div class="docs-preview">
          <Radio
            v-for="color in colors"
            :key="color"
            v-model="selectedColor"
            name="colour"
            :value="color"
            :color="color"
            :label="color"
          />
        </div>
      </section>

      <!-- Value Types -->
      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Value Types</h3>

          <p>
            Values can be strings, numbers or Booleans.
            The bound value keeps its original type.
          </p>
        </div>

        <div class="docs-preview">
          <Radio
            v-model="numberValue"
            name="priority"
            :value="1"
            label="Low"
            color="green"
          />

          <Radio
            v-model="numberValue"
            name="priority"
            :value="2"
            label="Medium"
            color="amber"
          />

          <Radio
            v-model="numberValue"
            name="priority"
            :value="3"
            label="High"
            color="red"
          />

          <span
            class="docs-interaction"
            aria-live="polite"
          >
            Value: {{ numberValue }} ({{ typeof numberValue }})
          </span>
        </div>
      </section>

      <!-- States -->
      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>States</h3>

          <p>
            Disabled radios cannot be selected.
            Both selected and unselected disabled states are supported.
          </p>
        </div>

        <div class="docs-preview">
          <Radio
            v-model="disabledValue"
            name="disabled"
            value="a"
            label="Disabled selected"
            disabled
          />

          <Radio
            v-model="disabledValue"
            name="disabled"
            value="b"
            label="Disabled unselected"
            disabled
          />
        </div>
      </section>

      <!-- Required and Validation -->
      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Required and Validation</h3>

          <p>
            Radio supports native HTML required validation.
            When combined with FormField, the application can
            display consistent MizuUI validation feedback.
          </p>

          <p>
            Try clicking Submit without selecting a contact method.
            Both options will display a red border and a Required
            message. Selecting an option clears the error automatically.
          </p>
        </div>

        <div class="docs-preview">
          <form
            class="docs-radio-validation"
            novalidate
            @submit.prevent="handleSubmit"
          >
            <FormField :error="requiredError">
              <template #default="{ invalid, describedby }">
                <fieldset
                  class="docs-radio-fieldset"
                  :aria-describedby="describedby"
                >
                  <legend class="docs-radio-legend">
                    Preferred contact method
                    <span
                      class="docs-radio-required"
                      aria-hidden="true"
                    >
                      *
                    </span>
                  </legend>

                  <div class="docs-radio-options">
                    <Radio
                      v-model="requiredValue"
                      name="contact"
                      value="email"
                      label="Email"
                      required
                      :invalid="invalid"
                      :aria-describedby="describedby"
                    />

                    <Radio
                      v-model="requiredValue"
                      name="contact"
                      value="phone"
                      label="Phone"
                      required
                      :invalid="invalid"
                      :aria-describedby="describedby"
                    />
                  </div>
                </fieldset>
              </template>
            </FormField>

            <div class="docs-radio-actions">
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
              class="docs-interaction"
              role="status"
              aria-live="polite"
            >
              {{ formResult }}
            </span>
          </form>
        </div>
      </section>
    </template>

    <template #api>
      <!-- Properties -->
      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Properties</h3>

          <p>
            Available properties for the Radio component.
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
                <td>String | Number | Boolean</td>
                <td>null</td>
                <td>Selected value used by v-model</td>
              </tr>

              <tr>
                <td>value</td>
                <td>String | Number | Boolean</td>
                <td>required</td>
                <td>Value this radio represents</td>
              </tr>

              <tr>
                <td>name</td>
                <td>String</td>
                <td>undefined</td>
                <td>
                  Native group name;
                  use the same name for every option
                </td>
              </tr>

              <tr>
                <td>label</td>
                <td>String</td>
                <td>''</td>
                <td>Optional radio label</td>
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
   Radio Documentation
   ========================================== */

.docs-radio-validation {
  display: flex;
  flex-direction: column;
  gap: 16px;

  width: 100%;
  max-width: 420px;
}

.docs-radio-fieldset {
  margin: 0;
  padding: 0;
  border: 0;
  min-width: 0;
}

.docs-radio-legend {
  margin-bottom: 10px;

  font-size: 13px;
  font-weight: 600;
  color: var(--mizu-text);
}

.docs-radio-required {
  color: var(--mizu-red);
  margin-left: 2px;
}

.docs-radio-options {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
}

.docs-radio-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}
</style>