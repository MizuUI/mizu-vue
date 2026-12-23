<script setup>
import { ref } from 'vue'
import { SplitButton } from '@/index.js'

import Documentation from '../../../views/Documentation.vue'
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

const variants = ['glass', 'solid', 'outlined', 'text']
const sizes = ['sm', 'md', 'lg']

const lastAction = ref('No action selected')

// Developer-defined menu actions
const actions = [
  {
    id: 'save-as',
    label: 'Save as',
    icon: 'mi mi-file',
    description: 'Save a copy with a different name',
  },
  {
    id: 'save-close',
    label: 'Save and close',
    icon: 'mi mi-check',
    description: 'Save changes and close the record',
  },
  {
    separator: true,
  },
  {
    id: 'export',
    label: 'Export',
    icon: 'mi mi-download',
  },
  {
    id: 'discard',
    label: 'Discard changes',
    icon: 'mi mi-trash',
    disabled: true,
  },
]

// Demonstrates custom application data
const customerActions = [
  {
    id: 'view',
    label: 'View customer',
    icon: 'mi mi-eye',
    customerId: 12345,
  },
  {
    id: 'edit',
    label: 'Edit customer',
    icon: 'mi mi-pencil',
    customerId: 12345,
  },
  {
    separator: true,
  },
  {
    id: 'delete',
    label: 'Delete customer',
    icon: 'mi mi-trash',
    customerId: 12345,
  },
]

function handleMainClick(action) {
  lastAction.value = `Main action: ${action}`
}

function handleItemSelect(item) {
  lastAction.value = `Menu action: ${item.label} (${item.id})`

  if (item.customerId) {
    lastAction.value += ` | Customer ID: ${item.customerId}`
  }
}
</script>

