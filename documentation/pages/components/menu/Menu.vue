<script setup>
import { ref } from 'vue'
import { Menu } from '@/index.js'

import Documentation from '../../../views/Documentation.vue'
/* ==========================================
   MizuUI Documentation - Menu
   ========================================== */

/* ==========================================
   Basic Inline Menu
   ========================================== */

const basicItems = [
  {
    id: 'dashboard',
    label: 'Dashboard',
    icon: 'home',
  },
  {
    id: 'products',
    label: 'Products',
    icon: 'list',
  },
  {
    id: 'settings',
    label: 'Settings',
    icon: 'cog',
  },
]

/* ==========================================
   Popup Menu
   ========================================== */

const popupMenu = ref(null)

const popupItems = [
  {
    id: 'profile',
    label: 'My Profile',
    icon: 'user',
  },
  {
    id: 'preferences',
    label: 'Preferences',
    icon: 'cog',
  },
  {
    id: 'divider',
    separator: true,
  },
  {
    id: 'signout',
    label: 'Sign Out',
    icon: 'sign-out',
  },
]

const popupSelection = ref('No action selected')

function togglePopup(event) {
  popupMenu.value?.toggle({ event })
}

function handlePopupSelect(item) {
  popupSelection.value = `Selected: ${item.label}`
}

/* ==========================================
   Icons
   ========================================== */

const iconItems = [
  {
    id: 'new',
    label: 'New Document',
    icon: 'file',
  },
  {
    id: 'edit',
    label: 'Edit Document',
    icon: 'edit',
  },
  {
    id: 'copy',
    label: 'Duplicate',
    icon: 'copy',
  },
  {
    id: 'delete',
    label: 'Delete',
    icon: 'trash',
  },
]

/* ==========================================
   Descriptions
   ========================================== */

const descriptionItems = [
  {
    id: 'account',
    label: 'Account Settings',
    description: 'Manage your personal information.',
    icon: 'user',
  },
  {
    id: 'notifications',
    label: 'Notifications',
    description: 'Configure notification preferences.',
    icon: 'bell',
  },
  {
    id: 'security',
    label: 'Security',
    description: 'Manage access and authentication.',
    icon: 'lock',
  },
]

/* ==========================================
   Separators
   ========================================== */

const separatorItems = [
  {
    id: 'view',
    label: 'View',
    icon: 'eye',
  },
  {
    id: 'edit',
    label: 'Edit',
    icon: 'edit',
  },
  {
    id: 'separator-1',
    separator: true,
  },
  {
    id: 'download',
    label: 'Download',
    icon: 'download',
  },
  {
    id: 'share',
    label: 'Share',
    icon: 'share',
  },
  {
    id: 'separator-2',
    separator: true,
  },
  {
    id: 'delete',
    label: 'Delete',
    icon: 'trash',
  },
]

/* ==========================================
   Disabled Items
   ========================================== */

const disabledItems = [
  {
    id: 'open',
    label: 'Open',
    icon: 'folder-open',
  },
  {
    id: 'rename',
    label: 'Rename',
    icon: 'edit',
  },
  {
    id: 'archive',
    label: 'Archive',
    icon: 'archive',
    disabled: true,
  },
  {
    id: 'delete',
    label: 'Delete',
    icon: 'trash',
    disabled: true,
  },
]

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

const colorItems = [
  {
    id: 'overview',
    label: 'Overview',
    icon: 'home',
  },
  {
    id: 'details',
    label: 'Details',
    icon: 'info-circle',
  },
  {
    id: 'settings',
    label: 'Settings',
    icon: 'cog',
  },
]

/* ==========================================
   Commands
   ========================================== */

const commandResult = ref('No command executed')

const commandItems = [
  {
    id: 'create',
    label: 'Create',
    icon: 'plus',
    command: () => {
      commandResult.value = 'Create command executed'
    },
  },
  {
    id: 'refresh',
    label: 'Refresh',
    icon: 'refresh',
    command: () => {
      commandResult.value = 'Refresh command executed'
    },
  },
  {
    id: 'save',
    label: 'Save',
    icon: 'save',
    command: () => {
      commandResult.value = 'Save command executed'
    },
  },
]

