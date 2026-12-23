<script setup>
import { ref } from 'vue'
import { ProgressBar, Button } from '@/index.js'
import Documentation from '../../../views/Documentation.vue'


/* ==========================================
   MizuUI - ProgressBar Documentation
   ========================================== */


/* ==========================================
   Interactive Example
   ========================================== */

const progress = ref(45)


function increaseProgress() {
  progress.value = Math.min(100, progress.value + 10)
}


function decreaseProgress() {
  progress.value = Math.max(0, progress.value - 10)
}


function resetProgress() {
  progress.value = 0
}


/* ==========================================
   Custom Maximum Example
   ========================================== */

const completedItems = ref(3)
const totalItems = ref(10)


function increaseItems() {
  completedItems.value = Math.min(
    totalItems.value,
    completedItems.value + 1
  )
}


function decreaseItems() {
  completedItems.value = Math.max(
    0,
    completedItems.value - 1
  )
}


function resetItems() {
  completedItems.value = 0
}


/* ==========================================
   Sizes
   ========================================== */

const sizes = [
  { label: 'Small', value: 'sm' },
  { label: 'Medium', value: 'md' },
  { label: 'Large', value: 'lg' },
]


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


/* ==========================================
   Code Examples
   ========================================== */

const usageCode = `<script setup>
import { ProgressBar } from '@mizuui/mizu-vue'
<\/script>

<template>
  <ProgressBar :value="65" />
</template>`


const labelCode = `<ProgressBar
  :value="72"
  label="Uploading files"
/>`


const glassCode = `<ProgressBar
  :value="65"
  variant="glass"
/>`


const solidCode = `<ProgressBar
  :value="65"
  variant="solid"
/>`


const colourCode = `<ProgressBar :value="75" color="blue" />
<ProgressBar :value="50" color="amber" />
<ProgressBar :value="90" color="green" />`


const maximumCode = `<ProgressBar
  :value="3"
  :max="10"
  label="Processing records"
/>`


const uploadCode = `<script setup>
const uploadedBytes = 750000
const totalBytes = 1000000
<\/script>

<template>
  <ProgressBar
    :value="uploadedBytes"
    :max="totalBytes"
    label="Uploading document.pdf"
  />
</template>`


const indeterminateCode = `<ProgressBar indeterminate />`


const stripedCode = `<ProgressBar
  :value="70"
  striped
  animated
/>`


const staticStripedCode = `<ProgressBar
  :value="70"
  striped
  :animated="false"
/>`


const hiddenValueCode = `<ProgressBar
  :value="65"
  :show-value="false"
/>`


const interactiveCode = `<script setup>
import { ref } from 'vue'

const progress = ref(45)
<\/script>

<template>
  <ProgressBar :value="progress" />

  <button
    @click="progress = Math.min(100, progress + 10)"
  >
    Increase
  </button>
</template>`


const interactiveMaximumCode = `<script setup>
import { ref } from 'vue'

const completedItems = ref(3)
const totalItems = ref(10)
<\/script>

<template>
  <ProgressBar
    :value="completedItems"
    :max="totalItems"
    label="Processing records"
  />
</template>`
</script>


