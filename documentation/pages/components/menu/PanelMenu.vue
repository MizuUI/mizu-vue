<script setup>
import { computed, ref } from 'vue'
import { PanelMenu } from '@/index.js'

import Documentation from '../../../views/Documentation.vue'
/* ==========================================
   MizuUI Documentation - PanelMenu
   ========================================== */

/* ==========================================
   Basic Example
   ========================================== */

const basicExpanded = ref(['components'])

const basicItems = [
  {
    key: 'getting-started',
    label: 'Getting Started',
    icon: 'home',
    items: [
      {
        key: 'introduction',
        label: 'Introduction',
      },
      {
        key: 'installation',
        label: 'Installation',
      },
    ],
  },
  {
    key: 'components',
    label: 'Components',
    icon: 'box',
    items: [
      {
        key: 'button',
        label: 'Button',
      },
      {
        key: 'input',
        label: 'Input',
      },
      {
        key: 'select',
        label: 'Select',
      },
    ],
  },
]

const basicActive = ref('button')

function handleBasicSelect({ key }) {
  basicActive.value = key
}

/* ==========================================
   Nested Example
   ========================================== */

const nestedExpanded = ref([
  'navigation',
  'forms',
])

const nestedActive = ref('input')

const nestedItems = [
  {
    key: 'navigation',
    label: 'Components',
    icon: 'box',
    items: [
      {
        key: 'forms',
        label: 'Form Controls',
        items: [
          {
            key: 'input',
            label: 'Input',
            icon: 'edit',
          },
          {
            key: 'select',
            label: 'Select',
            icon: 'list',
          },
          {
            key: 'checkbox',
            label: 'Checkbox',
            icon: 'check-square',
          },
        ],
      },
      {
        key: 'layout',
        label: 'Layout',
        items: [
          {
            key: 'card',
            label: 'Card',
          },
          {
            key: 'panel',
            label: 'Panel',
          },
          {
            key: 'fieldset',
            label: 'Fieldset',
          },
        ],
      },
    ],
  },
]

function handleNestedSelect({ key }) {
  nestedActive.value = key
}

/* ==========================================
   Multiple Expansion
   ========================================== */

const multipleExpanded = ref([
  'account',
  'settings',
])

const multipleItems = [
  {
    key: 'account',
    label: 'Account',
    icon: 'user',
    items: [
      {
        key: 'profile',
        label: 'Profile',
      },
      {
        key: 'preferences',
        label: 'Preferences',
      },
    ],
  },
  {
    key: 'settings',
    label: 'Settings',
    icon: 'cog',
    items: [
      {
        key: 'general',
        label: 'General',
      },
      {
        key: 'security',
        label: 'Security',
      },
    ],
  },
  {
    key: 'support',
    label: 'Support',
    icon: 'question-circle',
    items: [
      {
        key: 'help',
        label: 'Help Centre',
      },
      {
        key: 'contact',
        label: 'Contact',
      },
    ],
  },
]

/* ==========================================
   Disabled Example
   ========================================== */

const disabledExpanded = ref(['management'])

const disabledItems = [
  {
    key: 'management',
    label: 'Management',
    icon: 'cog',
    items: [
      {
        key: 'users',
        label: 'Users',
      },
      {
        key: 'roles',
        label: 'Roles',
        disabled: true,
      },
      {
        key: 'permissions',
        label: 'Permissions',
        disabled: true,
      },
    ],
  },
  {
    key: 'reports',
    label: 'Reports',
    icon: 'chart-bar',
    disabled: true,
    items: [
      {
        key: 'analytics',
        label: 'Analytics',
      },
    ],
  },
]

/* ==========================================
   Variants
   ========================================== */

