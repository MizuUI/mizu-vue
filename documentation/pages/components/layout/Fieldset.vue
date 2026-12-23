<script setup>
import { ref } from 'vue'
import { Button, Fieldset } from '@/index.js'
import Documentation from '../../../views/Documentation.vue'

/* ==========================================
   MizuUI - Fieldset Documentation
   ========================================== */

/* ==========================================
   Form State
   ========================================== */

const customerName = ref('Alex Morgan')
const customerEmail = ref('alex@example.com')

const contactMethod = ref('email')

const notifications = ref({
  email: true,
  push: false,
  sms: false,
})

const advancedSettings = ref({
  reference: 'CUSTOMER-001',
  notes: '',
})

/* ==========================================
   Collapsible State
   ========================================== */

const basicCollapsed = ref(false)
const controlledCollapsed = ref(false)
const initiallyCollapsed = ref(true)
const disabledCollapsed = ref(false)
const customCollapsed = ref(false)

const lastAction = ref('No interaction yet')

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
import { ref } from 'vue'
import { Fieldset } from '@mizuui/mizu-vue'

const name = ref('')
const email = ref('')
<\/script>

<template>
  <Fieldset legend="Customer Details">
    <label for="customer-name">Name</label>
    <input
      id="customer-name"
      v-model="name"
      type="text"
    />

    <label for="customer-email">Email</label>
    <input
      id="customer-email"
      v-model="email"
      type="email"
    />
  </Fieldset>
</template>`

const defaultCode = `<Fieldset legend="Customer Details">
  <label for="name">Name</label>
  <input id="name" v-model="name" />

  <label for="email">Email</label>
  <input id="email" v-model="email" />
</Fieldset>`

const radioCode = `<Fieldset legend="Preferred Contact Method">
  <label>
    <input
      v-model="contactMethod"
      type="radio"
      value="email"
    />
    Email
  </label>

  <label>
    <input
      v-model="contactMethod"
      type="radio"
      value="phone"
    />
    Phone
  </label>
</Fieldset>`

const checkboxCode = `<Fieldset legend="Notification Preferences">
  <label>
    <input
      v-model="notifications.email"
      type="checkbox"
    />
    Email notifications
  </label>

  <label>
    <input
      v-model="notifications.push"
      type="checkbox"
    />
    Push notifications
  </label>
</Fieldset>`

const collapsibleCode = `<Fieldset
  v-model:collapsed="collapsed"
  legend="Advanced Settings"
  icon="cog"
  collapsible
>
  <label for="reference">Reference</label>
  <input id="reference" v-model="reference" />
</Fieldset>`

const controlledCode = `<script setup>
import { ref } from 'vue'

const collapsed = ref(false)
<\/script>

<template>
  <Button
    :label="collapsed ? 'Expand' : 'Collapse'"
    @click="collapsed = !collapsed"
  />

  <Fieldset
    v-model:collapsed="collapsed"
    legend="Controlled Fieldset"
    collapsible
  >
    <p>Additional form settings.</p>
  </Fieldset>
</template>`

const initiallyCollapsedCode = `<Fieldset
  legend="Advanced Options"
  collapsible
  collapsed
>
  <p>Hidden until expanded.</p>
</Fieldset>`

const sizeCode = `<Fieldset legend="Small" size="sm">
  <input type="text" />
</Fieldset>

<Fieldset legend="Medium" size="md">
  <input type="text" />
</Fieldset>

<Fieldset legend="Large" size="lg">
  <input type="text" />
</Fieldset>`

const colourCode = `<Fieldset
  legend="Account Settings"
  color="purple"
  icon="user"
  collapsible
>
  <input type="text" />
</Fieldset>`

const iconCode = `<Fieldset
  legend="Security Settings"
  icon="lock"
  color="red"
  collapsible
>
  <p>Security configuration.</p>
</Fieldset>`

const customLegendCode = `<Fieldset collapsible color="purple">
  <template #legend>
    <span>Advanced Configuration</span>
    <span>Optional</span>
  </template>

  <p>Additional configuration options.</p>
</Fieldset>`

const disabledCode = `<Fieldset
  legend="Disabled Settings"
  icon="lock"
  disabled
  collapsible
