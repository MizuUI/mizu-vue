<script setup>
import { Spinner } from '@/index.js'
import Documentation from '../../../views/Documentation.vue'


/* ==========================================
   MizuUI - Spinner Documentation
   ========================================== */


/* ==========================================
   Variants
   ========================================== */

const variants = [
  {
    label: 'Ring',
    value: 'ring',
    description: 'A smooth circular loading indicator.',
  },
  {
    label: 'Dots',
    value: 'dots',
    description: 'Three softly animated dots.',
  },
  {
    label: 'Pulse',
    value: 'pulse',
    description: 'An expanding pulse with a central core.',
  },
  {
    label: 'Orbit',
    value: 'orbit',
    description: 'A point orbiting around a central core.',
  },
]


/* ==========================================
   Sizes
   ========================================== */

const sizes = [
  { label: 'Small', value: 'sm' },
  { label: 'Medium', value: 'md' },
  { label: 'Large', value: 'lg' },
]


/* ==========================================
   MizuUI Colours

   Matches the shared design tokens exactly.
   ========================================== */

const colours = [
  { label: 'Mizu', value: 'mizu' },
  { label: 'Blue', value: 'blue' },
  { label: 'Green', value: 'green' },
  { label: 'Red', value: 'red' },
  { label: 'Amber', value: 'amber' },
  { label: 'Cyan', value: 'cyan' },
  { label: 'Purple', value: 'purple' },
  { label: 'Gray', value: 'gray' },
  { label: 'Black', value: 'black' },
  { label: 'White', value: 'white' },
  { label: 'Pink', value: 'pink' },
]


/* ==========================================
   Speeds
   ========================================== */

const speeds = [
  { label: 'Slow', value: 'slow' },
  { label: 'Normal', value: 'normal' },
  { label: 'Fast', value: 'fast' },
]


/* ==========================================
   Code Examples
   ========================================== */

const usageCode = `<script setup>
import { Spinner } from '@mizuui/mizu-vue'
<\/script>

<template>
  <Spinner />
</template>`


const variantsCode = `<Spinner variant="ring" />
<Spinner variant="dots" />
<Spinner variant="pulse" />
<Spinner variant="orbit" />`


const glassCode = `<Spinner glass />

<Spinner
  variant="orbit"
  color="mizu"
  glass
/>`


const labelCode = `<Spinner
  label="Loading..."
/>`


const speedCode = `<Spinner speed="slow" />
<Spinner speed="normal" />
<Spinner speed="fast" />`


const colourCode = `<Spinner color="mizu" />
<Spinner color="blue" />
<Spinner color="green" />
<Spinner color="amber" />
<Spinner color="purple" />
<Spinner color="pink" />`


const colouredGlassCode = `<Spinner
  variant="ring"
  color="blue"
  glass
/>

<Spinner
  variant="orbit"
  color="amber"
  glass
/>`
</script>