const variantItems = [
  {
    key: 'general',
    label: 'General',
    icon: 'cog',
    items: [
      {
        key: 'overview',
        label: 'Overview',
      },
      {
        key: 'preferences',
        label: 'Preferences',
      },
    ],
  },
  {
    key: 'security',
    label: 'Security',
    icon: 'lock',
    items: [
      {
        key: 'access',
        label: 'Access',
      },
      {
        key: 'permissions',
        label: 'Permissions',
      },
    ],
  },
]

const glassExpanded = ref(['general'])
const solidExpanded = ref(['general'])

const glassActive = ref('overview')
const solidActive = ref('overview')

/* ==========================================
   Sizes
   ========================================== */

const sizes = [
  'sm',
  'md',
  'lg',
]

const sizeExpanded = ref({
  sm: ['general'],
  md: ['general'],
  lg: ['general'],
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

const colorExpanded = ref(
  Object.fromEntries(
    colors.map((color) => [
      color,
      ['general'],
    ])
  )
)

/* ==========================================
   Events
   ========================================== */

const eventExpanded = ref(['actions'])

const eventItems = [
  {
    key: 'actions',
    label: 'Actions',
    icon: 'bolt',
    items: [
      {
        key: 'create',
        label: 'Create',
      },
      {
        key: 'edit',
        label: 'Edit',
      },
      {
        key: 'delete',
        label: 'Delete',
      },
    ],
  },
]

const lastEvent = ref('No event yet')

function handleItemSelect({ item, key }) {
  lastEvent.value =
    `Selected: ${item.label} (${key})`
}

function handleGroupToggle({ item, expanded }) {
  lastEvent.value =
    `${item.label}: ${expanded ? 'expanded' : 'collapsed'}`
}

/* ==========================================
   API
   ========================================== */

const properties = [
  {
    name: 'model',
    type: 'Array',
    default: '[]',
    description: 'Hierarchical collection of menu items.',
  },
  {
    name: 'activeKey',
    type: 'String | Number',
    default: 'null',
    description: 'Key of the currently active navigation item.',
  },
  {
    name: 'expandedKeys',
    type: 'Array',
    default: '[]',
    description: 'Keys of expanded navigation groups.',
  },
  {
    name: 'multiple',
    type: 'Boolean',
    default: 'true',
    description: 'Allows multiple groups to remain expanded.',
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
    description: 'Disables interaction with the entire menu.',
  },
  {
    name: 'ariaLabel',
    type: 'String',
    default: "'Navigation'",
    description: 'Accessible label for the navigation landmark.',
  },
]

const events = [
  {
    name: 'update:expandedKeys',
    payload: 'Array',
    description: 'Emitted when expanded groups change.',
  },
  {
    name: 'item-select',
    payload: '{ item, key, originalEvent }',
    description: 'Emitted when a navigation item is selected.',
  },
  {
    name: 'group-toggle',
    payload: '{ item, key, expanded }',
    description: 'Emitted when a group expands or collapses.',
  },
]

const modelProperties = [
  {
    name: 'key',
    type: 'String | Number',
    description: 'Unique identifier for the menu item.',
  },
  {
    name: 'label',
    type: 'String',
    description: 'Visible item text.',
  },
  {
    name: 'icon',
    type: 'String',
    description: 'Optional MizuUI icon name.',
  },
  {
    name: 'items',
    type: 'Array',
    description: 'Child menu items. Makes the item expandable.',
  },
  {
    name: 'disabled',
    type: 'Boolean',
    description: 'Disables the item or group.',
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
  {
    name: 'command',
    type: 'Function',
    description: 'Callback executed when a leaf item is selected.',
  },
]

/* ==========================================
   Display Helpers
   ========================================== */

const title = computed(() => 'PanelMenu')
</script>

<template>
  <Documentation :title="title">
    <template #description>
      <p>
        PanelMenu is a hierarchical navigation component
        that organises related menu items into expandable
        and collapsible groups.
      </p>

      <p>
        It supports nested navigation, active-item
        highlighting, optional icons and controlled
        expansion state.
      </p>

      <p>
        PanelMenu does not depend on Vue Router.
        Applications can handle navigation through
        its events or item commands.
      </p>
    </template>

    <template #examples>
      <!-- ======================================
           Import
           ====================================== -->

      <section class="docs-section">
        <h2>Import</h2>

        <pre><code>import { PanelMenu } from '@mizuui/mizu-vue'</code></pre>
      </section>

      <!-- ======================================
           Basic
           ====================================== -->

      <section class="docs-section">
        <h2>Basic</h2>

        <p>
          Provide a hierarchical model containing
          navigation groups and items.
        </p>

        <div class="docs-preview">
          <div class="docs-menu-example">
            <PanelMenu
              v-model:expandedKeys="basicExpanded"
              :model="basicItems"
              :active-key="basicActive"
              @item-select="handleBasicSelect"
            />
          </div>
        </div>

        <pre><code>&lt;PanelMenu
  v-model:expandedKeys="expandedKeys"
  :model="items"
  active-key="button"
/&gt;</code></pre>
      </section>

      <!-- ======================================
           Nested Groups
           ====================================== -->

      <section class="docs-section">
        <h2>Nested Groups</h2>

        <p>
          Menu items can contain further groups,
          allowing navigation to be organised into
          multiple levels.
        </p>

        <div class="docs-preview">
          <div class="docs-menu-example">
            <PanelMenu
              v-model:expandedKeys="nestedExpanded"
              :model="nestedItems"
              :active-key="nestedActive"
              @item-select="handleNestedSelect"
            />
          </div>
        </div>

        <p class="docs-note">
          Explicit keys are recommended for every item,
          particularly when the model changes dynamically.
        </p>
      </section>

      <!-- ======================================
           Multiple Expansion
           ====================================== -->

      <section class="docs-section">
        <h2>Multiple Expansion</h2>

        <p>
          By default, multiple groups can remain expanded
          simultaneously.
        </p>

        <div class="docs-preview">
          <div class="docs-menu-example">
            <PanelMenu
              v-model:expandedKeys="multipleExpanded"
              :model="multipleItems"
              multiple
            />
          </div>
        </div>

        <pre><code>&lt;PanelMenu
  v-model:expandedKeys="expandedKeys"
  :model="items"
  multiple
/&gt;</code></pre>

        <p>
          Set <code>:multiple="false"</code> to allow
          only one expanded group at a time.
        </p>
      </section>

      <!-- ======================================
           Active Item
           ====================================== -->

      <section class="docs-section">
        <h2>Active Item</h2>

        <p>
          Use <code>activeKey</code> to highlight the
          currently selected navigation item.
        </p>

        <p>
          PanelMenu automatically expands the parent
          groups of the active item.
        </p>

        <div class="docs-preview">
          <div class="docs-menu-example">
            <PanelMenu
              :model="nestedItems"
              :active-key="nestedActive"
              v-model:expandedKeys="nestedExpanded"
              @item-select="handleNestedSelect"
            />
          </div>
        </div>

        <pre><code>&lt;PanelMenu
  :model="items"
  :active-key="activeKey"
  @item-select="({ key }) =&gt; activeKey = key"
/&gt;</code></pre>
      </section>

      <!-- ======================================
           Disabled
           ====================================== -->

      <section class="docs-section">
        <h2>Disabled Items</h2>

        <p>
          Individual items and groups can be disabled
          using the <code>disabled</code> model property.
        </p>

        <div class="docs-preview">
          <div class="docs-menu-example">
            <PanelMenu
              v-model:expandedKeys="disabledExpanded"
              :model="disabledItems"
            />
          </div>
        </div>
      </section>

      <!-- ======================================
           Variants
           ====================================== -->

      <section class="docs-section">
        <h2>Variants</h2>

        <p>
          PanelMenu supports glass and solid appearances.
          Both use MizuUI design tokens.
        </p>

        <div class="docs-grid docs-grid--two">
          <div class="docs-example">
            <h3>Glass</h3>

            <div class="docs-preview">
              <PanelMenu
                v-model:expandedKeys="glassExpanded"
                :model="variantItems"
                :active-key="glassActive"
                variant="glass"
                @item-select="({ key }) => glassActive = key"
              />
            </div>
          </div>

          <div class="docs-example">
            <h3>Solid</h3>

            <div class="docs-preview">
              <PanelMenu
                v-model:expandedKeys="solidExpanded"
                :model="variantItems"
                :active-key="solidActive"
                variant="solid"
                @item-select="({ key }) => solidActive = key"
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
          Three sizes are available: small, medium
          and large.
        </p>

        <div class="docs-grid docs-grid--three">
          <div
            v-for="size in sizes"
            :key="size"
            class="docs-example"
          >
            <h3>{{ size.toUpperCase() }}</h3>

            <div class="docs-preview">
              <PanelMenu
                v-model:expandedKeys="sizeExpanded[size]"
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
          PanelMenu supports all eleven official
          MizuUI colours.
        </p>

        <p>
          The colour controls active-item backgrounds,
          borders and hover states.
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
              <PanelMenu
                v-model:expandedKeys="colorExpanded[color]"
                :model="variantItems"
                active-key="overview"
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
          PanelMenu emits events when items are
          selected or groups are toggled.
        </p>

        <div class="docs-preview">
          <div class="docs-menu-example">
            <PanelMenu
              v-model:expandedKeys="eventExpanded"
              :model="eventItems"
              @item-select="handleItemSelect"
              @group-toggle="handleGroupToggle"
            />

            <div class="docs-event-output">
              {{ lastEvent }}
            </div>
          </div>
        </div>
      </section>
    </template>

    <template #api>
      <!-- ======================================
           Model Structure
           ====================================== -->

      <section class="docs-section">
        <h2>Model Structure</h2>

        <p>
          The model is an array of menu item objects.
          Items containing a non-empty <code>items</code>
          array become expandable groups.
        </p>

        <pre><code>const items = [
  {
    key: 'components',
    label: 'Components',
    icon: 'box',
    items: [
      {
        key: 'forms',
        label: 'Forms',
        items: [
          {
            key: 'input',
            label: 'Input',
            to: '/components/input',
          },
        ],
      },
    ],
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
          are application metadata. PanelMenu does not
          automatically navigate to these destinations.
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
                <td>
                  <code>{{ property.name }}</code>
                </td>

                <td>{{ property.type }}</td>

                <td>
                  <code>{{ property.default }}</code>
                </td>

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
                <td>
                  <code>{{ event.name }}</code>
                </td>

                <td>
                  <code>{{ event.payload }}</code>
                </td>

                <td>{{ event.description }}</td>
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
        <h2>Accessibility</h2>

        <ul class="docs-list">
          <li>
            Uses a native navigation landmark.
          </li>

          <li>
            Expandable groups use native buttons
            with <code>aria-expanded</code>.
          </li>

          <li>
            Active navigation items expose
            <code>aria-current="page"</code>.
          </li>

          <li>
            Disabled items use native button
            disabled behaviour.
          </li>

          <li>
            Enter and Space activate focused items.
          </li>

          <li>
            Left and Right arrow keys collapse
            and expand focused groups.
          </li>

          <li>
            Focus indicators use the shared
            <code>--mizu-focus</code> token.
          </li>
        </ul>
      </section>
    </template>
  </Documentation>
</template>

<style scoped>
/* ==========================================
   MizuUI Documentation - PanelMenu
   ========================================== */

.docs-page {
  width: 100%;
  min-width: 0;
  padding-bottom: 4rem;

  color: var(--mizu-text);
}

/* ==========================================
   Sections

   Generous spacing between documentation
   sections is intentional.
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

.docs-menu-example {
  width: 100%;
  max-width: 360px;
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