>
  <input type="text" value="Example User" />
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
  <Documentation title="Fieldset">
    <template #description>
      <p>
        Group related form controls using
        MizuUI's accessible Fieldset component.
      </p>

      <p>
        Fieldset uses native HTML fieldset and
        legend elements, providing semantic
        grouping for forms.
      </p>

      <p>
        Its outlined appearance distinguishes it
        from Panel. Fieldset has a transparent
        background, an integrated legend and
        colour-aware focus highlighting.
      </p>

      <p>
        Fieldset supports collapsing, custom
        legends, icons, disabled form controls,
        multiple sizes and all eleven MizuUI colours.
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
            Import Fieldset and provide a legend
            describing the grouped form controls.
          </p>

          <p>
            Place related inputs inside the
            default slot.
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
            Fieldset displays a compact outline
            with its legend integrated into the
            top border.
          </p>

          <p>
            Focus an input to see the Fieldset
            border adopt the MizuUI accent colour.
          </p>
        </div>

        <div class="docs-preview">
          <div class="docs-fieldset-feature">
            <Fieldset legend="Customer Details">
              <div class="docs-fieldset-form">
                <div class="docs-fieldset-field">
                  <label for="fieldset-customer-name">
                    Customer Name
                  </label>

                  <input
                    id="fieldset-customer-name"
                    v-model="customerName"
                    type="text"
                  />
                </div>

                <div class="docs-fieldset-field">
                  <label for="fieldset-customer-email">
                    Email Address
                  </label>

                  <input
                    id="fieldset-customer-email"
                    v-model="customerEmail"
                    type="email"
                  />
                </div>
              </div>
            </Fieldset>
          </div>
        </div>

        <pre class="docs-fieldset-code"><code>{{ defaultCode }}</code></pre>
      </section>

      <!-- ======================================
           Radio Groups
           ====================================== -->

      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Radio Groups</h3>

          <p>
            Fieldset is particularly useful for
            grouping related radio buttons.
          </p>

          <p>
            The legend describes the question
            associated with the available choices.
          </p>
        </div>

        <div class="docs-preview">
          <div class="docs-fieldset-feature">
            <Fieldset
              legend="Preferred Contact Method"
              color="blue"
            >
              <div class="docs-fieldset-options">
                <label class="docs-fieldset-option">
                  <input
                    v-model="contactMethod"
                    type="radio"
                    value="email"
                    name="contact-method"
                  />

                  <span>Email</span>
                </label>

                <label class="docs-fieldset-option">
                  <input
                    v-model="contactMethod"
                    type="radio"
                    value="phone"
                    name="contact-method"
                  />

                  <span>Phone</span>
                </label>

                <label class="docs-fieldset-option">
                  <input
                    v-model="contactMethod"
                    type="radio"
                    value="teams"
                    name="contact-method"
                  />

                  <span>Microsoft Teams</span>
                </label>
              </div>
            </Fieldset>

            <span class="docs-fieldset-value">
              Selected: {{ contactMethod }}
            </span>
          </div>
        </div>

        <pre class="docs-fieldset-code"><code>{{ radioCode }}</code></pre>
      </section>

      <!-- ======================================
           Checkbox Groups
           ====================================== -->

      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Checkbox Groups</h3>

          <p>
            Use Fieldset to group related
            checkboxes under one accessible legend.
          </p>

          <p>
            Each checkbox remains independently
            selectable.
          </p>
        </div>

        <div class="docs-preview">
          <div class="docs-fieldset-feature">
            <Fieldset
              legend="Notification Preferences"
              icon="bell"
              color="green"
            >
              <div class="docs-fieldset-options">
                <label class="docs-fieldset-option">
                  <input
                    v-model="notifications.email"
                    type="checkbox"
                  />

                  <span>Email notifications</span>
                </label>

                <label class="docs-fieldset-option">
                  <input
                    v-model="notifications.push"
                    type="checkbox"
                  />

                  <span>Push notifications</span>
                </label>

                <label class="docs-fieldset-option">
                  <input
                    v-model="notifications.sms"
                    type="checkbox"
                  />

                  <span>SMS notifications</span>
                </label>
              </div>
            </Fieldset>
          </div>
        </div>

        <pre class="docs-fieldset-code"><code>{{ checkboxCode }}</code></pre>
      </section>

      <!-- ======================================
           Collapsible
           ====================================== -->

      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Collapsible</h3>

          <p>
            Enable collapsible to allow users
            to expand and collapse a form group.
          </p>

          <p>
            The legend becomes a compact toggle.
            Hidden controls are removed from
            keyboard navigation.
          </p>
        </div>

        <div class="docs-preview">
          <div class="docs-fieldset-feature">
            <Fieldset
              v-model:collapsed="basicCollapsed"
              legend="Advanced Settings"
              icon="cog"
              collapsible
              @toggle="handleToggle"
            >
              <div class="docs-fieldset-form">
                <div class="docs-fieldset-field">
                  <label for="fieldset-reference">
                    Customer Reference
                  </label>

                  <input
                    id="fieldset-reference"
                    v-model="advancedSettings.reference"
                    type="text"
                  />
                </div>

                <div class="docs-fieldset-field">
                  <label for="fieldset-notes">
                    Internal Notes
                  </label>

                  <textarea
                    id="fieldset-notes"
                    v-model="advancedSettings.notes"
                    rows="3"
                  />
                </div>
              </div>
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
            Fieldset from an external component.
          </p>

          <p>
            The legend and external button
            remain synchronised.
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
              <p class="docs-fieldset-description">
                This form group is controlled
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
            content initially.
          </p>

          <p>
            Users can expand the group by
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
              <p class="docs-fieldset-description">
                These options are hidden
                until the fieldset is expanded.
              </p>
            </Fieldset>
          </div>
        </div>

        <pre class="docs-fieldset-code"><code>{{ initiallyCollapsedCode }}</code></pre>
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
            internal spacing and icon dimensions.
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
                <div class="docs-fieldset-options">
                  <label class="docs-fieldset-option">
                    <input type="checkbox" />

                    <span>Enable notifications</span>
                  </label>
                </div>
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
            The colour controls the outline,
            legend icon and collapse chevron.
            Focusing a control strengthens
            the outline to the full accent colour.
          </p>

          <p>
            Unlike Panel, Fieldset does not tint
            its background. It remains transparent
            so it can sit naturally inside forms,
            Panels and Dialogs.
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
                :legend="`${colour.label} Settings`"
                :color="colour.value"
                icon="palette"
                size="sm"
                collapsible
              >
                <div class="docs-fieldset-options">
                  <label class="docs-fieldset-option">
                    <input type="checkbox" />

                    <span>Enable option</span>
                  </label>
                </div>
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
            The icon uses the selected colour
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
              <p class="docs-fieldset-description">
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
              <p class="docs-fieldset-description">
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
              <p class="docs-fieldset-description">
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
            the group heading.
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

              <p class="docs-fieldset-description">
                Custom legends can include badges,
                labels and other non-interactive
                elements.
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
            Set disabled to disable all descendant
            native form controls.
          </p>

          <p>
            Disabled Fieldsets use a dashed outline.
            The legend toggle remains available
            so users can read the grouped content.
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
                <div class="docs-fieldset-field">
                  <label for="fieldset-disabled-name">
                    Display Name
                  </label>

                  <input
                    id="fieldset-disabled-name"
                    type="text"
                    value="Example User"
                  />
                </div>

                <div class="docs-fieldset-field">
                  <label for="fieldset-disabled-email">
                    Email Address
                  </label>

                  <input
                    id="fieldset-disabled-email"
                    type="email"
                    value="user@example.com"
                  />
                </div>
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
            multiple Fieldsets programmatically.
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
    </template>

    <template #api>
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
                <td>Text displayed in the legend</td>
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
                <td>Disables descendant native form controls</td>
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
                <td>Grouped form controls and content</td>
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
                <td>Emitted when the legend is toggled</td>
              </tr>

              <tr>
                <td>expand</td>
                <td>Event</td>
                <td>Emitted when the Fieldset expands</td>
              </tr>

              <tr>
                <td>collapse</td>
                <td>Event</td>
                <td>Emitted when the Fieldset collapses</td>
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
              Radio buttons and checkboxes can
              share a group label without repeating
              the question for every control.
            </li>

            <li>
              Collapsible Fieldsets use a native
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
              Disabled Fieldsets disable native
              descendant form controls.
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
   Form Layout
   ========================================== */

