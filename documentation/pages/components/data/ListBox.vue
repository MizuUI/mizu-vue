<script setup>
import { ref } from 'vue'
import { ListBox, Button } from '@/index.js'
import Documentation from '../../../views/Documentation.vue'

/* ==========================================
   MizuUI - ListBox Documentation
   ========================================== */

/* ==========================================
   Example Options
   ========================================== */

const options = [
  { label: 'Azure', value: 'azure' },
  { label: 'Databricks', value: 'databricks' },
  { label: 'SharePoint', value: 'sharepoint' },
  { label: 'Power BI', value: 'powerbi' },
  { label: 'Microsoft Fabric', value: 'fabric' },
  { label: 'Microsoft Teams', value: 'teams' },
]

/* ==========================================
   Interactive Examples
   ========================================== */

const selected = ref('databricks')
const multipleSelected = ref(['azure', 'databricks'])
const filteredSelected = ref(null)
const glassSelected = ref('azure')
const solidSelected = ref('sharepoint')
const disabledSelected = ref('databricks')
const disabledOptionSelected = ref(null)
const customSelected = ref(null)
const heightSelected = ref(null)
const keyboardSelected = ref(null)

/* ==========================================
   Disabled Options
   ========================================== */

const disabledOptions = [
  { label: 'Azure', value: 'azure' },
  { label: 'Databricks', value: 'databricks' },
  { label: 'SharePoint', value: 'sharepoint', disabled: true },
  { label: 'Power BI', value: 'powerbi' },
  { label: 'Microsoft Fabric', value: 'fabric', disabled: true },
]

/* ==========================================
   Custom Option Fields
   ========================================== */

const customOptions = [
  { name: 'Production', id: 'production' },
  { name: 'Staging', id: 'staging' },
  { name: 'Development', id: 'development' },
]

/* ==========================================
   Sizes
   ========================================== */

const sizes = [
  { label: 'Small', value: 'sm' },
  { label: 'Medium', value: 'md' },
  { label: 'Large', value: 'lg' },
]

const sizeValues = ref(
  Object.fromEntries(sizes.map((size) => [size.value, 'azure']))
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
  Object.fromEntries(colours.map((colour) => [colour.value, 'azure']))
)

/* ==========================================
   Interaction
   ========================================== */

const lastAction = ref('No selection made yet')

function handleChange(value) {
  if (Array.isArray(value)) {
    lastAction.value = `${value.length} option${value.length === 1 ? '' : 's'} selected`
  } else if (value === null || value === undefined) {
    lastAction.value = 'Selection cleared'
  } else {
    lastAction.value = `Selected: ${value}`
  }
}

/* ==========================================
   Actions
   ========================================== */

function clearSelection() {
  selected.value = null
  handleChange(null)
}

function clearMultiple() {
  multipleSelected.value = []
  handleChange([])
}

function selectAll() {
  multipleSelected.value = options
    .filter((option) => !option.disabled)
    .map((option) => option.value)
  handleChange(multipleSelected.value)
}

/* ==========================================
   Code Examples
   ========================================== */

const usageCode = `<script setup>
import { ref } from 'vue'
import { ListBox } from '@mizuui/mizu-vue'

const selected = ref(null)

const options = [
  { label: 'Azure', value: 'azure' },
  { label: 'Databricks', value: 'databricks' },
  { label: 'SharePoint', value: 'sharepoint' },
]
<\/script>

<template>
  <ListBox
    v-model="selected"
    :options="options"
  />
</template>`

const singleCode = `<ListBox
  v-model="selected"
  :options="options"
  @change="handleChange"
/>`

const multipleCode = `<ListBox
  v-model="selected"
  :options="options"
  multiple
/>`

const filterCode = `<ListBox
  v-model="selected"
  :options="options"
  filter
  filter-placeholder="Search services..."
/>`

const variantCode = `<!-- Glass (default) -->
<ListBox
  v-model="selected"
  :options="options"
  variant="glass"
/>

<!-- Solid -->
<ListBox
  v-model="selected"
  :options="options"
  variant="solid"
/>`

