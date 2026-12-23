<script setup>
import { ref } from 'vue'
import { Button, Panel } from '@/index.js'
import Documentation from '../../../views/Documentation.vue'

/* ==========================================
   MizuUI - Panel Documentation
   ========================================== */

/* ==========================================
   Interactive State
   ========================================== */

const basicCollapsed = ref(false)
const controlledCollapsed = ref(false)
const initiallyCollapsed = ref(true)
const disabledCollapsed = ref(false)
const customCollapsed = ref(false)
const actionsCollapsed = ref(false)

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
    ? 'Panel collapsed'
    : 'Panel expanded'
}

function handleExpand() {
  lastAction.value = 'Panel expanded'
}

function handleCollapse() {
  lastAction.value = 'Panel collapsed'
}

/* ==========================================
   Actions
   ========================================== */

function expandAll() {
  basicCollapsed.value = false
  controlledCollapsed.value = false
  initiallyCollapsed.value = false
  customCollapsed.value = false
  actionsCollapsed.value = false
  glassCollapsed.value = false
  solidCollapsed.value = false

  for (const size of sizes) {
    sizeStates.value[size.value] = false
  }

  for (const colour of colours) {
    colourStates.value[colour.value] = false
  }

  lastAction.value = 'All panels expanded'
}

function collapseAll() {
  basicCollapsed.value = true
  controlledCollapsed.value = true
  initiallyCollapsed.value = true
  customCollapsed.value = true
  actionsCollapsed.value = true
  glassCollapsed.value = true
  solidCollapsed.value = true

  for (const size of sizes) {
    sizeStates.value[size.value] = true
  }

  for (const colour of colours) {
    colourStates.value[colour.value] = true
  }

  lastAction.value = 'All collapsible panels collapsed'
}

/* ==========================================
   Code Examples
   ========================================== */

const usageCode = `<script setup>
import { Panel } from '@mizuui/mizu-vue'
<\/script>

<template>
  <Panel
    header="Deployment Overview"
    icon="server"
  >
    <p>
      Review deployment status and
      environment information.
    </p>
  </Panel>
</template>`

const defaultCode = `<Panel
  header="Deployment Overview"
  icon="server"
>
  <p>Production environment is operational.</p>
</Panel>`

const dashboardCode = `<Panel
  header="System Overview"
  icon="chart-bar"
  color="blue"
>
  <p>Active Services: 12</p>
  <p>Open Incidents: 0</p>
  <p>Environment: Production</p>
</Panel>`

const collapsibleCode = `<Panel
  v-model:collapsed="collapsed"
  header="Deployment Details"
  icon="server"
  collapsible
>
  <p>Additional deployment information.</p>
</Panel>`

const controlledCode = `<script setup>
import { ref } from 'vue'

const collapsed = ref(false)
<\/script>

<template>
  <Button
    :label="collapsed ? 'Expand' : 'Collapse'"
    @click="collapsed = !collapsed"
  />

  <Panel
    v-model:collapsed="collapsed"
    header="Controlled Panel"
    collapsible
  >
    <p>Controlled using v-model:collapsed.</p>
  </Panel>
</template>`

const initiallyCollapsedCode = `<Panel
  header="Advanced Information"
  collapsible
  collapsed
>
  <p>Hidden until expanded.</p>
</Panel>`

const variantCode = `<!-- Glass (default) -->
<Panel
  header="Glass Panel"
  variant="glass"
>
  <p>Frosted-glass content surface.</p>
</Panel>

<!-- Solid -->
<Panel
  header="Solid Panel"
  variant="solid"
>
  <p>Opaque content surface.</p>
</Panel>`

const sizeCode = `<Panel header="Small" size="sm">
  <p>Small panel.</p>
</Panel>

<Panel header="Medium" size="md">
  <p>Medium panel.</p>
</Panel>

<Panel header="Large" size="lg">
  <p>Large panel.</p>
</Panel>`

const colourCode = `<Panel
  header="System Status"
  icon="server"
  color="green"
>
  <p>All systems operational.</p>
</Panel>`

