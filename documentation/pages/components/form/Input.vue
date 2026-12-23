<script setup>
import { computed, ref } from 'vue'
import { Input, FormField, Button } from '@/index.js'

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
    colors.map((color) => [color, ''])
  )
)

/* ==========================================
   Basic Inputs
   ========================================== */

const customerName = ref('')
const quantity = ref(1)
const price = ref(19.99)

/* ==========================================
   Icons
   ========================================== */

const searchValue = ref('')
const emailValue = ref('')
const referenceValue = ref('')
const iconQuantity = ref(10)

/* ==========================================
   States
   ========================================== */

const disabledValue = ref('Cannot edit this value')
const readonlyValue = ref('Read-only information')

/* ==========================================
   Floating Label
   ========================================== */

const floatingName = ref('')

/* ==========================================
   Validation
   ========================================== */

const validationName = ref('')
const submitted = ref(false)
const saved = ref(false)

const nameError = computed(() =>
  submitted.value && !validationName.value.trim()
    ? 'Required'
    : ''
)

function saveCustomer() {
  submitted.value = true
  saved.value = false

  if (!validationName.value.trim()) {
    return
  }

  saved.value = true
}

function resetValidation() {
  validationName.value = ''
  submitted.value = false
  saved.value = false
}

/* ==========================================
   Required
   ========================================== */

const requiredValue = ref('')
const requiredSubmitted = ref(false)
const requiredResult = ref('Not submitted')

const requiredError = computed(() =>
  requiredSubmitted.value && !requiredValue.value.trim()
    ? 'Required'
    : ''
)

function submitRequired() {
  requiredSubmitted.value = true

  if (requiredError.value) {
    requiredResult.value = 'Please complete the required field.'
    return
  }

  requiredResult.value = `Submitted: ${requiredValue.value}`
}

function resetRequired() {
  requiredValue.value = ''
  requiredSubmitted.value = false
  requiredResult.value = 'Not submitted'
}
</script>

