<script setup>
import { ref } from 'vue'
import { Input } from '../../src/index.js'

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

const customerName = ref('')
const quantity = ref(1)
const price = ref(19.99)
const requiredValue = ref('')
const disabledValue = ref('Cannot edit this value')
const readonlyValue = ref('Read-only information')

// Icon examples
const searchValue = ref('')
const emailValue = ref('')
const referenceValue = ref('')
const iconQuantity = ref(10)

// Independent values for each colour
const colorValues = ref(
  Object.fromEntries(
    colors.map((color) => [color, ''])
  )
)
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
      and number inputs, with MizuUI's signature frosted-glass
      appearance, optional colours and SVG icons.
    </p>
  </section>

  <!-- Text -->
  <section class="docs-section">
    <div class="docs-section-heading">
      <h3>Text</h3>

      <p>
        Text is the default input type. Use v-model to bind its value.
        Inputs use neutral frosted glass unless a colour is specified.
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
        <label for="search-input">Search</label>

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
        <label for="email-input">Email</label>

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
        <label for="reference-input">Reference</label>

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
        <label for="icon-quantity">Quantity</label>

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