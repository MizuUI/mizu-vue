<script setup>
import { computed, ref } from 'vue'
import { Button, FormField, Select } from '@/index.js'
import Documentation from '../../../views/Documentation.vue'


/* ==========================================
   MizuUI - Select Documentation
   ========================================== */


/* ==========================================
   Options
   ========================================== */

const dataTypes = [
  {
    id: 1,
    name: 'String',
    description: 'Stores text values',
  },
  {
    id: 2,
    name: 'Integer',
    description: 'Stores whole numbers',
  },
  {
    id: 3,
    name: 'Boolean',
    description: 'Stores true or false',
  },
  {
    id: 4,
    name: 'Date',
    description: 'Stores calendar dates',
  },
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
   Filtering Examples
   ========================================== */

const filteredCountry = ref(null)
const filteredType = ref(null)
const containsValue = ref(null)
const startsWithValue = ref(null)
const exactValue = ref(null)
const accentValue = ref(null)
const fieldsValue = ref(null)
const minimumValue = ref(null)
const customFilterValue = ref(null)
const highlightValue = ref(null)
const emptyFilterValue = ref(null)


/* ==========================================
   Filtering Data
   ========================================== */

const services = [
  {
    id: 'azure',
    name: 'Azure',
    description: 'Cloud infrastructure and services',
    category: 'Cloud',
    owner: 'Platform Team',
  },
  {
    id: 'databricks',
    name: 'Databricks',
    description: 'Data engineering and analytics',
    category: 'Data',
    owner: 'Data Engineering',
  },
  {
    id: 'sharepoint',
    name: 'SharePoint',
    description: 'Document management and collaboration',
    category: 'Collaboration',
    owner: 'Digital Workplace',
  },
  {
    id: 'powerbi',
    name: 'Power BI',
    description: 'Business intelligence and reporting',
    category: 'Analytics',
    owner: 'Reporting Team',
  },
  {
    id: 'fabric',
    name: 'Microsoft Fabric',
    description: 'Unified data and analytics platform',
    category: 'Data',
    owner: 'Data Engineering',
  },
  {
    id: 'teams',
    name: 'Microsoft Teams',
    description: 'Messaging and collaboration',
    category: 'Collaboration',
    owner: 'Digital Workplace',
  },
]


/* ==========================================
   Accent-Insensitive Options
   ========================================== */

const accentedOptions = [
  {
    label: 'Café',
    value: 'cafe',
  },
  {
    label: 'Résumé',
    value: 'resume',
  },
  {
    label: 'São Paulo',
    value: 'sao-paulo',
  },
  {
    label: 'München',
    value: 'munchen',
  },
  {
    label: 'Zürich',
    value: 'zurich',
  },
]


/* ==========================================
   Disabled Options
   ========================================== */

const disabledOptions = [
  {
    id: 1,
    name: 'String',
    disabled: false,
  },
  {
    id: 2,
    name: 'Integer',
    disabled: false,
  },
  {
    id: 3,
    name: 'Boolean',
    disabled: true,
  },
  {
    id: 4,
    name: 'Date',
    disabled: false,
  },
]


const disabledOptionValue = ref(null)


/* ==========================================
   Object Matching
   ========================================== */

const objectOptions = [
  {
    id: 101,
    name: 'Development',
  },
  {
    id: 102,
    name: 'Staging',
  },
  {
    id: 103,
    name: 'Production',
  },
]


const selectedEnvironment = ref({
  id: 102,
  name: 'Staging',
})


/* ==========================================
   Custom Filter Function

   Matches the service name, category or owner.
   ========================================== */

function customServiceFilter(option, query) {
  const search = query
    .trim()
    .toLocaleLowerCase()

  const fields = [
    option.name,
    option.category,
    option.owner,
  ]

  return fields.some((field) =>
    String(field)
      .toLocaleLowerCase()
      .includes(search)
  )
}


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


/* ==========================================
   Code Examples
   ========================================== */

const usageCode = `<script setup>
import { ref } from 'vue'
import { Select } from '@mizuui/mizu-vue'

const selected = ref(null)

const options = [
  { label: 'Azure', value: 'azure' },
  { label: 'Databricks', value: 'databricks' },
  { label: 'SharePoint', value: 'sharepoint' },
]
<\/script>

<template>
  <Select
    v-model="selected"
    :options="options"
    option-label="label"
    option-value="value"
  />
</template>`


const basicFilterCode = `<Select
  v-model="selected"
  :options="countries"
  filter
  filter-placeholder="Search countries..."
/>`


const descriptionFilterCode = `<Select
  v-model="selected"
  :options="services"
  option-label="name"
  option-value="id"
  option-description="description"
  filter
  filter-placeholder="Search services..."
/>`


const matchModesCode = `<Select
  :options="services"
  option-label="name"
  option-value="id"
  filter
  filter-match-mode="contains"
/>

<Select
  :options="services"
  option-label="name"
  option-value="id"
  filter
  filter-match-mode="startsWith"
/>

<Select
  :options="services"
  option-label="name"
  option-value="id"
  filter
  filter-match-mode="exact"
/>`


const accentCode = `<Select
  v-model="selected"
  :options="options"
  option-label="label"
  option-value="value"
  filter
/>`


const fieldsCode = `<Select
  v-model="selected"
  :options="services"
  option-label="name"
  option-value="id"
  :filter-fields="['name', 'category', 'owner']"
  filter
/>`


const minimumCode = `<Select
  v-model="selected"
  :options="services"
  option-label="name"
  option-value="id"
  filter
  :filter-min-length="3"
/>`


const customFilterCode = `<script setup>
function customFilter(option, query) {
  const search = query.toLowerCase()

  return [
    option.name,
    option.category,
    option.owner,
  ].some((field) =>
    field.toLowerCase().includes(search)
  )
}
<\/script>

<template>
  <Select
    v-model="selected"
    :options="services"
    option-label="name"
    option-value="id"
    filter
    :filter-function="customFilter"
  />
</template>`


const highlightCode = `<Select
  v-model="selected"
  :options="services"
  option-label="name"
  option-value="id"
  filter
  :highlight-matches="true"
/>`


const noHighlightCode = `<Select
  v-model="selected"
  :options="services"
  option-label="name"
  option-value="id"
  filter
  :highlight-matches="false"
/>`


const emptyFilterCode = `<Select
  v-model="selected"
  :options="services"
  option-label="name"
  option-value="id"
  filter
  empty-filter-message="No services match '{query}'"
/>`


const disabledOptionsCode = `<Select
  v-model="selected"
  :options="options"
  option-label="name"
  option-value="id"
  option-disabled="disabled"
/>`


const objectMatchingCode = `<Select
  v-model="environment"
  :options="environments"
  option-label="name"
  data-key="id"
/>`


const keyboardFilterCode = `<Select
  v-model="selected"
  :options="services"
  option-label="name"
  option-value="id"
  filter
  filter-placeholder="Search services..."
/>`
</script>


<template>
  <Documentation title="Select">
    <template #description>
      <p>
        A frosted-glass dropdown that reads its options
        from an array. Choose which properties provide
        the label, value and optional description.
      </p>

      <p>
        Select supports comprehensive filtering,
        keyboard navigation, custom matching,
        disabled options and MizuUI's colour palette.
      </p>

      <p>
        It can also be combined with FormField
        for floating labels, required indicators
        and validation feedback.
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
            Import Select from MizuUI and provide
            an array of options.
          </p>

          <p>
            Use v-model to bind the selected value.
            Filtering is disabled by default.
          </p>
        </div>

        <pre class="docs-select-code"><code>{{ usageCode }}</code></pre>
      </section>

      <!-- ======================================
           Label, Value and Description
           ====================================== -->

      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Label, Value and Description</h3>

          <p>
            optionLabel is displayed, optionValue is returned
            through v-model and optionDescription appears
            beneath each option in the list.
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

      <!-- ======================================
           Without Description
           ====================================== -->

      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Without Description</h3>

          <p>
            Omit optionDescription for a standard
            single-line list.
          </p>

          <p>
            This example has a preselected value.
          </p>
        </div>

        <div class="docs-preview">
          <div class="docs-select-example">
            <label for="data-type-simple">
              Data Type
            </label>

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

      <!-- ======================================
           Simple Array
           ====================================== -->

      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Simple Array</h3>

          <p>
            For an array of strings or numbers,
            no option properties are needed.
          </p>

          <p>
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

      <!-- ======================================
           Whole Object
           ====================================== -->

      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Whole Object</h3>

          <p>
            Omit optionValue to return the entire
            selected object.
          </p>

          <p>
            This is useful when applications need
            access to additional properties.
          </p>
        </div>

        <div class="docs-preview">
          <div class="docs-select-example">
            <label for="data-type-object">
              Data Type
            </label>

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

      <!-- ======================================
           Basic Filtering
           ====================================== -->

      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Basic Filtering</h3>

          <p>
            Enable filter to display a search field
            inside the dropdown panel.
          </p>

          <p>
            Search is case-insensitive and updates
            the available options as you type.
          </p>

          <p>
            Filtering is optional and does not
            change the closed Select appearance.
          </p>
        </div>

        <div class="docs-preview">
          <div class="docs-select-example">
            <label for="filter-country">
              Search Countries
            </label>

            <Select
              id="filter-country"
              v-model="filteredCountry"
              :options="countries"
              filter
              filter-placeholder="Search countries..."
            />

            <span class="docs-select-value">
              Value: {{ filteredCountry ?? '(none)' }}
            </span>
          </div>
        </div>

        <pre class="docs-select-code"><code>{{ basicFilterCode }}</code></pre>
      </section>

      <!-- ======================================
           Filtering Descriptions
           ====================================== -->

      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Filtering Descriptions</h3>

          <p>
            When optionDescription is provided,
            Select searches both the label and
            description by default.
          </p>

          <p>
            Try searching for analytics, reporting
            or collaboration.
          </p>
        </div>

        <div class="docs-preview">
          <div class="docs-select-example">
            <label for="filter-description">
              Search Services
            </label>

            <Select
              id="filter-description"
              v-model="filteredType"
              :options="services"
              option-label="name"
              option-value="id"
              option-description="description"
              filter
              filter-placeholder="Search services..."
            />

            <span class="docs-select-value">
              Value: {{ filteredType ?? '(none)' }}
            </span>
          </div>
        </div>

        <pre class="docs-select-code"><code>{{ descriptionFilterCode }}</code></pre>
      </section>

      <!-- ======================================
           Match Modes
           ====================================== -->

      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Filter Match Modes</h3>

          <p>
            Use filterMatchMode to control how
            search text is compared with options.
          </p>

          <p>
            Contains matches text anywhere.
            StartsWith matches the beginning.
            Exact requires an exact match.
          </p>

          <p>
            All three modes ignore case and accents.
          </p>
        </div>

        <div class="docs-preview">
          <div class="docs-select-grid">
            <div class="docs-select-example">
              <label for="filter-contains">
                Contains
              </label>

              <Select
                id="filter-contains"
                v-model="containsValue"
                :options="services"
                option-label="name"
                option-value="id"
                filter
                filter-match-mode="contains"
                filter-placeholder="Try 'data'..."
              />
            </div>

            <div class="docs-select-example">
              <label for="filter-starts">
                Starts With
              </label>

              <Select
                id="filter-starts"
                v-model="startsWithValue"
                :options="services"
                option-label="name"
                option-value="id"
                filter
                filter-match-mode="startsWith"
                filter-placeholder="Try 'micro'..."
              />
            </div>

            <div class="docs-select-example">
              <label for="filter-exact">
                Exact
              </label>

              <Select
                id="filter-exact"
                v-model="exactValue"
                :options="services"
                option-label="name"
                option-value="id"
                filter
                filter-match-mode="exact"
                filter-placeholder="Try 'Azure'..."
              />
            </div>
          </div>
        </div>

        <pre class="docs-select-code"><code>{{ matchModesCode }}</code></pre>
      </section>

      <!-- ======================================
           Accent-Insensitive Filtering
           ====================================== -->

      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Accent-Insensitive Filtering</h3>

          <p>
            Select normalises accented characters
            when filtering.
          </p>

          <p>
            For example, searching cafe matches
            Café, and resume matches Résumé.
          </p>
        </div>

        <div class="docs-preview">
          <div class="docs-select-example">
            <label for="filter-accent">
              Search Accented Names
            </label>

            <Select
              id="filter-accent"
              v-model="accentValue"
              :options="accentedOptions"
              option-label="label"
              option-value="value"
              filter
              filter-placeholder="Try 'cafe'..."
            />
          </div>
        </div>

        <pre class="docs-select-code"><code>{{ accentCode }}</code></pre>
      </section>

      <!-- ======================================
           Custom Filter Fields
           ====================================== -->

      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Custom Filter Fields</h3>

          <p>
            Use filterFields to search specific
            properties of each option.
          </p>

          <p>
            This example searches service names,
            categories and owners.
          </p>

          <p>
            Try searching for Data Engineering,
            Cloud or Digital Workplace.
          </p>
        </div>

        <div class="docs-preview">
          <div class="docs-select-example">
            <label for="filter-fields">
              Search by Name, Category or Owner
            </label>

            <Select
              id="filter-fields"
              v-model="fieldsValue"
              :options="services"
              option-label="name"
              option-value="id"
              option-description="description"
              :filter-fields="['name', 'category', 'owner']"
              filter
              filter-placeholder="Search any field..."
            />

            <span class="docs-select-value">
              Value: {{ fieldsValue ?? '(none)' }}
            </span>
          </div>
        </div>

        <pre class="docs-select-code"><code>{{ fieldsCode }}</code></pre>
      </section>

      <!-- ======================================
           Minimum Search Length
           ====================================== -->

      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Minimum Search Length</h3>

          <p>
            Use filterMinLength to delay filtering
            until a minimum number of characters
            has been entered.
          </p>

          <p>
            This example begins filtering after
            three characters.
          </p>

          <p>
            Before reaching the minimum, all
            options remain visible.
          </p>
        </div>

        <div class="docs-preview">
          <div class="docs-select-example">
            <label for="filter-minimum">
              Minimum Three Characters
            </label>

            <Select
              id="filter-minimum"
              v-model="minimumValue"
              :options="services"
              option-label="name"
              option-value="id"
              filter
              :filter-min-length="3"
              filter-placeholder="Enter 3 characters..."
            />
          </div>
        </div>

        <pre class="docs-select-code"><code>{{ minimumCode }}</code></pre>
      </section>

      <!-- ======================================
           Custom Filter Function
           ====================================== -->

      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Custom Filter Function</h3>

          <p>
            Supply filterFunction to implement
            application-specific matching logic.
          </p>

          <p>
            The function receives the original
            option object and current search text.
          </p>

          <p>
            This example searches the service name,
            category and owner.
          </p>

          <p>
            Automatic match highlighting is disabled
            when using a custom function.
          </p>
        </div>

        <div class="docs-preview">
          <div class="docs-select-example">
            <label for="filter-custom">
              Custom Service Search
            </label>

            <Select
              id="filter-custom"
              v-model="customFilterValue"
              :options="services"
              option-label="name"
              option-value="id"
              option-description="description"
              filter
              :filter-function="customServiceFilter"
              filter-placeholder="Search services..."
            />
          </div>
        </div>

        <pre class="docs-select-code"><code>{{ customFilterCode }}</code></pre>
      </section>

      <!-- ======================================
           Match Highlighting
           ====================================== -->

      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Match Highlighting</h3>

          <p>
            Matching text is highlighted by default
            using a subtle coloured underline.
          </p>

          <p>
            Set highlightMatches to false to disable
            this visual treatment.
          </p>
        </div>

        <div class="docs-preview">
          <div class="docs-select-grid">
            <div class="docs-select-example">
              <label for="filter-highlight">
                Highlight Enabled
              </label>

              <Select
                id="filter-highlight"
                v-model="highlightValue"
                :options="services"
                option-label="name"
                option-value="id"
                filter
                :highlight-matches="true"
                filter-placeholder="Search services..."
              />
            </div>

            <div class="docs-select-example">
              <label for="filter-no-highlight">
                Highlight Disabled
              </label>

              <Select
                :options="services"
                option-label="name"
                option-value="id"
                filter
                :highlight-matches="false"
                filter-placeholder="Search services..."
              />
            </div>
          </div>
        </div>

        <pre class="docs-select-code"><code>{{ highlightCode }}</code></pre>

        <pre class="docs-select-code"><code>{{ noHighlightCode }}</code></pre>
      </section>

      <!-- ======================================
           Empty Filter Results
           ====================================== -->

      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Empty Filter Results</h3>

          <p>
            Use emptyFilterMessage to customise
            the message displayed when no options
            match the search.
          </p>

          <p>
            Include the query placeholder to display
            the current search text.
          </p>

          <p>
            Try searching for something that does
            not exist, such as Kubernetes.
          </p>
        </div>

        <div class="docs-preview">
          <div class="docs-select-example">
            <label for="filter-empty">
              Custom Empty Message
            </label>

            <Select
              id="filter-empty"
              v-model="emptyFilterValue"
              :options="services"
              option-label="name"
              option-value="id"
              filter
              empty-filter-message="No services match '{query}'"
              filter-placeholder="Search services..."
            />
          </div>
        </div>

        <pre class="docs-select-code"><code>{{ emptyFilterCode }}</code></pre>
      </section>

      <!-- ======================================
           Disabled Options
           ====================================== -->

      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Disabled Options</h3>

          <p>
            Use optionDisabled to identify options
            that cannot be selected.
          </p>

          <p>
            Disabled options remain visible but
            cannot be selected and are skipped
            during keyboard navigation.
          </p>
        </div>

        <div class="docs-preview">
          <div class="docs-select-example">
            <label for="disabled-options">
              Available Data Types
            </label>

            <Select
              id="disabled-options"
              v-model="disabledOptionValue"
              :options="disabledOptions"
              option-label="name"
              option-value="id"
              option-disabled="disabled"
              placeholder="Select a data type"
            />
          </div>
        </div>

        <pre class="docs-select-code"><code>{{ disabledOptionsCode }}</code></pre>
      </section>

      <!-- ======================================
           Object Value Matching
           ====================================== -->

      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Object Value Matching</h3>

          <p>
            Use dataKey when working with object
            values that have a unique identifier.
          </p>

          <p>
            Select compares objects using that
            identifier rather than relying on
            object reference equality.
          </p>

          <p>
            The example starts with a separately
            created Staging object.
          </p>
        </div>

        <div class="docs-preview">
          <div class="docs-select-example">
            <label for="object-matching">
              Environment
            </label>

            <Select
              id="object-matching"
              v-model="selectedEnvironment"
              :options="objectOptions"
              option-label="name"
              data-key="id"
            />

            <span class="docs-select-value">
              Value:
              {{ JSON.stringify(selectedEnvironment) }}
            </span>
          </div>
        </div>

        <pre class="docs-select-code"><code>{{ objectMatchingCode }}</code></pre>
      </section>

      <!-- ======================================
           Colours
           ====================================== -->

      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Colours</h3>

          <p>
            Glass is the default appearance.
          </p>

          <p>
            Optional colours tint the control,
            highlighted option, selected tick
            and open border.
          </p>

          <p>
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

      <!-- ======================================
           Floating Label
           ====================================== -->

      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Floating Label</h3>

          <p>
            Combine Select with FormField to
            display a floating label.
          </p>

          <p>
            The label begins inside the control
            and moves across the top border
            when focused.
          </p>

          <p>
            After selecting an option, the label
            remains raised.
          </p>

          <p>
            FormField also supports standard and
            inline labels, help text and required
            indicators.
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

      <!-- ======================================
           Required and Validation
           ====================================== -->

      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Required and Validation</h3>

          <p>
            Select supports required and invalid
            properties.
          </p>

          <p>
            Required communicates the field's
            requirement to assistive technology,
            while invalid displays a red border
            and subtle glow.
          </p>

          <p>
            FormField displays validation messages.
            The application determines when
            validation occurs.
          </p>

          <p>
            Try submitting without selecting
            a data type.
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

      <!-- ======================================
           States
           ====================================== -->

      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>States</h3>

          <p>
            Disabled Selects cannot be opened
            or changed.
          </p>
        </div>

        <div class="docs-preview">
          <div class="docs-select-example">
            <label for="disabled-select">
              Disabled
            </label>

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
    </template>

    <template #api>
      <!-- ======================================
           Properties
           ====================================== -->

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
                <td>Property returned through v-model; omit to return the whole option</td>
              </tr>

              <tr>
                <td>optionDescription</td>
                <td>String</td>
                <td>undefined</td>
                <td>Property displayed as secondary option text</td>
              </tr>

              <tr>
                <td>optionDisabled</td>
                <td>String</td>
                <td>disabled</td>
                <td>Property indicating whether an option is disabled</td>
              </tr>

              <tr>
                <td>dataKey</td>
                <td>String</td>
                <td>undefined</td>
                <td>Property used to compare object values</td>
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
                  glass, mizu, blue, green, red, amber,
                  cyan, purple, gray, black, white or pink
                </td>
              </tr>

              <tr>
                <td>id</td>
                <td>String</td>
                <td>generated</td>
                <td>Identifier used by the trigger and associated labels</td>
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
                <td>Displays invalid styling and sets aria-invalid</td>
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
                <td>Marks the Select as required for accessibility</td>
              </tr>

              <tr>
                <td>filter</td>
                <td>Boolean</td>
                <td>false</td>
                <td>Enables filtering inside the dropdown</td>
              </tr>

              <tr>
                <td>filterPlaceholder</td>
                <td>String</td>
                <td>Search...</td>
                <td>Placeholder for the filter input</td>
              </tr>

              <tr>
                <td>filterFields</td>
                <td>Array</td>
                <td>undefined</td>
                <td>Option properties searched during filtering</td>
              </tr>

              <tr>
                <td>filterMatchMode</td>
                <td>String</td>
                <td>contains</td>
                <td>contains, startsWith or exact</td>
              </tr>

              <tr>
                <td>filterMinLength</td>
                <td>Number</td>
                <td>1</td>
                <td>Minimum characters before filtering begins</td>
              </tr>

              <tr>
                <td>filterFunction</td>
                <td>Function</td>
                <td>null</td>
                <td>Custom function receiving option and query</td>
              </tr>

              <tr>
                <td>emptyFilterMessage</td>
                <td>String</td>
                <td>No results for "{query}"</td>
                <td>Message shown when filtering returns no results</td>
              </tr>

              <tr>
                <td>highlightMatches</td>
                <td>Boolean</td>
                <td>true</td>
                <td>Highlights matching label text</td>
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

          <p>
            Select emits events when the selected
            value changes.
          </p>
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
              <tr>
                <td>update:modelValue</td>
                <td>Value</td>
                <td>Emitted when an option is selected</td>
              </tr>

              <tr>
                <td>change</td>
                <td>Value</td>
                <td>Emitted after selecting an option</td>
              </tr>
            </tbody>
          </table>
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
              <tr>
                <td>focus()</td>
                <td>Focuses the Select trigger</td>
              </tr>

              <tr>
                <td>open()</td>
                <td>Opens the dropdown</td>
              </tr>

              <tr>
                <td>close()</td>
                <td>Closes the dropdown</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </template>

    <template #accessibility>
      <!-- ======================================
           Keyboard
           ====================================== -->

      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Keyboard</h3>

          <p>
            Select supports keyboard navigation
            in both standard and filterable modes.
          </p>

          <p>
            When filtering is enabled, opening
            the dropdown focuses the search field.
          </p>
        </div>

        <div class="docs-preview">
          <div class="docs-select-example">
            <label for="keyboard-filter">
              Keyboard Filtering
            </label>

            <Select
              id="keyboard-filter"
              :options="services"
              option-label="name"
              option-value="id"
              filter
              filter-placeholder="Search services..."
            />
          </div>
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
                <td>Open the dropdown or select the active option</td>
              </tr>

              <tr>
                <td>Arrow Down / Up</td>
                <td>Open the dropdown or move between enabled options</td>
              </tr>

              <tr>
                <td>Home / End</td>
                <td>Move to the first or last enabled option when the trigger is focused</td>
              </tr>

              <tr>
                <td>Escape</td>
                <td>Close the dropdown and restore trigger focus</td>
              </tr>

              <tr>
                <td>Tab</td>
                <td>Close the dropdown; from the search field, return focus to the trigger</td>
              </tr>

              <tr>
                <td>Typing</td>
                <td>Open a filterable Select and begin searching</td>
              </tr>
            </tbody>
          </table>
        </div>

        <pre class="docs-select-code"><code>{{ keyboardFilterCode }}</code></pre>
      </section>

      <!-- ======================================
           Accessibility
           ====================================== -->

      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Accessibility</h3>

          <p>
            Select uses combobox and listbox roles
            to communicate its state to assistive
            technologies.
          </p>

          <p>
            Keyboard navigation skips disabled options.
          </p>

          <p>
            Filtered result counts are announced
            through an aria-live region.
          </p>

          <p>
            The active option is identified using
            aria-activedescendant.
          </p>

          <p>
            Required and invalid states are exposed
            through ARIA attributes.
          </p>
        </div>
      </section>
    </template>
  </Documentation>
</template>


<style scoped>
/* ==========================================
   MizuUI - Select Documentation
   ========================================== */


/* ==========================================
   Section Spacing
   ========================================== */

.docs-intro {
  margin-bottom: 3rem;
}


.docs-intro > * + * {
  margin-top: 1rem;
}


.docs-section {
  margin-top: 0;
  margin-bottom: 0;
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


/* ==========================================
   Preview and Table Spacing
   ========================================== */

.docs-section > .docs-preview {
  margin-top: 1.5rem;
  margin-bottom: 0;
}


.docs-section > .docs-table-wrapper {
  margin-top: 1.5rem;
}


.docs-section > .docs-select-code {
  margin-top: 1.5rem;
}


.docs-section > .docs-select-code + .docs-select-code {
  margin-top: 1rem;
}


/* ==========================================
   Select Examples
   ========================================== */

.docs-select-example {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 0.75rem;

  width: 100%;
  max-width: 320px;
}


.docs-select-example label {
  font-size: 0.8125rem;
  font-weight: 600;
  color: var(--mizu-text);
  text-transform: capitalize;
}


.docs-select-value {
  font-size: 0.75rem;
  color: var(--mizu-text-muted);
  overflow-wrap: anywhere;
}


/* ==========================================
   Grid Examples
   ========================================== */

.docs-select-grid {
  display: grid;
  grid-template-columns:
    repeat(auto-fit, minmax(min(100%, 220px), 1fr));

  gap: 1.5rem;
  width: 100%;
}


/* ==========================================
   Validation
   ========================================== */

.docs-select-validation {
  display: flex;
  flex-direction: column;
  gap: 1rem;

  width: 100%;
  max-width: 320px;
}


.docs-select-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
}


/* ==========================================
   Code Examples
   ========================================== */

.docs-select-code {
  display: block;

  width: 100%;
  margin: 0;
  padding: 1rem 1.25rem;

  overflow-x: auto;
  box-sizing: border-box;

  border: 1px solid var(--mizu-glass-border);
  border-radius: 0.75rem;

  background: var(--mizu-glass-bg);
  color: var(--mizu-text);

  font-family:
    ui-monospace,
    SFMono-Regular,
    Consolas,
    monospace;

  font-size: 0.8rem;
  line-height: 1.65;

  white-space: pre;
  tab-size: 2;
}


.docs-select-code code {
  font: inherit;
}


/* ==========================================
   Responsive Spacing
   ========================================== */

@media (max-width: 640px) {
  .docs-intro {
    margin-bottom: 2rem;
  }

  .docs-section + .docs-section {
    margin-top: 2.5rem;
  }

  .docs-section-heading {
    margin-bottom: 1.25rem;
  }

  .docs-select-grid {
    gap: 1.25rem;
  }

  .docs-select-code {
    padding: 0.875rem 1rem;
  }
}
</style>