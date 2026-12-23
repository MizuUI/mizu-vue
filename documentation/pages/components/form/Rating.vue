<script setup>
import { ref } from 'vue'
import { Rating } from '@/index.js'
import Documentation from '../../../views/Documentation.vue'


/* ==========================================
   MizuUI - Rating Documentation
   ========================================== */


/* ==========================================
   Interactive Examples
   ========================================== */

const rating = ref(3)
const glassRating = ref(4)
const mizuGlassRating = ref(3)
const clearableRating = ref(4)
const fixedRating = ref(3)
const tenStarRating = ref(7)
const colouredRating = ref(4)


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

   Matches the shared design tokens.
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
   Events
   ========================================== */

const lastAction = ref('No rating selected yet')


function handleChange(value) {
  lastAction.value = `Rating changed to ${value}`
}


/* ==========================================
   Code Examples
   ========================================== */

const usageCode = `<script setup>
import { ref } from 'vue'
import { Rating } from '@mizuui/mizu-vue'

const rating = ref(3)
<\/script>

<template>
  <Rating v-model="rating" />
</template>`


const glassCode = `<Rating
  v-model="rating"
  glass
/>`


const mizuGlassCode = `<Rating
  v-model="rating"
  color="mizu"
  glass
/>`


const readonlyCode = `<Rating
  :model-value="4"
  readonly
/>`


const clearableCode = `<Rating
  v-model="rating"
  clearable
/>`


const colourCode = `<Rating color="mizu" :model-value="4" readonly />
<Rating color="blue" :model-value="4" readonly />
<Rating color="amber" :model-value="4" readonly />
<Rating color="purple" :model-value="4" readonly />`


const colouredGlassCode = `<Rating
  v-model="rating"
  color="purple"
  glass
/>`


const customCode = `<Rating
  v-model="rating"
  :stars="10"
/>`


const iconsCode = `<Rating
  v-model="rating"
  icon="heart"
  icon-fill="heart-fill"
  color="red"
/>`
</script>


