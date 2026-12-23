<script setup>
import { ref } from 'vue'
import { ImageCarousel } from '@/index.js'
import Documentation from '../../../views/Documentation.vue'


/* ==========================================
   MizuUI - ImageCarousel Documentation
   ========================================== */


/* ==========================================
   Example Images

   Reuses the Image documentation photographs.
   ========================================== */

const baseUrl = import.meta.env.BASE_URL


const images = [
  {
    src: `${baseUrl}images/landscape.jpg`,
    alt: 'Landscape photograph',
    caption: 'Landscape',
  },
  {
    src: `${baseUrl}images/building.jpg`,
    alt: 'Building exterior',
    caption: 'Building',
  },
  {
    src: `${baseUrl}images/workspace.jpg`,
    alt: 'Office workspace',
    caption: 'Workspace',
  },
  {
    src: `${baseUrl}images/portrait.jpg`,
    alt: 'Portrait photograph',
    caption: 'Portrait',
  },
  {
    src: `${baseUrl}images/full.jpg`,
    alt: 'Mountain landscape',
    caption: 'Mountain landscape',
  },
]


/* ==========================================
   Variants
   ========================================== */

const variants = [
  {
    label: 'Glass',
    value: 'glass',
    description: 'Frosted-glass image frames.',
  },
  {
    label: 'Overlay',
    value: 'overlay',
    description: 'Captions displayed on frosted overlays.',
  },
  {
    label: 'Plain',
    value: 'plain',
    description: 'Clean images without glass frames.',
  },
]


/* ==========================================
   Interaction
   ========================================== */

const lastAction = ref('No carousel interaction yet')


function handleChange(index) {
  lastAction.value = `Carousel moved to image ${index + 1}`
}


/* ==========================================
   Programmatic Navigation
   ========================================== */

const carouselRef = ref(null)


function nextImage() {
  carouselRef.value?.next()
}


function previousImage() {
  carouselRef.value?.previous()
}


function firstImage() {
  carouselRef.value?.goTo(0)
}


/* ==========================================
   Code Examples
   ========================================== */

const usageCode = `<script setup>
import { ImageCarousel } from '@mizuui/mizu-vue'

const images = [
  {
    src: '/images/landscape.jpg',
    alt: 'Landscape photograph',
    caption: 'Landscape',
  },
  {
    src: '/images/building.jpg',
    alt: 'Building exterior',
    caption: 'Building',
  },
  {
    src: '/images/workspace.jpg',
    alt: 'Office workspace',
    caption: 'Workspace',
  },
]
<\/script>

<template>
  <ImageCarousel :images="images" />
</template>`


const multipleCode = `<ImageCarousel
  :images="images"
  :visible="3"
  arrows
  indicators
/>`


const autoplayCode = `<ImageCarousel
  :images="images"
  autoplay
  :interval="5000"
  loop
/>`


const minimalCode = `<ImageCarousel
  :images="images"
  :visible="2"
  variant="plain"
  :arrows="false"
  :indicators="false"
  autoplay
/>`


const overlayCode = `<ImageCarousel
  :images="images"
  :visible="2"
  variant="overlay"
  ratio="4/3"
/>`


const previewCode = `<ImageCarousel
  :images="images"
  :visible="3"
  :show-caption="false"
  :show-toolbar="false"
/>`


const navigationCode = `<script setup>
import { ref } from 'vue'

const carousel = ref(null)
<\/script>

<template>
  <ImageCarousel
    ref="carousel"
    :images="images"
  />

  <button @click="carousel?.previous()">
    Previous
  </button>

  <button @click="carousel?.next()">
    Next
  </button>
</template>`
</script>


