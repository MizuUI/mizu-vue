<script setup>
import { ref } from 'vue'
import { Button, Select } from '../../src/index.js'

const dataTypes = [
  { id: 1, name: 'String', description: 'Stores text values' },
  { id: 2, name: 'Integer', description: 'Stores whole numbers' },
  { id: 3, name: 'Boolean', description: 'Stores true or false' },
  { id: 4, name: 'Date', description: 'Stores calendar dates' },
]

const countries = ['United Kingdom', 'Ireland', 'France', 'Germany', 'Spain']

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

const selectedType = ref(null)
const selectedTypeNoDescription = ref(2)
const selectedCountry = ref(null)
const selectedObject = ref(null)
const disabledValue = ref(3)
const requiredValue = ref(null)
const formResult = ref('Not submitted')

const colorValues = ref(
  Object.fromEntries(colors.map((color) => [color, 1]))
)

function handleSubmit() {
  formResult.value = `Submitted with data type ${requiredValue.value}`
}
</script>

<template>
  <!-- Introduction -->
  <section class="docs-intro">
    <div class="docs-breadcrumb">
      Components / Select
    </div>

    <h2>Select</h2>

    <p>
      A frosted-glass dropdown that reads its options from an array.
      Choose which properties provide the label, value and optional
      description. The closed Select always shows the option label.
    </p>
  </section>

  <!-- Default -->
  <section class="docs-section">
    <div class="docs-section-heading">
      <h3>Label, Value and Description</h3>

      <p>
        optionLabel is displayed, optionValue is returned through
        v-model and optionDescription appears beneath each option
        in the list.
      </p>
    </div>

    <div class="docs-preview">
      <div class="docs-select-example">
        <label for="data-type">Data Type</label>

        <Select
          id="data-type"
          v-model="selectedType"
          :options="dataTypes"
          option-label="name"
          option-value="id"
          option-description="description"
          placeholder="Select a data type"
        />

        <span class="docs-select-value">
          Value: {{ selectedType ?? '(none)' }}
        </span>
      </div>
    </div>
  </section>

  <!-- Without description -->
  <section class="docs-section">
    <div class="docs-section-heading">
      <h3>Without Description</h3>

      <p>
        Omit optionDescription for a standard single-line list.
        This example has a preselected value.
      </p>
    </div>

    <div class="docs-preview">
      <div class="docs-select-example">
        <label for="data-type-simple">Data Type</label>

        <Select
          id="data-type-simple"
          v-model="selectedTypeNoDescription"
          :options="dataTypes"
          option-label="name"
          option-value="id"
        />

        <span class="docs-select-value">
          Value: {{ selectedTypeNoDescription ?? '(none)' }}
        </span>
      </div>
    </div>
  </section>

  <!-- Simple array -->
  <section class="docs-section">
    <div class="docs-section-heading">
      <h3>Simple Array</h3>

      <p>
        For an array of strings or numbers, no option properties are needed.
        Each item is both the label and the value.
      </p>
    </div>

    <div class="docs-preview">
      <div class="docs-select-example">
        <label for="country">Country</label>

        <Select
          id="country"
          v-model="selectedCountry"
          :options="countries"
          placeholder="Select a country"
        />

        <span class="docs-select-value">
          Value: {{ selectedCountry ?? '(none)' }}
        </span>
      </div>
    </div>
  </section>

  <!-- Whole object -->
  <section class="docs-section">
    <div class="docs-section-heading">
      <h3>Whole Object</h3>

      <p>
        Omit optionValue to return the entire selected object.
      </p>
    </div>

    <div class="docs-preview">
      <div class="docs-select-example">
        <label for="data-type-object">Data Type</label>

        <Select
          id="data-type-object"
          v-model="selectedObject"
          :options="dataTypes"
          option-label="name"
          option-description="description"
          placeholder="Select a data type"
        />

        <span class="docs-select-value">
          Value: {{ selectedObject ? JSON.stringify(selectedObject) : '(none)' }}
        </span>
      </div>
    </div>
  </section>

  <!-- Colours -->
  <section class="docs-section">
    <div class="docs-section-heading">
      <h3>Colours</h3>

      <p>
        Colour affects the highlighted option, selected tick and
        open border. Glass is the default.
      </p>
    </div>

    <div class="docs-preview">
      <div class="docs-select-grid">
        <div
          v-for="color in colors"
          :key="color"
          class="docs-select-example"
        >
          <label :for="`select-${color}`">{{ color }}</label>

          <Select
            :id="`select-${color}`"
            v-model="colorValues[color]"
            :options="dataTypes"
            option-label="name"
            option-value="id"
            option-description="description"
            :color="color"
          />
        </div>
      </div>
    </div>
  </section>

  <!-- States -->
  <section class="docs-section">
    <div class="docs-section-heading">
      <h3>States</h3>

      <p>
        Disabled Selects cannot be opened.
      </p>
    </div>

    <div class="docs-preview">
      <div class="docs-select-example">
        <label for="disabled-select">Disabled</label>

        <Select
          id="disabled-select"
          v-model="disabledValue"
          :options="dataTypes"
          option-label="name"
          option-value="id"
          disabled
        />
      </div>
    </div>
  </section>

  <!-- Required -->
  <section class="docs-section">
    <div class="docs-section-heading">
      <h3>Required</h3>

      <p>
        Uses native form validation through a hidden input.
        Try submitting without selecting a value.
      </p>
    </div>

    <div class="docs-preview">
      <form class="docs-select-example" @submit.prevent="handleSubmit">
        <label for="required-select">Data Type</label>

        <Select
          id="required-select"
          v-model="requiredValue"
          :options="dataTypes"
          option-label="name"
          option-value="id"
          name="dataType"
          placeholder="Select a data type"
          required
        />

        <Button
          label="Submit"
          type="submit"
          color="blue"
        />

        <span class="docs-select-value" aria-live="polite">
          {{ formResult }}
        </span>
      </form>
    </div>
  </section>

  <!-- Keyboard -->
  <section class="docs-section">
    <div class="docs-section-heading">
      <h3>Keyboard</h3>

      <p>
        Keyboard support when the Select has focus.
      </p>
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
            <td>Enter / Space</td>
            <td>Open the list, or select the highlighted option</td>
          </tr>

          <tr>
            <td>Arrow Down / Up</td>
            <td>Open the list, or move the highlight</td>
          </tr>

          <tr>
            <td>Home / End</td>
            <td>Highlight the first or last option</td>
          </tr>

          <tr>
            <td>Escape</td>
            <td>Close the list</td>
          </tr>

          <tr>
            <td>Tab</td>
            <td>Close the list and move focus</td>
          </tr>
        </tbody>
      </table>
    </div>
  </section>

  <!-- Properties -->
  <section class="docs-section">
    <div class="docs-section-heading">
      <h3>Properties</h3>

      <p>
        Available properties for the Select component.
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
            <td>Any</td>
            <td>null</td>
            <td>Selected value used by v-model</td>
          </tr>

          <tr>
            <td>options</td>
            <td>Array</td>
            <td>[]</td>
            <td>Objects or simple values to choose from</td>
          </tr>

          <tr>
            <td>optionLabel</td>
            <td>String</td>
            <td>undefined</td>
            <td>Property displayed as the option label</td>
          </tr>

          <tr>
            <td>optionValue</td>
            <td>String</td>
            <td>undefined</td>
            <td>Property returned through v-model; omit to return the whole option</td>
          </tr>

          <tr>
            <td>optionDescription</td>
            <td>String</td>
            <td>undefined</td>
            <td>Property shown as secondary text in the list</td>
          </tr>

          <tr>
            <td>placeholder</td>
            <td>String</td>
            <td>Select an option</td>
            <td>Text shown when nothing is selected</td>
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
            <td>id</td>
            <td>String</td>
            <td>generated</td>
            <td>Id of the trigger, for use with label for</td>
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
.docs-select-example {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 8px;
  width: 100%;
  max-width: 320px;
}

.docs-select-example label {
  font-size: 13px;
  font-weight: 600;
  color: var(--mizu-text);
  text-transform: capitalize;
}

.docs-select-value {
  font-size: 12px;
  color: var(--mizu-text-muted);
  overflow-wrap: anywhere;
}

.docs-select-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  gap: 20px;
  width: 100%;
}
</style>