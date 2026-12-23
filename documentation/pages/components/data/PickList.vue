<script setup>
import { ref } from 'vue'
import {
  Button,
  PickList,
} from '@/index.js'
import Documentation from '../../../views/Documentation.vue'

/* ==========================================
   MizuUI - PickList Documentation
   ========================================== */

/* ==========================================
   Example Options
   ========================================== */

const initialOptions = [
  { label: 'Azure', value: 'azure' },
  { label: 'Databricks', value: 'databricks' },
  { label: 'SharePoint', value: 'sharepoint' },
  { label: 'Power BI', value: 'powerbi' },
  { label: 'Microsoft Fabric', value: 'fabric' },
  { label: 'Microsoft Teams', value: 'teams' },
  { label: 'OneDrive', value: 'onedrive' },
  { label: 'Power Apps', value: 'powerapps' },
]

function createOptions() {
  return initialOptions.map((option) => ({ ...option }))
}

/* ==========================================
   Default
   ========================================== */

const defaultSource = ref(createOptions())
const defaultTarget = ref([])

function resetDefault() {
  defaultSource.value = createOptions()
  defaultTarget.value = []
}

/* ==========================================
   Filtering
   ========================================== */

const filterSource = ref(createOptions())
const filterTarget = ref([])

function resetFilter() {
  filterSource.value = createOptions()
  filterTarget.value = []
}

/* ==========================================
   Reordering
   ========================================== */

const reorderSource = ref(createOptions().slice(3))
const reorderTarget = ref(createOptions().slice(0, 3))

function resetReorder() {
  reorderSource.value = createOptions().slice(3)
  reorderTarget.value = createOptions().slice(0, 3)
}

/* ==========================================
   Variants
   ========================================== */

const glassSource = ref(createOptions().slice(2))
const glassTarget = ref(createOptions().slice(0, 2))

const solidSource = ref(createOptions().slice(2))
const solidTarget = ref(createOptions().slice(0, 2))

/* ==========================================
   Sizes
   ========================================== */

const sizes = [
  { label: 'Small', value: 'sm' },
  { label: 'Medium', value: 'md' },
  { label: 'Large', value: 'lg' },
]

const sizeExamples = ref(
  Object.fromEntries(
    sizes.map((size) => [
      size.value,
      {
        source: createOptions().slice(2),
        target: createOptions().slice(0, 2),
      },
    ])
  )
)

/* ==========================================
   Colours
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

const colourExamples = ref(
  Object.fromEntries(
    colours.map((colour) => [
      colour.value,
      {
        source: createOptions().slice(2),
        target: createOptions().slice(0, 2),
      },
    ])
  )
)

/* ==========================================
   Disabled Options
   ========================================== */

const disabledSource = ref([
  { label: 'Azure', value: 'azure' },
  { label: 'Databricks', value: 'databricks' },
  { label: 'SharePoint', value: 'sharepoint', disabled: true },
  { label: 'Power BI', value: 'powerbi' },
  { label: 'Microsoft Fabric', value: 'fabric', disabled: true },
])

const disabledTarget = ref([])

/* ==========================================
   Custom Option Fields
   ========================================== */

const customSource = ref([
  { name: 'Production', id: 'production' },
  { name: 'Staging', id: 'staging' },
  { name: 'Development', id: 'development' },
  { name: 'Testing', id: 'testing' },
])

const customTarget = ref([])

/* ==========================================
   Disabled Component
   ========================================== */

const lockedSource = ref(createOptions().slice(2))
const lockedTarget = ref(createOptions().slice(0, 2))

/* ==========================================
   Interaction
   ========================================== */

const lastAction = ref('No changes made yet')

function handleChange(event) {
  lastAction.value =
    `${event.source.length} available, ` +
    `${event.target.length} selected`
}

function handleMove(direction, event) {
  lastAction.value =
    `${event.items.length} item${event.items.length === 1 ? '' : 's'} ` +
    `moved to ${direction}`
}

function handleReorder(event) {
  lastAction.value =
    `${event.side} list reordered: ${event.direction}`
}

/* ==========================================
   Code Examples
   ========================================== */