<template>
  <Documentation title="SplitButton">
    <template #description>
      <p>
        A combined action button with a dropdown menu.
        The main button performs the primary action, while the
        dropdown displays developer-defined actions.
        Supports MizuUI's glass styling, colours and SVG icons.
      </p>
    </template>

    <template #examples>
      <!-- Default -->
      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Default Glass</h3>

          <p>
            The main button performs an action immediately.
            The dropdown arrow opens a menu of additional actions.
          </p>
        </div>

        <div class="docs-preview">
          <SplitButton
            label="Save"
            icon="mi mi-save"
            :model="actions"
            @click="handleMainClick('Save')"
            @item-select="handleItemSelect"
          />
        </div>
      </section>

      <!-- Shape -->
      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Shape</h3>

          <p>
            Choose between pill-shaped and softly rounded SplitButtons,
            matching Button's shape options.
          </p>
        </div>

        <div class="docs-preview">
          <SplitButton
            label="Rounded"
            color="blue"
            :model="actions"
            @click="handleMainClick('Rounded')"
            @item-select="handleItemSelect"
          />

          <SplitButton
            label="Square"
            color="blue"
            :rounded="false"
            :model="actions"
            @click="handleMainClick('Square')"
            @item-select="handleItemSelect"
          />

          <SplitButton
            label="Square Mizu"
            icon="mi mi-save"
            color="mizu"
            variant="solid"
            :rounded="false"
            :model="actions"
            @click="handleMainClick('Square Mizu')"
            @item-select="handleItemSelect"
          />
        </div>
      </section>

      <!-- Developer-defined actions -->
      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Developer-defined Actions</h3>

          <p>
            Menu items can contain custom properties such as record IDs.
            Selecting an item returns the complete original object.
          </p>
        </div>

        <div class="docs-preview">
          <SplitButton
            label="Customer"
            icon="mi mi-user"
            color="blue"
            :model="customerActions"
            @click="handleMainClick('Open customer')"
            @item-select="handleItemSelect"
          />
        </div>
      </section>

      <!-- Icons -->
      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Icons</h3>

          <p>
            The main button and menu items support MizuUI's SVG icons.
            Use iconPos to place the main icon on the right.
          </p>
        </div>

        <div class="docs-preview">
          <SplitButton
            label="Save"
            icon="mi mi-save"
            color="mizu"
            variant="solid"
            :model="actions"
            @click="handleMainClick('Save')"
            @item-select="handleItemSelect"
          />

          <SplitButton
            label="Export"
            icon="mi mi-download"
            icon-pos="right"
            color="green"
            :model="actions"
            @click="handleMainClick('Export')"
            @item-select="handleItemSelect"
          />
        </div>
      </section>

      <!-- Colours -->
      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Colours</h3>

          <p>
            Glass is the default. Optional colours affect both buttons
            and the dropdown menu highlights.
          </p>
        </div>

        <div class="docs-preview">
          <SplitButton
            v-for="color in colors"
            :key="color"
            :label="color"
            :color="color"
            :model="actions"
            @click="handleMainClick(color)"
            @item-select="handleItemSelect"
          />
        </div>
      </section>

      <!-- Variants -->
      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Variants</h3>

          <p>
            Choose between glass, solid, outlined and text appearances.
          </p>
        </div>

        <div class="docs-preview">
          <SplitButton
            v-for="variant in variants"
            :key="variant"
            :label="variant"
            :variant="variant"
            color="mizu"
            :model="actions"
            @click="handleMainClick(variant)"
            @item-select="handleItemSelect"
          />
        </div>
      </section>

      <!-- Sizes -->
      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Sizes</h3>

          <p>
            The same three sizes as Button.
          </p>
        </div>

        <div class="docs-preview">
          <SplitButton
            v-for="size in sizes"
            :key="size"
            :label="size"
            :size="size"
            color="blue"
            :model="actions"
            @click="handleMainClick(size)"
            @item-select="handleItemSelect"
          />
        </div>
      </section>

      <!-- Disabled -->
      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>States</h3>

          <p>
            Disabled SplitButtons cannot perform actions or open menus.
            Individual menu items can also be disabled.
          </p>
        </div>

        <div class="docs-preview">
          <SplitButton
            label="Disabled"
            icon="mi mi-lock"
            color="gray"
            :model="actions"
            disabled
          />
        </div>
      </section>

      <!-- Interaction -->
      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Interaction</h3>

          <p>
            The main button emits click. Menu items emit item-select,
            returning the complete original item object.
          </p>
        </div>

        <div class="docs-preview">
          <span class="docs-interaction" aria-live="polite">
            {{ lastAction }}
          </span>
        </div>
      </section>
    </template>

    <template #api>
      <!-- Properties -->
      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Properties</h3>

          <p>
            Available properties for the SplitButton component.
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
                <td>label</td>
                <td>String</td>
                <td>''</td>
                <td>Main button text</td>
              </tr>

              <tr>
                <td>icon</td>
                <td>String</td>
                <td>''</td>
                <td>Main button SVG icon, e.g. mi mi-save</td>
              </tr>

              <tr>
                <td>iconPos</td>
                <td>String</td>
                <td>left</td>
                <td>left or right</td>
              </tr>

              <tr>
                <td>model</td>
                <td>Array</td>
                <td>[]</td>
                <td>Developer-defined menu items</td>
              </tr>

              <tr>
                <td>color</td>
                <td>String</td>
                <td>glass</td>
                <td>
                  glass, mizu, blue, green, red, amber, cyan,
                  purple, gray, black, white or pink
                </td>
              </tr>

              <tr>
                <td>variant</td>
                <td>String</td>
                <td>glass</td>
                <td>glass, solid, outlined or text</td>
              </tr>

              <tr>
                <td>size</td>
                <td>String</td>
                <td>md</td>
                <td>sm, md or lg</td>
              </tr>

              <tr>
                <td>rounded</td>
                <td>Boolean</td>
                <td>true</td>
                <td>
                  Uses pill-shaped corners. Set to false for a
                  rectangle with softly rounded corners.
                </td>
              </tr>

              <tr>
                <td>disabled</td>
                <td>Boolean</td>
                <td>false</td>
                <td>Disables both buttons</td>
              </tr>

              <tr>
                <td>type</td>
                <td>String</td>
                <td>button</td>
                <td>button, submit or reset</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <!-- Events -->
      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Events</h3>

          <p>
            Events emitted by SplitButton.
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
                <td>click</td>
                <td>MouseEvent</td>
                <td>Emitted when the primary button is clicked</td>
              </tr>

              <tr>
                <td>item-select</td>
                <td>Object</td>
                <td>Returns the complete selected menu item</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </template>
  </Documentation>
</template>