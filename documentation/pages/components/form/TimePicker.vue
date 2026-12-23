<script setup>
import { computed, ref } from 'vue'
import { Button, DatePicker, FormField, TimePicker } from '@/index.js'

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
    colors.map((color) => [color, '14:30'])
  )
)

/* ==========================================
   Basic Examples
   ========================================== */

const time = ref(null)
const fiveMinute = ref('09:05')
const halfHour = ref(null)
const businessTime = ref(null)

const appointmentDate = ref('2026-12-10')
const appointmentTime = ref('14:30')

const disabledTime = ref('12:00')

/* ==========================================
   Floating Label
   ========================================== */

const floatingTime = ref(null)

/* ==========================================
   Validation
   ========================================== */

const requiredTime = ref(null)
const submitted = ref(false)
const formResult = ref('Not submitted')

const requiredError = computed(() =>
  submitted.value && !requiredTime.value
    ? 'Required'
    : ''
)

function handleSubmit() {
  submitted.value = true

  if (requiredError.value) {
    formResult.value = 'Please select a start time.'
    return
  }

  formResult.value = `Submitted ${requiredTime.value}`
}

function resetForm() {
  requiredTime.value = null
  submitted.value = false
  formResult.value = 'Not submitted'
}

/* ==========================================
   Date and Time
   ========================================== */

const timeZone =
  Intl.DateTimeFormat().resolvedOptions().timeZone

const combined = computed(() =>
  appointmentDate.value && appointmentTime.value
    ? `${appointmentDate.value}T${appointmentTime.value}`
    : '(incomplete)'
)
</script>

