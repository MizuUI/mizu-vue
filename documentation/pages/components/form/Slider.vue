<script setup>
import { ref } from 'vue'
import {
  Button,
  Slider,
} from '@/index.js'
import Documentation from '../../../views/Documentation.vue'

/* ==========================================
   MizuUI - Slider Documentation
   ========================================== */

/* ==========================================
   Interactive State
   ========================================== */

const basicValue = ref(40)
const interactiveValue = ref(50)
const rangeValue = ref([20, 80])
const stepValue = ref(150)
const verticalValue = ref(60)
const verticalRangeValue = ref([25, 75])
const disabledValue = ref(45)

const lastAction = ref('No interaction yet')

/* ==========================================
   Sizes
   ========================================== */

const sizes = [
  { label: 'Small', value: 'sm' },
  { label: 'Medium', value: 'md' },
  { label: 'Large', value: 'lg' },
]

const sizeValues = ref(
  Object.fromEntries(
    sizes.map((size) => [size.value, 55])
  )
)

/* ==========================================
   MizuUI Colours
   ========================================== */

const colours = [
  { label: 'Mizu', value: 'mizu' },
  { label: 'Blue', value: 'blue' },
  { label: 'Green', value: 'green' },
  { label: 'Red', value: 'red' },
  { label: 'Amber', value: 'amber' },
  { label: 'Cyan', value: 'cyan' },
  { label: 'Purple', value: 'purple' },
  { label: 'Gray', value: 'gray' },
  { label: 'Black', value: 'black' },
  { label: 'White', value: 'white' },
  { label: 'Pink', value: 'pink' },
]

const colourValues = ref(
  Object.fromEntries(
    colours.map((colour) => [colour.value, 60])
  )
)

/* ==========================================
   Interaction
   ========================================== */

function handleChange(value) {
  lastAction.value = Array.isArray(value)
    ? `Range changed: ${value[0]} – ${value[1]}`
    : `Value changed: ${value}`
}

/* ==========================================
   Actions
   ========================================== */

function decreaseValue() {
  interactiveValue.value = Math.max(
    0,
    interactiveValue.value - 10
  )
}

function increaseValue() {
  interactiveValue.value = Math.min(
    100,
    interactiveValue.value + 10
  )
}

function resetValue() {
  interactiveValue.value = 50
}

function resetRange() {
  rangeValue.value = [20, 80]
}

/* ==========================================
   Code Examples
   ========================================== */

const usageCode = `<script setup>
import { ref } from 'vue'
import { Slider } from '@mizuui/mizu-vue'

const value = ref(40)
<\/script>

<template>
  <Slider
    v-model="value"
    show-value
  />
</template>`

const defaultCode = `<Slider
  v-model="value"
  show-value
/>`

const interactiveCode = `<Slider
  v-model="value"
  :min="0"
  :max="100"
  :step="10"
  show-value
/>`

const rangeCode = `<Slider
  v-model="range"
  range
  :min="0"
  :max="100"
  :step="5"
  show-value
/>`

const stepCode = `<Slider
  v-model="value"
  :min="0"
  :max="500"
  :step="25"
  show-value
/>`

const verticalCode = `<Slider
  v-model="value"
  orientation="vertical"
  show-value
/>`

const verticalRangeCode = `<Slider
  v-model="range"
  range
  orientation="vertical"
  show-value
/>`

const sizeCode = `<Slider
  v-model="value"
  size="sm"
/>

<Slider
  v-model="value"
  size="md"
/>

<Slider
  v-model="value"
  size="lg"
/>`

const colourCode = `<Slider
  v-model="value"
  color="purple"
  show-value
/>`

const disabledCode = `<Slider
  v-model="value"
  disabled
  show-value
/>`

const eventsCode = `<Slider
  v-model="value"
  @change="handleChange"
/>`
</script>

