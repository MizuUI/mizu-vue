<script setup>
import { Skeleton } from '@/index.js'
import Documentation from '../../../views/Documentation.vue'


/* ==========================================
   MizuUI - Skeleton Documentation
   ========================================== */


/* ==========================================
   Variants
   ========================================== */

const variants = [
  {
    label: 'Text',
    value: 'text',
    description: 'A placeholder for a line of text.',
  },
  {
    label: 'Rectangle',
    value: 'rectangle',
    description: 'A square-cornered content placeholder.',
  },
  {
    label: 'Rounded',
    value: 'rounded',
    description: 'A softly rounded content placeholder.',
  },
  {
    label: 'Circle',
    value: 'circle',
    description: 'A circular avatar or icon placeholder.',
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

   Uses the established design tokens.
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
   Animations
   ========================================== */

const animations = [
  {
    label: 'Shimmer',
    value: 'shimmer',
    description: 'A soft highlight moves across the placeholder.',
  },
  {
    label: 'Pulse',
    value: 'pulse',
    description: 'The placeholder gently changes opacity.',
  },
  {
    label: 'None',
    value: 'none',
    description: 'A static loading placeholder.',
  },
]


/* ==========================================
   Code Examples
   ========================================== */

const usageCode = `<script setup>
import { Skeleton } from '@mizuui/mizu-vue'
<\/script>

<template>
  <Skeleton />
</template>`


const variantsCode = `<Skeleton variant="text" />

<Skeleton
  variant="rectangle"
  height="5rem"
/>

<Skeleton
  variant="rounded"
  height="5rem"
/>

<Skeleton
  variant="circle"
  width="3rem"
/>`


const countCode = `<Skeleton
  :count="4"
/>`


const dimensionsCode = `<Skeleton
  variant="rounded"
  width="100%"
  height="12rem"
/>`


const glassCode = `<Skeleton
  variant="rounded"
  glass
  height="8rem"
/>`


const colourCode = `<Skeleton color="mizu" />
<Skeleton color="blue" />
<Skeleton color="amber" />
<Skeleton color="purple" />`


const animationCode = `<Skeleton animation="shimmer" />
<Skeleton animation="pulse" />
<Skeleton animation="none" />`


const profileCode = `<div class="profile-loading">
  <Skeleton
    variant="circle"
    width="3.5rem"
  />

  <div class="profile-loading__details">
    <Skeleton width="65%" />
    <Skeleton width="40%" size="sm" />
  </div>
</div>`


const cardCode = `<div class="card-loading">
  <Skeleton
    variant="rounded"
    height="10rem"
  />

  <Skeleton width="75%" />

  <Skeleton
    :count="3"
    size="sm"
  />
</div>`


const tableCode = `<div class="table-loading">
  <Skeleton
    v-for="row in 5"
    :key="row"
    variant="rounded"
    height="2.5rem"
  />
</div>`
</script>


<template>
  <Documentation title="Skeleton">
    <template #description>
      <p>
        Create elegant loading placeholders using
        MizuUI's lightweight Skeleton component.
      </p>

      <p>
        Skeleton supports different shapes, sizes,
        colours, animations and the shared
        frosted-glass material.
      </p>

      <p>
        Combine multiple Skeleton components to
        represent the structure of content while
        an application loads data.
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
            Import Skeleton from MizuUI and place it
            wherever content is temporarily unavailable.
          </p>

          <p>
            The default appearance is a single text
            placeholder with a subtle shimmer animation.
          </p>
        </div>

        <pre class="docs-skeleton-code"><code>{{ usageCode }}</code></pre>
      </section>

      <!-- ======================================
           Default
           ====================================== -->

      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Default</h3>

          <p>
            The default Skeleton represents a line
            of text and uses MizuUI's signature
            colour with a subtle shimmer.
          </p>
        </div>

        <div class="docs-preview">
          <div class="docs-skeleton-feature">
            <Skeleton />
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
            Choose between Text, Rectangle,
            Rounded and Circle.
          </p>

          <p>
            Each variant provides a different shape
            suitable for representing content
            before it becomes available.
          </p>
        </div>

        <div class="docs-skeleton-grid">
          <div
            v-for="variant in variants"
            :key="variant.value"
            class="docs-skeleton-card"
          >
            <div class="docs-skeleton-card__visual">
              <Skeleton
                :variant="variant.value"
                :width="
                  variant.value === 'circle'
                    ? '3.5rem'
                    : '100%'
                "
                :height="
                  variant.value === 'text'
                    ? ''
                    : variant.value === 'circle'
                      ? ''
                      : '4rem'
                "
              />
            </div>

            <h4>{{ variant.label }}</h4>

            <p>{{ variant.description }}</p>
          </div>
        </div>

        <pre class="docs-skeleton-code"><code>{{ variantsCode }}</code></pre>
      </section>

      <!-- ======================================
           Sizes
           ====================================== -->

      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Sizes</h3>

          <p>
            Skeleton supports small, medium and large
            sizes for text placeholders.
          </p>

          <p>
            For other shapes, use width and height
            to control their dimensions.
          </p>
        </div>

        <div class="docs-preview">
          <div class="docs-skeleton-stack">
            <div
              v-for="size in sizes"
              :key="size.value"
              class="docs-skeleton-size-row"
            >
              <span class="docs-skeleton-label">
                {{ size.label }}
              </span>

              <div class="docs-skeleton-size-example">
                <Skeleton
                  :size="size.value"
                  width="80%"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- ======================================
           Multiple Lines
           ====================================== -->

      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Multiple Lines</h3>

          <p>
            Use count to generate multiple
            identical placeholders.
          </p>

          <p>
            This is useful for paragraphs,
            descriptions and lists of loading content.
          </p>
        </div>

        <div class="docs-preview">
          <div class="docs-skeleton-feature">
            <Skeleton
              :count="4"
            />
          </div>
        </div>

        <pre class="docs-skeleton-code"><code>{{ countCode }}</code></pre>
      </section>

      <!-- ======================================
           Custom Dimensions
           ====================================== -->

      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Custom Dimensions</h3>

          <p>
            Use width and height to create placeholders
            for images, cards and other interface elements.
          </p>
        </div>

        <div class="docs-preview">
          <div class="docs-skeleton-feature">
            <Skeleton
              variant="rounded"
              width="100%"
              height="12rem"
            />
          </div>
        </div>

        <pre class="docs-skeleton-code"><code>{{ dimensionsCode }}</code></pre>
      </section>

      <!-- ======================================
           Colours
           ====================================== -->

      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Colours</h3>

          <p>
            Skeleton uses the same eleven named
            colours as the rest of MizuUI.
          </p>

          <p>
            All colours reference the shared design
            tokens rather than component-specific
            colour values.
          </p>

          <p>
            Colour treatments are deliberately subtle
            so placeholders remain visually secondary
            to loaded content.
          </p>
        </div>

        <div class="docs-preview">
          <div class="docs-skeleton-colour-grid">
            <div
              v-for="colour in colours"
              :key="colour.value"
              class="docs-skeleton-colour"
            >
              <span class="docs-skeleton-colour__label">
                {{ colour.label }}
              </span>

              <Skeleton
                :color="colour.value"
                variant="rounded"
                height="3rem"
              />
            </div>
          </div>
        </div>

        <pre class="docs-skeleton-code"><code>{{ colourCode }}</code></pre>
      </section>

      <!-- ======================================
           Glass
           ====================================== -->

      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Glass</h3>

          <p>
            Enable glass to apply MizuUI's shared
            frosted-glass material.
          </p>

          <p>
            The glass treatment uses the same
            underlying material tokens as other
            MizuUI components.
          </p>
        </div>

        <div class="docs-preview">
          <div class="docs-skeleton-glass-grid">
            <div class="docs-skeleton-option">
              <Skeleton
                variant="rounded"
                glass
                height="5rem"
              />

              <span>Default Glass</span>
            </div>

            <div class="docs-skeleton-option">
              <Skeleton
                variant="rounded"
                color="mizu"
                glass
                height="5rem"
              />

              <span>Mizu Glass</span>
            </div>

            <div class="docs-skeleton-option">
              <Skeleton
                variant="rounded"
                color="purple"
                glass
                height="5rem"
              />

              <span>Purple Glass</span>
            </div>

            <div class="docs-skeleton-option">
              <Skeleton
                variant="rounded"
                color="cyan"
                glass
                height="5rem"
              />

              <span>Cyan Glass</span>
            </div>
          </div>
        </div>

        <pre class="docs-skeleton-code"><code>{{ glassCode }}</code></pre>
      </section>

      <!-- ======================================
           Glass with Colours
           ====================================== -->

      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Glass with Colours</h3>

          <p>
            Combine glass with any colour from
            MizuUI's shared palette.
          </p>

          <p>
            The colour provides a subtle tint
            while the glass appearance uses
            the shared frosted material.
          </p>
        </div>

        <div class="docs-preview">
          <div class="docs-skeleton-colour-grid">
            <div
              v-for="colour in colours"
              :key="colour.value"
              class="docs-skeleton-colour"
            >
              <span class="docs-skeleton-colour__label">
                {{ colour.label }}
              </span>

              <Skeleton
                :color="colour.value"
                variant="rounded"
                glass
                height="3rem"
              />
            </div>
          </div>
        </div>
      </section>

      <!-- ======================================
           Animations
           ====================================== -->

      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Animations</h3>

          <p>
            Skeleton supports Shimmer, Pulse
            and a static appearance.
          </p>

          <p>
            Shimmer is the default animation.
          </p>
        </div>

        <div class="docs-skeleton-grid">
          <div
            v-for="animation in animations"
            :key="animation.value"
            class="docs-skeleton-card"
          >
            <div class="docs-skeleton-card__visual">
              <Skeleton
                variant="rounded"
                :animation="animation.value"
                height="4rem"
              />
            </div>

            <h4>{{ animation.label }}</h4>

            <p>{{ animation.description }}</p>
          </div>
        </div>

        <pre class="docs-skeleton-code"><code>{{ animationCode }}</code></pre>
      </section>

      <!-- ======================================
           Profile Loading
           ====================================== -->

      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Profile Loading</h3>

          <p>
            Combine a circular Skeleton with
            text placeholders to represent
            a loading user profile.
          </p>

          <p>
            No specialised profile component
            is required.
          </p>
        </div>

        <div class="docs-preview">
          <div class="docs-skeleton-profile">
            <Skeleton
              variant="circle"
              width="3.5rem"
            />

            <div class="docs-skeleton-profile__details">
              <Skeleton width="65%" />
              <Skeleton
                width="40%"
                size="sm"
              />
            </div>
          </div>
        </div>

        <pre class="docs-skeleton-code"><code>{{ profileCode }}</code></pre>
      </section>

      <!-- ======================================
           Card Loading
           ====================================== -->

      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Card Loading</h3>

          <p>
            Skeleton components can be composed
            to represent a card containing an
            image, title and description.
          </p>

          <p>
            The layout remains independent of
            the Skeleton component itself.
          </p>
        </div>

        <div class="docs-preview">
          <div class="docs-skeleton-card-layout">
            <Skeleton
              variant="rounded"
              height="10rem"
            />

            <Skeleton width="75%" />

            <Skeleton
              :count="3"
              size="sm"
            />
          </div>
        </div>

        <pre class="docs-skeleton-code"><code>{{ cardCode }}</code></pre>
      </section>

      <!-- ======================================
           Table Loading
           ====================================== -->

      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Table Loading</h3>

          <p>
            Use repeated Skeleton components
            to represent loading rows in a
            table or data list.
          </p>
        </div>

        <div class="docs-preview">
          <div class="docs-skeleton-table">
            <Skeleton
              v-for="row in 5"
              :key="row"
              variant="rounded"
              height="2.5rem"
            />
          </div>
        </div>

        <pre class="docs-skeleton-code"><code>{{ tableCode }}</code></pre>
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
            Available properties for the Skeleton component.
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
                <td>text</td>
                <td>text, rectangle, rounded or circle</td>
              </tr>

              <tr>
                <td>size</td>
                <td>String</td>
                <td>md</td>
                <td>sm, md or lg</td>
              </tr>

              <tr>
                <td>width</td>
                <td>String</td>
                <td>100%</td>
                <td>CSS width of each placeholder</td>
              </tr>

              <tr>
                <td>height</td>
                <td>String</td>
                <td>''</td>
                <td>Optional CSS height override</td>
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
                <td>animation</td>
                <td>String</td>
                <td>shimmer</td>
                <td>shimmer, pulse or none</td>
              </tr>

              <tr>
                <td>count</td>
                <td>Number</td>
                <td>1</td>
                <td>Number of placeholders, from 1 to 20</td>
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
            Skeleton is decorative and is hidden
            from assistive technologies.
          </p>

          <p>
            Applications should provide an accessible
            loading status separately when necessary.
          </p>

          <p>
            Skeleton also respects the user's
            reduced-motion preference.
          </p>
        </div>
      </section>
    </template>
  </Documentation>
</template>


<style scoped>
/* ==========================================
   MizuUI - Skeleton Documentation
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
   Preview, Grid and Table Spacing
   ========================================== */

.docs-section > .docs-preview {
  margin-top: 1.5rem;
  margin-bottom: 0;
}


.docs-section > .docs-skeleton-grid {
  margin-top: 1.5rem;
}


.docs-section > .docs-table-wrapper {
  margin-top: 1.5rem;
}


.docs-section > .docs-skeleton-code {
  margin-top: 1.5rem;
}


.docs-section > .docs-skeleton-code + .docs-skeleton-code {
  margin-top: 1rem;
}


/* ==========================================
   Feature Examples
   ========================================== */

.docs-skeleton-feature {
  width: 100%;
  max-width: 36rem;
}


/* ==========================================
   Layout
   ========================================== */

.docs-skeleton-stack {
  display: flex;
  flex-direction: column;
  gap: 1.25rem;

  width: 100%;
}


.docs-skeleton-size-row {
  display: flex;
  align-items: center;
  gap: 1.5rem;

  width: 100%;
}


.docs-skeleton-label {
  min-width: 5rem;

  font-size: 0.875rem;
  font-weight: 500;
  color: var(--mizu-text-muted);
}


.docs-skeleton-size-example {
  flex: 1;
  min-width: 0;
}


/* ==========================================
   Variant Grid
   ========================================== */

.docs-skeleton-grid {
  display: grid;
  grid-template-columns:
    repeat(auto-fit, minmax(min(100%, 180px), 1fr));

  gap: 1rem;
  width: 100%;
}


.docs-skeleton-card {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;

  padding: 1.25rem;

  border: 1px solid var(--mizu-glass-border);
  border-radius: 1rem;

  background: var(--mizu-glass-bg);
}


.docs-skeleton-card__visual {
  display: flex;
  align-items: center;
  justify-content: center;

  min-height: 5rem;
}


.docs-skeleton-card h4 {
  margin: 0;

  font-size: 0.95rem;
  font-weight: 600;
  color: var(--mizu-text);
}


.docs-skeleton-card p {
  margin: 0;

  font-size: 0.8rem;
  line-height: 1.5;
  color: var(--mizu-text-muted);
}


/* ==========================================
   Colour Grid
   ========================================== */

.docs-skeleton-colour-grid {
  display: grid;
  grid-template-columns:
    repeat(auto-fit, minmax(min(100%, 140px), 1fr));

  gap: 1.5rem;
  width: 100%;
}


.docs-skeleton-colour {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;

  min-width: 0;
}


.docs-skeleton-colour__label {
  font-size: 0.85rem;
  font-weight: 500;
  color: var(--mizu-text-muted);
}


/* ==========================================
   Glass
   ========================================== */

.docs-skeleton-glass-grid {
  display: grid;
  grid-template-columns:
    repeat(auto-fit, minmax(min(100%, 160px), 1fr));

  gap: 1.5rem;
  width: 100%;
}


.docs-skeleton-option {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;

  text-align: center;
}


.docs-skeleton-option > span {
  font-size: 0.8rem;
  color: var(--mizu-text-muted);
}


/* ==========================================
   Profile Loading
   ========================================== */

.docs-skeleton-profile {
  display: flex;
  align-items: center;
  gap: 1rem;

  width: 100%;
  max-width: 26rem;
}


.docs-skeleton-profile__details {
  flex: 1;
  min-width: 0;

  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}


/* ==========================================
   Card Loading
   ========================================== */

.docs-skeleton-card-layout {
  display: flex;
  flex-direction: column;
  gap: 1rem;

  width: 100%;
  max-width: 24rem;

  padding: 1.25rem;

  border: 1px solid var(--mizu-glass-border);
  border-radius: 1.25rem;

  background: var(--mizu-glass-bg);
}


/* ==========================================
   Table Loading
   ========================================== */

.docs-skeleton-table {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;

  width: 100%;
}


/* ==========================================
   Code Examples
   ========================================== */

.docs-skeleton-code {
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

  .docs-skeleton-grid {
    gap: 1.25rem;
  }

  .docs-skeleton-code {
    padding: 0.875rem 1rem;
  }
}
</style>