const iconCode = `<Panel
  header="Account Overview"
  icon="user"
  color="blue"
>
  <p>Account information.</p>
</Panel>`

const customHeaderCode = `<Panel collapsible color="purple">
  <template #header>
    <span>Advanced Configuration</span>
    <span>Optional</span>
  </template>

  <p>Custom panel content.</p>
</Panel>`

const actionsCode = `<Panel
  header="Deployment Settings"
  icon="cog"
  collapsible
>
  <template #actions>
    <Button label="Refresh" color="gray" />
  </template>

  <p>Manage deployment configuration.</p>
</Panel>`

const footerCode = `<Panel
  header="Customer Details"
  icon="user"
>
  <p>Review customer information.</p>

  <template #footer>
    <Button
      label="Cancel"
      color="gray"
      variant="outlined"
    />

    <Button
      label="Save Changes"
      color="mizu"
    />
  </template>
</Panel>`

const disabledCode = `<Panel
  header="Disabled Panel"
  icon="lock"
  disabled
  collapsible
>
  <p>Content remains visible but muted.</p>
</Panel>`

const eventsCode = `<Panel
  v-model:collapsed="collapsed"
  header="Deployment Details"
  collapsible
  @toggle="handleToggle"
  @expand="handleExpand"
  @collapse="handleCollapse"
>
  <p>Panel content.</p>
</Panel>`
</script>