const usageCode = `<script setup>
import { ref } from 'vue'
import { PickList } from '@mizuui/mizu-vue'

const available = ref([
  { label: 'Azure', value: 'azure' },
  { label: 'Databricks', value: 'databricks' },
  { label: 'SharePoint', value: 'sharepoint' },
])

const selected = ref([])
<\/script>

<template>
  <PickList
    v-model:source="available"
    v-model:target="selected"
  />
</template>`

const defaultCode = `<PickList
  v-model:source="available"
  v-model:target="selected"
/>`

const filterCode = `<PickList
  v-model:source="available"
  v-model:target="selected"
  filter
  source-filter-placeholder="Search available..."
  target-filter-placeholder="Search selected..."
/>`

const reorderCode = `<PickList
  v-model:source="available"
  v-model:target="selected"
  reorder="target"
/>`

const variantCode = `<!-- Glass (default) -->
<PickList
  v-model:source="available"
  v-model:target="selected"
  variant="glass"
/>

<!-- Solid -->
<PickList
  v-model:source="available"
  v-model:target="selected"
  variant="solid"
/>`

const sizeCode = `<PickList
  v-model:source="available"
  v-model:target="selected"
  size="sm"
/>

<PickList
  v-model:source="available"
  v-model:target="selected"
  size="md"
/>

<PickList
  v-model:source="available"
  v-model:target="selected"
  size="lg"
/>`

const colourCode = `<PickList
  v-model:source="available"
  v-model:target="selected"
  color="purple"
/>`

const disabledOptionsCode = `<PickList
  v-model:source="available"
  v-model:target="selected"
  option-disabled="disabled"
/>`

const customCode = `<PickList
  v-model:source="environments"
  v-model:target="selectedEnvironments"
  option-label="name"
  option-value="id"
/>`

const disabledCode = `<PickList
  v-model:source="available"
  v-model:target="selected"
  disabled
/>`

const heightCode = `<PickList
  v-model:source="available"
  v-model:target="selected"
  height="14rem"
/>`

const eventsCode = `<PickList
  v-model:source="available"
  v-model:target="selected"
  @move-to-target="handleMove"
  @move-to-source="handleMove"
  @reorder="handleReorder"
  @change="handleChange"
/>`
</script>