const sizeCode = `<ListBox v-model="selected" :options="options" size="sm" />
<ListBox v-model="selected" :options="options" size="md" />
<ListBox v-model="selected" :options="options" size="lg" />`

const colourCode = `<ListBox
  v-model="selected"
  :options="options"
  color="blue"
/>`

const disabledCode = `<ListBox
  v-model="selected"
  :options="options"
  disabled
/>`

const disabledOptionsCode = `const options = [
  { label: 'Azure', value: 'azure' },
  { label: 'SharePoint', value: 'sharepoint', disabled: true },
]

<ListBox
  v-model="selected"
  :options="options"
  option-disabled="disabled"
/>`

const customCode = `<ListBox
  v-model="selected"
  :options="environments"
  option-label="name"
  option-value="id"
/>`

const heightCode = `<ListBox
  v-model="selected"
  :options="options"
  max-height="10rem"
/>`

const loadingCode = `<ListBox
  :options="[]"
  loading
/>`

const emptyCode = `<ListBox
  :options="[]"
  placeholder="No results available"
/>`

const keyboardCode = `<ListBox
  v-model="selected"
  :options="options"
  aria-label="Choose a service"
/>`
</script>

<template>
  <Documentation title="ListBox">
    <template #description>
      <p>
        Select one or multiple options from a
        permanently visible list using MizuUI's
        accessible ListBox component.
      </p>

      <p>
        ListBox supports filtering, disabled options,
        keyboard navigation, custom option fields,
        multiple sizes and the shared MizuUI
        colour palette.
      </p>

      <p>
        Unlike Select, ListBox keeps the available
        options visible without opening a dropdown.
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
            Import ListBox from MizuUI and provide
            an array of options. Use v-model to bind
            the selected value. Single selection is
            enabled by default.
          </p>
        </div>

        <pre class="docs-listbox-code"><code>{{ usageCode }}</code></pre>
      </section>

      <!-- ======================================
           Default
           ====================================== -->

      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Default</h3>

          <p>
            Click an option to select it. The selected
            option uses the MizuUI accent colour.
            Use Clear to reset the selection.
          </p>
        </div>

        <div class="docs-preview">
          <div class="docs-listbox-feature">
            <ListBox
              v-model="selected"
              :options="options"
              aria-label="Choose a service"
              @change="handleChange"
            />

            <div class="docs-listbox-actions">
              <Button
                label="Clear"
                color="gray"
                variant="outlined"
                @click="clearSelection"
              />
            </div>

            <span class="docs-listbox-value">
              Selected: {{ selected ?? 'None' }}
            </span>
          </div>
        </div>

        <pre class="docs-listbox-code"><code>{{ singleCode }}</code></pre>
      </section>

      <!-- ======================================
           Multiple Selection
           ====================================== -->

      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Multiple Selection</h3>

          <p>
            Enable multiple to select several options
            at once. The value is an array of selected
            values.
          </p>

          <p>
            Click an option to toggle it. Shift-click
            selects a range of enabled options from the
            last clicked option.
          </p>
        </div>

        <div class="docs-preview">
          <div class="docs-listbox-feature">
            <ListBox
              v-model="multipleSelected"
              :options="options"
              multiple
              aria-label="Choose services"
              @change="handleChange"
            />

            <div class="docs-listbox-actions">
              <Button
                label="Select All"
                color="mizu"
                @click="selectAll"
              />

              <Button
                label="Clear"
                color="gray"
                variant="outlined"
                @click="clearMultiple"
              />
            </div>

            <span class="docs-listbox-value">
              {{ multipleSelected.length }}
              option{{ multipleSelected.length === 1 ? '' : 's' }}
              selected
            </span>
          </div>
        </div>

        <pre class="docs-listbox-code"><code>{{ multipleCode }}</code></pre>
      </section>

      <!-- ======================================
           Filtering
           ====================================== -->

      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Filtering</h3>

          <p>
            Enable filter to display a search field
            above the list. Options are matched against
            their labels, ignoring case, as the user types.
          </p>
        </div>

        <div class="docs-preview">
          <div class="docs-listbox-feature">
            <ListBox
              v-model="filteredSelected"
              :options="options"
              filter
              filter-placeholder="Search services..."
              aria-label="Search and choose a service"
            />

            <span class="docs-listbox-value">
              Selected: {{ filteredSelected ?? 'None' }}
            </span>
          </div>
        </div>

        <pre class="docs-listbox-code"><code>{{ filterCode }}</code></pre>
      </section>

      <!-- ======================================
           Variants
           ====================================== -->

      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Variants</h3>

          <p>
            Glass uses MizuUI's shared frosted-glass
            material and is the default. Solid uses the
            standard surface background.
          </p>
        </div>

        <div class="docs-preview">
          <div class="docs-listbox-grid">
            <div class="docs-listbox-example">
              <h4>Glass</h4>

              <ListBox
                v-model="glassSelected"
                :options="options"
                variant="glass"
                aria-label="Glass example"
              />
            </div>

            <div class="docs-listbox-example">
              <h4>Solid</h4>

              <ListBox
                v-model="solidSelected"
                :options="options"
                variant="solid"
                aria-label="Solid example"
              />
            </div>
          </div>
        </div>

        <pre class="docs-listbox-code"><code>{{ variantCode }}</code></pre>
      </section>

      <!-- ======================================
           Sizes
           ====================================== -->

      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Sizes</h3>

          <p>
            ListBox supports small, medium and large
            option sizes. Medium is the default.
          </p>
        </div>

        <div class="docs-preview">
          <div class="docs-listbox-grid">
            <div
              v-for="size in sizes"
              :key="size.value"
              class="docs-listbox-example"
            >
              <h4>{{ size.label }}</h4>

              <ListBox
                v-model="sizeValues[size.value]"
                :options="options.slice(0, 3)"
                :size="size.value"
                :aria-label="`${size.label} example`"
              />
            </div>
          </div>
        </div>

        <pre class="docs-listbox-code"><code>{{ sizeCode }}</code></pre>
      </section>

      <!-- ======================================
           Colours
           ====================================== -->

      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Colours</h3>

          <p>
            ListBox supports all eleven MizuUI colours.
            The colour controls the selection highlight
            and focus accents.
          </p>
        </div>

        <div class="docs-preview">
          <div class="docs-listbox-colour-grid">
            <div
              v-for="colour in colours"
              :key="colour.value"
              class="docs-listbox-colour"
            >
              <h4>{{ colour.label }}</h4>

              <ListBox
                v-model="colourValues[colour.value]"
                :options="options.slice(0, 3)"
                :color="colour.value"
                :aria-label="`${colour.label} example`"
                size="sm"
                max-height="10rem"
              />
            </div>
          </div>
        </div>

        <pre class="docs-listbox-code"><code>{{ colourCode }}</code></pre>
      </section>

      <!-- ======================================
           Disabled
           ====================================== -->

      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Disabled</h3>

          <p>
            Set disabled to prevent interaction with the
            entire ListBox. The selected value remains
            visible in a muted state.
          </p>
        </div>

        <div class="docs-preview">
          <div class="docs-listbox-feature">
            <ListBox
              v-model="disabledSelected"
              :options="options"
              disabled
              aria-label="Disabled example"
            />
          </div>
        </div>

        <pre class="docs-listbox-code"><code>{{ disabledCode }}</code></pre>
      </section>

      <!-- ======================================
           Disabled Options
           ====================================== -->

      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Disabled Options</h3>

          <p>
            Individual options can be disabled without
            disabling the entire ListBox. Disabled options
            cannot be selected and are skipped during
            keyboard navigation.
          </p>
        </div>

        <div class="docs-preview">
          <div class="docs-listbox-feature">
            <ListBox
              v-model="disabledOptionSelected"
              :options="disabledOptions"
              option-disabled="disabled"
              aria-label="Disabled options example"
            />

            <span class="docs-listbox-value">
              Selected: {{ disabledOptionSelected ?? 'None' }}
            </span>
          </div>
        </div>

        <pre class="docs-listbox-code"><code>{{ disabledOptionsCode }}</code></pre>
      </section>

      <!-- ======================================
           Custom Option Fields
           ====================================== -->

      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Custom Option Fields</h3>

          <p>
            Use optionLabel and optionValue when your
            option objects use different property names,
            so ListBox can work directly with application
            data.
          </p>
        </div>

        <div class="docs-preview">
          <div class="docs-listbox-feature">
            <ListBox
              v-model="customSelected"
              :options="customOptions"
              option-label="name"
              option-value="id"
              aria-label="Choose an environment"
            />

            <span class="docs-listbox-value">
              Selected: {{ customSelected ?? 'None' }}
            </span>
          </div>
        </div>

        <pre class="docs-listbox-code"><code>{{ customCode }}</code></pre>
      </section>

      <!-- ======================================
           Maximum Height
           ====================================== -->

      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Maximum Height</h3>

          <p>
            Use maxHeight to control the height of the
            visible list. When the options exceed it,
            the list scrolls.
          </p>
        </div>

        <div class="docs-preview">
          <div class="docs-listbox-feature">
            <ListBox
              v-model="heightSelected"
              :options="options"
              max-height="10rem"
              aria-label="Maximum height example"
            />
          </div>
        </div>

        <pre class="docs-listbox-code"><code>{{ heightCode }}</code></pre>
      </section>

      <!-- ======================================
           Loading
           ====================================== -->

      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Loading</h3>

          <p>
            Enable loading while options are being
            retrieved. Interaction is disabled until
            loading is complete.
          </p>
        </div>

        <div class="docs-preview">
          <div class="docs-listbox-feature">
            <ListBox
              :options="[]"
              loading
              aria-label="Loading example"
            />
          </div>
        </div>

        <pre class="docs-listbox-code"><code>{{ loadingCode }}</code></pre>
      </section>

      <!-- ======================================
           Empty State
           ====================================== -->

      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Empty State</h3>

          <p>
            ListBox displays an empty state when no
            options are available. Use placeholder to
            customise the message.
          </p>
        </div>

        <div class="docs-preview">
          <div class="docs-listbox-feature">
            <ListBox
              :options="[]"
              placeholder="No results available"
              aria-label="Empty example"
            />
          </div>
        </div>

        <pre class="docs-listbox-code"><code>{{ emptyCode }}</code></pre>
      </section>

      <!-- ======================================
           Interaction
           ====================================== -->

      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Interaction</h3>

          <p>
            ListBox emits a change event whenever the
            selection changes. Use the Default or Multiple
            Selection examples to see the latest event.
          </p>
        </div>

        <div class="docs-preview">
          <span
            class="docs-interaction"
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
            Available properties for ListBox.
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
                <td>String / Number / Boolean / Array / Object</td>
                <td>null</td>
                <td>Selected value, or array of values in multiple mode</td>
              </tr>

              <tr>
                <td>options</td>
                <td>Array</td>
                <td>[]</td>
                <td>Available options</td>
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
                <td>Property containing the option value</td>
              </tr>

              <tr>
                <td>optionDisabled</td>
                <td>String</td>
                <td>disabled</td>
                <td>Property indicating a disabled option</td>
              </tr>

              <tr>
                <td>multiple</td>
                <td>Boolean</td>
                <td>false</td>
                <td>Enables multiple selection</td>
              </tr>

              <tr>
                <td>filter</td>
                <td>Boolean</td>
                <td>false</td>
                <td>Displays a filter input</td>
              </tr>

              <tr>
                <td>filterPlaceholder</td>
                <td>String</td>
                <td>Search options...</td>
                <td>Placeholder for the filter input</td>
              </tr>

              <tr>
                <td>placeholder</td>
                <td>String</td>
                <td>No options available</td>
                <td>Message displayed when the list is empty</td>
              </tr>

              <tr>
                <td>disabled</td>
                <td>Boolean</td>
                <td>false</td>
                <td>Disables the entire ListBox</td>
              </tr>

              <tr>
                <td>loading</td>
                <td>Boolean</td>
                <td>false</td>
                <td>Displays a loading state</td>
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
                <td>maxHeight</td>
                <td>String</td>
                <td>16rem</td>
                <td>Maximum height before scrolling</td>
              </tr>

              <tr>
                <td>ariaLabel</td>
                <td>String</td>
                <td>Select an option</td>
                <td>Accessible label for the listbox</td>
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
            ListBox emits the following events.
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
                <td>value | value[]</td>
                <td>Emitted when the selection changes; used by v-model</td>
              </tr>

              <tr>
                <td>change</td>
                <td>value | value[]</td>
                <td>Emitted after a user changes the selection</td>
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
            The list itself receives focus and the active
            option is tracked with aria-activedescendant.
            Tab into the list, then use the arrow keys.
          </p>
        </div>

        <div class="docs-preview">
          <div class="docs-listbox-feature">
            <ListBox
              v-model="keyboardSelected"
              :options="options"
              aria-label="Choose a service"
            />

            <span class="docs-listbox-value">
              Selected: {{ keyboardSelected ?? 'None' }}
            </span>
          </div>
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
                <td>Move focus into or out of the list</td>
              </tr>

              <tr>
                <td>Arrow Down</td>
                <td>Move to the next enabled option</td>
              </tr>

              <tr>
                <td>Arrow Up</td>
                <td>Move to the previous enabled option</td>
              </tr>

              <tr>
                <td>Home</td>
                <td>Move to the first enabled option</td>
              </tr>

              <tr>
                <td>End</td>
                <td>Move to the last enabled option</td>
              </tr>

              <tr>
                <td>Enter / Space</td>
                <td>Select, or toggle in multiple mode, the active option</td>
              </tr>
            </tbody>
          </table>
        </div>

        <p class="docs-listbox-note">
          In multiple mode, Shift + Click also selects a range
          of enabled options.
        </p>

        <pre class="docs-listbox-code"><code>{{ keyboardCode }}</code></pre>
      </section>

      <!-- ======================================
           Accessibility
           ====================================== -->

      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Accessibility</h3>

          <ul class="docs-listbox-list">
            <li>Uses role="listbox" and role="option" to expose selection semantics.</li>
            <li>Selected options expose aria-selected; disabled options expose aria-disabled.</li>
            <li>Multiple selection sets aria-multiselectable.</li>
            <li>Keyboard navigation uses aria-activedescendant to identify the active option.</li>
            <li>Always provide an aria-label (or equivalent) that describes the list's purpose.</li>
            <li>Reduced-motion preferences disable decorative transitions.</li>
          </ul>
        </div>
      </section>
    </template>
  </Documentation>