<template>
  <Documentation title="Panel">
    <template #description>
      <p>
        Organise information, dashboards and
        actions using MizuUI's Panel component.
      </p>

      <p>
        Panel provides a complete content surface
        with a tonal header, optional icon,
        header actions and footer.
      </p>

      <p>
        Unlike Fieldset, Panel is intended for
        general content organisation rather
        than semantic form grouping.
      </p>

      <p>
        Panel supports collapsing, Glass and Solid
        variants, multiple sizes and all eleven
        MizuUI colours.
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
            Import Panel and provide a header
            describing its content.
          </p>

          <p>
            Place related information inside
            the default slot.
          </p>
        </div>

        <pre class="docs-panel-code"><code>{{ usageCode }}</code></pre>
      </section>

      <!-- ======================================
           Default
           ====================================== -->

      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Default</h3>

          <p>
            Panel displays a rounded Glass surface
            with a subtle tonal header.
          </p>

          <p>
            Unlike Fieldset, the header sits inside
            the container rather than interrupting
            its top border.
          </p>
        </div>

        <div class="docs-preview">
          <div class="docs-panel-feature">
            <Panel
              header="Deployment Overview"
              icon="server"
            >
              <p class="docs-panel-description">
                Production environment is operational.
              </p>

              <div class="docs-panel-details">
                <div class="docs-panel-detail">
                  <span>Environment</span>
                  <strong>Production</strong>
                </div>

                <div class="docs-panel-detail">
                  <span>Status</span>
                  <strong>Operational</strong>
                </div>
              </div>
            </Panel>
          </div>
        </div>

        <pre class="docs-panel-code"><code>{{ defaultCode }}</code></pre>
      </section>

      <!-- ======================================
           Dashboard Content
           ====================================== -->

      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Dashboard Content</h3>

          <p>
            Panel is suitable for displaying
            structured information, metrics
            and dashboard summaries.
          </p>

          <p>
            The content area accepts any Vue
            components or HTML elements.
          </p>
        </div>

        <div class="docs-preview">
          <div class="docs-panel-feature">
            <Panel
              header="System Overview"
              icon="chart-bar"
              color="blue"
            >
              <div class="docs-panel-metrics">
                <div class="docs-panel-metric">
                  <span>Active Services</span>
                  <strong>12</strong>
                </div>

                <div class="docs-panel-metric">
                  <span>Open Incidents</span>
                  <strong>0</strong>
                </div>

                <div class="docs-panel-metric">
                  <span>Environment</span>
                  <strong>Production</strong>
                </div>
              </div>
            </Panel>
          </div>
        </div>

        <pre class="docs-panel-code"><code>{{ dashboardCode }}</code></pre>
      </section>

      <!-- ======================================
           Collapsible
           ====================================== -->

      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Collapsible</h3>

          <p>
            Enable collapsible to display a
            toggle button in the panel header.
          </p>

          <p>
            The header remains visible while
            the content and footer collapse.
          </p>
        </div>

        <div class="docs-preview">
          <div class="docs-panel-feature">
            <Panel
              v-model:collapsed="basicCollapsed"
              header="Deployment Details"
              icon="server"
              collapsible
              @toggle="handleToggle"
            >
              <p class="docs-panel-description">
                Additional deployment information
                is displayed here.
              </p>

              <div class="docs-panel-details">
                <div class="docs-panel-detail">
                  <span>Region</span>
                  <strong>UK South</strong>
                </div>

                <div class="docs-panel-detail">
                  <span>Environment</span>
                  <strong>Production</strong>
                </div>
              </div>
            </Panel>

            <span class="docs-panel-value">
              State:
              {{ basicCollapsed ? 'Collapsed' : 'Expanded' }}
            </span>
          </div>
        </div>

        <pre class="docs-panel-code"><code>{{ collapsibleCode }}</code></pre>
      </section>

      <!-- ======================================
           Controlled
           ====================================== -->

      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Controlled</h3>

          <p>
            Use v-model:collapsed to control
            the panel externally.
          </p>

          <p>
            The external button and header toggle
            remain synchronised.
          </p>
        </div>

        <div class="docs-preview">
          <div class="docs-panel-feature">
            <div class="docs-panel-actions">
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

            <Panel
              v-model:collapsed="controlledCollapsed"
              header="Controlled Panel"
              collapsible
            >
              <p class="docs-panel-description">
                This panel is controlled
                using v-model:collapsed.
              </p>
            </Panel>
          </div>
        </div>

        <pre class="docs-panel-code"><code>{{ controlledCode }}</code></pre>
      </section>

      <!-- ======================================
           Initially Collapsed
           ====================================== -->

      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Initially Collapsed</h3>

          <p>
            Set collapsed to true to hide
            content initially.
          </p>

          <p>
            Users can expand the panel using
            the header toggle.
          </p>
        </div>

        <div class="docs-preview">
          <div class="docs-panel-feature">
            <Panel
              v-model:collapsed="initiallyCollapsed"
              header="Advanced Information"
              collapsible
            >
              <p class="docs-panel-description">
                These details are hidden
                until the panel is expanded.
              </p>
            </Panel>
          </div>
        </div>

        <pre class="docs-panel-code"><code>{{ initiallyCollapsedCode }}</code></pre>
      </section>

      <!-- ======================================
           Variants
           ====================================== -->

      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Variants</h3>

          <p>
            Panel supports Glass and Solid surfaces.
          </p>

          <p>
            Glass uses MizuUI's frosted material.
            Solid uses the standard opaque surface.
          </p>

          <p>
            Both variants retain the selected
            colour tint and tonal header.
          </p>
        </div>

        <div class="docs-preview">
          <div class="docs-panel-grid">
            <div class="docs-panel-example">
              <h4>Glass</h4>

              <Panel
                v-model:collapsed="glassCollapsed"
                header="Glass Panel"
                icon="palette"
                variant="glass"
                color="purple"
                collapsible
              >
                <p class="docs-panel-description">
                  Frosted-glass content surface
                  with a subtle purple tint.
                </p>
              </Panel>
            </div>

            <div class="docs-panel-example">
              <h4>Solid</h4>

              <Panel
                v-model:collapsed="solidCollapsed"
                header="Solid Panel"
                icon="palette"
                variant="solid"
                color="purple"
                collapsible
              >
                <p class="docs-panel-description">
                  Opaque content surface
                  with a subtle purple tint.
                </p>
              </Panel>
            </div>
          </div>
        </div>

        <pre class="docs-panel-code"><code>{{ variantCode }}</code></pre>
      </section>

      <!-- ======================================
           Sizes
           ====================================== -->

      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Sizes</h3>

          <p>
            Panel supports small, medium
            and large sizes.
          </p>

          <p>
            Size controls the header typography,
            padding and icon badge dimensions.
          </p>
        </div>

        <div class="docs-preview">
          <div class="docs-panel-grid">
            <div
              v-for="size in sizes"
              :key="size.value"
              class="docs-panel-example"
            >
              <h4>{{ size.label }}</h4>

              <Panel
                v-model:collapsed="sizeStates[size.value]"
                :header="`${size.label} Panel`"
                :size="size.value"
                icon="cog"
                collapsible
              >
                <p class="docs-panel-description">
                  Example content using
                  the {{ size.label.toLowerCase() }} size.
                </p>
              </Panel>
            </div>
          </div>
        </div>

        <pre class="docs-panel-code"><code>{{ sizeCode }}</code></pre>
      </section>

      <!-- ======================================
           Colours
           ====================================== -->

      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Colours</h3>

          <p>
            Panel supports all eleven official
            MizuUI colours.
          </p>

          <p>
            The selected colour controls the
            panel background tint, border,
            tonal header and icon badge.
          </p>

          <p>
            Unlike Fieldset, Panel applies colour
            across its surface rather than only
            to an outline.
          </p>
        </div>

        <div class="docs-preview">
          <div class="docs-panel-colour-grid">
            <div
              v-for="colour in colours"
              :key="colour.value"
              class="docs-panel-example"
            >
              <h4>{{ colour.label }}</h4>

              <Panel
                v-model:collapsed="colourStates[colour.value]"
                :header="`${colour.label} Panel`"
                :color="colour.value"
                icon="palette"
                size="sm"
                collapsible
              >
                <p class="docs-panel-description">
                  This panel uses the
                  {{ colour.label }} colour.
                </p>
              </Panel>
            </div>
          </div>
        </div>

        <pre class="docs-panel-code"><code>{{ colourCode }}</code></pre>
      </section>

      <!-- ======================================
           Icons
           ====================================== -->

      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Icons</h3>

          <p>
            Use icon to display a MizuUI icon
            inside a softly tinted header badge.
          </p>

          <p>
            The icon badge gives Panel a distinct
            content-card identity.
          </p>
        </div>

        <div class="docs-preview">
          <div class="docs-panel-grid">
            <Panel
              header="Account Overview"
              icon="user"
              color="blue"
              collapsible
            >
              <p class="docs-panel-description">
                Manage account preferences
                and profile information.
              </p>
            </Panel>

            <Panel
              header="Security"
              icon="lock"
              color="red"
              collapsible
            >
              <p class="docs-panel-description">
                Review security and access settings.
              </p>
            </Panel>

            <Panel
              header="Notifications"
              icon="bell"
              color="amber"
              collapsible
            >
              <p class="docs-panel-description">
                Review notification preferences.
              </p>
            </Panel>
          </div>
        </div>

        <pre class="docs-panel-code"><code>{{ iconCode }}</code></pre>
      </section>

      <!-- ======================================
           Custom Header
           ====================================== -->

      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Custom Header</h3>

          <p>
            Use the header slot to customise
            the panel heading.
          </p>

          <p>
            The collapse toggle remains available
            when collapsible is enabled.
          </p>
        </div>

        <div class="docs-preview">
          <div class="docs-panel-feature">
            <Panel
              v-model:collapsed="customCollapsed"
              collapsible
              color="purple"
            >
              <template #header>
                <span class="docs-panel-custom-header">
                  Advanced Configuration

                  <span class="docs-panel-badge">
                    Optional
                  </span>
                </span>
              </template>

              <p class="docs-panel-description">
                Custom headers can contain badges,
                labels and supplementary information.
              </p>
            </Panel>
          </div>
        </div>

        <pre class="docs-panel-code"><code>{{ customHeaderCode }}</code></pre>
      </section>

      <!-- ======================================
           Header Actions
           ====================================== -->

      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Header Actions</h3>

          <p>
            Use the actions slot to display
            controls beside the panel heading.
          </p>

          <p>
            Header actions remain visible when
            the panel is collapsed.
          </p>
        </div>

        <div class="docs-preview">
          <div class="docs-panel-feature">
            <Panel
              v-model:collapsed="actionsCollapsed"
              header="Deployment Settings"
              icon="cog"
              color="blue"
              collapsible
            >
              <template #actions>
                <Button
                  label="Refresh"
                  color="gray"
                  variant="outlined"
                  @click="lastAction = 'Deployment settings refreshed'"
                />
              </template>

              <p class="docs-panel-description">
                Manage your deployment configuration.
              </p>
            </Panel>
          </div>
        </div>

        <pre class="docs-panel-code"><code>{{ actionsCode }}</code></pre>
      </section>

      <!-- ======================================
           Footer
           ====================================== -->

      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Footer</h3>

          <p>
            Use the footer slot for actions or
            supplementary information beneath
            the main content.
          </p>

          <p>
            The footer shares the same continuous
            surface as the body, without an
            additional divider line.
          </p>
        </div>

        <div class="docs-preview">
          <div class="docs-panel-feature">
            <Panel
              header="Customer Details"
              icon="user"
            >
              <p class="docs-panel-description">
                Review the customer information
                before saving your changes.
              </p>

              <template #footer>
                <Button
                  label="Cancel"
                  color="gray"
                  variant="outlined"
                  @click="lastAction = 'Changes cancelled'"
                />

                <Button
                  label="Save Changes"
                  color="mizu"
                  @click="lastAction = 'Changes saved'"
                />
              </template>
            </Panel>
          </div>
        </div>

        <pre class="docs-panel-code"><code>{{ footerCode }}</code></pre>
      </section>

      <!-- ======================================
           Disabled
           ====================================== -->

      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Disabled</h3>

          <p>
            Set disabled to prevent users from
            collapsing or expanding the panel.
          </p>

          <p>
            Content remains visible but muted.
            Unlike Fieldset, Panel does not
            disable descendant form controls.
          </p>
        </div>

        <div class="docs-preview">
          <div class="docs-panel-feature">
            <Panel
              v-model:collapsed="disabledCollapsed"
              header="Disabled Panel"
              icon="lock"
              disabled
              collapsible
            >
              <p class="docs-panel-description">
                This panel cannot be collapsed
                while disabled.
              </p>
            </Panel>
          </div>
        </div>

        <pre class="docs-panel-code"><code>{{ disabledCode }}</code></pre>
      </section>

      <!-- ======================================
           Global Controls
           ====================================== -->

      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Global Controls</h3>

          <p>
            Use external state to expand or collapse
            multiple Panels programmatically.
          </p>
        </div>

        <div class="docs-preview">
          <div class="docs-panel-actions">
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
            Interact with the examples above
            to see the latest event.
          </p>
        </div>

        <div class="docs-preview">
          <span
            class="docs-panel-status"
            role="status"
            aria-live="polite"
          >
            {{ lastAction }}
          </span>
        </div>

        <pre class="docs-panel-code"><code>{{ eventsCode }}</code></pre>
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
            Available properties for Panel.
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
                <td>header</td>
                <td>String</td>
                <td>''</td>
                <td>Panel heading text</td>
              </tr>

              <tr>
                <td>icon</td>
                <td>String</td>
                <td>''</td>
                <td>Optional icon before the heading</td>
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
                <td>disabled</td>
                <td>Boolean</td>
                <td>false</td>
                <td>Prevents toggling and mutes content</td>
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
            Panel supports the following slots.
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
                <td>Main panel content</td>
              </tr>

              <tr>
                <td>header</td>
                <td>Custom header content</td>
              </tr>

              <tr>
                <td>actions</td>
                <td>Controls displayed beside the heading</td>
              </tr>

              <tr>
                <td>footer</td>
                <td>Content displayed beneath the body</td>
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
            Panel emits the following events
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
                <td>Emitted when the panel is toggled</td>
              </tr>

              <tr>
                <td>expand</td>
                <td>Event</td>
                <td>Emitted when the Panel expands</td>
              </tr>

              <tr>
                <td>collapse</td>
                <td>Event</td>
                <td>Emitted when the Panel collapses</td>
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
            Panel uses a semantic section element
            with an accessible heading when
            header content is provided.
          </p>

          <ul class="docs-panel-list">
            <li>
              The header provides an accessible
              label for the panel.
            </li>

            <li>
              Collapsible Panels use a native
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
              Disabled prevents collapse toggling
              without disabling descendant controls.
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
   MizuUI - Panel Documentation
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