<template>
  <Documentation title="PickList">
    <template #description>
      <p>
        Transfer items between Available and Selected
        lists using MizuUI's PickList component.
      </p>

      <p>
        PickList supports multiple selection,
        filtering, item reordering, disabled options,
        responsive layouts and the shared MizuUI
        colour palette.
      </p>

      <p>
        Unlike MultiSelect, PickList keeps both
        lists visible, making it suitable for
        managing collections and ordered selections.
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
            Bind the available and selected arrays
            using v-model:source and v-model:target.
          </p>

          <p>
            Items moved between lists are removed
            from one array and appended to the other.
          </p>
        </div>

        <pre class="docs-picklist-code"><code>{{ usageCode }}</code></pre>
      </section>

      <!-- ======================================
           Default
           ====================================== -->

      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Default</h3>

          <p>
            Select one or more items, then use the
            transfer buttons to move them between lists.
          </p>

          <p>
            Use the double-arrow buttons to transfer
            all enabled items.
          </p>
        </div>

        <div class="docs-preview">
          <div class="docs-picklist-feature">
            <PickList
              v-model:source="defaultSource"
              v-model:target="defaultTarget"
              @change="handleChange"
              @move-to-target="handleMove('Selected', $event)"
              @move-to-source="handleMove('Available', $event)"
            />

            <div class="docs-picklist-actions">
              <Button
                label="Reset"
                color="gray"
                variant="outlined"
                @click="resetDefault"
              />
            </div>
          </div>
        </div>

        <pre class="docs-picklist-code"><code>{{ defaultCode }}</code></pre>
      </section>

      <!-- ======================================
           Filtering
           ====================================== -->

      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Filtering</h3>

          <p>
            Enable filter to display independent
            search inputs above both lists.
          </p>

          <p>
            Filtering changes which options are
            visible without removing items
            from either array.
          </p>
        </div>

        <div class="docs-preview">
          <div class="docs-picklist-feature">
            <PickList
              v-model:source="filterSource"
              v-model:target="filterTarget"
              filter
            />

            <div class="docs-picklist-actions">
              <Button
                label="Reset"
                color="gray"
                variant="outlined"
                @click="resetFilter"
              />
            </div>
          </div>
        </div>

        <pre class="docs-picklist-code"><code>{{ filterCode }}</code></pre>
      </section>

      <!-- ======================================
           Reordering
           ====================================== -->

      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Reordering</h3>

          <p>
            Use the reorder buttons to change
            the position of selected items.
          </p>

          <p>
            By default, only the Selected list
            can be reordered.
          </p>

          <p>
            Set reorder to both to enable reordering
            on both sides, or none to disable it.
          </p>
        </div>

        <div class="docs-preview">
          <div class="docs-picklist-feature">
            <PickList
              v-model:source="reorderSource"
              v-model:target="reorderTarget"
              reorder="target"
              @reorder="handleReorder"
            />

            <div class="docs-picklist-actions">
              <Button
                label="Reset"
                color="gray"
                variant="outlined"
                @click="resetReorder"
              />
            </div>
          </div>
        </div>

        <pre class="docs-picklist-code"><code>{{ reorderCode }}</code></pre>
      </section>

      <!-- ======================================
           Variants
           ====================================== -->

      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Variants</h3>

          <p>
            Glass uses MizuUI's frosted-glass
            material, while Solid uses the
            standard surface background.
          </p>
        </div>

        <div class="docs-preview">
          <div class="docs-picklist-grid">
            <div class="docs-picklist-example">
              <h4>Glass</h4>

              <PickList
                v-model:source="glassSource"
                v-model:target="glassTarget"
                variant="glass"
                height="12rem"
              />
            </div>

            <div class="docs-picklist-example">
              <h4>Solid</h4>

              <PickList
                v-model:source="solidSource"
                v-model:target="solidTarget"
                variant="solid"
                height="12rem"
              />
            </div>
          </div>
        </div>

        <pre class="docs-picklist-code"><code>{{ variantCode }}</code></pre>
      </section>

      <!-- ======================================
           Sizes
           ====================================== -->

      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Sizes</h3>

          <p>
            PickList supports small, medium
            and large control sizes.
          </p>
        </div>

        <div class="docs-preview">
          <div class="docs-picklist-grid">
            <div
              v-for="size in sizes"
              :key="size.value"
              class="docs-picklist-example"
            >
              <h4>{{ size.label }}</h4>

              <PickList
                v-model:source="sizeExamples[size.value].source"
                v-model:target="sizeExamples[size.value].target"
                :size="size.value"
                height="10rem"
              />
            </div>
          </div>
        </div>

        <pre class="docs-picklist-code"><code>{{ sizeCode }}</code></pre>
      </section>

      <!-- ======================================
           Colours
           ====================================== -->

      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Colours</h3>

          <p>
            PickList supports all eleven official
            MizuUI colours.
          </p>

          <p>
            The colour controls the selection
            highlights and transfer button accents.
          </p>
        </div>

        <div class="docs-preview">
          <div class="docs-picklist-colour-grid">
            <div
              v-for="colour in colours"
              :key="colour.value"
              class="docs-picklist-example"
            >
              <h4>{{ colour.label }}</h4>

              <PickList
                v-model:source="colourExamples[colour.value].source"
                v-model:target="colourExamples[colour.value].target"
                :color="colour.value"
                size="sm"
                height="9rem"
              />
            </div>
          </div>
        </div>

        <pre class="docs-picklist-code"><code>{{ colourCode }}</code></pre>
      </section>

      <!-- ======================================
           Disabled Options
           ====================================== -->

      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Disabled Options</h3>

          <p>
            Individual options can be disabled.
            Disabled items cannot be selected
            or transferred.
          </p>

          <p>
            Move All transfers only enabled items.
          </p>
        </div>

        <div class="docs-preview">
          <div class="docs-picklist-feature">
            <PickList
              v-model:source="disabledSource"
              v-model:target="disabledTarget"
              option-disabled="disabled"
            />
          </div>
        </div>

        <pre class="docs-picklist-code"><code>{{ disabledOptionsCode }}</code></pre>
      </section>

      <!-- ======================================
           Custom Option Fields
           ====================================== -->

      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Custom Option Fields</h3>

          <p>
            Use optionLabel and optionValue when
            your option objects use different
            property names.
          </p>
        </div>

        <div class="docs-preview">
          <div class="docs-picklist-feature">
            <PickList
              v-model:source="customSource"
              v-model:target="customTarget"
              option-label="name"
              option-value="id"
            />
          </div>
        </div>

        <pre class="docs-picklist-code"><code>{{ customCode }}</code></pre>
      </section>

      <!-- ======================================
           Disabled
           ====================================== -->

      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Disabled</h3>

          <p>
            Set disabled to prevent all selection,
            transfer and reorder interactions.
          </p>
        </div>

        <div class="docs-preview">
          <div class="docs-picklist-feature">
            <PickList
              v-model:source="lockedSource"
              v-model:target="lockedTarget"
              disabled
            />
          </div>
        </div>

        <pre class="docs-picklist-code"><code>{{ disabledCode }}</code></pre>
      </section>

      <!-- ======================================
           Height
           ====================================== -->

      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Height</h3>

          <p>
            Use height to control the visible
            height of both lists.
          </p>

          <p>
            Lists scroll independently when
            their content exceeds this height.
          </p>
        </div>

        <div class="docs-preview">
          <div class="docs-picklist-feature">
            <PickList
              :source="initialOptions"
              :target="[]"
              height="14rem"
            />
          </div>
        </div>

        <pre class="docs-picklist-code"><code>{{ heightCode }}</code></pre>
      </section>

      <!-- ======================================
           Interaction
           ====================================== -->

      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Interaction</h3>

          <p>
            Transfer and reorder items in the examples
            above to see the latest event.
          </p>
        </div>

        <div class="docs-preview">
          <span
            class="docs-picklist-status"
            role="status"
            aria-live="polite"
          >
            {{ lastAction }}
          </span>
        </div>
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
            Available properties for PickList.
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
                <td>source</td>
                <td>Array</td>
                <td>[]</td>
                <td>Available items</td>
              </tr>

              <tr>
                <td>target</td>
                <td>Array</td>
                <td>[]</td>
                <td>Selected items</td>
              </tr>

              <tr>
                <td>optionLabel</td>
                <td>String</td>
                <td>label</td>
                <td>Property containing the option label</td>
              </tr>

              <tr>
                <td>optionValue</td>
                <td>String</td>
                <td>value</td>
                <td>Property containing the unique option value</td>
              </tr>

              <tr>
                <td>optionDisabled</td>
                <td>String</td>
                <td>disabled</td>
                <td>Property indicating a disabled item</td>
              </tr>

              <tr>
                <td>sourceHeader</td>
                <td>String</td>
                <td>Available</td>
                <td>Source list heading</td>
              </tr>

              <tr>
                <td>targetHeader</td>
                <td>String</td>
                <td>Selected</td>
                <td>Target list heading</td>
              </tr>

              <tr>
                <td>sourcePlaceholder</td>
                <td>String</td>
                <td>No items available</td>
                <td>Source empty-state message</td>
              </tr>

              <tr>
                <td>targetPlaceholder</td>
                <td>String</td>
                <td>No items selected</td>
                <td>Target empty-state message</td>
              </tr>

              <tr>
                <td>filter</td>
                <td>Boolean</td>
                <td>false</td>
                <td>Enables filtering in both lists</td>
              </tr>

              <tr>
                <td>sourceFilterPlaceholder</td>
                <td>String</td>
                <td>Search available...</td>
                <td>Source filter placeholder</td>
              </tr>

              <tr>
                <td>targetFilterPlaceholder</td>
                <td>String</td>
                <td>Search selected...</td>
                <td>Target filter placeholder</td>
              </tr>

              <tr>
                <td>reorder</td>
                <td>String</td>
                <td>target</td>
                <td>none, target or both</td>
              </tr>

              <tr>
                <td>showCounts</td>
                <td>Boolean</td>
                <td>true</td>
                <td>Displays item and selection counts</td>
              </tr>

              <tr>
                <td>disabled</td>
                <td>Boolean</td>
                <td>false</td>
                <td>Disables the entire PickList</td>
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
                <td>height</td>
                <td>String</td>
                <td>18rem</td>
                <td>Visible list height</td>
              </tr>

              <tr>
                <td>ariaLabel</td>
                <td>String</td>
                <td>Pick list</td>
                <td>Accessible label for the component</td>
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
            PickList emits the following events.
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
                <td>update:source</td>
                <td>Array</td>
                <td>Emitted when the source list changes</td>
              </tr>

              <tr>
                <td>update:target</td>
                <td>Array</td>
                <td>Emitted when the target list changes</td>
              </tr>

              <tr>
                <td>move-to-target</td>
                <td>{ items }</td>
                <td>Emitted when items move to the target</td>
              </tr>

              <tr>
                <td>move-to-source</td>
                <td>{ items }</td>
                <td>Emitted when items move to the source</td>
              </tr>

              <tr>
                <td>reorder</td>
                <td>{ side, direction, items }</td>
                <td>Emitted after items are reordered</td>
              </tr>

              <tr>
                <td>change</td>
                <td>{ source, target }</td>
                <td>Emitted after a transfer or reorder</td>
              </tr>
            </tbody>
          </table>
        </div>

        <pre class="docs-picklist-code"><code>{{ eventsCode }}</code></pre>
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
            Each list inherits keyboard navigation
            from ListBox.
          </p>

          <p>
            Transfer and reorder buttons are
            accessible using Tab, Enter and Space.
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
                <td>Move between lists and controls</td>
              </tr>

              <tr>
                <td>Arrow Up / Down</td>
                <td>Navigate enabled options within a list</td>
              </tr>

              <tr>
                <td>Home / End</td>
                <td>Move to the first or last enabled option</td>
              </tr>

              <tr>
                <td>Enter / Space</td>
                <td>Select an option or activate a focused button</td>
              </tr>

              <tr>
                <td>Shift + Click</td>
                <td>Select a range of visible options</td>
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

          <ul class="docs-picklist-list">
            <li>
              Each list uses role="listbox" and
              role="option" through ListBox.
            </li>

            <li>
              Multiple selection exposes
              aria-multiselectable.
            </li>

            <li>
              Transfer and reorder controls
              have descriptive accessible labels.
            </li>

            <li>
              Disabled controls cannot be activated.
            </li>

            <li>
              Screen readers receive announcements
              after items are transferred.
            </li>

            <li>
              Reduced-motion preferences
              are respected.
            </li>
          </ul>
        </div>
      </section>
    </template>
  </Documentation>