/* ==========================================
   Events
   ========================================== */

const eventResult = ref('No event yet')

function handleItemSelect(item) {
  eventResult.value = `Selected: ${item.label}`
}

/* ==========================================
   Properties
   ========================================== */

const properties = [
  {
    name: 'model',
    type: 'Array',
    default: '[]',
    description: 'Collection of menu items and separators.',
  },
  {
    name: 'popup',
    type: 'Boolean',
    default: 'true',
    description:
      'Displays the menu as a floating popup. Set false for an inline menu.',
  },
  {
    name: 'color',
    type: 'String',
    default: "'glass'",
    description:
      'Menu accent colour. Supports glass and the 11 MizuUI colours.',
  },
  {
    name: 'disabled',
    type: 'Boolean',
    default: 'false',
    description: 'Disables interaction with the entire menu.',
  },
]

/* ==========================================
   Model Properties
   ========================================== */

const modelProperties = [
  {
    name: 'id',
    type: 'String | Number',
    description:
      'Optional stable identifier used as the rendered item key.',
  },
  {
    name: 'label',
    type: 'String',
    description: 'Visible menu item label.',
  },
  {
    name: 'icon',
    type: 'String',
    description: 'Optional MizuUI icon name.',
  },
  {
    name: 'description',
    type: 'String',
    description: 'Supporting text displayed below the label.',
  },
  {
    name: 'separator',
    type: 'Boolean',
    description: 'Renders a separator instead of an action.',
  },
  {
    name: 'disabled',
    type: 'Boolean',
    description: 'Disables an individual menu item.',
  },
  {
    name: 'command',
    type: 'Function',
    description:
      'Optional callback executed when the item is selected.',
  },
]

/* ==========================================
   Methods
   ========================================== */

const methods = [
  {
    name: 'show(options)',
    description:
      'Opens the popup menu using the supplied positioning options.',
  },
  {
    name: 'hide()',
    description:
      'Closes the popup menu and restores focus according to usePopover.',
  },
  {
    name: 'toggle(options)',
    description:
      'Opens or closes the popup menu.',
  },
]

/* ==========================================
   Events Reference
   ========================================== */

const events = [
  {
    name: 'item-select',
    payload: 'item',
    description:
      'Emitted when an enabled menu item is selected. Receives the original item object.',
  },
]

/* ==========================================
   Keyboard Reference
   ========================================== */

const keyboard = [
  {
    key: 'ArrowDown',
    description: 'Moves focus to the next enabled item.',
  },
  {
    key: 'ArrowUp',
    description: 'Moves focus to the previous enabled item.',
  },
  {
    key: 'Home',
    description: 'Moves focus to the first enabled item.',
  },
  {
    key: 'End',
    description: 'Moves focus to the last enabled item.',
  },
  {
    key: 'Enter / Space',
    description: 'Activates the focused item.',
  },
  {
    key: 'Escape',
    description: 'Closes the popup menu.',
  },
  {
    key: 'Tab',
    description: 'Allows focus to leave the menu and closes the popup.',
  },
]
</script>

<template>
  <Documentation title="Menu">
    <template #description>
      <p>
        Menu displays a collection of actions in a
        compact vertical list.
      </p>

      <p>
        It supports popup and inline modes, optional
        icons, descriptions, separators, disabled
        items and custom commands.
      </p>

      <p>
        Unlike PanelMenu, Menu does not provide
        hierarchical navigation. It is designed
        for flat collections of actions.
      </p>
    </template>

    <template #examples>
      <!-- ======================================
           Import
           ====================================== -->

      <section class="docs-section">
        <h2>Import</h2>

        <pre><code>import { Menu } from '@mizuui/mizu-vue'</code></pre>
      </section>

      <!-- ======================================
           Basic
           ====================================== -->

      <section class="docs-section">
        <h2>Basic</h2>

        <p>
          Set <code>popup</code> to
          <code>false</code> to display an inline
          menu that remains visible.
        </p>

        <div class="docs-preview">
          <div class="docs-menu-example">
            <Menu
              :model="basicItems"
              :popup="false"
            />
          </div>
        </div>

        <pre><code>&lt;Menu
  :model="items"
  :popup="false"
