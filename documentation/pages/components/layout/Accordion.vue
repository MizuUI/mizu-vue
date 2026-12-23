<script setup>
import { ref } from 'vue'
import { Accordion, AccordionPanel, Button } from '@/index.js'

import Documentation from '../../../views/Documentation.vue'
/* ==========================================
   MizuUI - Accordion Documentation
   ========================================== */

/* ==========================================
   Controlled (single)
   ========================================== */

const openPanel = ref('customer')

/* ==========================================
   Multiple
   ========================================== */

const openPanels = ref(['orders'])

/* ==========================================
   Events
   ========================================== */

const eventLog = ref([])

function logEvent(type, payload) {
  eventLog.value = [
    `${type}: ${payload.value}`,
    ...eventLog.value,
  ].slice(0, 5)
}

/* ==========================================
   Colours
   ========================================== */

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

function capitalise(value) {
  return `${value.charAt(0).toUpperCase()}${value.slice(1)}`
}
</script>

<template>
  <Documentation title="Accordion">
    <template #description>
      <p>
        Accordion groups related content into collapsible
        panels. Use Accordion as the group and AccordionPanel
        for each section. Panels use MizuUI's frosted glass
        by default, or an opaque solid style with a filled
        header.
      </p>

      <p>
        Accordion follows the WAI-ARIA accordion pattern:
        each header is a button with aria-expanded, and each
        content area is a labelled region. Closed panels are
        inert, so their content is skipped when tabbing.
      </p>
    </template>

    <template #examples>
      <!-- Basic -->
      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Basic</h3>

          <p>
            By default only one panel is open at a time.
            Opening a panel closes the previous one.
            Without v-model, the Accordion manages its own state.
          </p>
        </div>

        <div class="docs-preview">
          <div class="docs-accordion-demo">
            <Accordion>
              <AccordionPanel
                value="overview"
                title="Overview"
              >
                MizuUI is a lightweight Vue 3 component library
                for everyday business applications.
              </AccordionPanel>

              <AccordionPanel
                value="installation"
                title="Installation"
              >
                Install the package from npm and import the
                components you need.
              </AccordionPanel>

              <AccordionPanel
                value="support"
                title="Support"
              >
                Raise issues in the MizuUI GitHub repository.
              </AccordionPanel>
            </Accordion>
          </div>
        </div>
      </section>

      <!-- Controlled -->
      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Controlled</h3>

          <p>
            Bind v-model to control which panel is open.
            In single mode the value is a panel value or null.
          </p>
        </div>

        <div class="docs-preview docs-preview--stacked">
          <div class="docs-accordion-actions">
            <Button
              label="Customer"
              color="blue"
              @click="openPanel = 'customer'"
            />

            <Button
              label="Addresses"
              color="blue"
              @click="openPanel = 'addresses'"
            />

            <Button
              label="Close All"
              color="gray"
              @click="openPanel = null"
            />
          </div>

          <div class="docs-accordion-demo">
            <Accordion
              v-model="openPanel"
              color="blue"
            >
              <AccordionPanel
                value="customer"
                title="Customer details"
                icon="mi mi-user"
              >
                Name, account number and contact preferences.
              </AccordionPanel>

              <AccordionPanel
                value="addresses"
                title="Addresses"
                icon="mi mi-home"
              >
                Billing and delivery addresses.
              </AccordionPanel>
            </Accordion>
          </div>

          <p class="docs-accordion-state">
            Open panel: <code>{{ openPanel ?? 'null' }}</code>
          </p>
        </div>
      </section>

      <!-- Multiple -->
      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Multiple</h3>

          <p>
            Add multiple to allow several panels to be open at
            once. The v-model value becomes an array.
          </p>
        </div>

        <div class="docs-preview docs-preview--stacked">
          <div class="docs-accordion-demo">
            <Accordion
              v-model="openPanels"
              multiple
              color="green"
            >
              <AccordionPanel
                value="orders"
                title="Orders"
              >
                Recent orders for this customer.
              </AccordionPanel>

              <AccordionPanel
                value="invoices"
                title="Invoices"
              >
                Outstanding and paid invoices.
              </AccordionPanel>

              <AccordionPanel
                value="returns"
                title="Returns"
              >
                Return requests and their status.
              </AccordionPanel>
            </Accordion>
          </div>

          <p class="docs-accordion-state">
            Open panels: <code>{{ JSON.stringify(openPanels) }}</code>
          </p>
        </div>
      </section>

      <!-- Colours (Glass) -->
      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Colours</h3>

          <p>
            Set color on the Accordion to tint every panel, or on
            an individual AccordionPanel to override it.
            Glass is the default. Mizu uses the brand gradient.
          </p>

          <p>
            These examples use the default glass variant: the
            colour tints the frosted glass, chevron and icon.
          </p>
        </div>

        <div class="docs-preview">
          <div class="docs-accordion-grid">
            <AccordionPanel
              v-for="color in colors"
              :key="`glass-${color}`"
              :value="`glass-${color}`"
              :color="color"
              :title="capitalise(color)"
            >
              A {{ color }} tinted frosted-glass panel.
            </AccordionPanel>
          </div>
        </div>
      </section>

      <!-- Solid -->
      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Solid</h3>

          <p>
            Set variant="solid" for an opaque panel with a filled
            header, matching the solid Button. Set it on the
            Accordion, or on a single panel to override it.
          </p>

          <p>
            Glass and white use a light surface header with a
            separator line. Mizu uses the brand gradient.
          </p>
        </div>

        <div class="docs-preview">
          <div class="docs-accordion-grid">
            <AccordionPanel
              v-for="color in colors"
              :key="`solid-${color}`"
              :value="`solid-${color}`"
              :color="color"
              variant="solid"
              :title="capitalise(color)"
            >
              A {{ color }} solid panel.
            </AccordionPanel>
          </div>
        </div>
      </section>

      <!-- Mixed Variants -->
      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Mixed Variants</h3>

          <p>
            Panel color and variant override the Accordion.
            Here the Accordion is glass, and one panel is solid
            red to draw attention.
          </p>
        </div>

        <div class="docs-preview">
          <div class="docs-accordion-demo">
            <Accordion color="glass">
              <AccordionPanel
                value="details"
                title="Details"
              >
                General record details.
              </AccordionPanel>

              <AccordionPanel
                value="issues"
                title="Issues requiring attention"
                icon="mi mi-exclamation-triangle"
                color="red"
                variant="solid"
              >
                Two fields failed validation.
              </AccordionPanel>

              <AccordionPanel
                value="history"
                title="History"
              >
                Change history for this record.
              </AccordionPanel>
            </Accordion>
          </div>
        </div>
      </section>

      <!-- Icons -->
      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Icons</h3>

          <p>
            Use the icon property to show a leading icon from
            MizuUI's icon set. On glass, icons inherit the panel
            colour. On solid, they follow the header text.
          </p>
        </div>

        <div class="docs-preview">
          <div class="docs-accordion-demo">
            <Accordion color="mizu">
              <AccordionPanel
                value="search"
                title="Search"
                icon="mi mi-search"
              >
                Search criteria and saved searches.
              </AccordionPanel>

              <AccordionPanel
                value="save"
                title="Saved items"
                icon="mi mi-save"
              >
                Items saved for later.
              </AccordionPanel>

              <AccordionPanel
                value="favourites"
                title="Favourites"
                icon="mi mi-star"
              >
                Your favourite records.
              </AccordionPanel>
            </Accordion>
          </div>
        </div>
      </section>

      <!-- Disabled -->
      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Disabled</h3>

          <p>
            Disable a single panel, or the whole Accordion.
            Disabled headers cannot be toggled and are skipped
            by keyboard navigation.
          </p>
        </div>

        <div class="docs-preview">
          <div class="docs-accordion-demo">
            <Accordion color="purple">
              <AccordionPanel
                value="general"
                title="General"
              >
                General settings.
              </AccordionPanel>

              <AccordionPanel
                value="audit"
                title="Audit (disabled)"
                disabled
              >
                Audit history.
              </AccordionPanel>

              <AccordionPanel
                value="advanced"
                title="Advanced"
              >
                Advanced settings.
              </AccordionPanel>
            </Accordion>
          </div>
        </div>
      </section>

      <!-- Custom Header -->
      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Custom Header</h3>

          <p>
            Use the header slot for richer header content.
            The slot receives open, so the header can react to
            the panel's state.
          </p>
        </div>

        <div class="docs-preview">
          <div class="docs-accordion-demo">
            <Accordion>
              <AccordionPanel value="tasks">
                <template #header="{ open }">
                  Tasks
                  <span class="docs-accordion-hint">
                    {{ open ? 'Hide' : '3 outstanding' }}
                  </span>
                </template>

                Review supplier, approve order, send confirmation.
              </AccordionPanel>
            </Accordion>
          </div>
        </div>
      </section>

      <!-- Events -->
      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Events</h3>

          <p>
            Accordion emits open and close with the panel value.
            In single mode, opening a panel also emits close for
            the panel it replaces.
          </p>
        </div>

        <div class="docs-preview docs-preview--stacked">
          <div class="docs-accordion-demo">
            <Accordion
              color="cyan"
              @open="logEvent('open', $event)"
              @close="logEvent('close', $event)"
            >
              <AccordionPanel
                value="first"
                title="First"
              >
                First panel.
              </AccordionPanel>

              <AccordionPanel
                value="second"
                title="Second"
              >
                Second panel.
              </AccordionPanel>
            </Accordion>
          </div>

          <ul
            class="docs-accordion-log"
            aria-live="polite"
          >
            <li v-if="!eventLog.length">
              No events yet
            </li>

            <li
              v-for="(entry, index) in eventLog"
              :key="index"
            >
              {{ entry }}
            </li>
          </ul>
        </div>
      </section>

      <!-- Standalone -->
      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Standalone Panel</h3>

          <p>
            An AccordionPanel without an Accordion works as a
            simple collapsible section with its own open state.
          </p>
        </div>

        <div class="docs-preview">
          <div class="docs-accordion-demo">
            <AccordionPanel
              value="notes"
              title="Notes"
              icon="mi mi-info-circle"
            >
              A single collapsible section.
            </AccordionPanel>
          </div>
        </div>
      </section>
    </template>

    <template #api>
      <!-- Accordion Properties -->
      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Accordion Properties</h3>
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
                <td>String | Number | Array</td>
                <td>undefined</td>
                <td>
                  Open panel value(s). An array when multiple.
                  Leave unbound for uncontrolled use.
                </td>
              </tr>

              <tr>
                <td>multiple</td>
                <td>Boolean</td>
                <td>false</td>
                <td>Allows more than one panel to be open</td>
              </tr>

              <tr>
                <td>color</td>
                <td>String</td>
                <td>glass</td>
                <td>Default colour for every panel</td>
              </tr>

              <tr>
                <td>variant</td>
                <td>String</td>
                <td>glass</td>
                <td>glass or solid, applied to every panel</td>
              </tr>

              <tr>
                <td>disabled</td>
                <td>Boolean</td>
                <td>false</td>
                <td>Disables every panel</td>
              </tr>

              <tr>
                <td>headingLevel</td>
                <td>Number</td>
                <td>3</td>
                <td>Heading level (1–6) used for panel headers</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <!-- AccordionPanel Properties -->
      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>AccordionPanel Properties</h3>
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
                <td>String | Number</td>
                <td>required</td>
                <td>Unique identifier within the Accordion</td>
              </tr>

              <tr>
                <td>title</td>
                <td>String</td>
                <td>''</td>
                <td>Header text. Replaced by the header slot.</td>
              </tr>

              <tr>
                <td>icon</td>
                <td>String</td>
                <td>''</td>
                <td>Optional leading MizuUI icon</td>
              </tr>

              <tr>
                <td>color</td>
                <td>String | null</td>
                <td>null</td>
                <td>Overrides the Accordion colour</td>
              </tr>

              <tr>
                <td>variant</td>
                <td>String | null</td>
                <td>null</td>
                <td>Overrides the Accordion variant</td>
              </tr>

              <tr>
                <td>disabled</td>
                <td>Boolean</td>
                <td>false</td>
                <td>Prevents this panel being toggled</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <!-- Events, Slots and Methods -->
      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Events, Slots and Methods</h3>
        </div>

        <div class="docs-table-wrapper">
          <table class="docs-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Component</th>
                <th>Type</th>
                <th>Description</th>
              </tr>
            </thead>

            <tbody>
              <tr>
                <td>update:modelValue</td>
                <td>Accordion</td>
                <td>Event</td>
                <td>Emitted when the open panel(s) change</td>
              </tr>

              <tr>
                <td>open</td>
                <td>Accordion</td>
                <td>Event</td>
                <td>Emitted with { value } when a panel opens</td>
              </tr>

              <tr>
                <td>close</td>
                <td>Accordion</td>
                <td>Event</td>
                <td>Emitted with { value } when a panel closes</td>
              </tr>

              <tr>
                <td>default</td>
                <td>AccordionPanel</td>
                <td>Slot</td>
                <td>Panel content</td>
              </tr>

              <tr>
                <td>header</td>
                <td>AccordionPanel</td>
                <td>Slot</td>
                <td>Custom header content. Receives { open }.</td>
              </tr>

              <tr>
                <td>focus()</td>
                <td>AccordionPanel</td>
                <td>Method</td>
                <td>Moves focus to the panel header</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </template>

    <template #accessibility>
      <!-- Keyboard -->
      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Keyboard</h3>

          <p>
            Keyboard navigation applies when focus is on a
            panel header.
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
                <td>Enter / Space</td>
                <td>Toggles the focused panel</td>
              </tr>

              <tr>
                <td>Arrow Down</td>
                <td>Moves to the next header, wrapping to the first</td>
              </tr>

              <tr>
                <td>Arrow Up</td>
                <td>Moves to the previous header, wrapping to the last</td>
              </tr>

              <tr>
                <td>Home / End</td>
                <td>Moves to the first or last header</td>
              </tr>

              <tr>
                <td>Tab</td>
                <td>Moves into open content, skipping closed panels</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </template>
  </Documentation>
</template>

<style scoped>
/* ==========================================
   Accordion Documentation - demo layout only
   ========================================== */

.docs-accordion-demo {
  width: 100%;
  max-width: 40rem;
}

.docs-preview--stacked {
  flex-direction: column;
  align-items: stretch;
}

.docs-accordion-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
}

.docs-accordion-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(14rem, 1fr));
  align-items: start;
  gap: 0.75rem;

  width: 100%;
}

.docs-accordion-state {
  margin: 0;

  font-size: 0.85rem;
  color: var(--mizu-text-muted);
}

.docs-accordion-hint {
  margin-left: 0.5rem;

  font-size: 0.8rem;
  font-weight: 400;
  color: var(--mizu-text-muted);
}

.docs-accordion-log {
  margin: 0;
  padding-left: 1.25rem;

  font-size: 0.85rem;
  color: var(--mizu-text-muted);
}
</style>