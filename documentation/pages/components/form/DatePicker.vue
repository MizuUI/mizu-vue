<script setup>
import { computed, ref } from 'vue'
import { Button, DatePicker, FormField } from '@/index.js'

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
    colors.map((color) => [color, '2026-12-10'])
  )
)

/* ==========================================
   Basic Examples
   ========================================== */

const date = ref(null)
const safeDate = ref('2026-06-15')
const rangedDate = ref(null)
const usDate = ref(null)
const disabledDate = ref('2026-12-25')
const mondayDate = ref('2026-12-10')

/* ==========================================
   Floating Label
   ========================================== */

const floatingDate = ref(null)

/* ==========================================
   Validation
   ========================================== */

const requiredDate = ref(null)
const submitted = ref(false)
const formResult = ref('Not submitted')

const requiredError = computed(() =>
  submitted.value && !requiredDate.value
    ? 'Required'
    : ''
)

function handleSubmit() {
  submitted.value = true

  if (requiredError.value) {
    formResult.value = 'Please select a start date.'
    return
  }

  formResult.value = `Submitted ${requiredDate.value}`
}

function resetForm() {
  requiredDate.value = null
  submitted.value = false
  formResult.value = 'Not submitted'
}

/* ==========================================
   Time Zone Safety
   ========================================== */

const timeZone =
  Intl.DateTimeFormat().resolvedOptions().timeZone

// Demonstrates what a Date-object picker might send to an API
const dateObjectResult = computed(() => {
  if (!safeDate.value) return '(none)'

  const [year, month, day] =
    safeDate.value.split('-').map(Number)

  return new Date(
    year,
    month - 1,
    day
  ).toISOString()
})
</script>