<template>
  <Documentation title="Slider">
    <template #description>
      <p>
        Select a numeric value or range by
        dragging a handle along a track.
      </p>

      <p>
        Slider supports horizontal and vertical
        orientations, range selection, custom
        minimum and maximum values, step
        increments, multiple sizes and the
        shared MizuUI colour palette.
      </p>

      <p>
        Slider uses native range inputs 
        for keyboard interaction and accessibility, 
        with rounded tracks, solid accent-coloured 
        handles and the shared MizuUI colour palette.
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
            Import Slider from MizuUI and bind
            its value using v-model.
          </p>

          <p>
            Single-value mode uses a number.
            Range mode uses an array containing
            the minimum and maximum selections.
          </p>
        </div>

        <pre class="docs-slider-code"><code>{{ usageCode }}</code></pre>
      </section>

      <!-- ======================================
           Default
           ====================================== -->

      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Default</h3>

          <p>
            Drag the handle to change the value.
            The selected portion of the track
            uses the MizuUI accent colour.
          </p>
        </div>

        <div class="docs-preview">
          <div class="docs-slider-feature">
            <Slider
              v-model="basicValue"
              show-value
              aria-label="Basic slider"
              @change="handleChange"
            />
          </div>
        </div>

        <pre class="docs-slider-code"><code>{{ defaultCode }}</code></pre>
      </section>

      <!-- ======================================
           Interactive
           ====================================== -->

      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Interactive</h3>

          <p>
            Use external controls to update
            the Slider value programmatically.
          </p>

          <p>
            The Slider stays synchronised
            through v-model.
          </p>
        </div>

        <div class="docs-preview">
          <div class="docs-slider-feature">
            <Slider
              v-model="interactiveValue"
              :min="0"
              :max="100"
              :step="10"
              show-value
              aria-label="Interactive slider"
              @change="handleChange"
            />

            <div class="docs-slider-actions">
              <Button
                label="-10"
                color="gray"
                variant="outlined"
                @click="decreaseValue"
              />

              <Button
                label="+10"
                color="mizu"
                @click="increaseValue"
              />

              <Button
                label="Reset"
                color="gray"
                variant="outlined"
                @click="resetValue"
              />
            </div>
          </div>
        </div>

        <pre class="docs-slider-code"><code>{{ interactiveCode }}</code></pre>
      </section>

      <!-- ======================================
           Range
           ====================================== -->

      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Range</h3>

          <p>
            Enable range to select two values
            using separate handles.
          </p>

          <p>
            The selected interval is highlighted.
            Handles cannot cross one another.
          </p>
        </div>

        <div class="docs-preview">
          <div class="docs-slider-feature">
            <Slider
              v-model="rangeValue"
              range
              :min="0"
              :max="100"
              :step="5"
              show-value
              aria-label="Price range"
              @change="handleChange"
            />

            <div class="docs-slider-actions">
              <Button
                label="Reset Range"
                color="gray"
                variant="outlined"
                @click="resetRange"
              />
            </div>
          </div>
        </div>

        <pre class="docs-slider-code"><code>{{ rangeCode }}</code></pre>
      </section>

      <!-- ======================================
           Step
           ====================================== -->

      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Step</h3>

          <p>
            Use min, max and step to control
            the available values.
          </p>

          <p>
            This example moves between 0 and 500
            in increments of 25.
          </p>
        </div>

        <div class="docs-preview">
          <div class="docs-slider-feature">
            <Slider
              v-model="stepValue"
              :min="0"
              :max="500"
              :step="25"
              show-value
              aria-label="Step slider"
            />
          </div>
        </div>

        <pre class="docs-slider-code"><code>{{ stepCode }}</code></pre>
      </section>

      <!-- ======================================
           Vertical
           ====================================== -->

      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Vertical</h3>

          <p>
            Set orientation to vertical to
            display the Slider upright.
          </p>

          <p>
            Values increase from bottom to top.
          </p>
        </div>

        <div class="docs-preview">
          <div class="docs-slider-vertical-grid">
            <div class="docs-slider-vertical-example">
              <h4>Single Value</h4>

              <Slider
                v-model="verticalValue"
                orientation="vertical"
                color="blue"
                show-value
                aria-label="Vertical slider"
              />
            </div>

            <div class="docs-slider-vertical-example">
              <h4>Range</h4>

              <Slider
                v-model="verticalRangeValue"
                range
                orientation="vertical"
                color="purple"
                show-value
                aria-label="Vertical range slider"
              />
            </div>
          </div>
        </div>

        <pre class="docs-slider-code"><code>{{ verticalCode }}</code></pre>
        <pre class="docs-slider-code"><code>{{ verticalRangeCode }}</code></pre>
      </section>

      <!-- ======================================
           Sizes
           ====================================== -->

      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Sizes</h3>

          <p>
            Slider supports small, medium
            and large sizes.
          </p>

          <p>
            Size controls the track thickness
            and handle dimensions.
          </p>
        </div>

        <div class="docs-preview">
          <div class="docs-slider-grid">
            <div
              v-for="size in sizes"
              :key="size.value"
              class="docs-slider-example"
            >
              <h4>{{ size.label }}</h4>

              <Slider
                v-model="sizeValues[size.value]"
                :size="size.value"
                show-value
              />
            </div>
          </div>
        </div>

        <pre class="docs-slider-code"><code>{{ sizeCode }}</code></pre>
      </section>

      <!-- ======================================
           Colours
           ====================================== -->

      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Colours</h3>

          <p>
            Slider supports all eleven official
            MizuUI colours.
          </p>

          <p>
            The selected colour controls the
            track fill, handle border and
            focus accents.
          </p>
        </div>

        <div class="docs-preview">
          <div class="docs-slider-colour-grid">
            <div
              v-for="colour in colours"
              :key="colour.value"
              class="docs-slider-example"
            >
              <h4>{{ colour.label }}</h4>

              <Slider
                v-model="colourValues[colour.value]"
                :color="colour.value"
                size="sm"
                show-value
              />
            </div>
          </div>
        </div>

        <pre class="docs-slider-code"><code>{{ colourCode }}</code></pre>
      </section>

      <!-- ======================================
           Disabled
           ====================================== -->

      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Disabled</h3>

          <p>
            Set disabled to prevent interaction
            with the Slider.
          </p>

          <p>
            The current value remains visible
            in a muted state.
          </p>
        </div>

        <div class="docs-preview">
          <div class="docs-slider-feature">
            <Slider
              v-model="disabledValue"
              disabled
              show-value
            />
          </div>
        </div>

        <pre class="docs-slider-code"><code>{{ disabledCode }}</code></pre>
      </section>

      <!-- ======================================
           Interaction
           ====================================== -->

      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Interaction</h3>

          <p>
            Move the handles in the Default,
            Interactive or Range examples to
            see the latest change event.
          </p>
        </div>

        <div class="docs-preview">
          <span
            class="docs-slider-status"
            role="status"
            aria-live="polite"
          >
            {{ lastAction }}
          </span>
        </div>

        <pre class="docs-slider-code"><code>{{ eventsCode }}</code></pre>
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
            Available properties for Slider.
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
                <td>Number / Array</td>
                <td>0</td>
                <td>Selected value or range</td>
              </tr>

              <tr>
                <td>min</td>
                <td>Number</td>
                <td>0</td>
                <td>Minimum allowed value</td>
              </tr>

              <tr>
                <td>max</td>
                <td>Number</td>
                <td>100</td>
                <td>Maximum allowed value</td>
              </tr>

              <tr>
                <td>step</td>
                <td>Number</td>
                <td>1</td>
                <td>Value increment</td>
              </tr>

              <tr>
                <td>range</td>
                <td>Boolean</td>
                <td>false</td>
                <td>Enables two-handle range selection</td>
              </tr>

              <tr>
                <td>orientation</td>
                <td>String</td>
                <td>horizontal</td>
                <td>horizontal or vertical</td>
              </tr>

              <tr>
                <td>disabled</td>
                <td>Boolean</td>
                <td>false</td>
                <td>Disables slider interaction</td>
              </tr>

              <tr>
                <td>variant</td>
                <td>String</td>
                <td>glass</td>
                <td>glass or solid</td>
              </tr>

              <tr>
                <td>showValue</td>
                <td>Boolean</td>
                <td>false</td>
                <td>Displays the current value</td>
              </tr>

              <tr>
                <td>color</td>
                <td>String</td>
                <td>mizu</td>
                <td>
                  mizu, blue, green, red, amber, cyan,
                  purple, gray, black, white or pink
                </td>
              </tr>

              <tr>
                <td>size</td>
                <td>String</td>
                <td>md</td>
                <td>sm, md or lg</td>
              </tr>

              <tr>
                <td>ariaLabel</td>
                <td>String</td>
                <td>Slider</td>
                <td>Accessible label for the slider</td>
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
            Slider emits the following events.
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
                <td>Number / Array</td>
                <td>Emitted as the slider value changes</td>
              </tr>

              <tr>
                <td>change</td>
                <td>Number / Array</td>
                <td>Emitted when the user commits a value change</td>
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
            Slider uses native range inputs,
            providing keyboard interaction
            and accessible value semantics.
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
                <td>Tab</td>
                <td>Focus a slider handle</td>
              </tr>

              <tr>
                <td>Arrow Left / Down</td>
                <td>Decrease the value by one step</td>
              </tr>

              <tr>
                <td>Arrow Right / Up</td>
                <td>Increase the value by one step</td>
              </tr>

              <tr>
                <td>Home</td>
                <td>Move to the minimum value</td>
              </tr>

              <tr>
                <td>End</td>
                <td>Move to the maximum value</td>
              </tr>

              <tr>
                <td>Page Up / Down</td>
                <td>Adjust by a larger increment where supported</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <!-- ======================================
           Accessibility
           ====================================== -->

      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Accessibility</h3>

          <ul class="docs-slider-list">
            <li>
              Uses native input type="range"
              elements for keyboard interaction.
            </li>

            <li>
              Exposes minimum, maximum and
              current values to assistive technologies.
            </li>

            <li>
              Range mode provides separately
              labelled minimum and maximum handles.
            </li>

            <li>
              Disabled sliders cannot receive
              keyboard focus.
            </li>

            <li>
              Focus indicators use the selected
              MizuUI colour.
            </li>

            <li>
              Reduced-motion preferences disable
              decorative transitions.
            </li>
          </ul>
        </div>
      </section>
    </template>
  </Documentation>
