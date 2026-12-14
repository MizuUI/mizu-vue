<script setup>
import { ref } from 'vue'
import { Checkbox } from '../../src/index.js'

const accepted = ref(false)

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
  Object.fromEntries(colors.map((color) => [color, true]))
)

const uncheckedValues = ref(
  Object.fromEntries(colors.map((color) => [color, false]))
)

const disabledChecked = ref(true)
const disabledUnchecked = ref(false)
const requiredValue = ref(false)
</script>

<template>
  <!-- Introduction -->
  <section class="docs-intro">
    <div class="docs-breadcrumb">
      Components / Checkbox
    </div>

    <h2>Checkbox</h2>

    <p>
      A native HTML checkbox with MizuUI's signature frosted-glass
      appearance, eleven optional colours and simple Boolean
      v-model support.
    </p>
  </section>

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

      <span class="docs-interaction" aria-live="polite">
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
        All checkboxes share the same neutral glass appearance when
        unchecked, regardless of their selected colour.
        Select a checkbox to see its colour.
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

  <!-- Required -->
  <section class="docs-section">
    <div class="docs-section-heading">
      <h3>Required</h3>

      <p>
        Uses native HTML required validation.
        The checkbox must be selected before a containing form can submit.
      </p>
    </div>

    <div class="docs-preview">
      <Checkbox
        v-model="requiredValue"
        label="Accept terms and conditions"
        required
      />

      <span class="docs-interaction" aria-live="polite">
        Accepted: {{ requiredValue }}
      </span>
    </div>
  </section>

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
            <td>Boolean</td>
            <td>false</td>
            <td>Checked state used by v-model</td>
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