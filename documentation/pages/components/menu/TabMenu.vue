<script setup>
import { ref } from 'vue'
import { TabMenu } from '@/index.js'

import Documentation from '../../../views/Documentation.vue'
/* ==========================================
   MizuUI Documentation - TabMenu
   ========================================== */

/* ==========================================
   Basic
   ========================================== */

const basicActive = ref('dashboard')

const basicItems = [
  { key: 'dashboard', label: 'Dashboard' },
  { key: 'transactions', label: 'Transactions' },
  { key: 'products', label: 'Products' },
  { key: 'messages', label: 'Messages' },
]

/* ==========================================
   Icons
   ========================================== */

const iconActive = ref('dashboard')

const iconItems = [
  {
    key: 'dashboard',
    label: 'Dashboard',
    icon: 'home',
  },
  {
    key: 'transactions',
    label: 'Transactions',
    icon: 'chart-line',
  },
  {
    key: 'products',
    label: 'Products',
    icon: 'list',
  },
  {
    key: 'messages',
    label: 'Messages',
    icon: 'envelope',
  },
]

/* ==========================================
   Disabled
   ========================================== */

const disabledActive = ref('overview')

const disabledItems = [
  { key: 'overview', label: 'Overview' },
  { key: 'settings', label: 'Settings' },
  {
    key: 'analytics',
    label: 'Analytics',
    disabled: true,
  },
  {
    key: 'billing',
    label: 'Billing',
    disabled: true,
  },
]

/* ==========================================
   Variants
   ========================================== */

const variantItems = [
  { key: 'overview', label: 'Overview' },
  { key: 'details', label: 'Details' },
  { key: 'settings', label: 'Settings' },
]

const glassActive = ref('overview')
const solidActive = ref('overview')

/* ==========================================
   Sizes
   ========================================== */

const sizes = ['sm', 'md', 'lg']

const sizeActive = ref({
  sm: 'overview',
  md: 'overview',
  lg: 'overview',
})

/* ==========================================
   Colours
   ========================================== */