.docs-section > .docs-panel-code {
  margin-top: 1.5rem;
}

/* ==========================================
   Feature Examples
   ========================================== */

.docs-panel-feature {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;

  width: 100%;
  max-width: 36rem;
}

/* ==========================================
   Actions
   ========================================== */

.docs-panel-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
}

/* ==========================================
   Grids
   ========================================== */

.docs-panel-grid {
  display: grid;
  grid-template-columns:
    repeat(auto-fit, minmax(min(100%, 260px), 1fr));

  gap: 1.5rem;
  width: 100%;
}

.docs-panel-colour-grid {
  display: grid;
  grid-template-columns:
    repeat(auto-fit, minmax(min(100%, 220px), 1fr));

  gap: 1.5rem;
  width: 100%;
}

.docs-panel-example {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;

  min-width: 0;
}

.docs-panel-example h4 {
  margin: 0;

  font-size: 0.875rem;
  font-weight: 600;
  color: var(--mizu-text);
}

/* ==========================================
   Description
   ========================================== */

.docs-panel-description {
  margin: 0;

  font-size: var(--mizu-font-size-md);
  line-height: 1.6;
  color: var(--mizu-text-muted);
}

/* ==========================================
   Detail Rows
   ========================================== */

.docs-panel-details {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;

  margin-top: 1rem;
}