<template>
  <Documentation title="TimePicker">
    <template #description>
      <p>
        A frosted-glass time dropdown with hour and minute columns.
        Its value is a 24-hour HH:mm string, the same format as a
        native time input, with no time zone attached.
      </p>

      <p>
        TimePicker can be used independently or combined with
        FormField for floating labels, required indicators
        and validation feedback.
      </p>
    </template>

    <template #examples>
      <!-- Default -->
      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Default Glass</h3>

          <p>
            Choosing an hour keeps the panel open; choosing a minute
            completes the selection. Minutes use 15-minute steps
            by default.
          </p>
        </div>

        <div class="docs-preview">
          <div class="docs-picker-example">
            <label for="time-default">Time</label>

            <TimePicker
              id="time-default"
              v-model="time"
            />

            <span class="docs-picker-value">
              Value: {{ time ?? '(none)' }}
            </span>
          </div>
        </div>
      </section>

      <!-- Step -->
      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Step</h3>

          <p>
            Set the minute increment with step.
          </p>
        </div>

        <div class="docs-preview">
          <div class="docs-picker-example">
            <label for="time-five">5-minute steps</label>

            <TimePicker
              id="time-five"
              v-model="fiveMinute"
              :step="5"
            />

            <span class="docs-picker-value">
              Value: {{ fiveMinute ?? '(none)' }}
            </span>
          </div>

          <div class="docs-picker-example">
            <label for="time-half">30-minute steps</label>

            <TimePicker
              id="time-half"
              v-model="halfHour"
              :step="30"
            />

            <span class="docs-picker-value">
              Value: {{ halfHour ?? '(none)' }}
            </span>
          </div>
        </div>
      </section>

      <!-- Min and Max -->
      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Minimum and Maximum</h3>

          <p>
            Times outside the range are disabled.
            This example allows 09:00 to 17:30.
          </p>
        </div>

        <div class="docs-preview">
          <div class="docs-picker-example">
            <label for="time-business">Business hours</label>

            <TimePicker
              id="time-business"
              v-model="businessTime"
              min="09:00"
              max="17:30"
              color="blue"
            />

            <span class="docs-picker-value">
              Value: {{ businessTime ?? '(none)' }}
            </span>
          </div>
        </div>
      </section>

      <!-- Date and Time -->
      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Date and Time Together</h3>

          <p>
            Combine the two strings into a local date-time.
            If the server needs an exact moment in time,
            send the user's time zone alongside it.
          </p>
        </div>

        <div class="docs-preview">
          <div class="docs-picker-example">
            <label for="appointment-date">
              Appointment date
            </label>

            <DatePicker
              id="appointment-date"
              v-model="appointmentDate"
              color="mizu"
            />
          </div>

          <div class="docs-picker-example">
            <label for="appointment-time">
              Appointment time
            </label>

            <TimePicker
              id="appointment-time"
              v-model="appointmentTime"
              color="mizu"
            />
          </div>

          <div class="docs-picker-example">
            <span class="docs-picker-value">
              Local date-time:
              <strong>{{ combined }}</strong>
            </span>

            <span class="docs-picker-value">
              Time zone: {{ timeZone }}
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
            Optional colours tint the control and affect
            the selected hour and minute.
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
              <label :for="`time-${color}`">
                {{ color }}
              </label>

              <TimePicker
                :id="`time-${color}`"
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
            Combine TimePicker with FormField to display
            a floating label.
          </p>

          <p>
            The empty TimePicker displays its normal placeholder.
            When focused, the label moves across the top border.
            Once a time is selected, the label remains raised.
          </p>

          <p>
            The floating label uses MizuUI's neutral glass
            appearance regardless of the TimePicker colour.
            See the FormField documentation for additional
            label and validation examples.
          </p>
        </div>

        <div class="docs-preview">
          <div class="docs-picker-example">
            <FormField
              label="Start Time"
              variant="floating"
              :model-value="floatingTime"
            >
              <template #default="{ id }">
                <TimePicker
                  :id="id"
                  v-model="floatingTime"
                />
              </template>
            </FormField>

            <span class="docs-picker-value">
              Value: {{ floatingTime ?? '(none)' }}
            </span>
          </div>
        </div>
      </section>

      <!-- Required and Validation -->
      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Required and Validation</h3>

          <p>
            TimePicker supports required and invalid properties.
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
            Try submitting without selecting a start time.
            The field will display a Required message.
            Selecting a time clears the error automatically.
          </p>
        </div>

        <div class="docs-preview">
          <form
            class="docs-picker-validation"
            novalidate
            @submit.prevent="handleSubmit"
          >
            <FormField
              label="Start Time"
              variant="floating"
              :model-value="requiredTime"
              required
              :error="requiredError"
            >
              <template
                #default="{ id, invalid, required, describedby }"
              >
                <TimePicker
                  :id="id"
                  v-model="requiredTime"
                  name="startTime"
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
            Disabled TimePickers cannot be opened or changed.
          </p>
        </div>

        <div class="docs-preview">
          <div class="docs-picker-example">
            <label for="time-disabled">Disabled</label>

            <TimePicker
              id="time-disabled"
              v-model="disabledTime"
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
            Available properties for the TimePicker component.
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
                <td>Selected time as HH:mm, 24-hour</td>
              </tr>

              <tr>
                <td>placeholder</td>
                <td>String</td>
                <td>Select a time</td>
                <td>Text shown when no time is selected</td>
              </tr>

              <tr>
                <td>step</td>
                <td>Number</td>
                <td>15</td>
                <td>Minute increment, 1 to 60</td>
              </tr>

              <tr>
                <td>min</td>
                <td>String</td>
                <td>undefined</td>
                <td>Earliest selectable time, HH:mm</td>
              </tr>

              <tr>
                <td>max</td>
                <td>String</td>
                <td>undefined</td>
                <td>Latest selectable time, HH:mm</td>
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
                  Marks the TimePicker as required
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
            Keyboard support when the panel is open.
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
                <td>Arrow Up / Down</td>
                <td>Move within the hour or minute column</td>
              </tr>

              <tr>
                <td>Arrow Left / Right</td>
                <td>Switch between hours and minutes</td>
              </tr>

              <tr>
                <td>Home / End</td>
                <td>First or last option in the column</td>
              </tr>

              <tr>
                <td>Enter / Space</td>
                <td>Choose the focused hour or minute</td>
              </tr>

              <tr>
                <td>Escape</td>
                <td>Close the panel</td>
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
   TimePicker Documentation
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