<template>
  <Documentation title="Spinner">
    <template #description>
      <p>
        Indicate loading and background activity
        using MizuUI's lightweight animated Spinner.
      </p>

      <p>
        Spinner supports four animation variants,
        three sizes, the MizuUI colour palette,
        adjustable speeds and optional frosted-glass styling.
      </p>
    </template>

    <template #examples>
      <!-- ======================================
           Usage
           ====================================== -->

      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Usage</h3>

          <p>
            Import Spinner from MizuUI and use it
            wherever an operation is in progress.
          </p>

          <p>
            The default appearance uses the Ring
            variant with Mizu colouring.
          </p>
        </div>

        <pre class="docs-spinner-code"><code>{{ usageCode }}</code></pre>
      </section>

      <!-- ======================================
           Default
           ====================================== -->

      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Default</h3>

          <p>
            The default spinner uses a smooth
            rotating ring with Mizu's blue-to-purple
            gradient.
          </p>
        </div>

        <div class="docs-preview">
          <div class="docs-spinner-feature">
            <Spinner />
          </div>
        </div>
      </section>

      <!-- ======================================
           Variants
           ====================================== -->

      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Variants</h3>

          <p>
            Choose between Ring, Dots, Pulse and Orbit.
            Each animation is designed to remain clear
            at different sizes.
          </p>
        </div>

        <div class="docs-spinner-grid">
          <div
            v-for="variant in variants"
            :key="variant.value"
            class="docs-spinner-card"
          >
            <div class="docs-spinner-card__visual">
              <Spinner
                :variant="variant.value"
                size="lg"
              />
            </div>

            <h4>{{ variant.label }}</h4>

            <p>{{ variant.description }}</p>
          </div>
        </div>

        <pre class="docs-spinner-code"><code>{{ variantsCode }}</code></pre>
      </section>

      <!-- ======================================
           Sizes
           ====================================== -->

      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Sizes</h3>

          <p>
            Spinner supports small, medium and large
            sizes for different interface contexts.
          </p>
        </div>

        <div class="docs-preview">
          <div class="docs-spinner-row">
            <div
              v-for="size in sizes"
              :key="size.value"
              class="docs-spinner-option"
            >
              <Spinner :size="size.value" />

              <span>{{ size.label }}</span>
            </div>
          </div>
        </div>
      </section>

      <!-- ======================================
           Colours
           ====================================== -->

      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Colours</h3>

          <p>
            Spinner uses MizuUI's shared colour tokens
            rather than severity-based colours.
          </p>

          <p>
            Mizu is the default and uses the signature
            brand gradient. Other colours use their
            corresponding solid palette values.
          </p>
        </div>

        <div class="docs-preview">
          <div class="docs-spinner-colour-grid">
            <div
              v-for="colour in colours"
              :key="colour.value"
              class="docs-spinner-colour"
            >
              <Spinner
                :color="colour.value"
                size="lg"
              />

              <span>{{ colour.label }}</span>
            </div>
          </div>
        </div>

        <pre class="docs-spinner-code"><code>{{ colourCode }}</code></pre>
      </section>

      <!-- ======================================
           Glass
           ====================================== -->

      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Glass</h3>

          <p>
            Enable glass to place the spinner
            inside MizuUI's shared frosted-glass
            material.
          </p>

          <p>
            Glass is independent of the animation
            and colour, allowing any combination.
          </p>
        </div>

        <div class="docs-preview">
          <div class="docs-spinner-row">
            <div
              v-for="variant in variants"
              :key="variant.value"
              class="docs-spinner-option"
            >
              <Spinner
                :variant="variant.value"
                glass
              />

              <span>{{ variant.label }}</span>
            </div>
          </div>
        </div>

        <pre class="docs-spinner-code"><code>{{ glassCode }}</code></pre>
      </section>

      <!-- ======================================
           Glass with Colours
           ====================================== -->

      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Glass with Colours</h3>

          <p>
            Combine the shared frosted-glass material
            with any colour from the MizuUI palette.
          </p>

          <p>
            The spinner adopts the selected colour
            while the glass container retains the
            shared MizuUI material.
          </p>
        </div>

        <div class="docs-preview">
          <div class="docs-spinner-colour-grid">
            <div
              v-for="colour in colours"
              :key="colour.value"
              class="docs-spinner-colour"
            >
              <Spinner
                variant="orbit"
                :color="colour.value"
                glass
              />

              <span>{{ colour.label }}</span>
            </div>
          </div>
        </div>

        <pre class="docs-spinner-code"><code>{{ colouredGlassCode }}</code></pre>
      </section>

      <!-- ======================================
           Animation Speed
           ====================================== -->

      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Animation Speed</h3>

          <p>
            Use speed to control the animation
            duration. Normal is the default.
          </p>
        </div>

        <div class="docs-preview">
          <div class="docs-spinner-row">
            <div
              v-for="speed in speeds"
              :key="speed.value"
              class="docs-spinner-option"
            >
              <Spinner
                variant="ring"
                :speed="speed.value"
              />

              <span>{{ speed.label }}</span>
            </div>
          </div>
        </div>

        <pre class="docs-spinner-code"><code>{{ speedCode }}</code></pre>
      </section>

      <!-- ======================================
           Labels
           ====================================== -->

      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Labels</h3>

          <p>
            Use label to display descriptive text
            beneath the loading indicator.
          </p>

          <p>
            This is useful when an operation may
            take more than a moment to complete.
          </p>
        </div>

        <div class="docs-preview">
          <div class="docs-spinner-row">
            <Spinner
              label="Loading..."
            />

            <Spinner
              variant="dots"
              label="Fetching data..."
            />

            <Spinner
              variant="orbit"
              glass
              label="Please wait..."
            />
          </div>
        </div>

        <pre class="docs-spinner-code"><code>{{ labelCode }}</code></pre>
      </section>
    </template>

    <template #api>
      <!-- ======================================
           Properties
           ====================================== -->

      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Properties</h3>

          <p>
            Available properties for the Spinner component.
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
                <td>variant</td>
                <td>String</td>
                <td>ring</td>
                <td>ring, dots, pulse or orbit</td>
              </tr>

              <tr>
                <td>size</td>
                <td>String</td>
                <td>md</td>
                <td>sm, md or lg</td>
              </tr>

              <tr>
                <td>color</td>
                <td>String</td>
                <td>mizu</td>
                <td>
                  mizu, blue, green, red, amber, cyan,
                  purple, gray, black, white or pink
                </td>
              </tr>

              <tr>
                <td>glass</td>
                <td>Boolean</td>
                <td>false</td>
                <td>Enables the shared frosted-glass appearance</td>
              </tr>

              <tr>
                <td>label</td>
                <td>String</td>
                <td>''</td>
                <td>Optional loading description</td>
              </tr>

              <tr>
                <td>speed</td>
                <td>String</td>
                <td>normal</td>
                <td>slow, normal or fast</td>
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
        <div class="docs-section-heading">
          <h3>Accessibility</h3>

          <p>
            Spinner uses role="status" and provides
            an accessible loading description.
          </p>

          <p>
            The animation respects the user's
            reduced-motion preference.
          </p>

          <p>
            When reduced motion is enabled,
            the indicator remains visible without
            continuous animation.
          </p>
        </div>
      </section>
    </template>
  </Documentation>
