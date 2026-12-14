<script setup>
import { ref } from 'vue'
import { Button } from '../../src/index.js'

const colors = [
  'blue',
  'green',
  'red',
  'amber',
  'cyan',
  'purple',
  'gray',
]

const variants = ['glass', 'solid', 'outlined', 'text']
const sizes = ['sm', 'md', 'lg']

const lastAction = ref('No button clicked yet')

function handleClick(color, variant) {
  lastAction.value = `${color} / ${variant}`
}
</script>

<template>
  <!-- Introduction -->
  <section class="docs-intro">
    <div class="docs-breadcrumb">
      Components / Button
    </div>

    <h2>Button</h2>

    <p>
      A versatile button component featuring MizuUI's
      signature frosted-glass styling, seven colours
      and four appearance variants.
    </p>
  </section>

  <!-- Default -->
  <section class="docs-section">
    <div class="docs-section-heading">
      <h3>Default Glass</h3>

      <p>
        Buttons use MizuUI's signature glass appearance
        when no colour or variant is specified.
      </p>
    </div>

    <div class="docs-preview">
      <Button
        label="Glass"
        @click="handleClick('glass', 'default')"
      />

      <Button
        label="Disabled"
        disabled
      />
    </div>
  </section>

  <!-- Shape -->
  <section class="docs-section">
    <div class="docs-section-heading">
      <h3>Shape</h3>

      <p>
        Choose between pill-shaped and softly rounded buttons.
      </p>
    </div>

    <div class="docs-preview">
      <Button
        label="Rounded"
        color="blue"
      />

      <Button
        label="Square"
        color="blue"
        :rounded="false"
      />
    </div>
  </section>

  <!-- Colours -->
  <section class="docs-section">
    <div class="docs-section-heading">
      <h3>Colours</h3>

      <p>
        Seven optional colours are available.
        Glass is the default appearance.
      </p>
    </div>

    <div class="docs-preview">
      <Button
        v-for="color in colors"
        :key="color"
        :label="color"
        :color="color"
        @click="handleClick(color, 'glass')"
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

    <div class="docs-variants">
      <div
        v-for="variant in variants"
        :key="variant"
        class="docs-variant"
      >
        <h4>{{ variant }}</h4>

        <div class="docs-preview">
          <Button
            v-if="variant === 'glass'"
            label="Glass"
            :variant="variant"
            @click="handleClick('glass', variant)"
          />

          <Button
            v-for="color in colors"
            :key="color"
            :label="color"
            :color="color"
            :variant="variant"
            @click="handleClick(color, variant)"
          />
        </div>
      </div>
    </div>
  </section>

  <!-- Sizes -->
  <section class="docs-section">
    <div class="docs-section-heading">
      <h3>Sizes</h3>

      <p>
        Three sizes are available to suit different interfaces.
      </p>
    </div>

    <div class="docs-preview">
      <Button
        v-for="size in sizes"
        :key="size"
        :label="size"
        :size="size"
        color="blue"
        @click="handleClick('blue', size)"
      />
    </div>
  </section>

  <!-- Interaction -->
  <section class="docs-section">
    <div class="docs-section-heading">
      <h3>Interaction</h3>

      <p>
        Buttons emit a standard click event.
      </p>
    </div>

    <div class="docs-preview">
      <span
        class="docs-interaction"
        aria-live="polite"
      >
        Last clicked: {{ lastAction }}
      </span>
    </div>
  </section>

  <!-- Properties -->
  <section class="docs-section">
    <div class="docs-section-heading">
      <h3>Properties</h3>

      <p>
        Available properties for the Button component.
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
            <td>Button text</td>
          </tr>

          <tr>
            <td>color</td>
            <td>String</td>
            <td>''</td>
            <td>Optional button colour</td>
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
            <td>Uses pill-shaped corners</td>
          </tr>

          <tr>
            <td>disabled</td>
            <td>Boolean</td>
            <td>false</td>
            <td>Disables interaction</td>
          </tr>

          <tr>
            <td>block</td>
            <td>Boolean</td>
            <td>false</td>
            <td>Full-width button</td>
          </tr>

          <tr>
            <td>type</td>
            <td>String</td>
            <td>button</td>
            <td>Native HTML button type</td>
          </tr>
        </tbody>
      </table>
    </div>
  </section>
</template>