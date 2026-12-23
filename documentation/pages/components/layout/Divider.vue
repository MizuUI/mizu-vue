<script setup>
import { Button, Divider } from '@/index.js'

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
</script>

<template>
  <Documentation title="Divider">
    <template #description>
      <p>
        A native hr with MizuUI's glass styling: a crisp line with
        feathered ends and a soft glow above and below.
        Horizontal dividers also support labels and SVG icons.
      </p>
    </template>

    <template #examples>
      <!-- Default -->
      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Default Glass</h3>

          <p>
            A subtle etched-glass line that fades out before the edges.
          </p>
        </div>

        <div class="docs-preview">
          <div class="docs-divider-content">
            <p>Customer details are shown above the divider.</p>

            <Divider />

            <p>Order history is shown below the divider.</p>
          </div>
        </div>
      </section>

      <!-- Label -->
      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Label</h3>

          <p>
            Add a short label to the centre of a horizontal divider.
          </p>
        </div>

        <div class="docs-preview">
          <div class="docs-divider-content">
            <Button
              label="Sign in with Microsoft"
              color="mizu"
              variant="solid"
              block
            />

            <Divider label="or" />

            <Button
              label="Sign in with email"
              block
            />
          </div>
        </div>
      </section>

      <!-- Icons -->
      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Icons</h3>

          <p>
            Horizontal dividers can display an SVG icon on its own
            or alongside a label. Use the same mi mi-* icon names
            as Button.
          </p>
        </div>

        <div class="docs-preview">
          <div class="docs-divider-content">
            <!-- Icon only -->
            <Divider icon="mi mi-star" />

            <!-- Icon with label -->
            <Divider
              icon="mi mi-lock"
              label="Secure area"
            />

            <!-- Coloured icon -->
            <Divider
              icon="mi mi-heart"
              label="Favourites"
              color="pink"
            />

            <!-- Mizu gradient -->
            <Divider
              icon="mi mi-sparkles"
              label="Featured"
              color="mizu"
            />

            <!-- Blue -->
            <Divider
              icon="mi mi-info-circle"
              label="Information"
              color="blue"
            />
          </div>
        </div>
      </section>

      <!-- Colours -->
      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Colours</h3>

          <p>
            Colour tints the line, its glow and the label.
            Mizu uses the brand gradient.
          </p>
        </div>

        <div class="docs-preview">
          <div class="docs-divider-content">
            <Divider
              v-for="color in colors"
              :key="color"
              :color="color"
              :label="color"
            />
          </div>
        </div>
      </section>

      <!-- Vertical -->
      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Vertical</h3>

          <p>
            Separate groups of actions in a row, such as a toolbar.
            Vertical dividers stretch to the height of their container.
            Icons and labels are only supported on horizontal dividers.
          </p>
        </div>

        <div class="docs-preview">
          <div class="docs-divider-toolbar">
            <Button label="Save" size="sm" color="blue" />
            <Button label="Save as" size="sm" />

            <Divider orientation="vertical" />

            <Button label="Undo" size="sm" />
            <Button label="Redo" size="sm" />

            <Divider orientation="vertical" color="mizu" />

            <Button label="Delete" size="sm" color="red" />
          </div>
        </div>
      </section>
    </template>

    <template #api>
      <!-- Properties -->
      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Properties</h3>

          <p>
            Available properties for the Divider component.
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
                <td>
                  Optional centred label; horizontal only.
                  A default slot is also supported.
                </td>
              </tr>

              <tr>
                <td>icon</td>
                <td>String</td>
                <td>''</td>
                <td>
                  Optional SVG icon from MizuUI's icon set,
                  for example mi mi-star. Horizontal only.
                </td>
              </tr>

              <tr>
                <td>orientation</td>
                <td>String</td>
                <td>horizontal</td>
                <td>horizontal or vertical</td>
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
            </tbody>
          </table>
        </div>
      </section>
    </template>
  </Documentation>
</template>

<style scoped>
.docs-divider-content {
  width: 100%;
  max-width: 520px;
}

.docs-divider-content p {
  margin: 0;
  font-size: 14px;
  color: var(--mizu-text);
}

.docs-divider-toolbar {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 6px;
  min-height: 40px;
}
</style>