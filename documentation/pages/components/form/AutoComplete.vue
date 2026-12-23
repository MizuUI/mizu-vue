<script setup>
import { computed, onBeforeUnmount, ref } from 'vue'
import { AutoComplete, Button, FormField } from '@/index.js'
import Documentation from '../../../views/Documentation.vue'


/* ==========================================
   MizuUI - AutoComplete Documentation
   ========================================== */


/* ==========================================
   Data

   AutoComplete never looks data up itself.
   These helpers stand in for an API call.
   ========================================== */

const countries = [
  'United Kingdom',
  'United States',
  'Ireland',
  'France',
  'Germany',
  'Spain',
  'Italy',
  'Portugal',
  'Netherlands',
  'Belgium',
  'Denmark',
  'Norway',
  'Sweden',
  'Finland',
  'Poland',
  'Austria',
]


const people = [
  { id: 1, name: 'Amelia Hart', role: 'Engineer' },
  { id: 2, name: 'Ben Okafor', role: 'Designer' },
  { id: 3, name: 'Chloe Martin', role: 'Product Manager' },
  { id: 4, name: 'Daniel Reyes', role: 'Engineer' },
  { id: 5, name: 'Elena Novak', role: 'Analyst' },
  { id: 6, name: 'Farid Haddad', role: 'Designer' },
]


function findMatches(list, text, getText = String) {
  const needle = text.trim().toLocaleLowerCase()

  return list.filter((item) =>
    getText(item).toLocaleLowerCase().includes(needle)
  )
}


/* ==========================================
   Basic
   ========================================== */

const country = ref('')
const countrySuggestions = ref([])
const lastQuery = ref('(none)')


function searchCountries({ query }) {
  lastQuery.value = query
  countrySuggestions.value = findMatches(countries, query)
}


/* ==========================================
   Objects and Selection
   ========================================== */

const person = ref(null)
const personSuggestions = ref([])
const selectedPerson = ref('(none)')


function searchPeople({ query }) {
  personSuggestions.value = findMatches(
    people,
    query,
    (item) => item.name
  )
}


/* ==========================================
   Force Selection
   ========================================== */

const forced = ref(null)
const forcedSuggestions = ref([])


function searchForced({ query }) {
  forcedSuggestions.value = findMatches(countries, query)
}


/* ==========================================
   Loading
   ========================================== */

const remote = ref('')
const remoteSuggestions = ref([])
const loading = ref(false)

let loadTimer = null


// Simulates a slow server request
function searchRemote({ query }) {
  loading.value = true
  clearTimeout(loadTimer)

  loadTimer = setTimeout(() => {
    remoteSuggestions.value = findMatches(countries, query)
    loading.value = false
  }, 900)
}


onBeforeUnmount(() => {
  clearTimeout(loadTimer)
})


/* ==========================================
   Minimum Length
   ========================================== */

const minValue = ref('')
const minSuggestions = ref([])


function searchMin({ query }) {
  minSuggestions.value = findMatches(countries, query)
}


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
  Object.fromEntries(colors.map((color) => [color, '']))
)


/* ==========================================
   Validation
   ========================================== */

const requiredValue = ref(null)
const requiredSuggestions = ref([])
const submitted = ref(false)
const succeeded = ref(false)


function searchRequired({ query }) {
  requiredSuggestions.value = findMatches(countries, query)
}


const requiredError = computed(() =>
  submitted.value && !requiredValue.value
    ? 'Required'
    : ''
)


function handleSubmit() {
  submitted.value = true
  succeeded.value = Boolean(requiredValue.value)
}


function resetForm() {
  requiredValue.value = null
  requiredSuggestions.value = []
  submitted.value = false
  succeeded.value = false
}


/* ==========================================
   Floating Label and Disabled
   ========================================== */

const floatingValue = ref('')
const floatingSuggestions = ref([])
const disabledValue = ref('France')


function searchFloating({ query }) {
  floatingSuggestions.value = findMatches(countries, query)
}


