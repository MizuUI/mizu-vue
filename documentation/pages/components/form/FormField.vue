<script setup>
import { computed, ref } from 'vue'
import { FormField, Input, Button } from '@/index.js'

import Documentation from '../../../views/Documentation.vue'
/* ==========================================
   Label Variants
   ========================================== */

const standardValue = ref('')
const inlineValue = ref('')
const floatingValue = ref('')

/* ==========================================
   Required and Help Text
   ========================================== */

const requiredValue = ref('')
const helpValue = ref('')

/* ==========================================
   Validation
   ========================================== */

const customerName = ref('')
const submitted = ref(false)
const saved = ref(false)

const customerError = computed(() =>
  submitted.value && !customerName.value.trim()
    ? 'Required'
    : ''
)

function saveCustomer() {
  submitted.value = true
  saved.value = false

  if (!customerName.value.trim()) {
    return
  }

  saved.value = true
}

function resetValidation() {
  customerName.value = ''
  submitted.value = false
  saved.value = false
}

/* ==========================================
   States
   ========================================== */

const disabledValue = ref('Cannot edit this value')
</script>

<template>
  <Documentation title="FormField">
    <template #description>
      <p>
        FormField provides consistent labels, spacing, help text
        and validation feedback for MizuUI form controls.
        It supports standard, inline and floating labels while
        preserving the library's frosted-glass appearance.
      </p>
    </template>

    <template #examples>
      <!-- Standard -->
      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Standard Label</h3>

          <p>
            Standard is the default layout.
            The label appears above the control.
          </p>
        </div>

        <div class="docs-preview">
          <div class="docs-field-example">
            <FormField label="Customer Name">
              <template #default="{ id }">
                <Input
                  :id="id"
                  v-model="standardValue"
                  placeholder="Enter customer name"
                />
              </template>
            </FormField>

            <span class="docs-field-value">
              Value: {{ standardValue || '(empty)' }}
            </span>
          </div>
        </div>
      </section>

      <!-- Inline -->
      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Inline Label</h3>

          <p>
            Inline labels appear beside the control.
            This layout is useful for compact forms and
            data-entry screens.
          </p>
        </div>

        <div class="docs-preview">
          <div class="docs-field-example docs-field-example--wide">
            <FormField
              label="Reference"
              variant="inline"
            >
              <template #default="{ id }">
                <Input
                  :id="id"
                  v-model="inlineValue"
                  placeholder="Enter reference"
                />
              </template>
            </FormField>

            <span class="docs-field-value">
              Value: {{ inlineValue || '(empty)' }}
            </span>
          </div>
        </div>
      </section>

      <!-- Floating -->
      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Floating Label</h3>

          <p>
            Floating labels begin inside the control.
            When focused, the label moves upwards and rests
            across the top border.
          </p>

          <p>
            The label remains raised while the control contains
            a value and returns inside when empty and unfocused.
            The raised label uses a neutral glass appearance.
          </p>
        </div>

        <div class="docs-preview">
          <div class="docs-field-example">
            <FormField
              label="Customer Name"
              variant="floating"
              :model-value="floatingValue"
            >
              <template #default="{ id }">
                <Input
                  :id="id"
                  v-model="floatingValue"
                />
              </template>
            </FormField>

            <span class="docs-field-value">
              Value: {{ floatingValue || '(empty)' }}
            </span>
          </div>
        </div>
      </section>

      <!-- Required -->
      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Required</h3>

          <p>
            Use required to display a red asterisk beside the label.
            Pass required to the control as well to enable native
            HTML validation.
          </p>
        </div>

        <div class="docs-preview">
          <div class="docs-field-example">
            <FormField
              label="Customer Name"
              required
            >
              <template #default="{ id, required }">
                <Input
                  :id="id"
                  v-model="requiredValue"
                  :required="required"
                  placeholder="Required field"
                />
              </template>
            </FormField>
          </div>
        </div>
      </section>

      <!-- Help -->
      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Help Text</h3>

          <p>
            Use help to display additional guidance beneath
            the control. FormField generates an ID for the help
            text so it can be associated with the input.
          </p>
        </div>

        <div class="docs-preview">
          <div class="docs-field-example">
            <FormField
              label="Reference"
              help="Enter the reference shown on the original document."
            >
              <template #default="{ id, describedby }">
                <Input
                  :id="id"
                  v-model="helpValue"
                  :aria-describedby="describedby"
                  placeholder="Enter reference"
                />
              </template>
            </FormField>
          </div>
        </div>
      </section>

      <!-- Validation -->
      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Validation</h3>

          <p>
            FormField displays validation messages and applies
            invalid styling to the control.
            The application determines when validation occurs.
          </p>

          <p>
            Try saving without entering a customer name.
            The field will display a red border and a Required
            message. Entering a value clears the error.
          </p>
        </div>

        <div class="docs-preview">
          <form
            class="docs-field-validation"
            novalidate
            @submit.prevent="saveCustomer"
          >
            <FormField
              label="Customer Name"
              variant="floating"
              :model-value="customerName"
              required
              :error="customerError"
            >
              <template
                #default="{ id, invalid, required, describedby }"
              >
                <Input
                  :id="id"
                  v-model="customerName"
                  :invalid="invalid"
                  :required="required"
                  :aria-describedby="describedby"
                />
              </template>
            </FormField>

            <div class="docs-field-actions">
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
              class="docs-field-success"
              role="status"
            >
              Customer name accepted.
            </span>
          </form>
        </div>
      </section>

      <!-- Disabled -->
      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Disabled</h3>

          <p>
            Disabled fields have a reduced opacity.
            Pass disabled to both FormField and the control
            to prevent interaction.
          </p>
        </div>

        <div class="docs-preview">
          <div class="docs-field-example">
            <FormField
              label="Customer Name"
              disabled
            >
              <template #default="{ id }">
                <Input
                  :id="id"
                  v-model="disabledValue"
                  disabled
                />
              </template>
            </FormField>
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
            Available properties for the FormField component.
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
                <td>label</td>
                <td>String</td>
                <td>''</td>
                <td>Label displayed for the control</td>
              </tr>

              <tr>
                <td>for</td>
                <td>String</td>
                <td>undefined</td>
                <td>
                  Optional control ID.
                  Automatically generated when omitted.
                </td>
              </tr>

              <tr>
                <td>variant</td>
                <td>String</td>
                <td>standard</td>
                <td>standard, inline or floating</td>
              </tr>

              <tr>
                <td>modelValue</td>
                <td>String | Number | Boolean | Object</td>
                <td>null</td>
                <td>
                  Current control value used to determine
                  floating-label state
                </td>
              </tr>

              <tr>
                <td>required</td>
                <td>Boolean</td>
                <td>false</td>
                <td>Displays a required indicator</td>
              </tr>

              <tr>
                <td>error</td>
                <td>String</td>
                <td>''</td>
                <td>
                  Validation message displayed beneath
                  the control
                </td>
              </tr>

              <tr>
                <td>help</td>
                <td>String</td>
                <td>''</td>
                <td>
                  Optional guidance displayed beneath
                  the control
                </td>
              </tr>

              <tr>
                <td>disabled</td>
                <td>Boolean</td>
                <td>false</td>
                <td>Applies disabled styling</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <!-- Label -->
      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Label Properties</h3>

          <p>
            FormField renders Label for you. Label can also be
            used on its own.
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
                <td>label</td>
                <td>String</td>
                <td>''</td>
                <td>Label text</td>
              </tr>

              <tr>
                <td>for</td>
                <td>String</td>
                <td>undefined</td>
                <td>id of the control the label belongs to</td>
              </tr>

              <tr>
                <td>variant</td>
                <td>String</td>
                <td>standard</td>
                <td>standard, inline or floating</td>
              </tr>

              <tr>
                <td>required</td>
                <td>Boolean</td>
                <td>false</td>
                <td>Shows the required indicator</td>
              </tr>

              <tr>
                <td>invalid</td>
                <td>Boolean</td>
                <td>false</td>
                <td>Displays invalid styling</td>
              </tr>

              <tr>
                <td>floating</td>
                <td>Boolean</td>
                <td>false</td>
                <td>Raises a floating label into its floating position</td>
              </tr>

              <tr>
                <td>disabled</td>
                <td>Boolean</td>
                <td>false</td>
                <td>Displays disabled styling</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <!-- Slot -->
      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Default Slot</h3>

          <p>
            FormField exposes properties through its default
            slot to connect the label, control and validation
            message.
          </p>
        </div>

        <div class="docs-table-wrapper">
          <table class="docs-table">
            <thead>
              <tr>
                <th>Property</th>
                <th>Type</th>
                <th>Description</th>
              </tr>
            </thead>

            <tbody>
              <tr>
                <td>id</td>
                <td>String</td>
                <td>Generated or supplied control ID</td>
              </tr>

              <tr>
                <td>invalid</td>
                <td>Boolean</td>
                <td>True when an error message is present</td>
              </tr>

              <tr>
                <td>required</td>
                <td>Boolean</td>
                <td>Whether the field is required</td>
              </tr>

              <tr>
                <td>describedby</td>
                <td>String | undefined</td>
                <td>
                  ID of the active error or help message,
                  for use with aria-describedby
                </td>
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
   FormField Documentation
   ========================================== */

.docs-field-example {
  display: flex;
  flex-direction: column;
  gap: 8px;

  width: 100%;
  max-width: 280px;
}

.docs-field-example--wide {
  max-width: 420px;
}

.docs-field-value {
  font-size: 12px;
  color: var(--mizu-text-muted);
  overflow-wrap: anywhere;
}

/* ==========================================
   Validation Example
   ========================================== */

.docs-field-validation {
  display: flex;
  flex-direction: column;
  gap: 16px;

  width: 100%;
  max-width: 320px;
}

.docs-field-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.docs-field-success {
  font-size: 12px;
  font-weight: 500;
  color: var(--mizu-green);
}
</style>