.docs-panel-detail {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 1rem;
}

.docs-panel-detail span {
  font-size: var(--mizu-font-size-sm);
  color: var(--mizu-text-muted);
}

.docs-panel-detail strong {
  font-size: var(--mizu-font-size-sm);
  font-weight: 600;
  color: var(--mizu-text);
}

/* ==========================================
   Dashboard Metrics
   ========================================== */

.docs-panel-metrics {
  display: grid;
  grid-template-columns:
    repeat(auto-fit, minmax(100px, 1fr));

  gap: 1rem;
}

.docs-panel-metric {
  display: flex;
  flex-direction: column;
  gap: 0.375rem;

  min-width: 0;
}

.docs-panel-metric span {
  font-size: var(--mizu-font-size-sm);
  color: var(--mizu-text-muted);
}

.docs-panel-metric strong {
  font-size: 1.25rem;
  font-weight: 600;
  color: var(--mizu-text);

  overflow-wrap: anywhere;
}

/* ==========================================
   Value and Status
   ========================================== */

.docs-panel-value,
.docs-panel-status {
  font-size: var(--mizu-font-size-md);
  font-weight: 500;
  color: var(--mizu-text-muted);
}

/* ==========================================
   Custom Header
   ========================================== */

.docs-panel-custom-header {
  display: inline-flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.docs-panel-badge {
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
   Accessibility
   ========================================== */

.docs-panel-list {
  margin: 0;
  padding-left: 1.5rem;

  color: var(--mizu-text);
  line-height: 1.75;
}

.docs-panel-list li + li {
  margin-top: 0.5rem;
}

/* ==========================================
   Code Examples
   ========================================== */

.docs-panel-code {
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

.docs-panel-code code {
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

  .docs-panel-grid,
  .docs-panel-colour-grid {
    gap: 1.25rem;
  }

  .docs-panel-code {
    padding: 0.875rem 1rem;
  }
}
</style>