<template>
  <Documentation title="Input">
    <template #description>
      <p>
        A lightweight input component supporting native HTML text
        and number inputs, with MizuUI's signature frosted-glass
        appearance, optional colours and SVG icons.
      </p>

      <p>
        Input can be used independently or combined with FormField
        for labels, floating labels, help text and validation feedback.
        See the FormField documentation for the complete examples.
      </p>
    </template>

    <template #examples>
      <!-- Text -->
      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Text</h3>

          <p>
            Text is the default input type.
            Use v-model to bind its value.
            Inputs use neutral frosted glass unless a colour is specified.
          </p>
        </div>

        <div class="docs-preview">
          <div class="docs-input-example">
            <label for="customer-name">
              Customer Name
            </label>

            <Input
              id="customer-name"
              v-model="customerName"
              placeholder="Enter customer name"
            />

            <span class="docs-input-value">
              Value: {{ customerName || '(empty)' }}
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
            Optional colours apply a translucent tint to the input,
            becoming slightly stronger on hover or focus.
            Mizu uses the signature brand gradient.
          </p>
        </div>

        <div class="docs-preview">
          <div
            v-for="color in colors"
            :key="color"
            class="docs-input-example"
          >
            <label :for="`input-${color}`">
              {{ color }}
            </label>

            <Input
              :id="`input-${color}`"
              v-model="colorValues[color]"
              :color="color"
              :placeholder="`Enter ${color} value`"
            />
          </div>
        </div>
      </section>

      <!-- Icons -->
      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Icons</h3>

          <p>
            Add an SVG icon using the icon property.
            Icons can appear on the left or right using iconPos.
            They inherit MizuUI's theme colours and are decorative,
            so they do not interfere with input interaction.
          </p>
        </div>

        <div class="docs-preview">
          <!-- Search -->
          <div class="docs-input-example">
            <label for="search-input">
              Search
            </label>

            <Input
              id="search-input"
              v-model="searchValue"
              icon="mi mi-search"
              placeholder="Search..."
            />

            <span class="docs-input-value">
              Value: {{ searchValue || '(empty)' }}
            </span>
          </div>

          <!-- Email -->
          <div class="docs-input-example">
            <label for="email-input">
              Email
            </label>

            <Input
              id="email-input"
              v-model="emailValue"
              icon="mi mi-envelope"
              icon-pos="right"
              placeholder="Enter email address"
            />

            <span class="docs-input-value">
              Value: {{ emailValue || '(empty)' }}
            </span>
          </div>

          <!-- Reference -->
          <div class="docs-input-example">
            <label for="reference-input">
              Reference
            </label>

            <Input
              id="reference-input"
              v-model="referenceValue"
              icon="mi mi-tag"
              placeholder="Enter reference"
            />

            <span class="docs-input-value">
              Value: {{ referenceValue || '(empty)' }}
            </span>
          </div>

          <!-- Number -->
          <div class="docs-input-example">
            <label for="icon-quantity">
              Quantity
            </label>

            <Input
              id="icon-quantity"
              v-model="iconQuantity"
              type="number"
              icon="mi mi-calculator"
              :min="0"
              :max="100"
              placeholder="Enter quantity"
            />

            <span class="docs-input-value">
              Value: {{ iconQuantity === '' ? '(empty)' : iconQuantity }}
            </span>
          </div>
        </div>
      </section>

      <!-- Number -->
      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Number</h3>

          <p>
            Number inputs support minimum, maximum and step values.
            Empty values remain empty rather than becoming zero.
          </p>
        </div>

        <div class="docs-preview">
          <div class="docs-input-example">
            <label for="quantity">
              Quantity
            </label>

            <Input
              id="quantity"
              v-model="quantity"
              type="number"
              :min="0"
              :max="100"
              :step="1"
              placeholder="Enter quantity"
            />

            <span class="docs-input-value">
              Value: {{ quantity === '' ? '(empty)' : quantity }}
            </span>
          </div>

          <div class="docs-input-example">
            <label for="price">
              Price
            </label>

            <Input
              id="price"
              v-model="price"
              type="number"
              :min="0"
              :step="0.01"
              placeholder="Enter price"
            />

            <span class="docs-input-value">
              Value: {{ price === '' ? '(empty)' : price }}
            </span>
          </div>
        </div>
      </section>

      <!-- Floating Label -->
      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Floating Label</h3>

          <p>
            Combine Input with FormField to display a floating label.
            The label begins inside the control and moves across
            the top border when focused.
          </p>

          <p>
            Once a value is entered, the label remains raised.
            Clearing the value and leaving the field returns
            the label to its original position.
          </p>

          <p>
            FormField also supports standard and inline labels,
            required indicators and help text.
            See the FormField documentation for details.
          </p>
        </div>

        <div class="docs-preview">
          <div class="docs-input-example">
            <FormField
              label="Customer Name"
              variant="floating"
              :model-value="floatingName"
            >
              <template #default="{ id }">
                <Input
                  :id="id"
                  v-model="floatingName"
                />
              </template>
            </FormField>

            <span class="docs-input-value">
              Value: {{ floatingName || '(empty)' }}
            </span>
          </div>
        </div>
      </section>

      <!-- Validation -->
      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Validation</h3>

          <p>
            Input supports an invalid property that displays
            a red border and subtle glow while preserving
            its glass appearance.
          </p>

          <p>
            FormField displays the associated validation message.
            The application determines when validation occurs.
          </p>

          <p>
            Try clicking Save without entering a customer name.
            The field will display a Required message.
            Entering a name clears the error automatically.
          </p>
        </div>

        <div class="docs-preview">
          <form
            class="docs-input-validation"
            novalidate
            @submit.prevent="saveCustomer"
          >
            <FormField
              label="Customer Name"
              variant="floating"
              :model-value="validationName"
              required
              :error="nameError"
            >
              <template #default="{ id, invalid, describedby }">
                <Input
                  :id="id"
                  v-model="validationName"
                  :invalid="invalid"
                  :aria-describedby="describedby"
                  required
                />
              </template>
            </FormField>

            <div class="docs-input-actions">
              <Button
                label="Save"
                icon="mi mi-save"
                color="mizu"
                variant="solid"
                type="submit"
              />

              <Button
                label="Reset"
                type="button"
                @click="resetValidation"
              />
            </div>

            <span
              v-if="saved"
              class="docs-input-success"
              role="status"
            >
              Customer name accepted.
            </span>
          </form>
        </div>
      </section>

      <!-- Required -->
      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Required</h3>

          <p>
            Required fields use MizuUI's validation styling.
            When a required field is empty, FormField displays
            a red border and a Required message.
          </p>

          <p>
            Try clicking Submit without entering a value.
            The error clears automatically when text is entered.
          </p>
        </div>

        <div class="docs-preview">
          <form
            class="docs-input-validation"
            novalidate
            @submit.prevent="submitRequired"
          >
            <FormField
              label="Required Field"
              :model-value="requiredValue"
              required
              :error="requiredError"
            >
              <template
                #default="{ id, invalid, required, describedby }"
              >
                <Input
                  :id="id"
                  v-model="requiredValue"
                  :invalid="invalid"
                  :required="required"
                  :aria-describedby="describedby"
                />
              </template>
            </FormField>

            <div class="docs-input-actions">
              <Button
                label="Submit"
                type="submit"
                color="blue"
              />

              <Button
                label="Reset"
                type="button"
                @click="resetRequired"
              />
            </div>

            <span
              class="docs-input-value"
              role="status"
              aria-live="polite"
            >
              {{ requiredResult }}
            </span>
          </form>
        </div>
      </section>

      <!-- Disabled and Readonly -->
      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>States</h3>

          <p>
            Disabled inputs cannot be interacted with.
            Readonly inputs remain focusable but cannot be edited.
          </p>
        </div>

        <div class="docs-preview">
          <div class="docs-input-example">
            <label for="disabled-field">
              Disabled
            </label>

            <Input
              id="disabled-field"
              v-model="disabledValue"
              disabled
            />
          </div>

          <div class="docs-input-example">
            <label for="readonly-field">
              Readonly
            </label>

            <Input
              id="readonly-field"
              v-model="readonlyValue"
              readonly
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
            Available properties for the Input component.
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
                <td>String | Number</td>
                <td>''</td>
                <td>Value used by v-model</td>
              </tr>

              <tr>
                <td>type</td>
                <td>String</td>
                <td>text</td>
                <td>text, number, password, email, tel, search or url</td>
              </tr>

              <tr>
                <td>placeholder</td>
                <td>String</td>
                <td>''</td>
                <td>Placeholder text</td>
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
                <td>icon</td>
                <td>String</td>
                <td>''</td>
                <td>
                  Optional SVG icon from MizuUI's icon set,
                  for example mi mi-search
                </td>
              </tr>

              <tr>
                <td>iconPos</td>
                <td>String</td>
                <td>left</td>
                <td>left or right</td>
              </tr>

              <tr>
                <td>invalid</td>
                <td>Boolean</td>
                <td>false</td>
                <td>
                  Displays the invalid border and glow,
                  and sets aria-invalid when true
                </td>
              </tr>

              <tr>
                <td>disabled</td>
                <td>Boolean</td>
                <td>false</td>
                <td>Disables the input</td>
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

              <tr>
                <td>min</td>
                <td>Number | String</td>
                <td>undefined</td>
                <td>Minimum numeric value</td>
              </tr>

              <tr>
                <td>max</td>
                <td>Number | String</td>
                <td>undefined</td>
                <td>Maximum numeric value</td>
              </tr>

              <tr>
                <td>step</td>
                <td>Number | String</td>
                <td>1</td>
                <td>Numeric increment</td>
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
   Input Documentation
   ========================================== */

.docs-input-example {
  display: flex;
  flex-direction: column;
  gap: 8px;

  width: 100%;
  max-width: 280px;
}

.docs-input-example label {
  font-size: 13px;
  font-weight: 600;
  color: var(--mizu-text);
}

.docs-input-value {
  font-size: 12px;
  color: var(--mizu-text-muted);
  overflow-wrap: anywhere;
}

/* ==========================================
   Validation Example
   ========================================== */

.docs-input-validation {
  display: flex;
  flex-direction: column;
  gap: 16px;

  width: 100%;
  max-width: 320px;
}

.docs-input-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.docs-input-success {
  font-size: 12px;
  font-weight: 500;
  color: var(--mizu-green);
}
</style>