<template>
  <Documentation title="ImageCarousel">
    <template #description>
      <p>
        Browse collections of images using MizuUI's
        frosted-glass ImageCarousel component.
      </p>

      <p>
        ImageCarousel supports single and multiple
        image layouts, glass navigation arrows,
        indicators, autoplay and immersive previews.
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
            Provide an array of images containing
            source URLs, alternative text and
            optional captions.
          </p>

          <p>
            By default, one image is displayed
            with navigation arrows and indicators.
          </p>
        </div>

        <pre class="docs-carousel-code"><code>{{ usageCode }}</code></pre>
      </section>

      <!-- ======================================
           Default
           ====================================== -->

      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Default</h3>

          <p>
            The default carousel displays one image
            inside MizuUI's frosted-glass frame.
          </p>

          <p>
            Use the glass navigation arrows or
            indicators to browse the collection.
          </p>
        </div>

        <div class="docs-preview">
          <div class="docs-carousel-feature">
            <ImageCarousel
              :images="images"
              @change="handleChange"
            />
          </div>
        </div>
      </section>

      <!-- ======================================
           Multiple Images
           ====================================== -->

      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Multiple Images</h3>

          <p>
            Use visible to control the number of
            images displayed simultaneously.
          </p>

          <p>
            The carousel automatically reduces
            the number of visible images on
            narrower screens.
          </p>
        </div>

        <div class="docs-preview">
          <div class="docs-carousel-feature">
            <ImageCarousel
              :images="images"
              :visible="3"
              arrows
              indicators
            />
          </div>
        </div>

        <pre class="docs-carousel-code"><code>{{ multipleCode }}</code></pre>
      </section>

      <!-- ======================================
           Two Images
           ====================================== -->

      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Two Images</h3>

          <p>
            A two-image layout works well for
            smaller galleries, comparisons and
            image collections.
          </p>
        </div>

        <div class="docs-preview">
          <div class="docs-carousel-feature">
            <ImageCarousel
              :images="images"
              :visible="2"
              ratio="4/3"
            />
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
            ImageCarousel uses the same appearance
            variants as MizuUI Image:
            glass, overlay and plain.
          </p>
        </div>

        <div class="docs-carousel-variants">
          <div
            v-for="variant in variants"
            :key="variant.value"
            class="docs-carousel-variant"
          >
            <h4>{{ variant.label }}</h4>

            <p>{{ variant.description }}</p>

            <ImageCarousel
              :images="images"
              :visible="2"
              :variant="variant.value"
              ratio="4/3"
            />
          </div>
        </div>

        <pre class="docs-carousel-code"><code>{{ overlayCode }}</code></pre>
      </section>

      <!-- ======================================
           Navigation Arrows
           ====================================== -->

      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Navigation Arrows</h3>

          <p>
            Navigation arrows use MizuUI's
            chevron-left and chevron-right icons
            inside floating frosted-glass buttons.
          </p>

          <p>
            Set arrows to false to hide them.
            Indicators can remain available
            independently.
          </p>
        </div>

        <div class="docs-preview">
          <div class="docs-carousel-feature">
            <ImageCarousel
              :images="images"
              :arrows="false"
              indicators
            />
          </div>
        </div>
      </section>

      <!-- ======================================
           Indicators
           ====================================== -->

      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Indicators</h3>

          <p>
            Indicators display the current
            carousel position and allow users
            to jump directly to another image.
          </p>

          <p>
            Set indicators to false when a
            cleaner presentation is preferred.
          </p>
        </div>

        <div class="docs-preview">
          <div class="docs-carousel-feature">
            <ImageCarousel
              :images="images"
              arrows
              :indicators="false"
            />
          </div>
        </div>
      </section>

      <!-- ======================================
           Autoplay
           ====================================== -->

      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Autoplay</h3>

          <p>
            Enable autoplay to automatically
            advance through the image collection.
          </p>

          <p>
            The interval property controls
            the delay in milliseconds.
            The default is 4000 milliseconds.
          </p>

          <p>
            Autoplay pauses while the carousel
            is hovered, focused, outside the
            viewport or displaying an expanded image.
          </p>
        </div>

        <div class="docs-preview">
          <div class="docs-carousel-feature">
            <ImageCarousel
              :images="images"
              autoplay
              :interval="5000"
              loop
            />
          </div>
        </div>

        <pre class="docs-carousel-code"><code>{{ autoplayCode }}</code></pre>
      </section>

      <!-- ======================================
           Minimal
           ====================================== -->

      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Minimal</h3>

          <p>
            Hide arrows and indicators for
            a clean, automatically advancing
            image presentation.
          </p>
        </div>

        <div class="docs-preview">
          <div class="docs-carousel-feature">
            <ImageCarousel
              :images="images"
              :visible="2"
              variant="plain"
              :arrows="false"
              :indicators="false"
              autoplay
            />
          </div>
        </div>

        <pre class="docs-carousel-code"><code>{{ minimalCode }}</code></pre>
      </section>

      <!-- ======================================
           Image Preview
           ====================================== -->

      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Image Preview</h3>

          <p>
            ImageCarousel reuses the MizuUI Image
            component, including its immersive
            frosted-glass lightbox.
          </p>

          <p>
            Click an image to expand it.
            Press Escape to return to the carousel.
          </p>

          <p>
            The preview caption and toolbar can
            be independently enabled or disabled.
          </p>
        </div>

        <div class="docs-preview">
          <div class="docs-carousel-feature">
            <ImageCarousel
              :images="images"
              :visible="3"
              :show-caption="false"
              :show-toolbar="false"
            />
          </div>
        </div>

        <pre class="docs-carousel-code"><code>{{ previewCode }}</code></pre>
      </section>

      <!-- ======================================
           Programmatic Navigation
           ====================================== -->

      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Programmatic Navigation</h3>

          <p>
            Use the exposed next, previous and
            goTo methods to control the carousel
            from application logic.
          </p>
        </div>

        <div class="docs-preview">
          <div class="docs-carousel-feature">
            <ImageCarousel
              ref="carouselRef"
              :images="images"
              :visible="2"
              @change="handleChange"
            />

            <div class="docs-carousel-actions">
              <button
                type="button"
                class="docs-carousel-action"
                @click="previousImage"
              >
                Previous
              </button>

              <button
                type="button"
                class="docs-carousel-action"
                @click="nextImage"
              >
                Next
              </button>

              <button
                type="button"
                class="docs-carousel-action"
                @click="firstImage"
              >
                First
              </button>
            </div>
          </div>
        </div>

        <pre class="docs-carousel-code"><code>{{ navigationCode }}</code></pre>
      </section>

      <!-- ======================================
           Interaction
           ====================================== -->

      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Interaction</h3>

          <p>
            ImageCarousel emits a change event
            whenever the current image position changes.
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
            Available properties for ImageCarousel.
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
                <td>images</td>
                <td>Array</td>
                <td>[]</td>
                <td>Image objects containing src, alt, caption and optional previewSrc</td>
              </tr>

              <tr>
                <td>visible</td>
                <td>Number</td>
                <td>1</td>
                <td>Number of images displayed, from 1 to 6</td>
              </tr>

              <tr>
                <td>variant</td>
                <td>String</td>
                <td>glass</td>
                <td>glass, overlay or plain</td>
              </tr>

              <tr>
                <td>ratio</td>
                <td>String</td>
                <td>16/9</td>
                <td>Image aspect ratio</td>
              </tr>

              <tr>
                <td>fit</td>
                <td>String</td>
                <td>cover</td>
                <td>cover or contain</td>
              </tr>

              <tr>
                <td>arrows</td>
                <td>Boolean</td>
                <td>true</td>
                <td>Shows navigation arrows</td>
              </tr>

              <tr>
                <td>indicators</td>
                <td>Boolean</td>
                <td>true</td>
                <td>Shows position indicators</td>
              </tr>

              <tr>
                <td>autoplay</td>
                <td>Boolean</td>
                <td>false</td>
                <td>Automatically advances images</td>
              </tr>

              <tr>
                <td>interval</td>
                <td>Number</td>
                <td>4000</td>
                <td>Autoplay interval in milliseconds, minimum 1000</td>
              </tr>

              <tr>
                <td>loop</td>
                <td>Boolean</td>
                <td>true</td>
                <td>Wraps navigation to the beginning or end</td>
              </tr>

              <tr>
                <td>pauseOnHover</td>
                <td>Boolean</td>
                <td>true</td>
                <td>Pauses autoplay while hovered</td>
              </tr>

              <tr>
                <td>preview</td>
                <td>Boolean</td>
                <td>true</td>
                <td>Enables expanded image preview</td>
              </tr>

              <tr>
                <td>showCaption</td>
                <td>Boolean</td>
                <td>true</td>
                <td>Shows captions in the expanded preview</td>
              </tr>

              <tr>
                <td>showToolbar</td>
                <td>Boolean</td>
                <td>true</td>
                <td>Shows the expanded image toolbar</td>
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
                <td>change</td>
                <td>Number</td>
                <td>Zero-based index of the current image position</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <!-- ======================================
           Methods
           ====================================== -->

      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Methods</h3>
        </div>

        <div class="docs-table-wrapper">
          <table class="docs-table">
            <thead>
              <tr>
                <th>Method</th>
                <th>Description</th>
              </tr>
            </thead>

            <tbody>
              <tr>
                <td>next()</td>
                <td>Moves to the next image position</td>
              </tr>

              <tr>
                <td>previous()</td>
                <td>Moves to the previous image position</td>
              </tr>

              <tr>
                <td>goTo(index)</td>
                <td>Moves to a specified zero-based image index</td>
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
            ImageCarousel supports keyboard navigation
            and inherits Image's preview controls.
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
                <td>Focus carousel controls</td>
              </tr>

              <tr>
                <td>Arrow Left</td>
                <td>Previous image</td>
              </tr>

              <tr>
                <td>Arrow Right</td>
                <td>Next image</td>
              </tr>

              <tr>
                <td>Enter / Space</td>
                <td>Activate the focused image or control</td>
              </tr>

              <tr>
                <td>Escape</td>
                <td>Close an expanded image preview</td>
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
   MizuUI - ImageCarousel Documentation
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
   Preview, Variants and Table Spacing
   ========================================== */