/* ==========================================
   API Reference
   ========================================== */

const properties = [
  {
    name: 'modelValue',
    type: 'String | Number | Object',
    default: 'null',
    description: 'The typed text, or the selected suggestion (v-model)',
  },
  {
    name: 'suggestions',
    type: 'Array',
    default: '[]',
    description: 'Suggestions supplied by the application',
  },
  {
    name: 'optionLabel',
    type: 'String',
    default: 'undefined',
    description: 'Object property displayed for each suggestion',
  },
  {
    name: 'optionDescription',
    type: 'String',
    default: 'undefined',
    description: 'Object property shown beneath the label',
  },
  {
    name: 'optionDisabled',
    type: 'String',
    default: 'disabled',
    description: 'Object property that disables a suggestion',
  },
  {
    name: 'minLength',
    type: 'Number',
    default: '1',
    description: 'Characters required before complete is emitted',
  },
  {
    name: 'delay',
    type: 'Number',
    default: '300',
    description: 'Debounce in milliseconds before complete is emitted',
  },
  {
    name: 'forceSelection',
    type: 'Boolean',
    default: 'false',
    description: 'Only a chosen suggestion updates v-model; other text is cleared on blur',
  },
  {
    name: 'loading',
    type: 'Boolean',
    default: 'false',
    description: 'Shows a spinner and loading message',
  },
  {
    name: 'placeholder',
    type: 'String',
    default: 'undefined',
    description: 'Placeholder text',
  },
  {
    name: 'emptyMessage',
    type: 'String',
    default: 'No results found',
    description: 'Shown when a search returns no suggestions',
  },
  {
    name: 'loadingMessage',
    type: 'String',
    default: 'Loading...',
    description: 'Shown while loading with no suggestions',
  },
  {
    name: 'highlightMatches',
    type: 'Boolean',
    default: 'true',
    description: 'Highlights the typed text within suggestions',
  },
  {
    name: 'color',
    type: 'String',
    default: 'glass',
    description: 'glass, mizu, blue, green, red, amber, cyan, purple, gray, black, white or pink',
  },
  {
    name: 'id',
    type: 'String',
    default: 'generated',
    description: 'Applied to the input',
  },
  {
    name: 'name',
    type: 'String',
    default: 'undefined',
    description: 'Applied to the input (submits the displayed text)',
  },
  {
    name: 'invalid',
    type: 'Boolean',
    default: 'false',
    description: 'Displays invalid styling and sets aria-invalid',
  },
  {
    name: 'disabled',
    type: 'Boolean',
    default: 'false',
    description: 'Disables interaction',
  },
  {
    name: 'required',
    type: 'Boolean',
    default: 'false',
    description: 'Native required on the input',
  },
]


const events = [
  {
    name: 'update:modelValue',
    payload: 'String | Object',
    description: 'Typed text, or the chosen suggestion',
  },
  {
    name: 'complete',
    payload: '{ query }',
    description: 'Emitted after the debounce so the app can supply suggestions',
  },
  {
    name: 'select',
    payload: 'Suggestion',
    description: 'Emitted when a suggestion is chosen',
  },
  {
    name: 'clear',
    payload: 'None',
    description: 'Emitted when the input is emptied or cleared by forceSelection',
  },
]


const slots = []


const methods = [
  {
    name: 'focus()',
    description: 'Focuses the input',
  },
]


const keys = [
  ['Arrow Down / Up', 'Move through suggestions; Arrow Down reopens the list'],
  ['Enter', 'Choose the active suggestion, or close the list'],
  ['Escape', 'Close the list'],
  ['Tab', 'Choose the active suggestion, if any, and move on'],
]
</script>