</template>

<style scoped>
/* ==========================================
   MizuUI - Slider Documentation
   ========================================== */

/* ==========================================
   Introduction
   ========================================== */

.docs-intro {
  margin-bottom: 3rem;
}

.docs-intro > * + * {
  margin-top: 1rem;
}

/* ==========================================
   Section Spacing
   ========================================== */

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
   Preview Spacing
   ========================================== */

.docs-section > .docs-preview {
  margin-top: 1.5rem;
  margin-bottom: 0;
}

.docs-section > .docs-table-wrapper {
  margin-top: 1.5rem;
}

.docs-section > .docs-slider-code {
  margin-top: 1.5rem;
}

.docs-section > .docs-slider-code + .docs-slider-code {
  margin-top: 1rem;
}

/* ==========================================
   Feature Examples
   ========================================== */

.docs-slider-feature {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;

  width: 100%;
  max-width: 32rem;
}

/* ==========================================
   Actions
   ========================================== */

.docs-slider-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
}

/* ==========================================
   Grids
   ========================================== */

.docs-slider-grid {
  display: grid;
  grid-template-columns:
    repeat(auto-fit, minmax(min(100%, 240px), 1fr));

  gap: 1.5rem;
  width: 100%;
}

.docs-slider-colour-grid {
  display: grid;
  grid-template-columns:
    repeat(auto-fit, minmax(min(100%, 200px), 1fr));

  gap: 1.5rem;
  width: 100%;
}