<template>
  <Documentation title="ProgressBar">
    <template #description>
      <p>
        Display measurable progress using
        MizuUI's elegant ProgressBar component.
      </p>

      <p>
        ProgressBar supports the shared frosted-glass
        material, all eleven MizuUI colours,
        multiple sizes, labels and animated states.
      </p>

      <p>
        Use custom maximum values to track anything
        from percentages to file uploads and
        multi-step operations.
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
            Import ProgressBar from MizuUI and provide
            a numeric value between 0 and 100.
          </p>

          <p>
            The default appearance uses the Mizu
            gradient inside a frosted-glass track.
          </p>
        </div>

        <pre class="docs-progress-code"><code>{{ usageCode }}</code></pre>
      </section>

      <!-- ======================================
           Default
           ====================================== -->

      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Default</h3>

          <p>
            The default ProgressBar displays a
            percentage above a frosted-glass track.
          </p>
        </div>

        <div class="docs-preview">
          <div class="docs-progress-feature">
            <ProgressBar :value="65" />
          </div>
        </div>
      </section>

      <!-- ======================================
           Interactive Progress
           ====================================== -->

      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Interactive Progress</h3>

          <p>
            ProgressBar is controlled by its value property.
            Updating the value smoothly adjusts the fill.
          </p>

          <p>
            Use the buttons below to test the transition.
          </p>
        </div>

        <div class="docs-preview">
          <div class="docs-progress-feature">
            <ProgressBar
              :value="progress"
              label="Processing"
            />

            <div class="docs-progress-actions">
              <Button
                label="Decrease"
                color="gray"
                @click="decreaseProgress"
              />

              <Button
                label="Increase"
                color="mizu"
                @click="increaseProgress"
              />

              <Button
                label="Reset"
                color="gray"
                @click="resetProgress"
              />
            </div>
          </div>
        </div>

        <pre class="docs-progress-code"><code>{{ interactiveCode }}</code></pre>
      </section>

      <!-- ======================================
           Custom Maximum
           ====================================== -->

      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Custom Maximum</h3>

          <p>
            ProgressBar supports values beyond percentages
            using the max property.
          </p>

          <p>
            The displayed percentage is calculated
            automatically from value and max.
          </p>

          <p>
            This is useful for processing records,
            tracking completed steps and measuring
            other operations with a known total.
          </p>
        </div>

        <div class="docs-preview">
          <div class="docs-progress-feature">
            <ProgressBar
              :value="completedItems"
              :max="totalItems"
              label="Processing records"
            />

            <span class="docs-progress-detail">
              {{ completedItems }} of {{ totalItems }}
              records processed
            </span>

            <div class="docs-progress-actions">
              <Button
                label="Decrease"
                color="gray"
                @click="decreaseItems"
              />

              <Button
                label="Increase"
                color="mizu"
                @click="increaseItems"
              />

              <Button
                label="Reset"
                color="gray"
                @click="resetItems"
              />
            </div>
          </div>
        </div>

        <pre class="docs-progress-code"><code>{{ maximumCode }}</code></pre>

        <pre class="docs-progress-code"><code>{{ interactiveMaximumCode }}</code></pre>
      </section>

      <!-- ======================================
           File Upload Progress
           ====================================== -->

      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>File Upload Progress</h3>

          <p>
            ProgressBar can accept uploaded bytes and
            total file size directly.
          </p>

          <p>
            The component calculates the percentage
            automatically, so applications do not need
            to convert byte counts into percentages.
          </p>

          <p>
            The example below demonstrates 750 KB
            uploaded from a 1 MB file.
          </p>
        </div>

        <div class="docs-preview">
          <div class="docs-progress-feature">
            <ProgressBar
              :value="750000"
              :max="1000000"
              label="Uploading document.pdf"
            />

            <span class="docs-progress-detail">
              750 KB of 1 MB uploaded
            </span>
          </div>
        </div>

        <pre class="docs-progress-code"><code>{{ uploadCode }}</code></pre>
      </section>

      <!-- ======================================
           Variants
           ====================================== -->

      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Variants</h3>

          <p>
            Choose between Glass and Solid.
          </p>

          <p>
            Glass is the default and uses MizuUI's
            shared frosted material for the track.
          </p>
        </div>

        <div class="docs-preview">
          <div class="docs-progress-stack">
            <div class="docs-progress-example">
              <h4>Glass</h4>

              <ProgressBar
                :value="65"
                variant="glass"
              />
            </div>

            <div class="docs-progress-example">
              <h4>Solid</h4>

              <ProgressBar
                :value="65"
                variant="solid"
              />
            </div>
          </div>
        </div>

        <pre class="docs-progress-code"><code>{{ glassCode }}</code></pre>

        <pre class="docs-progress-code"><code>{{ solidCode }}</code></pre>
      </section>

      <!-- ======================================
           Sizes
           ====================================== -->

      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Sizes</h3>

          <p>
            ProgressBar supports small, medium and large
            track heights.
          </p>
        </div>

        <div class="docs-preview">
          <div class="docs-progress-stack">
            <div
              v-for="size in sizes"
              :key="size.value"
              class="docs-progress-example"
            >
              <h4>{{ size.label }}</h4>

              <ProgressBar
                :value="65"
                :size="size.value"
              />
            </div>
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
            ProgressBar uses MizuUI's eleven
            official colour tokens.
          </p>

          <p>
            Mizu uses the brand gradient, while
            the other colours use their corresponding
            solid values.
          </p>
        </div>

        <div class="docs-preview">
          <div class="docs-progress-colour-grid">
            <div
              v-for="colour in colours"
              :key="colour.value"
              class="docs-progress-colour"
            >
              <span>{{ colour.label }}</span>

              <ProgressBar
                :value="70"
                :color="colour.value"
                :show-value="false"
              />
            </div>
          </div>
        </div>

        <pre class="docs-progress-code"><code>{{ colourCode }}</code></pre>
      </section>

      <!-- ======================================
           Labels
           ====================================== -->

      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Labels</h3>

          <p>
            Use label to describe the operation
            being measured.
          </p>

          <p>
            The percentage is displayed alongside
            the label by default.
          </p>
        </div>

        <div class="docs-preview">
          <div class="docs-progress-feature">
            <ProgressBar
              :value="72"
              label="Uploading files"
            />

            <ProgressBar
              :value="35"
              label="Processing records"
              color="blue"
            />
          </div>
        </div>

        <pre class="docs-progress-code"><code>{{ labelCode }}</code></pre>
      </section>

      <!-- ======================================
           Hide Percentage
           ====================================== -->

      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Hide Percentage</h3>

          <p>
            Set showValue to false when the
            percentage should not be displayed.
          </p>
        </div>

        <div class="docs-preview">
          <div class="docs-progress-feature">
            <ProgressBar
              :value="65"
              :show-value="false"
            />
          </div>
        </div>

        <pre class="docs-progress-code"><code>{{ hiddenValueCode }}</code></pre>
      </section>

      <!-- ======================================
           Striped
           ====================================== -->

      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Striped</h3>

          <p>
            Enable striped to add a subtle
            diagonal pattern to the progress fill.
          </p>

          <p>
            When animated is enabled, the stripes
            move continuously.
          </p>

          <p>
            Disable animated to display static stripes
            without a width transition.
          </p>
        </div>

        <div class="docs-preview">
          <div class="docs-progress-stack">
            <div class="docs-progress-example">
              <h4>Animated Stripes</h4>

              <ProgressBar
                :value="70"
                striped
                animated
              />
            </div>

            <div class="docs-progress-example">
              <h4>Static Stripes</h4>

              <ProgressBar
                :value="70"
                striped
                :animated="false"
              />
            </div>
          </div>
        </div>

        <pre class="docs-progress-code"><code>{{ stripedCode }}</code></pre>

        <pre class="docs-progress-code"><code>{{ staticStripedCode }}</code></pre>
      </section>

      <!-- ======================================
           Indeterminate
           ====================================== -->

      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Indeterminate</h3>

          <p>
            Use indeterminate when progress cannot
            be measured accurately.
          </p>

          <p>
            The fill sweeps across the track without
            displaying a numeric percentage.
          </p>

          <p>
            This is useful when waiting for a server
            response or performing an operation
            with an unknown duration.
          </p>
        </div>

        <div class="docs-preview">
          <div class="docs-progress-feature">
            <ProgressBar indeterminate />

            <ProgressBar
              indeterminate
              color="blue"
              label="Connecting..."
            />
          </div>
        </div>

        <pre class="docs-progress-code"><code>{{ indeterminateCode }}</code></pre>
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
            Available properties for the ProgressBar component.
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
                <td>Number</td>
                <td>0</td>
                <td>
                  Current progress value, clamped between
                  zero and max
                </td>
              </tr>

              <tr>
                <td>max</td>
                <td>Number</td>
                <td>100</td>
                <td>
                  Maximum progress value. Must be greater
                  than zero. The displayed percentage is
                  calculated as value / max × 100.
                </td>
              </tr>

              <tr>
                <td>variant</td>
                <td>String</td>
                <td>glass</td>
                <td>glass or solid</td>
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
                <td>showValue</td>
                <td>Boolean</td>
                <td>true</td>
                <td>
                  Displays the calculated percentage
                  above the track
                </td>
              </tr>

              <tr>
                <td>label</td>
                <td>String</td>
                <td>''</td>
                <td>Optional progress description</td>
              </tr>

              <tr>
                <td>indeterminate</td>
                <td>Boolean</td>
                <td>false</td>
                <td>
                  Displays progress without a numeric value
                </td>
              </tr>

              <tr>
                <td>striped</td>
                <td>Boolean</td>
                <td>false</td>
                <td>Adds diagonal stripes to the fill</td>
              </tr>

              <tr>
                <td>animated</td>
                <td>Boolean</td>
                <td>true</td>
                <td>
                  Animates stripes and value changes
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </template>

    <template #accessibility>
      <!-- ======================================
           Accessibility
           ====================================== -->

      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Accessibility</h3>

          <p>
            ProgressBar uses role="progressbar"
            and exposes the current value to
            assistive technologies.
          </p>

          <p>
            The aria-valuenow and aria-valuemax
            attributes reflect the actual progress
            values, including custom maximums.
          </p>

          <p>
            The aria-valuetext attribute provides
            the calculated percentage.
          </p>

          <p>
            Indeterminate progress does not expose
            a numeric value.
          </p>

          <p>
            The component respects reduced-motion
            preferences by disabling continuous
            animations and width transitions.
          </p>
        </div>
      </section>
    </template>
  </Documentation>
