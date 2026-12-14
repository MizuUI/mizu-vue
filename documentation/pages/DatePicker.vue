<script setup>
import { computed, ref } from 'vue'
import { Button, DatePicker } from '../../src/index.js'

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

const date = ref(null)
const safeDate = ref('2026-06-15')
const rangedDate = ref(null)
const usDate = ref(null)
const disabledDate = ref('2026-12-25')
const requiredDate = ref(null)
const formResult = ref('Not submitted')

const colorValues = ref(
  Object.fromEntries(colors.map((color) => [color, '2026-12-10']))
)

const timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone

// Demonstrates what a Date-object picker would send to an API
const dateObjectResult = computed(() => {
  if (!safeDate.value) return '(none)'

  const [year, month, day] = safeDate.value.split('-').map(Number)

  return new Date(year, month - 1, day).toISOString()
})

function handleSubmit() {
  formResult.value = `Submitted ${requiredDate.value}`
}
</script>

<template>
  <!-- Introduction -->
  <section class="docs-intro">
    <div class="docs-breadcrumb">
      Components / DatePicker
    </div>

    <h2>DatePicker</h2>

    <p>
      A frosted-glass calendar dropdown. Its value is a time-zone-free
      'YYYY-MM-DD' string, the same format as a native date input,
      so the selected day can never shift.
    </p>
  </section>

  <!-- Default -->
  <section class="docs-section">
    <div class="docs-section-heading">
      <h3>Default Glass</h3>

      <p>
        Weeks start on Monday and dates are displayed using the
        browser's locale.
      </p>
    </div>

    <div class="docs-preview">
      <div class="docs-picker-example">
        <label for="date-default">Date</label>

        <DatePicker id="date-default" v-model="date" />

        <span class="docs-picker-value">
          Value: {{ date ?? '(none)' }}
        </span>
      </div>
    </div>
  </section>

  <!-- Time zone safety -->
  <section class="docs-section">
    <div class="docs-section-heading">
      <h3>Time Zone Safety</h3>

      <p>
        Pick a summer date. A picker built on Date objects converts local
        midnight to UTC, which in British Summer Time becomes 23:00 on the
        previous day. MizuUI's string value is exactly what you selected.
      </p>
    </div>

    <div class="docs-preview">
      <div class="docs-picker-example">
        <label for="date-safe">Date</label>

        <DatePicker id="date-safe" v-model="safeDate" color="mizu" />

        <span class="docs-picker-value">
          Your time zone: {{ timeZone }}
        </span>

        <span class="docs-picker-value">
          MizuUI value: <strong>{{ safeDate ?? '(none)' }}</strong>
        </span>

        <span class="docs-picker-value">
          Date-object approach would send: {{ dateObjectResult }}
        </span>
      </div>
    </div>
  </section>

  <!-- Min and max -->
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
        Locale changes only how dates are displayed. The value is always
        'YYYY-MM-DD'. This example uses US English with Sunday first.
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
        Colour affects the selected day, today marker and highlights.
        Glass is the default.
      </p>
    </div>

    <div class="docs-preview">
      <div class="docs-picker-grid">
        <div
          v-for="color in colors"
          :key="color"
          class="docs-picker-example"
        >
          <label :for="`date-${color}`">{{ color }}</label>

          <DatePicker
            :id="`date-${color}`"
            v-model="colorValues[color]"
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
        Disabled DatePickers cannot be opened.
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

  <!-- Required -->
  <section class="docs-section">
    <div class="docs-section-heading">
      <h3>Required</h3>

      <p>
        Uses native form validation and submits the 'YYYY-MM-DD' value.
        The Clear button is hidden for required fields.
      </p>
    </div>

    <div class="docs-preview">
      <form class="docs-picker-example" @submit.prevent="handleSubmit">
        <label for="date-required">Start date</label>

        <DatePicker
          id="date-required"
          v-model="requiredDate"
          name="startDate"
          required
        />

        <Button label="Submit" type="submit" color="blue" />

        <span class="docs-picker-value" aria-live="polite">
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
            <td>Selected date as 'YYYY-MM-DD'</td>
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
            <td>Earliest selectable date, 'YYYY-MM-DD'</td>
          </tr>

          <tr>
            <td>max</td>
            <td>String</td>
            <td>undefined</td>
            <td>Latest selectable date, 'YYYY-MM-DD'</td>
          </tr>

          <tr>
            <td>weekStart</td>
            <td>Number</td>
            <td>1</td>
            <td>First day of the week, 0 = Sunday, 1 = Monday</td>
          </tr>

          <tr>
            <td>locale</td>
            <td>String</td>
            <td>browser</td>
            <td>Display locale only; never affects the value</td>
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

.docs-picker-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  gap: 20px;
  width: 100%;
}
</style>