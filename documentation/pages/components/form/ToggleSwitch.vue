<script setup>
import { computed, ref } from 'vue'
import { Button, FormField, ToggleSwitch } from '@/index.js'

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
    colors.map((color) => [color, true])
  )
)

/* ==========================================
   Basic Examples
   ========================================== */

const notifications = ref(false)

/* ==========================================
   States
   ========================================== */

const disabledOn = ref(true)
const disabledOff = ref(false)

/* ==========================================
   Validation
   ========================================== */

const accepted = ref(false)
const submitted = ref(false)
const formResult = ref('Not submitted')

const requiredError = computed(() =>
  submitted.value && !accepted.value
    ? 'Required'
    : ''
)

function handleSubmit() {
  submitted.value = true

  if (requiredError.value) {
    formResult.value = 'Please accept the terms.'
    return
  }

  formResult.value = 'Terms accepted successfully.'
}

function resetForm() {
  accepted.value = false
  submitted.value = false
  formResult.value = 'Not submitted'
}
</script>

<template>
  <Documentation title="ToggleSwitch">
    <template #description>
      <p>
        An on/off switch built on a native checkbox with
        role="switch", featuring MizuUI's frosted-glass
        track and optional colours.
      </p>

      <p>
        ToggleSwitch supports native required validation and
        integrates with FormField for consistent validation feedback.
      </p>
    </template>

    <template #examples>
      <!-- Default -->
      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Default Glass</h3>

          <p>
            Switches use neutral frosted glass by default.
            Use v-model to bind the on/off state.
          </p>
        </div>

        <div class="docs-preview">
          <ToggleSwitch
            v-model="notifications"
            label="Notifications"
          />

          <span
            class="docs-interaction"
            aria-live="polite"
          >
            On: {{ notifications }}
          </span>
        </div>
      </section>

      <!-- Colours -->
      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Colours</h3>

          <p>
            Glass is the default appearance.
            Optional colours apply a subtle translucent tint
            when off and a stronger colour when on.
            Mizu uses the signature brand gradient.
          </p>
        </div>

        <div class="docs-preview">
          <ToggleSwitch
            v-for="color in colors"
            :key="color"
            v-model="colorValues[color]"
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
            Disabled switches cannot be changed.
            Both on and off disabled states are supported.
          </p>
        </div>

        <div class="docs-preview">
          <ToggleSwitch
            v-model="disabledOn"
            label="Disabled on"
            disabled
          />

          <ToggleSwitch
            v-model="disabledOff"
            label="Disabled off"
            disabled
          />
        </div>
      </section>

      <!-- Required and Validation -->
      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Required and Validation</h3>

          <p>
            ToggleSwitch supports native HTML required validation.
            When combined with FormField, the application can
            display consistent MizuUI validation feedback.
          </p>

          <p>
            Try clicking Submit while the switch is off.
            The track will display a red border and a Required
            message. Turning the switch on clears the error.
          </p>

          <p>
            Required should only be used when the switch must
            be on before submission. For ordinary on/off settings,
            both states are valid.
          </p>
        </div>

        <div class="docs-preview">
          <form
            class="docs-toggle-form"
            novalidate
            @submit.prevent="handleSubmit"
          >
            <FormField :error="requiredError">
              <template
                #default="{ id, invalid, describedby }"
              >
                <ToggleSwitch
                  :id="id"
                  v-model="accepted"
                  name="terms"
                  label="I accept the terms"
                  color="mizu"
                  required
                  :invalid="invalid"
                  :aria-describedby="describedby"
                />
              </template>
            </FormField>

            <div class="docs-toggle-actions">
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
            Available properties for the ToggleSwitch component.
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
                <td>Boolean</td>
                <td>false</td>
                <td>On state used by v-model</td>
              </tr>

              <tr>
                <td>label</td>
                <td>String</td>
                <td>''</td>
                <td>Optional switch label</td>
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
                <td>name</td>
                <td>String</td>
                <td>undefined</td>
                <td>
                  Form field name for native form submission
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
   ToggleSwitch Documentation
   ========================================== */

.docs-toggle-form {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 16px;

  width: 100%;
  max-width: 420px;
}

.docs-toggle-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}
</style>