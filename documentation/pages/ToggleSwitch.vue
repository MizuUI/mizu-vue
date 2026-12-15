<script setup>
import { ref } from 'vue'
import { Button, ToggleSwitch } from '../../src/index.js'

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

const notifications = ref(false)
const disabledOn = ref(true)
const disabledOff = ref(false)
const accepted = ref(false)
const formResult = ref('Not submitted')

const colorValues = ref(
  Object.fromEntries(colors.map((color) => [color, true]))
)

function handleSubmit() {
  formResult.value = 'Submitted'
}
</script>

<template>
  <!-- Introduction -->
  <section class="docs-intro">
    <div class="docs-breadcrumb">
      Components / ToggleSwitch
    </div>

    <h2>ToggleSwitch</h2>

    <p>
      An on/off switch built on a native checkbox with role="switch",
      featuring MizuUI's frosted-glass track and optional colours.
    </p>
  </section>

  <!-- Default -->
  <section class="docs-section">
    <div class="docs-section-heading">
      <h3>Default Glass</h3>

      <p>
        Switches use neutral frosted glass by default.
      </p>
    </div>

    <div class="docs-preview">
      <ToggleSwitch
        v-model="notifications"
        label="Notifications"
      />

      <span class="docs-interaction" aria-live="polite">
        On: {{ notifications }}
      </span>
    </div>
  </section>

  <!-- Colours -->
  <section class="docs-section">
    <div class="docs-section-heading">
      <h3>Colours</h3>

      <p>
        Colour is applied to the track when the switch is on.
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
      </p>
    </div>

    <div class="docs-preview">
      <ToggleSwitch v-model="disabledOn" label="Disabled on" disabled />
      <ToggleSwitch v-model="disabledOff" label="Disabled off" disabled />
    </div>
  </section>

  <!-- Required -->
  <section class="docs-section">
    <div class="docs-section-heading">
      <h3>Required</h3>

      <p>
        Uses native required validation. The switch must be on
        before a containing form can submit.
      </p>
    </div>

    <div class="docs-preview">
      <form class="docs-toggle-form" @submit.prevent="handleSubmit">
        <ToggleSwitch
          v-model="accepted"
          name="terms"
          label="I accept the terms"
          color="mizu"
          required
        />

        <Button label="Submit" type="submit" color="blue" />

        <span class="docs-interaction" aria-live="polite">
          {{ formResult }}
        </span>
      </form>
    </div>
  </section>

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
            <td>Optional label</td>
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
            <td>Form field name for native form submission</td>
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

<style scoped>
.docs-toggle-form {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 16px;
}
</style>