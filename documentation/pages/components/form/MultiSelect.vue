<script setup>
import { computed, ref } from 'vue'
import { Button, FormField, MultiSelect } from '@/index.js'
import Documentation from '../../../views/Documentation.vue'


/* ==========================================
   MizuUI - MultiSelect Documentation
   ========================================== */


/* ==========================================
   Data
   ========================================== */

const countries = [
  'United Kingdom',
  'Ireland',
  'France',
  'Germany',
  'Spain',
  'Italy',
  'Portugal',
  'Netherlands',
]


const services = [
  {
    id: 'azure',
    name: 'Azure',
    description: 'Cloud infrastructure and services',
  },
  {
    id: 'databricks',
    name: 'Databricks',
    description: 'Data engineering and analytics',
  },
  {
    id: 'sharepoint',
    name: 'SharePoint',
    description: 'Document management',
  },
  {
    id: 'powerbi',
    name: 'Power BI',
    description: 'Business intelligence',
  },
  {
    id: 'fabric',
    name: 'Microsoft Fabric',
    description: 'Unified data platform',
    disabled: true,
  },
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
   Example State
   ========================================== */

const basicValue = ref(['France', 'Spain'])
const objectValue = ref(['azure'])
const chipsValue = ref(['France', 'Spain', 'Italy', 'Germany'])
const filterValue = ref([])
const selectAllValue = ref([])
const clearValue = ref(['Ireland', 'Germany'])
const floatingValue = ref([])
const disabledValue = ref(['France'])
const nativeValue = ref(['azure', 'powerbi'])
const nativeResult = ref('Not submitted')


const colorValues = ref(
  Object.fromEntries(
    colors.map((color) => [color, ['France']])
  )
)


/* ==========================================
   Native Form Participation
   ========================================== */

function handleNativeSubmit(event) {
  const data = new FormData(event.target)

  nativeResult.value =
    `services = ${data.getAll('services').join(', ') || '(none)'}`
}


/* ==========================================
   Validation
   ========================================== */

const requiredValue = ref([])
const submitted = ref(false)
const succeeded = ref(false)


const requiredError = computed(() =>
  submitted.value && requiredValue.value.length === 0
    ? 'Required'
    : ''
)


function handleSubmit() {
  submitted.value = true
  succeeded.value = requiredValue.value.length > 0
}


function resetForm() {
  requiredValue.value = []
  submitted.value = false
  succeeded.value = false
}


/* ==========================================
   API Reference
   ========================================== */

const properties = [
  ['modelValue', 'Array', '[]', 'Selected values (v-model)'],
  ['options', 'Array', '[]', 'Strings, numbers or objects'],
  ['optionLabel', 'String', 'undefined', 'Object property used as the label'],
  ['optionValue', 'String', 'undefined', 'Object property used as the value'],
  ['optionDescription', 'String', 'undefined', 'Object property shown beneath the label'],
  ['optionDisabled', 'String', 'disabled', 'Object property that disables an option'],
  ['dataKey', 'String', 'undefined', 'Property used to compare object values'],
  ['placeholder', 'String', 'Select options', 'Text shown when nothing is selected'],
  ['maxChips', 'Number', '3', 'Show "N selected" instead of chips beyond this count'],
  ['selectedMessage', 'String', '{count} selected', 'Summary text; {count} is replaced'],
  ['selectAll', 'Boolean', 'false', 'Adds a Select all row that toggles every visible enabled option'],
  ['selectAllLabel', 'String', 'Select all', 'Label of the Select all row'],
  ['clearable', 'Boolean', 'false', 'Shows a button that clears the selection'],
  ['showClear', 'Boolean', 'false', 'Alias of clearable'],
  ['color', 'String', 'glass', 'glass, mizu, blue, green, red, amber, cyan, purple, gray, black, white or pink'],
  ['id', 'String', 'generated', 'Applied to the combobox trigger'],
  ['name', 'String', 'undefined', 'Renders one hidden input per selected value'],
  ['invalid', 'Boolean', 'false', 'Displays invalid styling and sets aria-invalid'],
  ['disabled', 'Boolean', 'false', 'Disables interaction'],
  ['required', 'Boolean', 'false', 'Sets aria-required on the trigger'],
  ['filter', 'Boolean', 'false', 'Adds a search box to the dropdown'],
  ['filterPlaceholder', 'String', 'Search...', 'Placeholder of the search box'],
  ['filterFields', 'Array', 'undefined', 'Option properties searched'],
  ['filterMatchMode', 'String', 'contains', 'contains, startsWith or exact'],
  ['filterMinLength', 'Number', '1', 'Characters required before filtering'],
  ['filterFunction', 'Function', 'null', 'Custom matcher receiving option and query'],
  ['emptyFilterMessage', 'String', 'No results for "{query}"', 'Message when filtering finds nothing'],
  ['highlightMatches', 'Boolean', 'true', 'Highlights matching label text'],
]


const events = [
  ['update:modelValue', 'Array', 'Emitted when the selection changes'],
  ['change', 'Array', 'Emitted with the new selection after a change'],
]


const slots = []


const methods = [
  ['focus()', 'Focuses the combobox trigger'],
  ['open()', 'Opens the dropdown'],
  ['close()', 'Closes the dropdown'],
]


const keys = [
  ['Enter / Space', 'Open the dropdown, or toggle the active option'],
  ['Arrow Down / Up', 'Open the dropdown or move between enabled options'],
  ['Home / End', 'Move to the first or last enabled option'],
  ['Backspace', 'Remove the last selected value while closed'],
  ['Escape', 'Close the dropdown and return focus to the trigger'],
  ['Tab', 'Close the dropdown; from the search box, return focus to the trigger'],
  ['Typing', 'Open a filterable MultiSelect and begin searching'],
]
</script>


<template>
  <Documentation title="MultiSelect">
    <template #description>
      <p>
        A frosted-glass dropdown for choosing several
        values. Selections appear as removable chips, or
        as a short summary when there are many.
      </p>

      <p>
        MultiSelect shares Select's option model,
        filtering and keyboard behaviour. The dropdown
        stays open while options are picked.
      </p>
    </template>

    <template #examples>
      <!-- ======================================
           Usage
           ====================================== -->

      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Usage</h3>

          <p>
            Provide an array of options and bind an array
            of selected values with v-model.
          </p>
        </div>

        <div class="docs-preview">
          <div class="docs-multi-select-example">
            <label for="multi-basic">Countries</label>

            <MultiSelect
              id="multi-basic"
              v-model="basicValue"
              :options="countries"
              placeholder="Select countries"
            />

            <span class="docs-multi-select-value">
              Value: {{ basicValue }}
            </span>
          </div>
        </div>
      </section>

      <!-- ======================================
           Objects
           ====================================== -->

      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Label, Value and Description</h3>

          <p>
            Use optionLabel, optionValue and
            optionDescription with object options.
            Options with disabled: true cannot be chosen.
          </p>
        </div>

        <div class="docs-preview">
          <div class="docs-multi-select-example">
            <label for="multi-objects">Services</label>

            <MultiSelect
              id="multi-objects"
              v-model="objectValue"
              :options="services"
              option-label="name"
              option-value="id"
              option-description="description"
              placeholder="Select services"
            />

            <span class="docs-multi-select-value">
              Value: {{ objectValue }}
            </span>
          </div>
        </div>
      </section>

      <!-- ======================================
           Chips and Summary
           ====================================== -->

      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Chips and Summary</h3>

          <p>
            Up to maxChips selections are shown as chips with
            remove buttons. Beyond that the control shows
            "N selected". Here maxChips is 2.
          </p>
        </div>

        <div class="docs-preview">
          <div class="docs-multi-select-example">
            <label for="multi-chips">Summary</label>

            <MultiSelect
              id="multi-chips"
              v-model="chipsValue"
              :options="countries"
              :max-chips="2"
            />
          </div>
        </div>
      </section>

      <!-- ======================================
           Filter
           ====================================== -->

      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Filtering</h3>

          <p>
            Add filter for a search box. Typing while the
            trigger is focused opens the dropdown and
            starts searching.
          </p>
        </div>

        <div class="docs-preview">
          <div class="docs-multi-select-example">
            <label for="multi-filter">Searchable</label>

            <MultiSelect
              id="multi-filter"
              v-model="filterValue"
              :options="countries"
              filter
              filter-placeholder="Search countries..."
              placeholder="Select countries"
            />
          </div>
        </div>
      </section>

      <!-- ======================================
           Select All and Clear
           ====================================== -->

      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Select All and Clear</h3>

          <p>
            selectAll adds a first row that toggles every
            visible, enabled option; with filtering it
            applies only to the matches. clearable adds a
            button that empties the selection.
          </p>
        </div>

        <div class="docs-preview">
          <div class="docs-multi-select-grid">
            <div class="docs-multi-select-example">
              <label for="multi-all">Select all</label>

              <MultiSelect
                id="multi-all"
                v-model="selectAllValue"
                :options="countries"
                select-all
                filter
                :max-chips="2"
                placeholder="Select countries"
              />
            </div>

            <div class="docs-multi-select-example">
              <label for="multi-clear">Clearable</label>

              <MultiSelect
                id="multi-clear"
                v-model="clearValue"
                :options="countries"
                clearable
              />
            </div>
          </div>
        </div>
      </section>

      <!-- ======================================
           Colours
           ====================================== -->

      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Colours</h3>

          <p>
            Neutral glass is the default. Other colours tint
            the control and the checked boxes.
          </p>
        </div>

        <div class="docs-preview">
          <div class="docs-multi-select-grid">
            <div
              v-for="color in colors"
              :key="color"
              class="docs-multi-select-example"
            >
              <label :for="`multi-${color}`">{{ color }}</label>

              <MultiSelect
                :id="`multi-${color}`"
                v-model="colorValues[color]"
                :options="countries"
                :color="color"
              />
            </div>
          </div>
        </div>
      </section>

      <!-- ======================================
           Native Form Participation
           ====================================== -->

      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Native Form Participation</h3>

          <p>
            With a name, MultiSelect renders one hidden input
            per selected value, so FormData.getAll(name)
            returns every value. Hidden inputs do not take
            part in browser constraint validation.
          </p>
        </div>

        <div class="docs-preview">
          <form
            class="docs-multi-select-example"
            @submit.prevent="handleNativeSubmit"
          >
            <label for="multi-native">Services</label>

            <MultiSelect
              id="multi-native"
              v-model="nativeValue"
              :options="services"
              option-label="name"
              option-value="id"
              name="services"
            />

            <Button label="Submit" type="submit" color="blue" />

            <span
              class="docs-multi-select-value"
              role="status"
              aria-live="polite"
            >
              {{ nativeResult }}
            </span>
          </form>
        </div>
      </section>

      <!-- ======================================
           Floating Label and Validation
           ====================================== -->

      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>FormField and Validation</h3>

          <p>
            Combine MultiSelect with FormField for a floating
            label, required indicator and error message. The
            application decides when the value is invalid;
            try submitting without choosing anything.
          </p>

          <p>
            See FormField for the full pattern.
          </p>
        </div>

        <div class="docs-preview">
          <div class="docs-multi-select-example">
            <FormField
              label="Countries"
              variant="floating"
              :model-value="floatingValue"
            >
              <template #default="{ id }">
                <MultiSelect
                  :id="id"
                  v-model="floatingValue"
                  :options="countries"
                  placeholder="Select countries"
                />
              </template>
            </FormField>
          </div>
        </div>

        <div class="docs-preview">
          <form
            class="docs-multi-select-validation"
            novalidate
            @submit.prevent="handleSubmit"
          >
            <FormField
              label="Services"
              variant="floating"
              :model-value="requiredValue"
              required
              :error="requiredError"
            >
              <template
                #default="{ id, invalid, required, describedby }"
              >
                <MultiSelect
                  :id="id"
                  v-model="requiredValue"
                  :options="services"
                  option-label="name"
                  option-value="id"
                  name="services"
                  placeholder="Select services"
                  :invalid="invalid"
                  :required="required"
                  :aria-describedby="describedby"
                />
              </template>
            </FormField>

            <div class="docs-multi-select-actions">
              <Button label="Submit" type="submit" color="blue" />

              <Button
                label="Reset"
                type="button"
                @click="resetForm"
              />
            </div>

            <span
              class="docs-multi-select-value"
              role="status"
              aria-live="polite"
            >
              {{
                succeeded
                  ? 'Success: services saved.'
                  : submitted
                    ? 'Please correct the errors above.'
                    : 'Not submitted'
              }}
            </span>
          </form>
        </div>
      </section>

      <!-- ======================================
           States
           ====================================== -->

      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>States</h3>

          <p>
            A disabled MultiSelect cannot be opened and its
            chips cannot be removed.
          </p>
        </div>

        <div class="docs-preview">
          <div class="docs-multi-select-example">
            <label for="multi-disabled">Disabled</label>

            <MultiSelect
              id="multi-disabled"
              v-model="disabledValue"
              :options="countries"
              clearable
              disabled
            />
          </div>
        </div>
      </section>
    </template>

    <template #api>
      <!-- ======================================
           Properties
           ====================================== -->

      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Properties</h3>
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
              <tr v-for="row in properties" :key="row[0]">
                <td>{{ row[0] }}</td>
                <td>{{ row[1] }}</td>
                <td>{{ row[2] }}</td>
                <td>{{ row[3] }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <!-- ======================================
           Events
           ====================================== -->

      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Events</h3>
        </div>

        <div class="docs-table-wrapper">
          <table class="docs-table">
            <thead>
              <tr>
                <th>Event</th>
                <th>Payload</th>
                <th>Description</th>
              </tr>
            </thead>

            <tbody>
              <tr v-for="row in events" :key="row[0]">
                <td>{{ row[0] }}</td>
                <td>{{ row[1] }}</td>
                <td>{{ row[2] }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <!-- ======================================
           Slots
           ====================================== -->

      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Slots</h3>

          <p v-if="!slots.length">
            MultiSelect has no slots.
          </p>
        </div>
      </section>

      <!-- ======================================
           Methods
           ====================================== -->

      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Methods</h3>

          <p>
            Access these methods using a Vue template ref.
          </p>
        </div>

        <div class="docs-table-wrapper">
          <table class="docs-table">
            <thead>
              <tr>
                <th>Method</th>
                <th>Description</th>
              </tr>
            </thead>

            <tbody>
              <tr v-for="row in methods" :key="row[0]">
                <td>{{ row[0] }}</td>
                <td>{{ row[1] }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </template>

    <template #accessibility>
      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Keyboard</h3>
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
              <tr v-for="row in keys" :key="row[0]">
                <td>{{ row[0] }}</td>
                <td>{{ row[1] }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Accessibility</h3>

          <p>
            The trigger is a combobox that controls a
            listbox with aria-multiselectable. Each option
            exposes aria-selected, and the active option is
            identified with aria-activedescendant.
          </p>

          <p>
            id, aria-describedby and other native attributes
            reach the trigger button. Invalid and required
            states are exposed with aria-invalid and
            aria-required.
          </p>

          <p>
            Chip remove buttons are labelled, and Backspace
            offers a keyboard route to remove the last value.
            Filtered result counts are announced through an
            aria-live region.
          </p>
        </div>
      </section>
    </template>
  </Documentation>
</template>


<style scoped>
/* ==========================================
   MizuUI - MultiSelect Documentation
   ========================================== */

.docs-section {
  margin: 0;
}

.docs-section + .docs-section {
  margin-top: 3rem;
}

.docs-section-heading {
  margin-bottom: 1.5rem;
}

.docs-section-heading > * {
  margin-top: 0;
  margin-bottom: 0;
}

.docs-section-heading > * + * {
  margin-top: 0.75rem;
}

.docs-section > .docs-preview + .docs-preview,
.docs-section > .docs-table-wrapper {
  margin-top: 1.5rem;
}

.docs-multi-select-example {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 0.75rem;

  width: 100%;
  max-width: 360px;
}

.docs-multi-select-example label {
  font-size: 0.8125rem;
  font-weight: 600;
  color: var(--mizu-text);
  text-transform: capitalize;
}

.docs-multi-select-value {
  font-size: 0.75rem;
  color: var(--mizu-text-muted);
  overflow-wrap: anywhere;
}

.docs-multi-select-grid {
  display: grid;
  grid-template-columns:
    repeat(auto-fit, minmax(min(100%, 260px), 1fr));

  gap: 1.5rem;
  width: 100%;
}

.docs-multi-select-validation {
  display: flex;
  flex-direction: column;
  gap: 1rem;

  width: 100%;
  max-width: 360px;
}

.docs-multi-select-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
}
</style>
