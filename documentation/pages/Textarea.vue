<script setup>
import { ref } from 'vue'
import { Textarea } from '../../src/index.js'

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

const description = ref('')
const notes = ref('')
const requiredText = ref('')
const disabledText = ref('This textarea is disabled.')
const readonlyText = ref('This information cannot be edited.')

// Independent values for each colour
const colorValues = ref(
  Object.fromEntries(
    colors.map((color) => [color, ''])
  )
)
</script>

<template>
  <!-- Introduction -->
  <section class="docs-intro">
    <div class="docs-breadcrumb">
      Components / Textarea
    </div>

    <h2>Textarea</h2>

    <p>
      A multiline text input with MizuUI's signature frosted-glass
      appearance and optional colours. Resizing is disabled by default,
      with support for vertical resizing when needed.
    </p>
  </section>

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

  <!-- Required -->
  <section class="docs-section">
    <div class="docs-section-heading">
      <h3>Required</h3>

      <p>
        Uses native HTML required validation.
        The textarea must contain a value before its form can submit.
      </p>
    </div>

    <div class="docs-preview">
      <div class="docs-textarea-example">
        <label for="required-text">Required Notes</label>

        <Textarea
          id="required-text"
          v-model="requiredText"
          required
          placeholder="This field is required..."
        />
      </div>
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
</style>