</template>


<style scoped>
/* ==========================================
   MizuUI - ProgressBar Documentation
   ========================================== */


/* ==========================================
   Section Spacing

   Ensures consistent separation between
   documentation sections and their content.
   ========================================== */

.docs-intro {
  margin-bottom: 3rem;
}


.docs-intro > * + * {
  margin-top: 1rem;
}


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


.docs-section > .docs-progress-code {
  margin-top: 1.5rem;
}


.docs-section > .docs-progress-code + .docs-progress-code {
  margin-top: 1rem;
}


/* ==========================================
   Feature Examples
   ========================================== */

.docs-progress-feature {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;

  width: 100%;
  max-width: 36rem;
}


/* ==========================================
   Progress Details
   ========================================== */

.docs-progress-detail {
  display: block;

  font-size: var(--mizu-font-size-md);
  font-weight: 500;

  color: var(--mizu-text-muted);
}


/* ==========================================
   Stacked Examples
   ========================================== */

.docs-progress-stack {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;

  width: 100%;
  max-width: 36rem;
}


.docs-progress-example {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;

  width: 100%;
}


.docs-progress-example h4 {
  margin: 0;

  font-size: 0.875rem;
  font-weight: 600;
  color: var(--mizu-text);
}


/* ==========================================
   Interactive Actions
   ========================================== */

.docs-progress-actions {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 0.75rem;
}


/* ==========================================
   Colour Grid
   ========================================== */

.docs-progress-colour-grid {
  display: grid;
  grid-template-columns:
    repeat(auto-fit, minmax(min(100%, 180px), 1fr));

  gap: 1.5rem;
  width: 100%;
}


.docs-progress-colour {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;

  min-width: 0;
}


.docs-progress-colour > span {
  font-size: 0.85rem;
  font-weight: 500;
  color: var(--mizu-text-muted);
}


/* ==========================================
   Code Examples
   ========================================== */

.docs-progress-code {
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


/* ==========================================
   Responsive Spacing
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

  .docs-progress-feature,
  .docs-progress-stack {
    max-width: 100%;
  }

  .docs-progress-code {
    padding: 0.875rem 1rem;
  }
}
</style>