<template>
  <Documentation title="Rating">
    <template #description>
      <p>
        Capture and display ratings using MizuUI's
        lightweight, accessible Rating component.
      </p>

      <p>
        Rating uses the mi-star and mi-star-fill icons
        by default, with support for different sizes,
        the shared MizuUI colour palette, frosted glass
        and interaction states.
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
            Use v-model to bind the selected rating.
            Five stars are displayed by default.
          </p>

          <p>
            Amber is the default colour, providing
            the familiar appearance of a star rating
            using MizuUI's shared design tokens.
          </p>
        </div>

        <pre class="docs-rating-code"><code>{{ usageCode }}</code></pre>
      </section>

      <!-- ======================================
           Default
           ====================================== -->

      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Default</h3>

          <p>
            Click a star to select a rating.
            Hover over the stars to preview the selection.
          </p>
        </div>

        <div class="docs-preview">
          <div class="docs-rating-example">
            <Rating
              v-model="rating"
              @change="handleChange"
            />

            <span class="docs-rating-value">
              {{ rating }} / 5
            </span>
          </div>
        </div>
      </section>

      <!-- ======================================
           Glass
           ====================================== -->

      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Glass</h3>

          <p>
            Enable glass to display the rating inside
            MizuUI's signature frosted-glass material.
          </p>

          <p>
            The glass appearance uses the shared
            mizu-glass styling, keeping it consistent
            with other MizuUI components.
          </p>
        </div>

        <div class="docs-preview">
          <div class="docs-rating-stack">
            <div class="docs-rating-row">
              <span class="docs-rating-label">
                Default Glass
              </span>

              <Rating
                v-model="glassRating"
                glass
              />
            </div>

            <div class="docs-rating-row">
              <span class="docs-rating-label">
                Mizu Glass
              </span>

              <Rating
                v-model="mizuGlassRating"
                color="mizu"
                glass
              />
            </div>

            <div class="docs-rating-row">
              <span class="docs-rating-label">
                Read Only
              </span>

              <Rating
                :model-value="4"
                readonly
                glass
              />
            </div>
          </div>
        </div>

        <pre class="docs-rating-code"><code>{{ glassCode }}</code></pre>

        <pre class="docs-rating-code"><code>{{ mizuGlassCode }}</code></pre>
      </section>

      <!-- ======================================
           Sizes
           ====================================== -->

      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Sizes</h3>

          <p>
            Rating is available in three sizes:
            small, medium and large.
          </p>
        </div>

        <div class="docs-preview">
          <div class="docs-rating-stack">
            <div
              v-for="size in sizes"
              :key="size.value"
              class="docs-rating-row"
            >
              <span class="docs-rating-label">
                {{ size.label }}
              </span>

              <Rating
                :model-value="4"
                :size="size.value"
                readonly
              />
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
            Rating uses the same eleven named colours
            as the rest of MizuUI.
          </p>

          <p>
            Amber is the default. Use color to select
            another colour from the shared design tokens.
          </p>

          <p>
            The Mizu colour uses the solid
            --mizu-mizu token rather than the
            brand gradient.
          </p>
        </div>

        <div class="docs-preview">
          <div class="docs-rating-colour-grid">
            <div
              v-for="colour in colours"
              :key="colour.value"
              class="docs-rating-colour"
            >
              <span class="docs-rating-colour__label">
                {{ colour.label }}
              </span>

              <Rating
                :model-value="4"
                :color="colour.value"
                readonly
              />
            </div>
          </div>
        </div>

        <pre class="docs-rating-code"><code>{{ colourCode }}</code></pre>
      </section>

      <!-- ======================================
           Glass with Colours
           ====================================== -->

      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Glass with Colours</h3>

          <p>
            Combine glass with any colour from
            the MizuUI palette.
          </p>

          <p>
            The stars adopt the selected colour
            while the container retains the shared
            frosted-glass material.
          </p>
        </div>

        <div class="docs-preview">
          <div class="docs-rating-colour-grid">
            <div
              v-for="colour in colours"
              :key="colour.value"
              class="docs-rating-colour"
            >
              <span class="docs-rating-colour__label">
                {{ colour.label }}
              </span>

              <Rating
                :model-value="4"
                :color="colour.value"
                readonly
                glass
              />
            </div>
          </div>
        </div>

        <pre class="docs-rating-code"><code>{{ colouredGlassCode }}</code></pre>
      </section>

      <!-- ======================================
           Read Only
           ====================================== -->

      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Read Only</h3>

          <p>
            Set readonly to display a rating without
            allowing users to change it.
          </p>

          <p>
            This is useful for reviews, dashboards,
            tables and summary information.
          </p>
        </div>

        <div class="docs-preview">
          <div class="docs-rating-example">
            <Rating
              :model-value="4"
              readonly
            />

            <span class="docs-rating-value">
              4 / 5
            </span>
          </div>
        </div>

        <pre class="docs-rating-code"><code>{{ readonlyCode }}</code></pre>
      </section>

      <!-- ======================================
           Disabled
           ====================================== -->

      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Disabled</h3>

          <p>
            Set disabled to prevent interaction
            and display a visually muted rating.
          </p>
        </div>

        <div class="docs-preview">
          <div class="docs-rating-example">
            <Rating
              :model-value="3"
              disabled
            />
          </div>
        </div>
      </section>

      <!-- ======================================
           Clearable
           ====================================== -->

      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Clearable</h3>

          <p>
            When clearable is enabled, clicking the
            currently selected star resets the rating
            to zero.
          </p>

          <p>
            Clearable is enabled by default.
          </p>
        </div>

        <div class="docs-preview">
          <div class="docs-rating-example">
            <Rating
              v-model="clearableRating"
              clearable
            />

            <span class="docs-rating-value">
              {{ clearableRating }} / 5
            </span>
          </div>
        </div>

        <pre class="docs-rating-code"><code>{{ clearableCode }}</code></pre>
      </section>

      <!-- ======================================
           Not Clearable
           ====================================== -->

      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Not Clearable</h3>

          <p>
            Set clearable to false when a selected
            rating must remain selected until another
            value is chosen.
          </p>
        </div>

        <div class="docs-preview">
          <div class="docs-rating-example">
            <Rating
              v-model="fixedRating"
              :clearable="false"
            />

            <span class="docs-rating-value">
              {{ fixedRating }} / 5
            </span>
          </div>
        </div>
      </section>

      <!-- ======================================
           Custom Star Count
           ====================================== -->

      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Custom Star Count</h3>

          <p>
            Use stars to change the number of available
            rating positions.
          </p>

          <p>
            The default is five, but values between
            1 and 20 are supported.
          </p>
        </div>

        <div class="docs-preview">
          <div class="docs-rating-example">
            <Rating
              v-model="tenStarRating"
              :stars="10"
            />

            <span class="docs-rating-value">
              {{ tenStarRating }} / 10
            </span>
          </div>
        </div>

        <pre class="docs-rating-code"><code>{{ customCode }}</code></pre>
      </section>

      <!-- ======================================
           Custom Icons
           ====================================== -->

      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Custom Icons</h3>

          <p>
            Rating uses mi-star and mi-star-fill by default.
            Use icon and iconFill to specify alternative
            icons from the MizuUI icon collection.
          </p>

          <p>
            The following example uses heart icons
            with the shared red colour token.
          </p>
        </div>

        <div class="docs-preview">
          <div class="docs-rating-example">
            <Rating
              v-model="colouredRating"
              icon="heart"
              icon-fill="heart-fill"
              color="red"
            />
          </div>
        </div>

        <pre class="docs-rating-code"><code>{{ iconsCode }}</code></pre>
      </section>

      <!-- ======================================
           Interaction
           ====================================== -->

      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Interaction</h3>

          <p>
            Rating emits a change event whenever
            the selected value changes.
          </p>
        </div>

        <div class="docs-preview">
          <span
            class="docs-interaction"
            role="status"
            aria-live="polite"
          >
            {{ lastAction }}
          </span>
        </div>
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
            Available properties for the Rating component.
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
                <td>Number</td>
                <td>0</td>
                <td>Selected rating value</td>
              </tr>

              <tr>
                <td>stars</td>
                <td>Number</td>
                <td>5</td>
                <td>Number of rating positions, from 1 to 20</td>
              </tr>

              <tr>
                <td>readonly</td>
                <td>Boolean</td>
                <td>false</td>
                <td>Prevents changes to the rating</td>
              </tr>

              <tr>
                <td>disabled</td>
                <td>Boolean</td>
                <td>false</td>
                <td>Disables interaction and reduces opacity</td>
              </tr>

              <tr>
                <td>clearable</td>
                <td>Boolean</td>
                <td>true</td>
                <td>Allows the selected rating to be cleared</td>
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
                <td>amber</td>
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
                <td>icon</td>
                <td>String</td>
                <td>star</td>
                <td>Icon used for empty positions</td>
              </tr>

              <tr>
                <td>iconFill</td>
                <td>String</td>
                <td>star-fill</td>
                <td>Icon used for filled positions</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <!-- ======================================
           Events
           ====================================== -->

      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Events</h3>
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
                <td>update:modelValue</td>
                <td>Number</td>
                <td>Emitted when the rating changes</td>
              </tr>

              <tr>
                <td>change</td>
                <td>Number</td>
                <td>Emitted after a new rating is selected</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </template>

    <template #accessibility>
      <!-- ======================================
           Keyboard
           ====================================== -->

      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Keyboard</h3>

          <p>
            Interactive ratings support keyboard
            navigation and selection.
          </p>
        </div>

        <div class="docs-table-wrapper">
          <table class="docs-table">
            <thead>
              <tr>
                <th>Key</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              <tr>
                <td>Tab</td>
                <td>Focus the rating control</td>
              </tr>

              <tr>
                <td>Arrow Right / Up</td>
                <td>Increase rating</td>
              </tr>

              <tr>
                <td>Arrow Left / Down</td>
                <td>Decrease rating</td>
              </tr>

              <tr>
                <td>Home</td>
                <td>Reset rating to zero</td>
              </tr>

              <tr>
                <td>End</td>
                <td>Select maximum rating</td>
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
   MizuUI - Rating Documentation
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