const colors = [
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

const colorActive = ref(
  Object.fromEntries(
    colors.map((color) => [
      color,
      'overview',
    ])
  )
)

/* ==========================================
   Events
   ========================================== */

const eventActive = ref('overview')
const lastEvent = ref('No event yet')

function handleItemSelect({ item, key }) {
  lastEvent.value = `Selected: ${item.label} (${key})`
}

/* ==========================================
   Properties
   ========================================== */

const properties = [
  {
    name: 'model',
    type: 'Array',
    default: '[]',
    description: 'Collection of navigation items.',
  },
  {
    name: 'modelValue',
    type: 'String | Number',
    default: 'null',
    description: 'Key of the active navigation item. Supports v-model.',
  },
  {
    name: 'color',
    type: 'String',
    default: "'mizu'",
    description: 'MizuUI colour used for active and hover states.',
  },
  {
    name: 'variant',
    type: 'String',
    default: "'glass'",
    description: 'Visual appearance: glass or solid.',
  },
  {
    name: 'size',
    type: 'String',
    default: "'md'",
    description: 'Component size: sm, md or lg.',
  },
  {
    name: 'disabled',
    type: 'Boolean',
    default: 'false',
    description: 'Disables the entire TabMenu.',
  },
  {
    name: 'ariaLabel',
    type: 'String',
    default: "'Navigation tabs'",
    description: 'Accessible label for the navigation landmark.',
  },
]

/* ==========================================
   Events Reference
   ========================================== */

const events = [
  {
    name: 'update:modelValue',
    payload: 'String | Number',
    description: 'Emitted when the active tab changes.',
  },
  {
    name: 'item-select',
    payload: '{ item, key, originalEvent }',
    description: 'Emitted when a navigation item is selected.',
  },
]

/* ==========================================
   Model Properties
   ========================================== */

const modelProperties = [
  {
    name: 'key',
    type: 'String | Number',
    description: 'Unique identifier for the navigation item.',
  },
  {
    name: 'label',
    type: 'String',
    description: 'Visible tab text.',
  },
  {
    name: 'icon',
    type: 'String',
    description: 'Optional MizuUI icon name.',
  },
  {
    name: 'disabled',
    type: 'Boolean',
    description: 'Disables an individual tab.',
  },
  {
    name: 'command',
    type: 'Function',
    description: 'Optional callback executed when selected.',
  },
  {
    name: 'to',
    type: 'String',
    description: 'Optional route metadata for application navigation.',
  },
  {
    name: 'url',
    type: 'String',
    description: 'Optional URL metadata for application navigation.',
  },
]
</script>

<template>
  <Documentation title="TabMenu">
    <template #description>
      <p>
        TabMenu is a horizontal navigation component
        that displays menu items as tabs with a
        coloured active indicator.
      </p>

      <p>
        It supports icons, disabled items, keyboard
        navigation, responsive scrolling and
        MizuUI's eleven official colours.
      </p>

      <p>
        TabMenu manages selection but does not
        render tab panels or depend on Vue Router.
        Applications decide what content or route
        each tab represents.
      </p>
    </template>

    <template #examples>
      <!-- ======================================
           Import
           ====================================== -->

      <section class="docs-section">
        <h2>Import</h2>

        <pre><code>import { TabMenu } from '@mizuui/mizu-vue'</code></pre>
      </section>

      <!-- ======================================
           Basic
           ====================================== -->

      <section class="docs-section">
        <h2>Basic</h2>

        <p>
          Provide an array of menu items and use
          <code>v-model</code> to control the
          active tab.
        </p>

        <div class="docs-preview">
          <TabMenu
            v-model="basicActive"
            :model="basicItems"
          />
        </div>

        <pre><code>&lt;TabMenu
  v-model="activeTab"
  :model="items"
/&gt;</code></pre>
      </section>

      <!-- ======================================
           Icons
           ====================================== -->

      <section class="docs-section">
        <h2>Icons</h2>

        <p>
          Add an <code>icon</code> property to
          display a MizuUI icon before the tab label.
        </p>

        <div class="docs-preview">
          <TabMenu
            v-model="iconActive"
            :model="iconItems"
          />
        </div>

        <pre><code>const items = [
  {
    key: 'dashboard',
    label: 'Dashboard',
    icon: 'home',
  },
  {
    key: 'products',
    label: 'Products',
    icon: 'list',
  },
]</code></pre>
      </section>

      <!-- ======================================
           Disabled
           ====================================== -->

      <section class="docs-section">
        <h2>Disabled Items</h2>

        <p>
          Individual tabs can be disabled using
          the <code>disabled</code> property.
        </p>

        <div class="docs-preview">
          <TabMenu
            v-model="disabledActive"
            :model="disabledItems"
          />
        </div>
      </section>

      <!-- ======================================
           Variants
           ====================================== -->

      <section class="docs-section">
        <h2>Variants</h2>

        <p>
          TabMenu supports glass and solid appearances.
          Both retain the same underline navigation style.
        </p>

        <div class="docs-grid docs-grid--two">
          <div class="docs-example">
            <h3>Glass</h3>

            <div class="docs-preview">
              <TabMenu
                v-model="glassActive"
                :model="variantItems"
                variant="glass"
              />
            </div>
          </div>

          <div class="docs-example">
            <h3>Solid</h3>

            <div class="docs-preview">
              <TabMenu
                v-model="solidActive"
                :model="variantItems"
                variant="solid"
              />
            </div>
          </div>
        </div>
      </section>

      <!-- ======================================
           Sizes
           ====================================== -->

      <section class="docs-section">
        <h2>Sizes</h2>

        <p>
          TabMenu supports three sizes:
          small, medium and large.
        </p>

        <div class="docs-grid docs-grid--three">
          <div
            v-for="size in sizes"
            :key="size"
            class="docs-example"
          >
            <h3>{{ size.toUpperCase() }}</h3>

            <div class="docs-preview">
              <TabMenu
                v-model="sizeActive[size]"
                :model="variantItems"
                :size="size"
              />
            </div>
          </div>
        </div>
      </section>

      <!-- ======================================
           Colours
           ====================================== -->

      <section class="docs-section">
        <h2>Colours</h2>

        <p>
          TabMenu supports all eleven official
          MizuUI colours.
        </p>

        <p>
          The colour controls the active tab text,
          underline and hover appearance.
        </p>

        <div class="docs-grid docs-grid--three">
          <div
            v-for="color in colors"
            :key="color"
            class="docs-example"
          >
            <h3 class="docs-capitalize">
              {{ color }}
            </h3>

            <div class="docs-preview">
              <TabMenu
                v-model="colorActive[color]"
                :model="variantItems"
                :color="color"
              />
            </div>
          </div>
        </div>
      </section>

      <!-- ======================================
           Events
           ====================================== -->

      <section class="docs-section">
        <h2>Events</h2>

        <p>
          Use <code>item-select</code> to respond
          when a navigation item is selected.
        </p>

        <div class="docs-preview">
          <TabMenu
            v-model="eventActive"
            :model="variantItems"
            @item-select="handleItemSelect"
          />

          <div class="docs-event-output">
            {{ lastEvent }}
          </div>
        </div>

        <pre><code>&lt;TabMenu
  v-model="activeTab"
  :model="items"
  @item-select="handleItemSelect"
/&gt;</code></pre>
      </section>
    </template>

    <template #api>
      <!-- ======================================
           Model Structure
           ====================================== -->

      <section class="docs-section">
        <h2>Model Structure</h2>

        <p>
          TabMenu accepts an array of menu item objects.
          Each item should have a unique key.
        </p>

        <pre><code>const items = [
  {
    key: 'dashboard',
    label: 'Dashboard',
    icon: 'home',
  },
  {
    key: 'transactions',
    label: 'Transactions',
    icon: 'chart-line',
  },
  {
    key: 'products',
    label: 'Products',
    icon: 'list',
    disabled: true,
  },
]</code></pre>

        <div class="docs-table-wrapper">
          <table class="docs-table">
            <thead>
              <tr>
                <th>Property</th>
                <th>Type</th>
                <th>Description</th>
              </tr>
            </thead>

            <tbody>
              <tr
                v-for="property in modelProperties"
                :key="property.name"
              >
                <td><code>{{ property.name }}</code></td>
                <td>{{ property.type }}</td>
                <td>{{ property.description }}</td>
              </tr>
            </tbody>
          </table>
        </div>

        <p class="docs-note">
          The <code>to</code> and <code>url</code> fields
          are application metadata. TabMenu does not
          navigate automatically.
        </p>
      </section>

      <!-- ======================================
           Properties
           ====================================== -->

      <section class="docs-section">
        <h2>Properties</h2>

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
              <tr
                v-for="property in properties"
                :key="property.name"
              >
                <td><code>{{ property.name }}</code></td>
                <td>{{ property.type }}</td>
                <td><code>{{ property.default }}</code></td>
                <td>{{ property.description }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <!-- ======================================
           Event Reference
           ====================================== -->

      <section class="docs-section">
        <h2>Event Reference</h2>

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
              <tr
                v-for="event in events"
                :key="event.name"
              >
                <td><code>{{ event.name }}</code></td>
                <td><code>{{ event.payload }}</code></td>
                <td>{{ event.description }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </template>

    <template #accessibility>
      <!-- ======================================
           Keyboard Navigation
           ====================================== -->

      <section class="docs-section">
        <h2>Keyboard Navigation</h2>

        <p>
          TabMenu uses native buttons and supports
          keyboard navigation between enabled items.
        </p>

        <div class="docs-table-wrapper">
          <table class="docs-table">
            <thead>
              <tr>
                <th>Key</th>
                <th>Behaviour</th>
              </tr>
            </thead>

            <tbody>
              <tr>
                <td><code>Tab</code></td>
                <td>Moves focus into or out of the TabMenu.</td>
              </tr>

              <tr>
                <td><code>ArrowRight</code></td>
                <td>Moves focus to the next enabled item.</td>
              </tr>

              <tr>
                <td><code>ArrowLeft</code></td>
                <td>Moves focus to the previous enabled item.</td>
              </tr>

              <tr>
                <td><code>Home</code></td>
                <td>Moves focus to the first enabled item.</td>
              </tr>

              <tr>
                <td><code>End</code></td>
                <td>Moves focus to the last enabled item.</td>
              </tr>

              <tr>
                <td><code>Enter</code> / <code>Space</code></td>
                <td>Activates the focused item.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <!-- ======================================
           Accessibility
           ====================================== -->

      <section class="docs-section">
        <h2>Accessibility</h2>

        <ul class="docs-list">
          <li>
            Uses a native navigation landmark.
          </li>

          <li>
            Each tab is a native button.
          </li>

          <li>
            The active item exposes
            <code>aria-current="page"</code>.
          </li>

          <li>
            Disabled items use native button
            disabled behaviour.
          </li>

          <li>
            Focus indicators use
            <code>--mizu-focus</code>.
          </li>

          <li>
            Horizontal scrolling allows tabs to
            remain accessible on smaller screens.
          </li>
        </ul>
      </section>
    </template>
  </Documentation>
</template>

<style scoped>
/* ==========================================
   MizuUI Documentation - TabMenu
   ========================================== */

.docs-page {
  width: 100%;
  min-width: 0;
  padding-bottom: 4rem;

  color: var(--mizu-text);
}

/* ==========================================
   Sections
   ========================================== */

.docs-section {
  margin: 0;
}

.docs-section + .docs-section {
  margin-top: 4rem;
}

.docs-section h2 {
  margin: 0 0 1.25rem;

  font-size: 1.5rem;
  font-weight: 650;
}

.docs-section h3 {
  margin: 0 0 1rem;

  font-size: 1rem;
  font-weight: 600;
}

.docs-section p {
  margin: 0 0 1.25rem;

  line-height: 1.7;
  color: var(--mizu-text-muted);
}

.docs-section p + p {
  margin-top: 0.75rem;
}

/* ==========================================
   Previews
   ========================================== */

.docs-preview {
  padding: 1.5rem;

  border: 1px solid var(--mizu-border);
  border-radius: 1rem;

  background: color-mix(
    in srgb,
    var(--mizu-surface) 85%,
    transparent
  );
}

/* ==========================================
   Grids
   ========================================== */

.docs-grid {
  display: grid;
  gap: 1.5rem;
}

.docs-grid--two {
  grid-template-columns: repeat(
    2,
    minmax(0, 1fr)
  );
}

.docs-grid--three {
  grid-template-columns: repeat(
    3,
    minmax(0, 1fr)
  );
}

.docs-example {
  min-width: 0;
}

.docs-capitalize {
  text-transform: capitalize;
}

/* ==========================================
   Code
   ========================================== */

.docs-section pre {
  margin: 1.5rem 0 0;

  padding: 1.25rem 1.5rem;

  overflow-x: auto;

  border: 1px solid var(--mizu-border);
  border-radius: 0.875rem;

  background: color-mix(
    in srgb,
    var(--mizu-text) 5%,
    var(--mizu-surface)
  );
}

.docs-section pre code {
  font-family: ui-monospace, SFMono-Regular,
    Menlo, Monaco, Consolas, monospace;

  font-size: 0.875rem;
  line-height: 1.7;

  color: var(--mizu-text);
}

.docs-section p code,
.docs-table code {
  padding: 0.125rem 0.375rem;

  border-radius: 0.375rem;

  background: color-mix(
    in srgb,
    var(--mizu-text) 7%,
    transparent
  );

  font-family: ui-monospace, SFMono-Regular,
    Menlo, Monaco, Consolas, monospace;

  font-size: 0.85em;
  color: var(--mizu-text);
}

/* ==========================================
   Tables
   ========================================== */

.docs-table-wrapper {
  width: 100%;
  overflow-x: auto;

  margin-top: 1.5rem;

  border: 1px solid var(--mizu-border);
  border-radius: 0.875rem;
}

.docs-table {
  width: 100%;
  border-collapse: collapse;

  text-align: left;
}

.docs-table th,
.docs-table td {
  padding: 0.875rem 1rem;

  border-bottom: 1px solid var(--mizu-border);

  font-size: 0.875rem;
  line-height: 1.5;

  vertical-align: top;
}

.docs-table th {
  font-weight: 600;

  background: color-mix(
    in srgb,
    var(--mizu-text) 4%,
    transparent
  );
}

.docs-table tr:last-child td {
  border-bottom: none;
}

/* ==========================================
   Lists
   ========================================== */

.docs-list {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;

  padding-left: 1.5rem;

  line-height: 1.7;
  color: var(--mizu-text-muted);
}

/* ==========================================
   Notes
   ========================================== */

.docs-note {
  margin-top: 1.5rem !important;
  font-size: 0.875rem;
}

/* ==========================================
   Event Output
   ========================================== */

.docs-event-output {
  margin-top: 1.5rem;

  padding: 0.875rem 1rem;

  border: 1px solid var(--mizu-border);
  border-radius: 0.625rem;

  background: color-mix(
    in srgb,
    var(--mizu-text) 4%,
    transparent
  );

  font-family: ui-monospace, SFMono-Regular,
    Menlo, Monaco, Consolas, monospace;

  font-size: 0.8rem;
  color: var(--mizu-text-muted);
}

/* ==========================================
   Responsive
   ========================================== */

@media (max-width: 1100px) {
  .docs-grid--three {
    grid-template-columns: repeat(
      2,
      minmax(0, 1fr)
    );
  }
}

@media (max-width: 700px) {
  .docs-grid--two,
  .docs-grid--three {
    grid-template-columns: 1fr;
  }

  .docs-preview {
    padding: 1rem;
  }

  .docs-section + .docs-section {
    margin-top: 3rem;
  }
}
</style>