</template>


<style scoped>
/* ==========================================
   MizuUI - Spinner Documentation
   ========================================== */


/* ==========================================
   Section Spacing
   ========================================== */

.docs-intro {
  margin-bottom: 3rem;
}


.docs-intro > * + * {
  margin-top: 1rem;
}


.docs-section {
  margin-top: 0;
  margin-bottom: 0;
}


.docs-section + .docs-section {
  margin-top: 3rem;
}


.docs-section-heading {
  margin-bottom: 1.5rem;
}


.docs-section-heading > * {
  margin-top: 0;
  margin-bottom: 0;
}


.docs-section-heading > * + * {
  margin-top: 0.75rem;
}


/* ==========================================
   Preview and Table Spacing
   ========================================== */

.docs-section > .docs-preview {
  margin-top: 1.5rem;
  margin-bottom: 0;
}


.docs-section > .docs-spinner-grid {
  margin-top: 1.5rem;
}


.docs-section > .docs-table-wrapper {
  margin-top: 1.5rem;
}


.docs-section > .docs-spinner-code {
  margin-top: 1.5rem;
}


.docs-section > .docs-spinner-code + .docs-spinner-code {
  margin-top: 1rem;
}


/* ==========================================
   Default Feature
   ========================================== */

.docs-spinner-feature {
  display: flex;
  align-items: center;
  justify-content: center;

  min-height: 8rem;
  width: 100%;
}


/* ==========================================
   Variant Grid
   ========================================== */

.docs-spinner-grid {
  display: grid;
  grid-template-columns:
    repeat(auto-fit, minmax(min(100%, 180px), 1fr));

  gap: 1rem;
  width: 100%;
}


.docs-spinner-card {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.5rem;

  padding: 1.25rem;

  border: 1px solid var(--mizu-glass-border);
  border-radius: 1rem;

  background: var(--mizu-glass-bg);

  text-align: center;
}


.docs-spinner-card__visual {
  display: flex;
  align-items: center;
  justify-content: center;

  min-height: 5rem;
}


.docs-spinner-card h4 {
  margin: 0;

  font-size: 0.95rem;
  font-weight: 600;
  color: var(--mizu-text);
}


.docs-spinner-card p {
  margin: 0;

  font-size: 0.8rem;
  line-height: 1.5;
  color: var(--mizu-text-muted);
}


/* ==========================================
   Rows
   ========================================== */

.docs-spinner-row {
  display: flex;
  align-items: center;
  justify-content: center;
  flex-wrap: wrap;
  gap: 2rem;

  width: 100%;
}


.docs-spinner-option {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 0.75rem;

  min-width: 5rem;

  text-align: center;
}


.docs-spinner-option > span {
  font-size: 0.8rem;
  color: var(--mizu-text-muted);
}


/* ==========================================
   Colour Grid
   ========================================== */

.docs-spinner-colour-grid {
  display: grid;
  grid-template-columns:
    repeat(auto-fit, minmax(min(100%, 110px), 1fr));

  gap: 1.5rem;
  width: 100%;
}


.docs-spinner-colour {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 0.75rem;

  min-height: 7rem;

  text-align: center;
}


.docs-spinner-colour > span {
  font-size: 0.8rem;
  font-weight: 500;
  color: var(--mizu-text-muted);
}


/* ==========================================
   Code Examples
   ========================================== */

.docs-spinner-code {
  display: block;

  width: 100%;
  margin: 0;
  padding: 1rem 1.25rem;

  overflow-x: auto;
  box-sizing: border-box;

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


.docs-spinner-code code {
  font: inherit;
}


/* ==========================================
   Responsive Spacing
   ========================================== */

@media (max-width: 640px) {
  .docs-intro {
    margin-bottom: 2rem;
  }

  .docs-section + .docs-section {
    margin-top: 2.5rem;
  }

  .docs-section-heading {
    margin-bottom: 1.25rem;
  }

  .docs-spinner-row {
    gap: 1.5rem;
  }

  .docs-spinner-code {
    padding: 0.875rem 1rem;
  }
}
</style>