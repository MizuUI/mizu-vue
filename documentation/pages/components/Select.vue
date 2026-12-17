<script setup>
import { computed, ref } from 'vue'
import { Button, FormField, Select } from '@/index.js'

/* ==========================================
   Options
   ========================================== */

const dataTypes = [
  { id: 1, name: 'String', description: 'Stores text values' },
  { id: 2, name: 'Integer', description: 'Stores whole numbers' },
  { id: 3, name: 'Boolean', description: 'Stores true or false' },
  { id: 4, name: 'Date', description: 'Stores calendar dates' },
]

const countries = [
  'United Kingdom',
  'Ireland',
  'France',
  'Germany',
  'Spain',
]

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

const selectedType = ref(null)
const selectedTypeNoDescription = ref(2)
const selectedCountry = ref(null)
const selectedObject = ref(null)
const disabledValue = ref(3)

const colorValues = ref(
  Object.fromEntries(
    colors.map((color) => [color, 1])
  )
)

/* ==========================================
   Floating Label
   ========================================== */

const floatingCountry = ref(null)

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
    formResult.value = 'Please select a data type.'
    return
  }

  formResult.value =
    `Submitted with data type ${requiredValue.value}`
}

function resetForm() {
  requiredValue.value = null
  submitted.value = false
  formResult.value = 'Not submitted'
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
      description. The closed Select always shows the selected
      option's label.
    </p>

    <p>
      Select can be used independently or combined with FormField
      for floating labels, required indicators and validation feedback.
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

  <!-- Without Description -->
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

  <!-- Simple Array -->
  <section class="docs-section">
    <div class="docs-section-heading">
      <h3>Simple Array</h3>

      <p>
        For an array of strings or numbers, no option properties
        are needed. Each item is both the label and the value.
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

  <!-- Whole Object -->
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
          Value:
          {{ selectedObject ? JSON.stringify(selectedObject) : '(none)' }}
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
        Optional colours tint the control, highlighted option,
        selected tick and open border.
        Mizu uses the signature brand gradient.
      </p>
    </div>

    <div class="docs-preview">
      <div class="docs-select-grid">
        <div
          v-for="color in colors"
          :key="color"
          class="docs-select-example"
        >
          <label :for="`select-${color}`">
            {{ color }}
          </label>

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

  <!-- Floating Label -->
  <section class="docs-section">
    <div class="docs-section-heading">
      <h3>Floating Label</h3>

      <p>
        Combine Select with FormField to display a floating label.
        The label begins inside the control and moves across
        the top border when focused.
      </p>

      <p>
        After selecting an option, the label remains raised.
        The label uses MizuUI's neutral glass appearance,
        regardless of the Select colour.
      </p>

      <p>
        FormField also supports standard and inline labels,
        help text and required indicators.
        See the FormField documentation for more examples.
      </p>
    </div>

    <div class="docs-preview">
      <div class="docs-select-example">
        <FormField
          label="Country"
          variant="floating"
          :model-value="floatingCountry"
        >
          <template #default="{ id }">
            <Select
              :id="id"
              v-model="floatingCountry"
              :options="countries"
              placeholder="Select a country"
            />
          </template>
        </FormField>

        <span class="docs-select-value">
          Value: {{ floatingCountry ?? '(none)' }}
        </span>
      </div>
    </div>
  </section>

  <!-- Validation -->
  <section class="docs-section">
    <div class="docs-section-heading">
      <h3>Required and Validation</h3>

      <p>
        Select supports required and invalid properties.
        Required communicates the field's requirement to
        assistive technology, while invalid displays a red
        border and subtle glow.
      </p>

      <p>
        FormField displays the validation message beneath
        the control. The application determines when validation
        occurs.
      </p>

      <p>
        Try submitting without selecting a data type.
        The field will display a Required message.
        Selecting an option clears the error automatically.
      </p>
    </div>

    <div class="docs-preview">
      <form
        class="docs-select-validation"
        novalidate
        @submit.prevent="handleSubmit"
      >
        <FormField
          label="Data Type"
          variant="floating"
          :model-value="requiredValue"
          required
          :error="requiredError"
        >
          <template
            #default="{ id, invalid, required, describedby }"
          >
            <Select
              :id="id"
              v-model="requiredValue"
              :options="dataTypes"
              option-label="name"
              option-value="id"
              name="dataType"
              placeholder="Select a data type"
              :invalid="invalid"
              :required="required"
              :aria-describedby="describedby"
            />
          </template>
        </FormField>

        <div class="docs-select-actions">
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
          class="docs-select-value"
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
        Disabled Selects cannot be opened or changed.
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
            <td>String | Number | Boolean | Object</td>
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
            <td>
              Property returned through v-model;
              omit to return the whole option
            </td>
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
            <td>
              Marks the Select as required for accessibility.
              Application validation is required.
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </section>
</template>

<style scoped>
/* ==========================================
   Select Documentation
   ========================================== */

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

/* ==========================================
   Colours
   ========================================== */

.docs-select-grid {
  display: grid;
  grid-template-columns: repeat(
    auto-fill,
    minmax(220px, 1fr)
  );

  gap: 20px;
  width: 100%;
}

/* ==========================================
   Validation
   ========================================== */

.docs-select-validation {
  display: flex;
  flex-direction: column;
  gap: 16px;

  width: 100%;
  max-width: 320px;
}

.docs-select-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}
</style>