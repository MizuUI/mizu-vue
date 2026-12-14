<script setup>
import { ref } from 'vue'
import { Input } from '../../src/index.js'

const customerName = ref('')
const quantity = ref(1)
const price = ref(19.99)
const requiredValue = ref('')
const disabledValue = ref('Cannot edit this value')
const readonlyValue = ref('Read-only information')
</script>

<template>
  <!-- Introduction -->
  <section class="docs-intro">
    <div class="docs-breadcrumb">
      Components / Input
    </div>

    <h2>Input</h2>

    <p>
      A lightweight input component supporting native HTML text
      and number inputs, with MizuUI's signature glass appearance.
    </p>
  </section>

  <!-- Text -->
  <section class="docs-section">
    <div class="docs-section-heading">
      <h3>Text</h3>
      <p>
        Text is the default input type. Use v-model to bind its value.
      </p>
    </div>

    <div class="docs-preview">
      <div class="docs-input-example">
        <label for="customer-name">Customer Name</label>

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
        <label for="quantity">Quantity</label>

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
        <label for="price">Price</label>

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

  <!-- Required -->
  <section class="docs-section">
    <div class="docs-section-heading">
      <h3>Required</h3>
      <p>
        Uses native HTML required validation.
      </p>
    </div>

    <div class="docs-preview">
      <div class="docs-input-example">
        <label for="required-field">
          Required Field
        </label>

        <Input
          id="required-field"
          v-model="requiredValue"
          placeholder="This field is required"
          required
        />

        <span class="docs-input-value">
          Value: {{ requiredValue || '(empty)' }}
        </span>
      </div>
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
        <label for="disabled-field">Disabled</label>

        <Input
          id="disabled-field"
          v-model="disabledValue"
          disabled
        />
      </div>

      <div class="docs-input-example">
        <label for="readonly-field">Readonly</label>

        <Input
          id="readonly-field"
          v-model="readonlyValue"
          readonly
        />
      </div>
    </div>
  </section>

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
            <td>text or number</td>
          </tr>

          <tr>
            <td>placeholder</td>
            <td>String</td>
            <td>''</td>
            <td>Placeholder text</td>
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
</style>