</template>

<style scoped>
/* ==========================================
   MizuUI - PickList Documentation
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

.docs-section > .docs-picklist-code {
  margin-top: 1.5rem;
}

/* ==========================================
   Feature Examples
   ========================================== */

.docs-picklist-feature {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;

  width: 100%;
}

/* ==========================================
   Actions
   ========================================== */

.docs-picklist-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
}

/* ==========================================
   Grids
   ========================================== */

.docs-picklist-grid {
  display: grid;
  grid-template-columns:
    repeat(auto-fit, minmax(min(100%, 420px), 1fr));

  gap: 1.5rem;
  width: 100%;
}

.docs-picklist-colour-grid {
  display: grid;
  grid-template-columns:
    repeat(auto-fit, minmax(min(100%, 360px), 1fr));

  gap: 1.5rem;
  width: 100%;
}

.docs-picklist-example {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;

  min-width: 0;
}

.docs-picklist-example h4 {
  margin: 0;

  font-size: 0.875rem;
  font-weight: 600;
  color: var(--mizu-text);
}

/* ==========================================
   Interaction
   ========================================== */

.docs-picklist-status {
  font-size: var(--mizu-font-size-md);
  font-weight: 500;
  color: var(--mizu-text-muted);
}

/* ==========================================
   Accessibility
   ========================================== */

.docs-picklist-list {
  margin: 0;
  padding-left: 1.5rem;

  color: var(--mizu-text);
  line-height: 1.75;
}

.docs-picklist-list li + li {
  margin-top: 0.5rem;
}

/* ==========================================
   Code Examples
   ========================================== */

.docs-picklist-code {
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

.docs-picklist-code code {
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

  .docs-picklist-grid,
  .docs-picklist-colour-grid {
    gap: 1.25rem;
  }

  .docs-picklist-code {
    padding: 0.875rem 1rem;
  }
}
</style>