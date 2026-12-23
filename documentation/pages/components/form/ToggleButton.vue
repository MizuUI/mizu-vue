<script setup>
import { ref } from 'vue'
import { ToggleButton } from '@/index.js'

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

const sizes = ['sm', 'md', 'lg']

const bold = ref(false)
const following = ref(false)
const disabledOn = ref(true)
const disabledOff = ref(false)

// Icon examples
const favourite = ref(false)
const notifications = ref(false)
const pinned = ref(false)
const liked = ref(false)

const colorValues = ref(
  Object.fromEntries(colors.map((color) => [color, true]))
)

const sizeValues = ref(
  Object.fromEntries(sizes.map((size) => [size, false]))
)
</script>

<template>
  <Documentation title="ToggleButton">
    <template #description>
      <p>
        A button that stays pressed. Built on MizuUI's Button,
        using aria-pressed so assistive technology announces its state.
        Supports optional SVG icons and different labels for each state.
      </p>
    </template>

    <template #examples>
      <!-- Default -->
      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Default Glass</h3>

          <p>
            Off is neutral glass. On is brighter, pressed-in glass.
          </p>
        </div>

        <div class="docs-preview">
          <ToggleButton
            v-model="bold"
            label="Bold"
          />

          <span class="docs-interaction" aria-live="polite">
            On: {{ bold }}
          </span>
        </div>
      </section>

      <!-- On / Off labels -->
      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>On and Off Labels</h3>

          <p>
            Use onLabel and offLabel to change the text with the state.
          </p>
        </div>

        <div class="docs-preview">
          <ToggleButton
            v-model="following"
            on-label="Following"
            off-label="Follow"
            color="mizu"
          />

          <span class="docs-interaction" aria-live="polite">
            On: {{ following }}
          </span>
        </div>
      </section>

      <!-- Icons -->
      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Icons</h3>

          <p>
            ToggleButton supports MizuUI's SVG icons.
            Use icon for a fixed icon, or onIcon and offIcon to change
            the icon with the selected state.
            Icons can also appear on the right or without a text label.
          </p>
        </div>

        <div class="docs-preview">
          <!-- Changing icons -->
          <ToggleButton
            v-model="favourite"
            on-icon="mi mi-star-fill"
            off-icon="mi mi-star"
            on-label="Favourited"
            off-label="Favourite"
            color="amber"
          />

          <!-- Fixed icon -->
          <ToggleButton
            v-model="notifications"
            icon="mi mi-bell"
            label="Notifications"
            color="blue"
          />

          <!-- Right-aligned icon -->
          <ToggleButton
            v-model="pinned"
            icon="mi mi-thumbtack"
            icon-pos="right"
            on-label="Pinned"
            off-label="Pin"
            color="purple"
          />

          <!-- Icon only -->
          <ToggleButton
            v-model="liked"
            on-icon="mi mi-heart-fill"
            off-icon="mi mi-heart"
            color="pink"
            aria-label="Like"
          />
        </div>
      </section>

      <!-- Colours -->
      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Colours</h3>

          <p>
            When on, coloured toggles use a solid fill.
            When off, all toggles use neutral glass.
          </p>
        </div>

        <div class="docs-preview">
          <ToggleButton
            v-for="color in colors"
            :key="color"
            v-model="colorValues[color]"
            :color="color"
            :label="color"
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
          <ToggleButton
            v-for="size in sizes"
            :key="size"
            v-model="sizeValues[size]"
            :size="size"
            :label="size"
            color="blue"
          />
        </div>
      </section>

      <!-- States -->
      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>States</h3>

          <p>
            Disabled toggles cannot be changed.
          </p>
        </div>

        <div class="docs-preview">
          <ToggleButton
            v-model="disabledOn"
            label="Disabled on"
            color="blue"
            disabled
          />

          <ToggleButton
            v-model="disabledOff"
            label="Disabled off"
            disabled
          />
        </div>
      </section>
    </template>

    <template #api>
      <!-- Properties -->
      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Properties</h3>

          <p>
            Available properties for the ToggleButton component.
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
                <td>Boolean</td>
                <td>false</td>
                <td>Pressed state used by v-model</td>
              </tr>

              <tr>
                <td>label</td>
                <td>String</td>
                <td>''</td>
                <td>Text used in both states</td>
              </tr>

              <tr>
                <td>onLabel</td>
                <td>String</td>
                <td>undefined</td>
                <td>Text when on; falls back to label</td>
              </tr>

              <tr>
                <td>offLabel</td>
                <td>String</td>
                <td>undefined</td>
                <td>Text when off; falls back to label</td>
              </tr>

              <tr>
                <td>icon</td>
                <td>String</td>
                <td>''</td>
                <td>
                  Fixed SVG icon used in both states,
                  for example mi mi-bell
                </td>
              </tr>

              <tr>
                <td>onIcon</td>
                <td>String</td>
                <td>undefined</td>
                <td>
                  SVG icon displayed when on;
                  falls back to icon
                </td>
              </tr>

              <tr>
                <td>offIcon</td>
                <td>String</td>
                <td>undefined</td>
                <td>
                  SVG icon displayed when off;
                  falls back to icon
                </td>
              </tr>

              <tr>
                <td>iconPos</td>
                <td>String</td>
                <td>left</td>
                <td>left or right</td>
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
                <td>size</td>
                <td>String</td>
                <td>md</td>
                <td>sm, md or lg</td>
              </tr>

              <tr>
                <td>rounded</td>
                <td>Boolean</td>
                <td>true</td>
                <td>Uses pill-shaped corners</td>
              </tr>

              <tr>
                <td>disabled</td>
                <td>Boolean</td>
                <td>false</td>
                <td>Disables interaction</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </template>
  </Documentation>
</template>