.docs-fieldset-form {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.docs-fieldset-field {
  display: flex;
  flex-direction: column;
  gap: 0.375rem;
}

.docs-fieldset-field label {
  font-size: var(--mizu-font-size-sm);
  font-weight: 500;
  color: var(--mizu-text);
}

.docs-fieldset-field input,
.docs-fieldset-field textarea {
  display: block;

  width: 100%;
  box-sizing: border-box;

  padding: 0.625rem 0.75rem;

  border: 1px solid var(--mizu-border);
  border-radius: 0.625rem;

  background: var(--mizu-glass-bg);
  color: var(--mizu-text);

  font: inherit;

  outline: none;

  transition:
    border-color 0.15s ease,
    box-shadow 0.15s ease;
}

.docs-fieldset-field input:focus,
.docs-fieldset-field textarea:focus {
  border-color: var(--mizu-focus);

  box-shadow: 0 0 0 2px color-mix(
    in srgb,
    var(--mizu-focus) 15%,
    transparent
  );
}

.docs-fieldset-field input:disabled,
.docs-fieldset-field textarea:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

/* ==========================================
   Radio and Checkbox Groups
   ========================================== */

.docs-fieldset-options {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.docs-fieldset-option {
  display: flex;
  align-items: center;
  gap: 0.625rem;

  font-size: var(--mizu-font-size-md);
  color: var(--mizu-text);

  cursor: pointer;
}

.docs-fieldset-option input {
  flex-shrink: 0;

  width: 1rem;
  height: 1rem;

  margin: 0;

  accent-color: var(--mizu-mizu);

  cursor: inherit;
}

/* ==========================================
   Description
   ========================================== */

.docs-fieldset-description {
  margin: 0;

  font-size: var(--mizu-font-size-md);
  line-height: 1.6;
  color: var(--mizu-text-muted);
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
   Value and Status
   ========================================== */

.docs-fieldset-value,
.docs-fieldset-status {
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

@media (prefers-reduced-motion: reduce) {
  .docs-fieldset-field input,
  .docs-fieldset-field textarea {
    transition: none;
  }
}
</style>