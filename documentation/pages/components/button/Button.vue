<script setup>
import { ref } from 'vue'
import { Button } from '@/index.js'
import Documentation from '../../../views/Documentation.vue'

/* ==========================================
   MizuUI - Button Documentation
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

const variants = ['glass', 'solid', 'outlined', 'text']
const sizes = ['sm', 'md', 'lg']

/* ==========================================
   Effects
   ========================================== */

const effects = [
  {
    label: 'None',
    ripple: false,
    sheen: false,
    lift: false,
  },
  {
    label: 'Ripple',
    ripple: true,
    sheen: false,
    lift: false,
  },
  {
    label: 'Sheen',
    ripple: false,
    sheen: true,
    lift: false,
  },
  {
    label: 'Lift',
    ripple: false,
    sheen: false,
    lift: true,
  },
  {
    label: 'Ripple + Sheen',
    ripple: true,
    sheen: true,
    lift: false,
  },
  {
    label: 'Ripple + Lift',
    ripple: true,
    sheen: false,
    lift: true,
  },
  {
    label: 'Sheen + Lift',
    ripple: false,
    sheen: true,
    lift: true,
  },
  {
    label: 'All Effects',
    ripple: true,
    sheen: true,
    lift: true,
  },
]

/* ==========================================
   Interaction
   ========================================== */

const lastAction = ref('No button clicked yet')

function handleClick(color, variant) {
  lastAction.value = `${color} / ${variant}`
}

/* ==========================================
   Usage Example
   ========================================== */

const usageCode = `<script setup>
import { Button } from '@mizuui/mizu-vue'
import '@mizuui/mizu-vue/styles.css'

function save() {
  // Perform save logic here.
}
<\/script>

<template>
  <Button
    label="Save"
    icon="mi mi-save"
    color="mizu"
    variant="solid"
    @click="save"
  />
</template>`
</script>

<template>
  <Documentation title="Button">
    <template #description>
      <p>
        A versatile button component featuring MizuUI's
        signature frosted-glass styling, eleven optional colours,
        four appearance variants, icons and optional interaction effects.
      </p>
    </template>

    <template #examples>
      <!-- Usage -->
      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Usage</h3>

          <p>
            Import Button from MizuUI and include the stylesheet once,
            usually in main.js.
          </p>
        </div>

        <pre class="docs-button-code"><code>{{ usageCode }}</code></pre>
      </section>

      <!-- Default Glass -->
      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Default Glass</h3>

          <p>
            Buttons use MizuUI's signature frosted-glass appearance
            when no colour or variant is specified.
            Both color and variant default to glass.
          </p>
        </div>

        <div class="docs-preview">
          <Button
            label="glass"
            @click="handleClick('glass', 'glass')"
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

      <!-- Icons -->
      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Icons</h3>

          <p>
            Add an icon from the MizuUI icon set, for example mi mi-save.
            Use iconPos to place it on the right.
            Icon-only buttons must have an aria-label.
          </p>
        </div>

        <div class="docs-preview">
          <Button
            icon="mi mi-save"
            label="Save"
            color="blue"
            variant="solid"
            @click="handleClick('blue', 'icon left')"
          />

          <Button
            icon="mi mi-arrow-right"
            icon-pos="right"
            label="Next"
            @click="handleClick('glass', 'icon right')"
          />

          <Button
            icon="mi mi-star"
            label="Favourite"
            color="mizu"
            variant="outlined"
            @click="handleClick('mizu', 'outlined icon')"
          />

          <Button
            icon="mi mi-trash"
            color="red"
            aria-label="Delete"
            @click="handleClick('red', 'icon only')"
          />

          <Button
            icon="mi mi-star"
            color="mizu"
            variant="solid"
            aria-label="Favourite"
            @click="handleClick('mizu', 'icon only')"
          />
        </div>
      </section>

      <!-- Colours -->
      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Colours</h3>

          <p>
            Eleven optional colours are available, including MizuUI's
            signature cyan-to-violet brand colour.
            Glass is the default colour and appearance.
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
            Every variant supports Glass and all eleven colours.
            The Mizu solid variant includes the signature brand gradient.
          </p>

          <p>
            Glass is the default colour.
            For solid, outlined and text variants, it uses the
            standard MizuUI gray token rather than a coloured tint.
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
                label="glass"
                color="glass"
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

      <!-- Effects -->
      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Effects</h3>

          <p>
            Ripple, sheen and lift can be enabled independently
            or combined. All effects are disabled by default
            and respect reduced-motion accessibility preferences.
          </p>

          <p>
            Try each combination to see how the effects
            change the button's behaviour.
          </p>
        </div>

        <div class="docs-preview">
          <Button
            v-for="effect in effects"
            :key="effect.label"
            :label="effect.label"
            color="blue"
            variant="solid"
            :ripple="effect.ripple"
            :sheen="effect.sheen"
            :lift="effect.lift"
            @click="handleClick('blue', effect.label)"
          />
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
            The result below updates when an example button is clicked.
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
    </template>

    <template #api>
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
                <td>icon</td>
                <td>String</td>
                <td>''</td>
                <td>Icon from the MizuUI icon set, e.g. mi mi-save</td>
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
                  glass, mizu, blue, green, red, amber,
                  cyan, purple, gray, black, white or pink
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
                <td>Uses pill-shaped corners when enabled</td>
              </tr>

              <tr>
                <td>ripple</td>
                <td>Boolean</td>
                <td>false</td>
                <td>Enables a ripple effect when pressed</td>
              </tr>

              <tr>
                <td>sheen</td>
                <td>Boolean</td>
                <td>false</td>
                <td>Enables a sweeping light reflection on hover</td>
              </tr>

              <tr>
                <td>lift</td>
                <td>Boolean</td>
                <td>false</td>
                <td>Raises the button slightly on hover</td>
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
                <td>loading</td>
                <td>Boolean</td>
                <td>false</td>
                <td>Shows a spinner and ignores clicks, for example while submitting</td>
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
    </template>
  </Documentation>
</template>

<style scoped>
/* ==========================================
   Button Documentation - Code Example
   ========================================== */

.docs-button-code {
  width: 100%;
  margin: 0;
  padding: 1rem 1.25rem;

  overflow-x: auto;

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

.docs-button-code code {
  font: inherit;
}
</style>