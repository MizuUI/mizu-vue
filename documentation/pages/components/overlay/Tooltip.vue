<script setup>
import { ref } from 'vue'
import { Button, Input, Icon } from '@/index.js'

import Documentation from '../../../views/Documentation.vue'
const tooltipText = ref('This tooltip text can change')
const inputValue = ref('')

const positions = ['top', 'bottom', 'left', 'right']

const delayExamples = [
  { label: 'Instant', delay: 0 },
  { label: '300ms', delay: 300 },
  { label: '1000ms', delay: 1000 },
]
</script>

<template>
  <Documentation title="Tooltip" section="Directives">
    <template #description>
      <p>
        A lightweight directive that displays helpful information
        when an element is hovered over or receives keyboard focus.
        Tooltips use MizuUI's signature frosted-glass styling and
        automatically position themselves within the viewport.
      </p>
    </template>

    <template #examples>
      <!-- Usage -->
      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Usage</h3>

          <p>
            Tooltip is a Vue directive rather than a standalone component.
            Register it once when creating your application, then use
            v-tooltip on buttons, inputs and other elements.
          </p>
        </div>

        <div class="docs-preview">
          <Button
            label="Hover over me"
            v-tooltip="'This is a MizuUI tooltip'"
          />

          <Button
            label="Keyboard focus"
            color="blue"
            v-tooltip="'Tooltips also appear when using the keyboard'"
          />
        </div>
      </section>

      <!-- Positions -->
      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Positions</h3>

          <p>
            Tooltips can appear above, below, to the left or to the right
            of an element. The default position is top.
            Tooltips automatically adjust to remain within the viewport.
          </p>
        </div>

        <div class="docs-preview">
          <Button
            v-for="position in positions"
            :key="position"
            :label="position"
            color="mizu"
            v-tooltip="{
              value: `Tooltip on the ${position}`,
              position,
            }"
          />
        </div>
      </section>

      <!-- Icon Buttons -->
      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Icon Buttons</h3>

          <p>
            Tooltips are particularly useful for icon-only buttons,
            helping users understand what each action does.
            Always provide an aria-label so the button remains
            accessible without the tooltip.
          </p>
        </div>

        <div class="docs-preview">
          <Button
            icon="mi mi-save"
            color="blue"
            variant="solid"
            aria-label="Save"
            v-tooltip="'Save changes'"
          />

          <Button
            icon="mi mi-pencil"
            color="mizu"
            variant="solid"
            aria-label="Edit"
            v-tooltip="'Edit record'"
          />

          <Button
            icon="mi mi-copy"
            color="purple"
            aria-label="Copy"
            v-tooltip="'Copy to clipboard'"
          />

          <Button
            icon="mi mi-trash"
            color="red"
            variant="outlined"
            aria-label="Delete"
            v-tooltip="'Delete record'"
          />

          <Button
            icon="mi mi-download"
            color="green"
            aria-label="Download"
            v-tooltip="'Download file'"
          />
        </div>
      </section>

      <!-- Inputs -->
      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Form Controls</h3>

          <p>
            Tooltips can provide additional guidance for form fields
            without permanently displaying lengthy instructions.
            They work with MizuUI components and native HTML elements.
          </p>
        </div>

        <div class="docs-preview">
          <div class="docs-tooltip-field">
            <label for="tooltip-reference">Reference Number</label>

            <Input
              id="tooltip-reference"
              v-model="inputValue"
              icon="mi mi-tag"
              placeholder="Enter reference"
              v-tooltip="'Enter the unique reference assigned to this record'"
            />
          </div>

          <div class="docs-tooltip-field">
            <label for="tooltip-native">Native HTML Input</label>

            <input
              id="tooltip-native"
              type="text"
              placeholder="Native input"
              class="docs-tooltip-native"
              v-tooltip="'Tooltips also work with standard HTML elements'"
            />
          </div>
        </div>
      </section>

      <!-- Dynamic Content -->
      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Dynamic Content</h3>

          <p>
            Tooltip text can be bound to reactive Vue data.
            When the value changes, the tooltip uses the updated text
            the next time it appears.
          </p>
        </div>

        <div class="docs-preview">
          <div class="docs-tooltip-field">
            <label for="tooltip-dynamic">Tooltip Text</label>

            <Input
              id="tooltip-dynamic"
              v-model="tooltipText"
              placeholder="Enter tooltip text"
            />
          </div>

          <Button
            label="Preview Tooltip"
            color="blue"
            v-tooltip="tooltipText"
          />
        </div>
      </section>

      <!-- Delay -->
      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Show Delay</h3>

          <p>
            Control how long the pointer must remain over an element
            before the tooltip appears.
            The default delay is 300 milliseconds, helping prevent
            tooltips from appearing during brief pointer movements.
          </p>
        </div>

        <div class="docs-preview">
          <Button
            v-for="example in delayExamples"
            :key="example.delay"
            :label="example.label"
            v-tooltip="{
              value: `Displayed after ${example.delay}ms`,
              delay: example.delay,
            }"
          />
        </div>
      </section>
    </template>

    <template #api>
      <!-- Properties -->
      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Properties</h3>

          <p>
            Tooltip accepts a simple string or an object containing
            the following configuration properties.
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
                <td>value</td>
                <td>String</td>
                <td>''</td>
                <td>Text displayed inside the tooltip</td>
              </tr>

              <tr>
                <td>position</td>
                <td>String</td>
                <td>top</td>
                <td>top, bottom, left or right</td>
              </tr>

              <tr>
                <td>delay</td>
                <td>Number</td>
                <td>300</td>
                <td>Delay before displaying the tooltip, in milliseconds</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </template>

    <template #accessibility>
      <!-- Accessibility -->
      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Accessibility</h3>

          <p>
            Tooltips appear on both pointer hover and keyboard focus.
            They use aria-describedby to associate the tooltip text
            with its target and can be dismissed using Escape.
          </p>

          <p>
            Tooltips should provide supplementary information rather
            than essential instructions. Important labels and validation
            messages should remain visible without requiring hover.
          </p>
        </div>

        <div class="docs-preview">
          <Button
            label="Focus me with Tab"
            icon="mi mi-info-circle"
            color="mizu"
            variant="outlined"
            v-tooltip="'Press Escape to dismiss this tooltip'"
          />
        </div>
      </section>
    </template>
  </Documentation>
</template>

<style scoped>
/* ==========================================
   Tooltip Documentation
   ========================================== */

.docs-tooltip-field {
  display: flex;
  flex-direction: column;
  gap: 8px;

  width: 100%;
  max-width: 280px;
}

.docs-tooltip-field label {
  font-size: 13px;
  font-weight: 600;
  color: var(--mizu-text);
}

.docs-tooltip-native {
  width: 100%;
  padding: 0.55rem 1rem;

  border: 1px solid var(--mizu-glass-border);
  border-radius: 0.5rem;

  background: var(--mizu-glass-bg);
  color: var(--mizu-text);

  font-family: var(--mizu-font-family);
  font-size: 0.875rem;

  outline: none;
}

.docs-tooltip-native:focus-visible {
  outline: 2px solid var(--mizu-focus);
  outline-offset: 2px;
}
</style>