</template>

<style scoped>
/* ==========================================
   Section spacing
   ========================================== */

.docs-intro {
  margin-bottom: 3rem;
}

.docs-section {
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
  margin-bottom: 3.5rem;
}

.docs-section:last-child {
  margin-bottom: 1rem;
}

.docs-section-heading p {
  margin: 0.5rem 0 0;
}

/* ==========================================
   Examples
   ========================================== */

.docs-listbox-feature {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  width: 100%;
  max-width: 22rem;
}

.docs-listbox-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.docs-listbox-value {
  font-size: 0.875rem;
  color: var(--mizu-text-muted);
}

.docs-listbox-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(14rem, 1fr));
  gap: 1.5rem;
  width: 100%;
}

.docs-listbox-colour-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(11rem, 1fr));
  gap: 1.25rem;
  width: 100%;
}

.docs-listbox-example h4,
.docs-listbox-colour h4 {
  margin: 0 0 0.5rem;
  font-size: 0.875rem;
  font-weight: 600;
  color: var(--mizu-text-muted);
}

.docs-listbox-note {
  margin: 0;
  font-size: 0.875rem;
  color: var(--mizu-text-muted);
}

.docs-listbox-list {
  margin: 0.5rem 0 0;
  padding-left: 1.25rem;
  line-height: 1.7;
}

.docs-interaction {
  font-size: 0.9375rem;
  color: var(--mizu-text);
}

/* ==========================================
   Code
   ========================================== */

.docs-listbox-code {
  margin: 0;
  padding: 1rem 1.25rem;
  overflow-x: auto;
  border: 1px solid var(--mizu-border);
  border-radius: 0.75rem;
  background: var(--mizu-glass-bg);
  font-size: 0.8125rem;
  line-height: 1.6;
  color: var(--mizu-text);
}
</style>