.docs-section > .docs-preview {
  margin-top: 1.5rem;
  margin-bottom: 0;
}


.docs-section > .docs-carousel-variants {
  margin-top: 1.5rem;
}


.docs-section > .docs-table-wrapper {
  margin-top: 1.5rem;
}


.docs-section > .docs-carousel-code {
  margin-top: 1.5rem;
}


.docs-section > .docs-carousel-code + .docs-carousel-code {
  margin-top: 1rem;
}


/* ==========================================
   Carousel Feature
   ========================================== */

.docs-carousel-feature {
  display: flex;
  flex-direction: column;
  gap: 1.25rem;

  width: 100%;
}


/* ==========================================
   Carousel Variants
   ========================================== */

.docs-carousel-variants {
  display: flex;
  flex-direction: column;
  gap: 2rem;

  width: 100%;
}


.docs-carousel-variant {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}


.docs-carousel-variant h4 {
  margin: 0;

  font-size: 0.95rem;
  font-weight: 600;
  color: var(--mizu-text);
}


.docs-carousel-variant p {
  margin: 0;

  font-size: 0.85rem;
  line-height: 1.5;
  color: var(--mizu-text-muted);
}


/* ==========================================
   Programmatic Navigation
   ========================================== */

.docs-carousel-actions {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 0.75rem;
}


.docs-carousel-action {
  padding: 0.6rem 1rem;

  border: 1px solid var(--mizu-glass-border);
  border-radius: 9999px;

  background: var(--mizu-glass-bg);
  color: var(--mizu-text);

  font: inherit;
  font-size: 0.875rem;

  cursor: pointer;

  -webkit-backdrop-filter:
    blur(var(--mizu-glass-blur));

  backdrop-filter:
    blur(var(--mizu-glass-blur));

  transition:
    background 0.2s ease;
}


.docs-carousel-action:hover {
  background: var(--mizu-glass-bg-hover);
}


.docs-carousel-action:focus-visible {
  outline: 2px solid var(--mizu-focus);
  outline-offset: 2px;
}


/* ==========================================
   Code Examples
   ========================================== */

.docs-carousel-code {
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

  .docs-carousel-variants {
    gap: 1.5rem;
  }

  .docs-carousel-code {
    padding: 0.875rem 1rem;
  }
}
</style>