<template>
  <Documentation title="DatePicker">
    <template #description>
      <p>
        A frosted-glass calendar dropdown.
        Its value is a time-zone-free YYYY-MM-DD string,
        the same format as a native date input.
        This avoids unwanted date shifts caused by
        converting local dates into UTC timestamps.
      </p>

      <!-- Locale and Week Start -->
      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Locale and Week Start</h3>

          <p>
            DatePicker supports configurable week starts
            independently of the display locale.
            Monday is the default, following UK conventions.
          </p>

          <p>
            Set weekStart to 0 for Sunday or 1 for Monday.
            Values from 0 to 6 are supported, representing
            Sunday through Saturday.
          </p>

          <p>
            Locale controls how dates and weekday names are
            displayed. The selected value always remains
            a YYYY-MM-DD string.
          </p>
        </div>

        <div class="docs-preview">
          <div class="docs-picker-grid">
            <!-- Monday -->
            <div class="docs-picker-example">
              <label for="date-monday">
                Monday Start (UK)
              </label>

              <DatePicker
                id="date-monday"
                v-model="mondayDate"
                locale="en-GB"
                :week-start="1"
              />

              <span class="docs-picker-value">
                Value: {{ mondayDate ?? '(none)' }}
              </span>
            </div>

            <!-- Sunday -->
            <div class="docs-picker-example">
              <label for="date-us">
                Sunday Start (US)
              </label>

              <DatePicker
                id="date-us"
                v-model="usDate"
                locale="en-US"
                :week-start="0"
              />

              <span class="docs-picker-value">
                Value: {{ usDate ?? '(none)' }}
              </span>
            </div>
          </div>
        </div>
      </section>
    </template>

    <template #examples>
      <!-- Default -->
      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Default Glass</h3>

          <p>
            Weeks start on Monday and dates are displayed
            using the browser's locale.
          </p>
        </div>

        <div class="docs-preview">
          <div class="docs-picker-example">
            <label for="date-default">Date</label>

            <DatePicker
              id="date-default"
              v-model="date"
            />

            <span class="docs-picker-value">
              Value: {{ date ?? '(none)' }}
            </span>
          </div>
        </div>
      </section>

      <!-- Time Zone Safety -->
      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Time Zone Safety</h3>

          <p>
            Pick a summer date. A picker built on Date objects
            may convert local midnight to UTC, which in British
            Summer Time becomes 23:00 on the previous day.
            MizuUI's string value remains exactly what you selected.
          </p>
        </div>

        <div class="docs-preview">
          <div class="docs-picker-example">
            <label for="date-safe">Date</label>

            <DatePicker
              id="date-safe"
              v-model="safeDate"
              color="mizu"
            />

            <span class="docs-picker-value">
              Your time zone: {{ timeZone }}
            </span>

            <span class="docs-picker-value">
              MizuUI value:
              <strong>{{ safeDate ?? '(none)' }}</strong>
            </span>

            <span class="docs-picker-value">
              Date-object approach would send:
              {{ dateObjectResult }}
            </span>
          </div>
        </div>
      </section>

      <!-- Min and Max -->
      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Minimum and Maximum</h3>

          <p>
            Dates outside the min and max range cannot be selected.
            This example allows December 2026 only.
          </p>
        </div>

        <div class="docs-preview">
          <div class="docs-picker-example">
            <label for="date-ranged">December 2026</label>

            <DatePicker
              id="date-ranged"
              v-model="rangedDate"
              min="2026-12-01"
              max="2026-12-31"
              color="blue"
            />

            <span class="docs-picker-value">
              Value: {{ rangedDate ?? '(none)' }}
            </span>
          </div>
        </div>
      </section>

      <!-- Locale -->
      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Locale and Week Start</h3>

          <p>
            Locale changes only how dates are displayed.
            The value is always YYYY-MM-DD.
            This example uses US English with Sunday first.
          </p>
        </div>

        <div class="docs-preview">
          <div class="docs-picker-example">
            <label for="date-us">US date</label>

            <DatePicker
              id="date-us"
              v-model="usDate"
              locale="en-US"
              :week-start="0"
            />

            <span class="docs-picker-value">
              Value: {{ usDate ?? '(none)' }}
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
            Optional colours affect the selected day,
            today marker, highlights and control tint.
            Mizu uses the signature brand gradient.
          </p>
        </div>

        <div class="docs-preview">
          <div class="docs-picker-grid">
            <div
              v-for="color in colors"
              :key="color"
              class="docs-picker-example"
            >
              <label :for="`date-${color}`">
                {{ color }}
              </label>

              <DatePicker
                :id="`date-${color}`"
                v-model="colorValues[color]"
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
            Combine DatePicker with FormField to display
            a floating label.
          </p>

          <p>
            The empty DatePicker displays its normal placeholder.
            When focused, the label moves across the top border.
            Once a date is selected, the label remains raised.
          </p>

          <p>
            The floating label uses MizuUI's standard glass appearance 
            regardless of the DatePicker colour.
            See the FormField documentation for additional
            label and validation examples.
          </p>
        </div>

        <div class="docs-preview">
          <div class="docs-picker-example">
            <FormField
              label="Delivery Date"
              variant="floating"
              :model-value="floatingDate"
            >
              <template #default="{ id }">
                <DatePicker
                  :id="id"
                  v-model="floatingDate"
                />
              </template>
            </FormField>

            <span class="docs-picker-value">
              Value: {{ floatingDate ?? '(none)' }}
            </span>
          </div>
        </div>
      </section>

      <!-- Required and Validation -->
      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Required and Validation</h3>

          <p>
            DatePicker supports required and invalid properties.
            Required communicates the field's requirement to
            assistive technology, while invalid displays a red
            border and subtle glow.
          </p>

          <p>
            FormField displays the validation message beneath
            the control. The application determines when
            validation occurs.
          </p>

          <p>
            Try submitting without selecting a start date.
            The field will display a Required message.
            Selecting a date clears the error automatically.
          </p>
        </div>

        <div class="docs-preview">
          <form
            class="docs-picker-validation"
            novalidate
            @submit.prevent="handleSubmit"
          >
            <FormField
              label="Start Date"
              variant="floating"
              :model-value="requiredDate"
              required
              :error="requiredError"
            >
              <template
                #default="{ id, invalid, required, describedby }"
              >
                <DatePicker
                  :id="id"
                  v-model="requiredDate"
                  name="startDate"
                  :invalid="invalid"
                  :required="required"
                  :aria-describedby="describedby"
                />
              </template>
            </FormField>

            <div class="docs-picker-actions">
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
              class="docs-picker-value"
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
            Disabled DatePickers cannot be opened or changed.
          </p>
        </div>

        <div class="docs-preview">
          <div class="docs-picker-example">
            <label for="date-disabled">Disabled</label>

            <DatePicker
              id="date-disabled"
              v-model="disabledDate"
              disabled
            />
          </div>
        </div>
      </section>
    </template>

    <template #api>
      <!-- Properties -->
      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Properties</h3>

          <p>
            Available properties for the DatePicker component.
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
                <td>null</td>
                <td>Selected date as YYYY-MM-DD</td>
              </tr>

              <tr>
                <td>placeholder</td>
                <td>String</td>
                <td>Select a date</td>
                <td>Text shown when no date is selected</td>
              </tr>

              <tr>
                <td>min</td>
                <td>String</td>
                <td>undefined</td>
                <td>Earliest selectable date, YYYY-MM-DD</td>
              </tr>

              <tr>
                <td>max</td>
                <td>String</td>
                <td>undefined</td>
                <td>Latest selectable date, YYYY-MM-DD</td>
              </tr>

              <tr>
                <td>weekStart</td>
                <td>Number</td>
                <td>1</td>
                <td>
                  First day of the calendar week.
                  0 = Sunday, 1 = Monday, through to 6 = Saturday.
                  Independent of locale.
                </td>
              </tr>

              <tr>
                <td>locale</td>
                <td>String</td>
                <td>browser</td>
                <td>
                  Display locale only;
                  never affects the value
                </td>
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
                <td>
                  ID of the trigger,
                  for use with label for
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
                  Displays invalid styling and sets
                  aria-invalid when true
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
                  Marks the DatePicker as required
                  for accessibility.
                  Application validation is required.
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </template>

    <template #accessibility>
      <!-- Keyboard -->
      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Keyboard</h3>

          <p>
            Keyboard support when the calendar is open.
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
                <td>Arrow keys</td>
                <td>Move one day or one week</td>
              </tr>

              <tr>
                <td>Home / End</td>
                <td>Start or end of the week</td>
              </tr>

              <tr>
                <td>Page Up / Down</td>
                <td>Previous or next month</td>
              </tr>

              <tr>
                <td>Shift + Page Up / Down</td>
                <td>Previous or next year</td>
              </tr>

              <tr>
                <td>Enter / Space</td>
                <td>Select the focused date</td>
              </tr>

              <tr>
                <td>Escape</td>
                <td>Close the calendar</td>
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
   DatePicker Documentation
   ========================================== */

.docs-picker-example {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 8px;

  width: 100%;
  max-width: 320px;
}

.docs-picker-example label {
  font-size: 13px;
  font-weight: 600;
  color: var(--mizu-text);
  text-transform: capitalize;
}

.docs-picker-value {
  font-size: 12px;
  color: var(--mizu-text-muted);
  overflow-wrap: anywhere;
}

/* ==========================================
   Colours
   ========================================== */

.docs-picker-grid {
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

.docs-picker-validation {
  display: flex;
  flex-direction: column;
  gap: 16px;

  width: 100%;
  max-width: 320px;
}

.docs-picker-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}
</style>