<template>
  <Documentation title="AutoComplete">
    <template #description>
      <p>
        A type-ahead text input with a frosted-glass list
        of suggestions.
      </p>

      <p>
        AutoComplete does not search for data. It emits
        complete with the typed query; the application
        fetches or filters and passes back suggestions.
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
            Listen for complete, then update suggestions.
            v-model holds the typed text.
          </p>
        </div>

        <div class="docs-preview">
          <div class="docs-auto-complete-example">
            <label for="auto-basic">Country</label>

            <AutoComplete
              id="auto-basic"
              v-model="country"
              :suggestions="countrySuggestions"
              placeholder="Start typing a country"
              @complete="searchCountries"
            />

            <span class="docs-auto-complete-value">
              Value: {{ country || '(empty)' }} · Last query:
              {{ lastQuery }}
            </span>
          </div>
        </div>
      </section>

      <!-- ======================================
           Objects
           ====================================== -->

      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Object Suggestions</h3>

          <p>
            With objects, optionLabel names the displayed
            property. Choosing a suggestion sets v-model to
            the whole object and emits select.
          </p>
        </div>

        <div class="docs-preview">
          <div class="docs-auto-complete-example">
            <label for="auto-people">Person</label>

            <AutoComplete
              id="auto-people"
              v-model="person"
              :suggestions="personSuggestions"
              option-label="name"
              option-description="role"
              placeholder="Search people"
              @complete="searchPeople"
              @select="selectedPerson = $event.name"
              @clear="selectedPerson = '(none)'"
            />

            <span class="docs-auto-complete-value">
              Selected: {{ selectedPerson }}
            </span>
          </div>
        </div>
      </section>

      <!-- ======================================
           Force Selection
           ====================================== -->

      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Force Selection</h3>

          <p>
            With forceSelection, v-model only changes when a
            suggestion is chosen. Text that does not match a
            suggestion is cleared when the input loses focus.
          </p>
        </div>

        <div class="docs-preview">
          <div class="docs-auto-complete-example">
            <label for="auto-forced">Country</label>

            <AutoComplete
              id="auto-forced"
              v-model="forced"
              :suggestions="forcedSuggestions"
              force-selection
              placeholder="Choose a listed country"
              @complete="searchForced"
            />

            <span class="docs-auto-complete-value">
              Value: {{ forced ?? '(none)' }}
            </span>
          </div>
        </div>
      </section>

      <!-- ======================================
           Loading and Delay
           ====================================== -->

      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Loading</h3>

          <p>
            Set loading while a request is in flight. The
            delay property debounces typing; here a server
            call is simulated with a short pause.
          </p>
        </div>

        <div class="docs-preview">
          <div class="docs-auto-complete-example">
            <label for="auto-loading">Remote search</label>

            <AutoComplete
              id="auto-loading"
              v-model="remote"
              :suggestions="remoteSuggestions"
              :loading="loading"
              :delay="400"
              placeholder="Type to search"
              @complete="searchRemote"
            />
          </div>
        </div>
      </section>

      <!-- ======================================
           Minimum Length
           ====================================== -->

      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Minimum Length</h3>

          <p>
            complete is not emitted until minLength
            characters have been typed.
          </p>
        </div>

        <div class="docs-preview">
          <div class="docs-auto-complete-example">
            <label for="auto-min">Three characters</label>

            <AutoComplete
              id="auto-min"
              v-model="minValue"
              :suggestions="minSuggestions"
              :min-length="3"
              :delay="0"
              placeholder="Type at least 3 characters"
              @complete="searchMin"
            />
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
            Neutral glass is the default; other colours tint
            the input.
          </p>
        </div>

        <div class="docs-preview">
          <div class="docs-auto-complete-grid">
            <div
              v-for="color in colors"
              :key="color"
              class="docs-auto-complete-example"
            >
              <label :for="`auto-${color}`">{{ color }}</label>

              <AutoComplete
                :id="`auto-${color}`"
                v-model="colorValues[color]"
                :color="color"
                :suggestions="[]"
                placeholder="Type here"
              />
            </div>
          </div>
        </div>
      </section>

      <!-- ======================================
           FormField and Validation
           ====================================== -->

      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>FormField and Validation</h3>

          <p>
            FormField supplies id, invalid and aria-describedby,
            and a floating label. The application decides
            when the value is invalid; try submitting without
            choosing a country.
          </p>

          <p>
            See FormField for the full pattern.
          </p>
        </div>

        <div class="docs-preview">
          <div class="docs-auto-complete-example">
            <FormField
              label="Country"
              variant="floating"
              :model-value="floatingValue"
            >
              <template #default="{ id }">
                <AutoComplete
                  :id="id"
                  v-model="floatingValue"
                  :suggestions="floatingSuggestions"
                  @complete="searchFloating"
                />
              </template>
            </FormField>
          </div>
        </div>

        <div class="docs-preview">
          <form
            class="docs-auto-complete-validation"
            novalidate
            @submit.prevent="handleSubmit"
          >
            <FormField
              label="Country"
              variant="floating"
              :model-value="requiredValue"
              required
              :error="requiredError"
            >
              <template
                #default="{ id, invalid, required, describedby }"
              >
                <AutoComplete
                  :id="id"
                  v-model="requiredValue"
                  :suggestions="requiredSuggestions"
                  force-selection
                  name="country"
                  :invalid="invalid"
                  :required="required"
                  :aria-describedby="describedby"
                  @complete="searchRequired"
                />
              </template>
            </FormField>

            <div class="docs-auto-complete-actions">
              <Button label="Submit" type="submit" color="blue" />

              <Button
                label="Reset"
                type="button"
                @click="resetForm"
              />
            </div>

            <span
              class="docs-auto-complete-value"
              role="status"
              aria-live="polite"
            >
              {{
                succeeded
                  ? `Success: ${requiredValue} saved.`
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
        </div>

        <div class="docs-preview">
          <div class="docs-auto-complete-example">
            <label for="auto-disabled">Disabled</label>

            <AutoComplete
              id="auto-disabled"
              v-model="disabledValue"
              :suggestions="[]"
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
              <tr v-for="row in properties" :key="row.name">
                <td>{{ row.name }}</td>
                <td>{{ row.type }}</td>
                <td>{{ row.default }}</td>
                <td>{{ row.description }}</td>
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
              <tr v-for="row in events" :key="row.name">
                <td>{{ row.name }}</td>
                <td>{{ row.payload }}</td>
                <td>{{ row.description }}</td>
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
            AutoComplete has no slots.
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
              <tr v-for="row in methods" :key="row.name">
                <td>{{ row.name }}</td>
                <td>{{ row.description }}</td>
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
            The input has the combobox role with
            aria-autocomplete, aria-expanded, aria-controls
            and aria-activedescendant. Suggestions are a
            listbox of options.
          </p>

          <p>
            id, name, aria-describedby and other native
            attributes reach the input. Invalid and busy
            states are exposed with aria-invalid and
            aria-busy, and the number of suggestions is
            announced through an aria-live region.
          </p>

          <p>
            Enter only prevents form submission while the list
            is open, so the form can still be submitted
            from a closed AutoComplete.
          </p>
        </div>
      </section>
    </template>
  </Documentation>
</template>


<style scoped>
/* ==========================================
   MizuUI - AutoComplete Documentation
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

.docs-auto-complete-example {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 0.75rem;

  width: 100%;
  max-width: 360px;
}

.docs-auto-complete-example label {
  font-size: 0.8125rem;
  font-weight: 600;
  color: var(--mizu-text);
  text-transform: capitalize;
}

.docs-auto-complete-value {
  font-size: 0.75rem;
  color: var(--mizu-text-muted);
  overflow-wrap: anywhere;
}

.docs-auto-complete-grid {
  display: grid;
  grid-template-columns:
    repeat(auto-fit, minmax(min(100%, 260px), 1fr));

  gap: 1.5rem;
  width: 100%;
}

.docs-auto-complete-validation {
  display: flex;
  flex-direction: column;
  gap: 1rem;

  width: 100%;
  max-width: 360px;
}

.docs-auto-complete-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
}
</style>