/&gt;</code></pre>
      </section>

      <!-- ======================================
           Popup
           ====================================== -->

      <section class="docs-section">
        <h2>Popup</h2>

        <p>
          By default, Menu operates as a popup.
          Use its exposed <code>toggle()</code>
          method to open or close it.
        </p>

        <div class="docs-preview">
          <button
            type="button"
            class="docs-action-button"
            aria-label="Open popup menu"
            @click="togglePopup"
          >
            Open Menu
          </button>

          <Menu
            ref="popupMenu"
            :model="popupItems"
            @item-select="handlePopupSelect"
          />

          <div class="docs-event-output">
            {{ popupSelection }}
          </div>
        </div>

        <pre><code>&lt;script setup&gt;
import { ref } from 'vue'
import { Menu } from '@mizuui/mizu-vue'

const menu = ref(null)

const items = [
  { label: 'Profile', icon: 'user' },
  { label: 'Settings', icon: 'cog' },
]

function toggleMenu(event) {
  menu.value?.toggle({ event })
}
&lt;/script&gt;

&lt;template&gt;
  &lt;button @click="toggleMenu"&gt;
    Open Menu
  &lt;/button&gt;

  &lt;Menu ref="menu" :model="items" /&gt;
&lt;/template&gt;</code></pre>

        <p class="docs-note">
          Popup positioning and outside-click behaviour
          are managed by MizuUI's usePopover composable.
        </p>
      </section>

      <!-- ======================================
           Icons
           ====================================== -->

      <section class="docs-section">
        <h2>Icons</h2>

        <p>
          Add an <code>icon</code> property to
          display an icon before the item label.
        </p>

        <div class="docs-preview">
          <div class="docs-menu-example">
            <Menu
              :model="iconItems"
              :popup="false"
            />
          </div>
        </div>
      </section>

      <!-- ======================================
           Descriptions
           ====================================== -->

      <section class="docs-section">
        <h2>Descriptions</h2>

        <p>
          Menu items can include supporting text
          using the <code>description</code>
          property.
        </p>

        <div class="docs-preview">
          <div class="docs-menu-example">
            <Menu
              :model="descriptionItems"
              :popup="false"
            />
          </div>
        </div>
      </section>

      <!-- ======================================
           Separators
           ====================================== -->

      <section class="docs-section">
        <h2>Separators</h2>

        <p>
          Use <code>separator: true</code> to
          divide related actions into groups.
        </p>

        <div class="docs-preview">
          <div class="docs-menu-example">
            <Menu
              :model="separatorItems"
              :popup="false"
            />
          </div>
        </div>

        <pre><code>const items = [
  { label: 'Edit', icon: 'edit' },
  { label: 'Copy', icon: 'copy' },
  { separator: true },
  { label: 'Delete', icon: 'trash' },
]</code></pre>
      </section>

      <!-- ======================================
           Disabled
           ====================================== -->

      <section class="docs-section">
        <h2>Disabled Items</h2>

        <p>
          Set <code>disabled: true</code> on an
          individual item to prevent selection.
        </p>

        <div class="docs-preview">
          <div class="docs-menu-example">
            <Menu
              :model="disabledItems"
              :popup="false"
            />
          </div>
        </div>
      </section>

      <!-- ======================================
           Colours
           ====================================== -->

      <section class="docs-section">
        <h2>Colours</h2>

        <p>
          Menu supports the neutral glass appearance
          and all eleven official MizuUI colours.
        </p>

        <p>
          The colour controls the highlight
          applied to hovered and active items.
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
              <Menu
                :model="colorItems"
                :popup="false"
                :color="color"
              />
            </div>
          </div>
        </div>
      </section>

      <!-- ======================================
           Commands
           ====================================== -->

      <section class="docs-section">
        <h2>Commands</h2>

        <p>
          Each item can define a
          <code>command</code> callback that
          executes when selected.
        </p>

        <div class="docs-preview">
          <div class="docs-menu-example">
            <Menu
              :model="commandItems"
              :popup="false"
            />

            <div class="docs-event-output">
              {{ commandResult }}
            </div>
          </div>
        </div>

        <pre><code>const items = [
  {
    label: 'Refresh',
    icon: 'refresh',
    command: () => {
      refreshData()
    },
  },
]</code></pre>
      </section>

      <!-- ======================================
           Events
           ====================================== -->

      <section class="docs-section">
        <h2>Events</h2>

        <p>
          The <code>item-select</code> event
          provides the complete original menu
          item object.
        </p>

        <div class="docs-preview">
          <div class="docs-menu-example">
            <Menu
              :model="basicItems"
              :popup="false"
              @item-select="handleItemSelect"
            />

            <div class="docs-event-output">
              {{ eventResult }}
            </div>
          </div>
        </div>

        <pre><code>&lt;Menu
  :model="items"
  :popup="false"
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
          The model is an array of menu item
          objects.
        </p>

        <pre><code>const items = [
  {
    id: 'profile',
    label: 'Profile',
    icon: 'user',
    description: 'Manage your account.',
  },
  {
    id: 'separator',
    separator: true,
  },
  {
    id: 'delete',
    label: 'Delete',
    icon: 'trash',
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
                <td>
                  <code>{{ property.name }}</code>
                </td>

                <td>{{ property.type }}</td>
                <td>{{ property.description }}</td>
              </tr>
            </tbody>
          </table>
        </div>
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
           Events Reference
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

      <!-- ======================================
           Methods
           ====================================== -->

      <section class="docs-section">
        <h2>Methods</h2>

        <p>
          Popup Menu exposes methods that can
          be called through a Vue template ref.
        </p>

        <div class="docs-table-wrapper">
          <table class="docs-table">
            <thead>
              <tr>
                <th>Method</th>
                <th>Description</th>
              </tr>
            </thead>

            <tbody>
              <tr
                v-for="method in methods"
                :key="method.name"
              >
                <td>
                  <code>{{ method.name }}</code>
                </td>

                <td>{{ method.description }}</td>
              </tr>
            </tbody>
          </table>
        </div>

        <p class="docs-note">
          The component also exposes the
          <code>isOpen</code> reactive state.
        </p>
      </section>
    </template>

    <template #accessibility>
      <!-- ======================================
           Keyboard Navigation
           ====================================== -->

      <section class="docs-section">
        <h2>Keyboard Navigation</h2>

        <p>
          Menu supports keyboard navigation
          between enabled items.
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
              <tr
                v-for="entry in keyboard"
                :key="entry.key"
              >
                <td>
                  <code>{{ entry.key }}</code>
                </td>

                <td>{{ entry.description }}</td>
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
            The menu container uses
            <code>role="menu"</code>.
          </li>

          <li>
            Menu actions use native buttons with
            <code>role="menuitem"</code>.
          </li>

          <li>
            Separators use
            <code>role="separator"</code>.
          </li>

          <li>
            Disabled actions use native button
            disabled behaviour.
          </li>

          <li>
            Popup menus support Escape to close.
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
   MizuUI Documentation - Menu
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

.docs-menu-example {
  width: 100%;
  max-width: 360px;
}

/* ==========================================
   Action Button
   ========================================== */

.docs-action-button {
  padding: 0.75rem 1.25rem;

  border: 1px solid var(--mizu-border);
  border-radius: 0.625rem;

  background: var(--mizu-glass-bg);
  color: var(--mizu-text);

  font-family: inherit;
  font-size: 0.875rem;
  font-weight: 600;

  cursor: pointer;
}

.docs-action-button:hover {
  background: var(--mizu-glass-bg-hover);
}

.docs-action-button:focus-visible {
  outline: 2px solid var(--mizu-focus);
  outline-offset: 2px;
}

/* ==========================================
   Grids
   ========================================== */

.docs-grid {
  display: grid;
  gap: 1.5rem;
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