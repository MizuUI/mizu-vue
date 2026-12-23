<script setup>
import { Tag } from '@/index.js'

import Documentation from '../../../views/Documentation.vue'
/* ==========================================
   MizuUI - Tag Documentation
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

const statuses = [
  { label: 'Active', color: 'green' },
  { label: 'Pending', color: 'amber' },
  { label: 'Overdue', color: 'red' },
  { label: 'Approved', color: 'blue' },
  { label: 'Draft', color: 'gray' },
  { label: 'New', color: 'mizu' },
]
</script>

<template>
  <Documentation title="Tag">
    <template #description>
      <p>
        Tag is a lightweight, display-only component for
        highlighting statuses, categories and short pieces
        of information.
      </p>

      <p>
        It uses MizuUI's neutral frosted-glass appearance
        by default, with optional colours featuring subtle
        tinted backgrounds and stronger matching text.
      </p>
    </template>

    <template #examples>
      <!-- Default -->
      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Default Glass</h3>

          <p>
            Tags use neutral frosted glass by default.
            No colour property is required.
          </p>
        </div>

        <div class="docs-preview">
          <Tag label="Default" />
          <Tag label="Draft" />
          <Tag label="Unassigned" />
        </div>
      </section>

      <!-- Colours -->
      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Colours</h3>

          <p>
            Tags support MizuUI's existing colour palette.
            Each colour uses a soft translucent background
            with stronger, colour-matched text.
          </p>

          <p>
            The Mizu colour uses the signature cyan-to-purple
            brand gradient.
          </p>
        </div>

        <div class="docs-preview">
          <Tag
            v-for="color in colors"
            :key="color"
            :label="color"
            :color="color"
          />
        </div>
      </section>

      <!-- Status Examples -->
      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Status Examples</h3>

          <p>
            Tags are useful for displaying business statuses
            without requiring additional interaction.
          </p>
        </div>

        <div class="docs-preview">
          <Tag
            v-for="status in statuses"
            :key="status.label"
            :label="status.label"
            :color="status.color"
          />
        </div>
      </section>

      <!-- Label and Slot -->
      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Label and Slot</h3>

          <p>
            Use the label property for simple text.
            The default slot can also provide the content.
          </p>
        </div>

        <div class="docs-preview">
          <Tag label="Using label" color="blue" />

          <Tag color="purple">
            Using slot
          </Tag>

          <Tag color="green">
            Completed
          </Tag>
        </div>
      </section>
    </template>

    <template #api>
      <!-- Properties -->
      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Properties</h3>

          <p>
            Available properties for the Tag component.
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
                <td>Text displayed inside the tag</td>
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