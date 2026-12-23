<script setup>
import { computed, ref } from 'vue'
import { Button, Checkbox, FormField } from '@/index.js'

import Documentation from '../../../views/Documentation.vue'
/* ==========================================
   Default
   ========================================== */

const accepted = ref(false)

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
    colors.map((color) => [color, true])
  )
)

const uncheckedValues = ref(
  Object.fromEntries(
    colors.map((color) => [color, false])
  )
)

/* ==========================================
   States
   ========================================== */

const disabledChecked = ref(true)
const disabledUnchecked = ref(false)

/* ==========================================
   Validation
   ========================================== */

const requiredValue = ref(false)
const submitted = ref(false)
const formResult = ref('Not submitted')

const requiredError = computed(() =>
  submitted.value && !requiredValue.value
    ? 'Required'
    : ''
)

function handleSubmit() {
  submitted.value = true

  if (requiredError.value) {
    formResult.value = 'Please accept the terms and conditions.'
    return
  }

  formResult.value = 'Terms accepted successfully.'
}

function resetForm() {
  requiredValue.value = false
  submitted.value = false
  formResult.value = 'Not submitted'
}
</script>

<template>
  <Documentation title="Checkbox">
    <template #description>
      <p>
        A native HTML checkbox with MizuUI's signature frosted-glass
        appearance, eleven optional colours and simple Boolean
        v-model support.
      </p>

      <p>
        Checkbox supports native required validation and integrates
        with FormField for consistent validation messages.
      </p>
    </template>

    <template #examples>
      <!-- Default -->
      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Default Glass</h3>

          <p>
            Checkboxes use neutral frosted glass by default.
            When checked, the glass remains translucent and displays
            a theme-aware checkmark.
          </p>
        </div>

        <div class="docs-preview">
          <Checkbox
            v-model="accepted"
            label="I agree"
          />

          <span
            class="docs-interaction"
            aria-live="polite"
          >
            Checked: {{ accepted }}
          </span>
        </div>
      </section>

      <!-- Colours -->
      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Colours</h3>

          <p>
            Eleven optional colours are available, including MizuUI's
            signature cyan-to-violet gradient.
            When checked, the checkbox displays its selected colour.
          </p>
        </div>

        <div class="docs-preview">
          <Checkbox
            v-for="color in colors"
            :key="color"
            v-model="colorValues[color]"
            :color="color"
            :label="color"
          />
        </div>
      </section>

      <!-- Unchecked -->
      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Unchecked</h3>

          <p>
            Glass is the default appearance.
            Optional colours apply a translucent tint even when
            unchecked, becoming slightly stronger on hover.
            Select a checkbox to see its checked appearance.
          </p>
        </div>

        <div class="docs-preview">
          <Checkbox
            v-for="color in colors"
            :key="color"
            v-model="uncheckedValues[color]"
            :color="color"
            :label="color"
          />
        </div>
      </section>

      <!-- States -->
      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>States</h3>

          <p>
            Disabled checkboxes cannot be changed.
            Both checked and unchecked disabled states are supported.
          </p>
        </div>

        <div class="docs-preview">
          <Checkbox
            v-model="disabledChecked"
            label="Disabled checked"
            disabled
          />

          <Checkbox
            v-model="disabledUnchecked"
            label="Disabled unchecked"
            disabled
          />
        </div>
      </section>

      <!-- Required and Validation -->
      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Required and Validation</h3>

          <p>
            Checkbox supports native HTML required validation.
            When combined with FormField, the application can
            display consistent MizuUI validation feedback.
          </p>

          <p>
            Try clicking Submit without selecting the checkbox.
            The checkbox will display a red border and a Required
            message. Selecting it clears the error automatically.
          </p>
        </div>

        <div class="docs-preview">
          <form
            class="docs-checkbox-validation"
            novalidate
            @submit.prevent="handleSubmit"
          >
            <FormField
              :error="requiredError"
              required
            >
              <template
                #default="{ id, invalid, required, describedby }"
              >
                <Checkbox
                  :id="id"
                  v-model="requiredValue"
                  label="Accept terms and conditions"
                  :invalid="invalid"
                  :required="required"
                  :aria-describedby="describedby"
                />
              </template>
            </FormField>

            <div class="docs-checkbox-actions">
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
            Available properties for the Checkbox component.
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
                <td>Boolean | Array</td>
                <td>false</td>
                <td>Checked state used by v-model. Bind an array together with value to share one model across a group</td>
              </tr>

              <tr>
                <td>value</td>
                <td>String | Number | Boolean | Object</td>
                <td>undefined</td>
                <td>Entry added to or removed from an array model</td>
              </tr>

              <tr>
                <td>indeterminate</td>
                <td>Boolean</td>
                <td>false</td>
                <td>Partial state for a select-all checkbox; the next click checks it</td>
              </tr>

              <tr>
                <td>label</td>
                <td>String</td>
                <td>''</td>
                <td>Optional checkbox label</td>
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
   Checkbox Documentation
   ========================================== */

.docs-checkbox-validation {
  display: flex;
  flex-direction: column;
  gap: 16px;

  width: 100%;
  max-width: 420px;
}

.docs-checkbox-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}
</style>