.docs-slider-example {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;

  min-width: 0;
}

.docs-slider-example h4 {
  margin: 0;

  font-size: 0.875rem;
  font-weight: 600;
  color: var(--mizu-text);
}

/* ==========================================
   Vertical Examples
   ========================================== */

.docs-slider-vertical-grid {
  display: flex;
  align-items: flex-start;
  flex-wrap: wrap;
  gap: 3rem;

  width: 100%;
}

.docs-slider-vertical-example {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1rem;

  min-width: 7rem;
}

.docs-slider-vertical-example h4 {
  margin: 0;

  font-size: 0.875rem;
  font-weight: 600;
  color: var(--mizu-text);
}

/* ==========================================
   Interaction
   ========================================== */

.docs-slider-status {
  font-size: var(--mizu-font-size-md);
  font-weight: 500;
  color: var(--mizu-text-muted);
}

/* ==========================================
   Accessibility
   ========================================== */

.docs-slider-list {
  margin: 0;
  padding-left: 1.5rem;

  color: var(--mizu-text);
  line-height: 1.75;
}

.docs-slider-list li + li {
  margin-top: 0.5rem;
}

/* ==========================================
   Code Examples
   ========================================== */

.docs-slider-code {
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

.docs-slider-code code {
  font: inherit;
}

/* ==========================================
   Responsive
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

  .docs-slider-grid,
  .docs-slider-colour-grid {
    gap: 1.25rem;
  }

  .docs-slider-vertical-grid {
    gap: 2rem;
  }

  .docs-slider-code {
    padding: 0.875rem 1rem;
  }
}
</style>