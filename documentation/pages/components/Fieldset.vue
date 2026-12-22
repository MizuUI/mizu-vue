<script setup>
import { ref } from 'vue'
import {
  Button,
  Fieldset,
} from '@/index.js'

/* ==========================================
   MizuUI - Fieldset Documentation
   ========================================== */

/* ==========================================
   Interactive State
   ========================================== */

const basicCollapsed = ref(false)
const controlledCollapsed = ref(false)
const initiallyCollapsed = ref(true)
const disabledCollapsed = ref(false)
const customCollapsed = ref(false)

const lastAction = ref('No interaction yet')

/* ==========================================
   Variants
   ========================================== */

const glassCollapsed = ref(false)
const solidCollapsed = ref(false)

/* ==========================================
   Sizes
   ========================================== */

const sizes = [
  { label: 'Small', value: 'sm' },
  { label: 'Medium', value: 'md' },
  { label: 'Large', value: 'lg' },
]

const sizeStates = ref(
  Object.fromEntries(
    sizes.map((size) => [size.value, false])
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

const colourStates = ref(
  Object.fromEntries(
    colours.map((colour) => [colour.value, false])
  )
)

/* ==========================================
   Interaction
   ========================================== */

function handleToggle(event) {
  lastAction.value = event.collapsed
    ? 'Fieldset collapsed'
    : 'Fieldset expanded'
}

function handleExpand() {
  lastAction.value = 'Fieldset expanded'
}

function handleCollapse() {
  lastAction.value = 'Fieldset collapsed'
}

/* ==========================================
   Actions
   ========================================== */

function expandAll() {
  basicCollapsed.value = false
  controlledCollapsed.value = false
  initiallyCollapsed.value = false
  disabledCollapsed.value = false
  customCollapsed.value = false
  glassCollapsed.value = false
  solidCollapsed.value = false

  for (const size of sizes) {
    sizeStates.value[size.value] = false
  }

  for (const colour of colours) {
    colourStates.value[colour.value] = false
  }

  lastAction.value = 'All fieldsets expanded'
}

function collapseAll() {
  basicCollapsed.value = true
  controlledCollapsed.value = true
  initiallyCollapsed.value = true
  disabledCollapsed.value = true
  customCollapsed.value = true
  glassCollapsed.value = true
  solidCollapsed.value = true

  for (const size of sizes) {
    sizeStates.value[size.value] = true
  }

  for (const colour of colours) {
    colourStates.value[colour.value] = true
  }

  lastAction.value = 'All collapsible fieldsets collapsed'
}

/* ==========================================
   Code Examples
   ========================================== */

const usageCode = `<script setup>
import { Fieldset } from '@mizuui/mizu-vue'
<\/script>

<template>
  <Fieldset legend="Customer Details">
    <p>
      Group related form controls or content
      inside a Fieldset.
    </p>
  </Fieldset>
</template>`

const defaultCode = `<Fieldset legend="Customer Details">
  <p>Customer information goes here.</p>
</Fieldset>`

const collapsibleCode = `<Fieldset
  v-model:collapsed="collapsed"
  legend="Advanced Settings"
  collapsible
>
  <p>Additional configuration options.</p>
</Fieldset>`

const controlledCode = `<script setup>
import { ref } from 'vue'

const collapsed = ref(false)
<\/script>

<template>
  <Button
    label="Toggle"
    @click="collapsed = !collapsed"
  />

  <Fieldset
    v-model:collapsed="collapsed"
    legend="Controlled Fieldset"
    collapsible
  >
    <p>Controlled using v-model:collapsed.</p>
  </Fieldset>
</template>`

const initiallyCollapsedCode = `<Fieldset
  legend="Advanced Options"
  collapsible
  collapsed
>
  <p>Hidden until expanded.</p>
</Fieldset>`

const variantCode = `<!-- Glass (default) -->
<Fieldset
  legend="Glass"
  variant="glass"
>
  <p>Frosted-glass surface.</p>
</Fieldset>

<!-- Solid -->
<Fieldset
  legend="Solid"
  variant="solid"
>
  <p>Standard surface background.</p>
</Fieldset>`

const sizeCode = `<Fieldset legend="Small" size="sm">
  <p>Small fieldset.</p>
</Fieldset>

<Fieldset legend="Medium" size="md">
  <p>Medium fieldset.</p>
</Fieldset>

<Fieldset legend="Large" size="lg">
  <p>Large fieldset.</p>
</Fieldset>`

const colourCode = `<Fieldset
  legend="Advanced Settings"
  color="purple"
  collapsible
>
  <p>Colour controls the icon and accents.</p>
</Fieldset>`

const iconCode = `<Fieldset
  legend="Account Settings"
  icon="user"
  collapsible
>
  <p>Account configuration options.</p>
</Fieldset>`

const customLegendCode = `<Fieldset collapsible>
  <template #legend>
    <span>Custom Legend</span>
  </template>

  <p>Custom fieldset content.</p>
</Fieldset>`

const disabledCode = `<Fieldset
  legend="Disabled Settings"
  disabled
  collapsible
>
  <input type="text" value="Read only" />
</Fieldset>`

const eventsCode = `<Fieldset
  v-model:collapsed="collapsed"
  legend="Advanced Settings"
  collapsible
  @toggle="handleToggle"
  @expand="handleExpand"
  @collapse="handleCollapse"
>
  <p>Fieldset content.</p>
</Fieldset>`
</script>

<template>
  <!-- ======================================
       Introduction
       ====================================== -->

  <section class="docs-intro">
    <div class="docs-breadcrumb">
      Components / Fieldset
    </div>

    <h2>Fieldset</h2>

    <p>
      Group related form controls and content
      using MizuUI's Fieldset component.
    </p>

    <p>
      Fieldset supports optional collapsing,
      custom legends, icons, Glass and Solid
      variants, multiple sizes and the shared
      MizuUI colour palette.
    </p>

    <p>
      Unlike Card, Fieldset uses the native
      fieldset and legend elements to provide
      semantic grouping for forms.
    </p>
  </section>

  <!-- ======================================
       Usage
       ====================================== -->

  <section class="docs-section">
    <div class="docs-section-heading">
      <h3>Usage</h3>

      <p>
        Import Fieldset from MizuUI and provide
        a legend to describe the grouped content.
      </p>

      <p>
        Place related form controls or other
        content inside the default slot.
      </p>
    </div>

    <pre class="docs-fieldset-code"><code>{{ usageCode }}</code></pre>
  </section>

  <!-- ======================================
       Default
       ====================================== -->

  <section class="docs-section">
    <div class="docs-section-heading">
      <h3>Default</h3>

      <p>
        By default, Fieldset displays its content
        permanently and uses MizuUI's Glass material.
      </p>
    </div>

    <div class="docs-preview">
      <div class="docs-fieldset-feature">
        <Fieldset legend="Customer Details">
          <p>
            Customer information and related
            form controls can be grouped here.
          </p>
        </Fieldset>
      </div>
    </div>

    <pre class="docs-fieldset-code"><code>{{ defaultCode }}</code></pre>
  </section>

  <!-- ======================================
       Collapsible
       ====================================== -->

  <section class="docs-section">
    <div class="docs-section-heading">
      <h3>Collapsible</h3>

      <p>
        Enable collapsible to allow users
        to expand and collapse the content.
      </p>

      <p>
        Click the legend or chevron to toggle
        the fieldset.
      </p>
    </div>

    <div class="docs-preview">
      <div class="docs-fieldset-feature">
        <Fieldset
          v-model:collapsed="basicCollapsed"
          legend="Advanced Settings"
          collapsible
          @toggle="handleToggle"
        >
          <p>
            Additional configuration options
            are displayed here.
          </p>

          <p>
            Collapse the fieldset to hide
            this content.
          </p>
        </Fieldset>

        <span class="docs-fieldset-value">
          State:
          {{ basicCollapsed ? 'Collapsed' : 'Expanded' }}
        </span>
      </div>
    </div>

    <pre class="docs-fieldset-code"><code>{{ collapsibleCode }}</code></pre>
  </section>

  <!-- ======================================
       Controlled
       ====================================== -->

  <section class="docs-section">
    <div class="docs-section-heading">
      <h3>Controlled</h3>

      <p>
        Use v-model:collapsed to control
        the fieldset from another component.
      </p>

      <p>
        The state stays synchronised whether
        the user clicks the legend or an
        external button.
      </p>
    </div>

    <div class="docs-preview">
      <div class="docs-fieldset-feature">
        <div class="docs-fieldset-actions">
          <Button
            :label="
              controlledCollapsed
                ? 'Expand'
                : 'Collapse'
            "
            color="mizu"
            @click="controlledCollapsed = !controlledCollapsed"
          />
        </div>

        <Fieldset
          v-model:collapsed="controlledCollapsed"
          legend="Controlled Fieldset"
          collapsible
        >
          <p>
            This fieldset is controlled
            using v-model:collapsed.
          </p>
        </Fieldset>
      </div>
    </div>

    <pre class="docs-fieldset-code"><code>{{ controlledCode }}</code></pre>
  </section>

  <!-- ======================================
       Initially Collapsed
       ====================================== -->

  <section class="docs-section">
    <div class="docs-section-heading">
      <h3>Initially Collapsed</h3>

      <p>
        Set collapsed to true to hide the
        content when the component first renders.
      </p>

      <p>
        Users can expand the fieldset by
        clicking its legend.
      </p>
    </div>

    <div class="docs-preview">
      <div class="docs-fieldset-feature">
        <Fieldset
          v-model:collapsed="initiallyCollapsed"
          legend="Advanced Options"
          collapsible
        >
          <p>
            These options are hidden
            until the fieldset is expanded.
          </p>
        </Fieldset>
      </div>
    </div>

    <pre class="docs-fieldset-code"><code>{{ initiallyCollapsedCode }}</code></pre>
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
      <div class="docs-fieldset-grid">
        <div class="docs-fieldset-example">
          <h4>Glass</h4>

          <Fieldset
            v-model:collapsed="glassCollapsed"
            legend="Glass Fieldset"
            variant="glass"
            collapsible
          >
            <p>
              Frosted-glass material with
              subtle transparency.
            </p>
          </Fieldset>
        </div>

        <div class="docs-fieldset-example">
          <h4>Solid</h4>

          <Fieldset
            v-model:collapsed="solidCollapsed"
            legend="Solid Fieldset"
            variant="solid"
            collapsible
          >
            <p>
              Standard surface background
              without the Glass material.
            </p>
          </Fieldset>
        </div>
      </div>
    </div>

    <pre class="docs-fieldset-code"><code>{{ variantCode }}</code></pre>
  </section>

  <!-- ======================================
       Sizes
       ====================================== -->

  <section class="docs-section">
    <div class="docs-section-heading">
      <h3>Sizes</h3>

      <p>
        Fieldset supports small, medium
        and large sizes.
      </p>

      <p>
        Size controls the legend text,
        padding and icon dimensions.
      </p>
    </div>

    <div class="docs-preview">
      <div class="docs-fieldset-grid">
        <div
          v-for="size in sizes"
          :key="size.value"
          class="docs-fieldset-example"
        >
          <h4>{{ size.label }}</h4>

          <Fieldset
            v-model:collapsed="sizeStates[size.value]"
            :legend="`${size.label} Fieldset`"
            :size="size.value"
            collapsible
          >
            <p>
              Example content using
              the {{ size.label.toLowerCase() }} size.
            </p>
          </Fieldset>
        </div>
      </div>
    </div>

    <pre class="docs-fieldset-code"><code>{{ sizeCode }}</code></pre>
  </section>

  <!-- ======================================
       Colours
       ====================================== -->

  <section class="docs-section">
    <div class="docs-section-heading">
      <h3>Colours</h3>

      <p>
        Fieldset supports all eleven official
        MizuUI colours.
      </p>

      <p>
        The selected colour controls the
        legend icon, chevron and subtle
        border accents.
      </p>
    </div>

    <div class="docs-preview">
      <div class="docs-fieldset-colour-grid">
        <div
          v-for="colour in colours"
          :key="colour.value"
          class="docs-fieldset-example"
        >
          <h4>{{ colour.label }}</h4>

          <Fieldset
            v-model:collapsed="colourStates[colour.value]"
            :legend="`${colour.label} Fieldset`"
            :color="colour.value"
            icon="palette"
            size="sm"
            collapsible
          >
            <p>
              This fieldset uses the
              {{ colour.label }} colour.
            </p>
          </Fieldset>
        </div>
      </div>
    </div>

    <pre class="docs-fieldset-code"><code>{{ colourCode }}</code></pre>
  </section>

  <!-- ======================================
       Icons
       ====================================== -->

  <section class="docs-section">
    <div class="docs-section-heading">
      <h3>Icons</h3>

      <p>
        Use icon to display a MizuUI icon
        before the legend text.
      </p>

      <p>
        Icons inherit the selected colour
        from the shared MizuUI palette.
      </p>
    </div>

    <div class="docs-preview">
      <div class="docs-fieldset-grid">
        <Fieldset
          legend="Account Settings"
          icon="user"
          color="blue"
          collapsible
        >
          <p>
            Manage account preferences
            and profile information.
          </p>
        </Fieldset>

        <Fieldset
          legend="Security"
          icon="lock"
          color="red"
          collapsible
        >
          <p>
            Configure security and
            access settings.
          </p>
        </Fieldset>

        <Fieldset
          legend="Notifications"
          icon="bell"
          color="amber"
          collapsible
        >
          <p>
            Manage notification preferences.
          </p>
        </Fieldset>
      </div>
    </div>

    <pre class="docs-fieldset-code"><code>{{ iconCode }}</code></pre>
  </section>

  <!-- ======================================
       Custom Legend
       ====================================== -->

  <section class="docs-section">
    <div class="docs-section-heading">
      <h3>Custom Legend</h3>

      <p>
        Use the legend slot to customise
        the heading content.
      </p>

      <p>
        The legend remains clickable when
        collapsible is enabled.
      </p>
    </div>

    <div class="docs-preview">
      <div class="docs-fieldset-feature">
        <Fieldset
          v-model:collapsed="customCollapsed"
          collapsible
          color="purple"
        >
          <template #legend>
            <span class="docs-fieldset-custom-legend">
              Advanced Configuration

              <span class="docs-fieldset-badge">
                Optional
              </span>
            </span>
          </template>

          <p>
            Custom legend content can include
            badges, labels and other
            non-interactive elements.
          </p>
        </Fieldset>
      </div>
    </div>

    <pre class="docs-fieldset-code"><code>{{ customLegendCode }}</code></pre>
  </section>

  <!-- ======================================
       Disabled
       ====================================== -->

  <section class="docs-section">
    <div class="docs-section-heading">
      <h3>Disabled</h3>

      <p>
        Set disabled to disable descendant
        form controls using native fieldset
        behaviour.
      </p>

      <p>
        The legend toggle remains available
        so users can expand the section
        and read its contents.
      </p>
    </div>

    <div class="docs-preview">
      <div class="docs-fieldset-feature">
        <Fieldset
          v-model:collapsed="disabledCollapsed"
          legend="Disabled Settings"
          icon="lock"
          disabled
          collapsible
        >
          <div class="docs-fieldset-form">
            <label for="fieldset-disabled-name">
              Display Name
            </label>

            <input
              id="fieldset-disabled-name"
              type="text"
              value="Example User"
            />

            <label for="fieldset-disabled-email">
              Email Address
            </label>

            <input
              id="fieldset-disabled-email"
              type="email"
              value="user@example.com"
            />
          </div>
        </Fieldset>
      </div>
    </div>

    <pre class="docs-fieldset-code"><code>{{ disabledCode }}</code></pre>
  </section>

  <!-- ======================================
       Global Controls
       ====================================== -->

  <section class="docs-section">
    <div class="docs-section-heading">
      <h3>Global Controls</h3>

      <p>
        Use external state to expand or collapse
        multiple fieldsets programmatically.
      </p>
    </div>

    <div class="docs-preview">
      <div class="docs-fieldset-actions">
        <Button
          label="Expand All"
          color="mizu"
          @click="expandAll"
        />

        <Button
          label="Collapse All"
          color="gray"
          variant="outlined"
          @click="collapseAll"
        />
      </div>
    </div>
  </section>

  <!-- ======================================
       Interaction
       ====================================== -->

  <section class="docs-section">
    <div class="docs-section-heading">
      <h3>Interaction</h3>

      <p>
        Interact with the collapsible examples
        to see the latest toggle event.
      </p>
    </div>

    <div class="docs-preview">
      <span
        class="docs-fieldset-status"
        role="status"
        aria-live="polite"
      >
        {{ lastAction }}
      </span>
    </div>

    <pre class="docs-fieldset-code"><code>{{ eventsCode }}</code></pre>
  </section>

  <!-- ======================================
       Accessibility
       ====================================== -->

  <section class="docs-section">
    <div class="docs-section-heading">
      <h3>Accessibility</h3>

      <p>
        Fieldset uses native HTML fieldset
        and legend elements to group related
        form controls.
      </p>

      <ul class="docs-fieldset-list">
        <li>
          The legend provides an accessible
          name for the grouped controls.
        </li>

        <li>
          Collapsible fieldsets use a native
          button with aria-expanded.
        </li>

        <li>
          The toggle references the content
          region using aria-controls.
        </li>

        <li>
          Collapsed content uses inert to
          prevent keyboard interaction.
        </li>

        <li>
          Disabled fieldsets disable
          descendant form controls natively.
        </li>

        <li>
          Reduced-motion preferences disable
          decorative transitions.
        </li>
      </ul>
    </div>
  </section>

  <!-- ======================================
       Properties
       ====================================== -->

  <section class="docs-section">
    <div class="docs-section-heading">
      <h3>Properties</h3>

      <p>
        Available properties for Fieldset.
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
            <td>legend</td>
            <td>String</td>
            <td>''</td>
            <td>Legend text</td>
          </tr>

          <tr>
            <td>icon</td>
            <td>String</td>
            <td>''</td>
            <td>Optional icon before the legend</td>
          </tr>

          <tr>
            <td>collapsible</td>
            <td>Boolean</td>
            <td>false</td>
            <td>Enables collapsing and expanding</td>
          </tr>

          <tr>
            <td>collapsed</td>
            <td>Boolean</td>
            <td>false</td>
            <td>Collapsed state; supports v-model:collapsed</td>
          </tr>

          <tr>
            <td>disabled</td>
            <td>Boolean</td>
            <td>false</td>
            <td>Disables descendant form controls</td>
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
        </tbody>
      </table>
    </div>
  </section>

  <!-- ======================================
       Slots
       ====================================== -->

  <section class="docs-section">
    <div class="docs-section-heading">
      <h3>Slots</h3>

      <p>
        Fieldset supports the following slots.
      </p>
    </div>

    <div class="docs-table-wrapper">
      <table class="docs-table">
        <thead>
          <tr>
            <th>Slot</th>
            <th>Description</th>
          </tr>
        </thead>

        <tbody>
          <tr>
            <td>default</td>
            <td>Fieldset content</td>
          </tr>

          <tr>
            <td>legend</td>
            <td>Custom legend content</td>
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
        Fieldset emits the following events
        when its collapsed state changes.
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
            <td>update:collapsed</td>
            <td>Boolean</td>
            <td>Emitted when collapsed state changes</td>
          </tr>

          <tr>
            <td>toggle</td>
            <td>{ collapsed, originalEvent }</td>
            <td>Emitted whenever the legend is toggled</td>
          </tr>

          <tr>
            <td>expand</td>
            <td>Event</td>
            <td>Emitted when the fieldset expands</td>
          </tr>

          <tr>
            <td>collapse</td>
            <td>Event</td>
            <td>Emitted when the fieldset collapses</td>
          </tr>
        </tbody>
      </table>
    </div>
  </section>
</template>

<style scoped>
/* ==========================================
   MizuUI - Fieldset Documentation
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

.docs-section > .docs-fieldset-code {
  margin-top: 1.5rem;
}

/* ==========================================
   Feature Examples
   ========================================== */

.docs-fieldset-feature {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;

  width: 100%;
  max-width: 36rem;
}

/* ==========================================
   Actions
   ========================================== */

.docs-fieldset-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
}

/* ==========================================
   Grids
   ========================================== */

.docs-fieldset-grid {
  display: grid;
  grid-template-columns:
    repeat(auto-fit, minmax(min(100%, 260px), 1fr));

  gap: 1.5rem;
  width: 100%;
}

.docs-fieldset-colour-grid {
  display: grid;
  grid-template-columns:
    repeat(auto-fit, minmax(min(100%, 220px), 1fr));

  gap: 1.5rem;
  width: 100%;
}

.docs-fieldset-example {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;

  min-width: 0;
}

.docs-fieldset-example h4 {
  margin: 0;

  font-size: 0.875rem;
  font-weight: 600;
  color: var(--mizu-text);
}

/* ==========================================
   Selection Value
   ========================================== */

.docs-fieldset-value {
  font-size: var(--mizu-font-size-md);
  font-weight: 500;
  color: var(--mizu-text-muted);
}

/* ==========================================
   Custom Legend
   ========================================== */

.docs-fieldset-custom-legend {
  display: inline-flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.docs-fieldset-badge {
  display: inline-flex;
  align-items: center;

  padding: 0.125rem 0.5rem;

  border: 1px solid var(--mizu-glass-border);
  border-radius: 999px;

  background: var(--mizu-glass-bg);

  font-size: 0.7rem;
  font-weight: 500;
  color: var(--mizu-text-muted);
}

/* ==========================================
   Disabled Form Example
   ========================================== */

.docs-fieldset-form {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.docs-fieldset-form label {
  font-size: var(--mizu-font-size-sm);
  font-weight: 500;
  color: var(--mizu-text);
}

.docs-fieldset-form input {
  width: 100%;
  box-sizing: border-box;

  padding: 0.625rem 0.75rem;

  border: 1px solid var(--mizu-border);
  border-radius: 0.625rem;

  background: var(--mizu-glass-bg);
  color: var(--mizu-text);

  font: inherit;
}

.docs-fieldset-form input:disabled {
  opacity: 0.5;
}

/* ==========================================
   Interaction
   ========================================== */

.docs-fieldset-status {
  font-size: var(--mizu-font-size-md);
  font-weight: 500;
  color: var(--mizu-text-muted);
}

/* ==========================================
   Accessibility
   ========================================== */

.docs-fieldset-list {
  margin: 0;
  padding-left: 1.5rem;

  color: var(--mizu-text);
  line-height: 1.75;
}

.docs-fieldset-list li + li {
  margin-top: 0.5rem;
}

/* ==========================================
   Code Examples
   ========================================== */

.docs-fieldset-code {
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

.docs-fieldset-code code {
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

  .docs-fieldset-grid,
  .docs-fieldset-colour-grid {
    gap: 1.25rem;
  }

  .docs-fieldset-code {
    padding: 0.875rem 1rem;
  }
}
</style>