.docs-section > .docs-table-wrapper {
  margin-top: 1.5rem;
}


.docs-section > .docs-rating-code {
  margin-top: 1.5rem;
}


.docs-section > .docs-rating-code + .docs-rating-code {
  margin-top: 1rem;
}


/* ==========================================
   Rating Examples
   ========================================== */

.docs-rating-example {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 1rem;
}


.docs-rating-stack {
  display: flex;
  flex-direction: column;
  gap: 1.25rem;

  width: 100%;
}


.docs-rating-row {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 1.5rem;
}


.docs-rating-label {
  min-width: 7rem;

  font-size: 0.875rem;
  font-weight: 500;
  color: var(--mizu-text-muted);
}


/* ==========================================
   Colour Grid
   ========================================== */

.docs-rating-colour-grid {
  display: grid;
  grid-template-columns:
    repeat(auto-fit, minmax(min(100%, 180px), 1fr));

  gap: 1.5rem;
  width: 100%;
}


.docs-rating-colour {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 0.75rem;

  min-width: 0;
}


.docs-rating-colour__label {
  font-size: 0.85rem;
  font-weight: 500;
  color: var(--mizu-text-muted);
}


/* ==========================================
   Rating Value
   ========================================== */

.docs-rating-value {
  padding: 0.35rem 0.75rem;

  border: 1px solid var(--mizu-glass-border);
  border-radius: 9999px;

  background: var(--mizu-glass-bg);

  font-size: 0.8rem;
  font-weight: 600;
  font-variant-numeric: tabular-nums;
  color: var(--mizu-text);
}


/* ==========================================
   Code Examples
   ========================================== */

.docs-rating-code {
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


.docs-rating-code code {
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

  .docs-rating-code {
    padding: 0.875rem 1rem;
  }

  .docs-rating-row {
    gap: 1rem;
  }
}
</style>
