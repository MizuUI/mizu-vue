<script setup>
import { ref } from 'vue'
import { Radio } from '../../src/index.js'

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

const size = ref('md')
const selectedColor = ref('glass')
const disabledValue = ref('a')
const requiredValue = ref(null)
const numberValue = ref(1)
</script>

<template>
  <!-- Introduction -->
  <section class="docs-intro">
    <div class="docs-breadcrumb">
      Components / Radio
    </div>

    <h2>Radio</h2>

    <p>
      A native HTML radio button with MizuUI's signature frosted-glass
      appearance and optional colours. Radios that share a name and
      v-model form a group.
    </p>
  </section>

  <!-- Default -->
  <section class="docs-section">
    <div class="docs-section-heading">
      <h3>Default Glass</h3>

      <p>
        Radios use neutral frosted glass by default.
        Bind each option to the same v-model and give them the same name.
      </p>
    </div>

    <div class="docs-preview">
      <Radio v-model="choice" name="choice" value="option1" label="Option 1" />
      <Radio v-model="choice" name="choice" value="option2" label="Option 2" />
      <Radio v-model="choice" name="choice" value="option3" label="Option 3" />

      <span class="docs-interaction" aria-live="polite">
        Selected: {{ size }}
      </span>
    </div>
  </section>

  <!-- Colours -->
  <section class="docs-section">
    <div class="docs-section-heading">
      <h3>Colours</h3>

      <p>
        Twelve colour options are available, including glass and
        MizuUI's signature gradient. Select an option to see its colour.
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

  <!-- Values -->
  <section class="docs-section">
    <div class="docs-section-heading">
      <h3>Value Types</h3>

      <p>
        Values can be strings, numbers or Booleans.
        The bound value keeps its original type.
      </p>
    </div>

    <div class="docs-preview">
      <Radio v-model="numberValue" name="priority" :value="1" label="Low" color="green" />
      <Radio v-model="numberValue" name="priority" :value="2" label="Medium" color="amber" />
      <Radio v-model="numberValue" name="priority" :value="3" label="High" color="red" />

      <span class="docs-interaction" aria-live="polite">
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
      <Radio v-model="disabledValue" name="disabled" value="a" label="Disabled selected" disabled />
      <Radio v-model="disabledValue" name="disabled" value="b" label="Disabled unselected" disabled />
    </div>
  </section>

  <!-- Required -->
  <section class="docs-section">
    <div class="docs-section-heading">
      <h3>Required</h3>

      <p>
        Uses native HTML required validation.
        One option in the group must be selected before a containing
        form can submit.
      </p>
    </div>

    <div class="docs-preview">
      <Radio v-model="requiredValue" name="contact" value="email" label="Email" required />
      <Radio v-model="requiredValue" name="contact" value="phone" label="Phone" required />

      <span class="docs-interaction" aria-live="polite">
        Selected: {{ requiredValue ?? '(none)' }}
      </span>
    </div>
  </section>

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
            <td>Native group name; use the same name for every option</td>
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