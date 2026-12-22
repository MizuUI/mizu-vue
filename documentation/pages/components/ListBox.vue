<script setup>
import { ref } from 'vue'
import { ListBox, Button } from '@/index.js'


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
const customSelected = ref(null)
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
   Interaction
   ========================================== */

const lastAction = ref('No selection made yet')


function handleChange(value) {
  if (Array.isArray(value)) {
    lastAction.value =
      `${value.length} options selected`
  } else {
    lastAction.value =
      `Selected: ${value}`
  }
}


/* ==========================================
   Actions
   ========================================== */

function clearSelection() {
  selected.value = null
}


function clearMultiple() {
  multipleSelected.value = []
}


function selectAll() {
  multipleSelected.value = options.map(
    (option) => option.value
  )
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


const glassCode = `<ListBox
  v-model="selected"
  :options="options"
  variant="glass"
/>`


const solidCode = `<ListBox
  v-model="selected"
  :options="options"
  variant="solid"
/>`


const disabledCode = `<ListBox
  v-model="selected"
  :options="options"
  disabled
/>`


const disabledOptionsCode = `<ListBox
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


const colourCode = `<ListBox
  v-model="selected"
  :options="options"
  color="blue"
/>`


const keyboardCode = `<ListBox
  v-model="selected"
  :options="options"
  aria-label="Choose a service"
/>`
</script>


<template>
  <!-- ======================================
       Introduction
       ====================================== -->

  <section class="docs-intro">
    <div class="docs-breadcrumb">
      Components / ListBox
    </div>

    <h2>ListBox</h2>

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
  </section>


  <!-- ======================================
       Usage
       ====================================== -->

  <section class="docs-section">
    <div class="docs-section-heading">
      <h3>Usage</h3>

      <p>
        Import ListBox from MizuUI and provide
        an array of options.
      </p>

      <p>
        Use v-model to bind the selected value.
        Single selection is enabled by default.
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
        Click an option to select it.
        The selected option uses the MizuUI
        accent colour.
      </p>

      <p>
        Use Clear to reset the selection.
      </p>
    </div>

    <div class="docs-preview">
      <div class="docs-listbox-feature">
        <ListBox
          v-model="selected"
          :options="options"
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
        simultaneously.
      </p>

      <p>
        Click an option to toggle its selection.
        Shift-click selects a contiguous range.
      </p>

      <p>
        Multiple selection uses an array of
        selected values.
      </p>
    </div>

    <div class="docs-preview">
      <div class="docs-listbox-feature">
        <ListBox
          v-model="multipleSelected"
          :options="options"
          multiple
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
          options selected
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
        above the list.
      </p>

      <p>
        Options are filtered by their labels
        as the user types.
      </p>
    </div>

    <div class="docs-preview">
      <div class="docs-listbox-feature">
        <ListBox
          v-model="filteredSelected"
          :options="options"
          filter
          filter-placeholder="Search services..."
        />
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
        Choose between Glass and Solid.
      </p>

      <p>
        Glass uses MizuUI's shared frosted-glass
        material. Solid uses the standard
        surface background.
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
          />
        </div>

        <div class="docs-listbox-example">
          <h4>Solid</h4>

          <ListBox
            v-model="solidSelected"
            :options="options"
            variant="solid"
          />
        </div>
      </div>
    </div>

    <pre class="docs-listbox-code"><code>{{ glassCode }}</code></pre>

    <pre class="docs-listbox-code"><code>{{ solidCode }}</code></pre>
  </section>


  <!-- ======================================
       Sizes
       ====================================== -->

  <section class="docs-section">
    <div class="docs-section-heading">
      <h3>Sizes</h3>

      <p>
        ListBox supports small, medium and large
        option sizes.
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
            :options="options.slice(0, 3)"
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
        ListBox supports all eleven official
        MizuUI colours.
      </p>

      <p>
        The selected colour controls the
        selection highlight and focus accents.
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
            :model-value="'azure'"
            :options="options.slice(0, 3)"
            :color="colour.value"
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
        Set disabled to prevent interaction
        with the entire ListBox.
      </p>

      <p>
        The selected value remains visible
        in a muted state.
      </p>
    </div>

    <div class="docs-preview">
      <div class="docs-listbox-feature">
        <ListBox
          v-model="disabledSelected"
          :options="options"
          disabled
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
        Individual options can be disabled
        without disabling the entire ListBox.
      </p>

      <p>
        Disabled options cannot be selected
        and are skipped during keyboard navigation.
      </p>
    </div>

    <div class="docs-preview">
      <div class="docs-listbox-feature">
        <ListBox
          :options="disabledOptions"
          option-disabled="disabled"
        />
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
        Use optionLabel and optionValue when
        your option objects use different
        property names.
      </p>

      <p>
        This allows ListBox to work directly
        with application data structures.
      </p>
    </div>

    <div class="docs-preview">
      <div class="docs-listbox-feature">
        <ListBox
          v-model="customSelected"
          :options="customOptions"
          option-label="name"
          option-value="id"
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
        Use maxHeight to control the height
        of the visible list.
      </p>

      <p>
        When the options exceed the available
        height, the list becomes scrollable.
      </p>
    </div>

    <div class="docs-preview">
      <div class="docs-listbox-feature">
        <ListBox
          :options="options"
          max-height="10rem"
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
        Enable loading while options are
        being retrieved.
      </p>

      <p>
        Interaction is disabled until
        loading is complete.
      </p>
    </div>

    <div class="docs-preview">
      <div class="docs-listbox-feature">
        <ListBox
          :options="[]"
          loading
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
        ListBox displays an empty state when
        no options are available.
      </p>

      <p>
        Use placeholder to customise the
        empty message.
      </p>
    </div>

    <div class="docs-preview">
      <div class="docs-listbox-feature">
        <ListBox
          :options="[]"
          placeholder="No results available"
        />
      </div>
    </div>

    <pre class="docs-listbox-code"><code>{{ emptyCode }}</code></pre>
  </section>


  <!-- ======================================
       Keyboard
       ====================================== -->

  <section class="docs-section">
    <div class="docs-section-heading">
      <h3>Keyboard</h3>

      <p>
        ListBox supports keyboard navigation
        and selection using the
        aria-activedescendant pattern.
      </p>

      <p>
        Focus the list using Tab, then use
        the arrow keys to navigate options.
      </p>
    </div>

    <div class="docs-preview">
      <div class="docs-listbox-feature">
        <ListBox
          v-model="keyboardSelected"
          :options="options"
          aria-label="Choose a service"
        />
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
            <td>Focus the list</td>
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
            <td>Select or toggle the focused option</td>
          </tr>

          <tr>
            <td>Shift + Click</td>
            <td>Select a range in multiple mode</td>
          </tr>
        </tbody>
      </table>
    </div>

    <pre class="docs-listbox-code"><code>{{ keyboardCode }}</code></pre>
  </section>


  <!-- ======================================
       Interaction
       ====================================== -->

  <section class="docs-section">
    <div class="docs-section-heading">
      <h3>Interaction</h3>

      <p>
        ListBox emits a change event whenever
        the selection changes.
      </p>

      <p>
        Interact with the Default or Multiple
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


  <!-- ======================================
       Accessibility
       ====================================== -->

  <section class="docs-section">
    <div class="docs-section-heading">
      <h3>Accessibility</h3>

      <p>
        ListBox uses role="listbox" and
        role="option" to expose selection
        semantics to assistive technologies.
      </p>

      <p>
        Selected options expose aria-selected.
        Disabled options expose aria-disabled.
      </p>

      <p>
        Multiple selection uses
        aria-multiselectable.
      </p>

      <p>
        Keyboard navigation uses
        aria-activedescendant to identify
        the active option.
      </p>

      <p>
        Reduced-motion preferences are respected
        by disabling decorative transitions.
      </p>
    </div>
  </section>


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
            <td>Selected value or array of values</td>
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
            <td>Value / Array</td>
            <td>Emitted when the selected value changes</td>
          </tr>

          <tr>
            <td>change</td>
            <td>Value / Array</td>
            <td>Emitted after a selection changes</td>
          </tr>
        </tbody>
      </table>
    </div>
  </section>
</template>


<style scoped>
/* ==========================================
   MizuUI - ListBox Documentation
   ========================================== */


/* ==========================================
   Section Spacing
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
   Preview and Table Spacing
   ========================================== */

.docs-section > .docs-preview {
  margin-top: 1.5rem;
  margin-bottom: 0;
}


.docs-section > .docs-table-wrapper {
  margin-top: 1.5rem;
}


.docs-section > .docs-listbox-code {
  margin-top: 1.5rem;
}


.docs-section > .docs-listbox-code + .docs-listbox-code {
  margin-top: 1rem;
}


/* ==========================================
   Feature Examples
   ========================================== */

.docs-listbox-feature {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;

  width: 100%;
  max-width: 28rem;
}


/* ==========================================
   Grid Examples
   ========================================== */

.docs-listbox-grid {
  display: grid;
  grid-template-columns:
    repeat(auto-fit, minmax(min(100%, 220px), 1fr));

  gap: 1.5rem;
  width: 100%;
}


.docs-listbox-example {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;

  min-width: 0;
}


.docs-listbox-example h4 {
  margin: 0;

  font-size: 0.875rem;
  font-weight: 600;
  color: var(--mizu-text);
}


/* ==========================================
   Colour Grid
   ========================================== */

.docs-listbox-colour-grid {
  display: grid;
  grid-template-columns:
    repeat(auto-fit, minmax(min(100%, 180px), 1fr));

  gap: 1.5rem;
  width: 100%;
}


.docs-listbox-colour {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;

  min-width: 0;
}


.docs-listbox-colour h4 {
  margin: 0;

  font-size: 0.85rem;
  font-weight: 500;
  color: var(--mizu-text-muted);
}


/* ==========================================
   Selection Value
   ========================================== */

.docs-listbox-value {
  font-size: var(--mizu-font-size-md);
  font-weight: 500;
  color: var(--mizu-text-muted);
}


/* ==========================================
   Actions
   ========================================== */

.docs-listbox-actions {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 0.75rem;
}


/* ==========================================
   Code Examples
   ========================================== */

.docs-listbox-code {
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


.docs-listbox-code code {
  font: inherit;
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

  .docs-listbox-grid,
  .docs-listbox-colour-grid {
    gap: 1.25rem;
  }

  .docs-listbox-code {
    padding: 0.875rem 1rem;
  }
}
</style>