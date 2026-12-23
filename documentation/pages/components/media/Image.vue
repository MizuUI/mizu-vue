<script setup>
import { ref } from 'vue'
import { Image as MizuImage, Button } from '@/index.js'
import Documentation from '../../../views/Documentation.vue'


/* ==========================================
   MizuUI - Image Documentation
   ========================================== */


/* ==========================================
   Example Images
   ========================================== */

const baseUrl = import.meta.env.BASE_URL


const images = {
  landscape: `${baseUrl}images/landscape.jpg`,
  building: `${baseUrl}images/building.jpg`,
  workspace: `${baseUrl}images/workspace.jpg`,
  portrait: `${baseUrl}images/portrait.jpg`,
  thumbnail: `${baseUrl}images/thumb.jpg`,
  full: `${baseUrl}images/full.jpg`,
}


/* ==========================================
   Variants
   ========================================== */

const variants = [
  {
    name: 'glass',
    description: 'Frosted glass frame with a caption below.',
  },
  {
    name: 'overlay',
    description: 'Caption displayed over the image on frosted glass.',
  },
  {
    name: 'plain',
    description: 'A clean image without a surrounding glass frame.',
  },
]


/* ==========================================
   Aspect Ratios
   ========================================== */

const ratios = [
  { label: 'Natural', value: 'auto' },
  { label: 'Square', value: '1/1' },
  { label: '4:3', value: '4/3' },
  { label: '16:9', value: '16/9' },
]


/* ==========================================
   Interaction
   ========================================== */

const lastAction = ref('No image interaction yet')


function handleShow() {
  lastAction.value = 'Image preview opened'
}


function handleHide() {
  lastAction.value = 'Image preview closed'
}


function handleLoad() {
  lastAction.value = 'Image loaded'
}


function handleError() {
  lastAction.value = 'Image could not be loaded'
}


/* ==========================================
   Programmatic Preview
   ========================================== */

const imageRef = ref(null)


function openPreview() {
  imageRef.value?.open()
}


/* ==========================================
   Code Examples
   ========================================== */

const usageCode = `<script setup>
import { Image } from '@mizuui/mizu-vue'
<\/script>

<template>
  <Image
    src="/images/workspace.jpg"
    alt="Office workspace"
    caption="Office workspace"
    variant="glass"
    ratio="16/9"
  />
</template>`


const previewCode = `<Image
  src="/images/thumb.jpg"
  preview-src="/images/full.jpg"
  alt="Building exterior"
  caption="High-resolution preview"
  width="16rem"
  ratio="4/3"
/>`


const immersiveCode = `<Image
  src="/images/landscape.jpg"
  alt="Landscape photograph"
  caption="Landscape"
  ratio="16/9"
/>`


const noCaptionCode = `<Image
  src="/images/landscape.jpg"
  alt="Landscape photograph"
  caption="Landscape"
  :show-caption="false"
/>`


const minimalCode = `<Image
  src="/images/landscape.jpg"
  alt="Landscape photograph"
  :show-caption="false"
  :show-toolbar="false"
/>`


const toolbarOnlyCode = `<Image
  src="/images/landscape.jpg"
  alt="Landscape photograph"
  caption="Landscape"
  :show-caption="false"
  :show-toolbar="true"
/>`


const plainCode = `<Image
  src="/images/portrait.jpg"
  alt="Portrait photograph"
  variant="plain"
  :preview="false"
/>`
</script>


<template>
  <Documentation title="Image">
    <template #description>
      <p>
        Display images with MizuUI's signature
        frosted-glass styling, responsive sizing
        and an immersive full-screen preview.
      </p>

      <p>
        Image supports three appearance variants,
        captions, aspect ratios, loading placeholders,
        zoom controls and an auto-hiding glass toolbar.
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
            Import Image from MizuUI and provide a source
            and descriptive alternative text.
            Preview is enabled by default.
          </p>
        </div>

        <pre class="docs-image-code"><code>{{ usageCode }}</code></pre>
      </section>

      <!-- ======================================
           Default Glass
           ====================================== -->

      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Default Glass</h3>

          <p>
            Glass is the default variant.
            The image sits inside a softly illuminated
            frosted-glass frame.
          </p>

          <p>
            Click the image to expand it into the
            full-screen preview.
          </p>
        </div>

        <div class="docs-preview">
          <div class="docs-image-feature">
            <MizuImage
              :src="images.landscape"
              alt="Landscape photograph"
              caption="Landscape"
              ratio="16/9"
              @show="handleShow"
              @hide="handleHide"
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
            Choose between glass, overlay and plain.
            All three support full-screen preview.
          </p>
        </div>

        <div class="docs-image-grid">
          <div
            v-for="variant in variants"
            :key="variant.name"
            class="docs-image-example"
          >
            <h4>{{ variant.name }}</h4>

            <MizuImage
              :src="images.workspace"
              alt="Workspace photograph"
              :caption="variant.description"
              :variant="variant.name"
              ratio="4/3"
            />

            <p class="docs-image-description">
              {{ variant.description }}
            </p>
          </div>
        </div>
      </section>

      <!-- ======================================
           Aspect Ratios
           ====================================== -->

      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Aspect Ratios</h3>

          <p>
            Use ratio to control the image's shape.
            The default auto value preserves its
            natural aspect ratio.
          </p>
        </div>

        <div class="docs-image-grid">
          <div
            v-for="ratio in ratios"
            :key="ratio.value"
            class="docs-image-example"
          >
            <h4>{{ ratio.label }}</h4>

            <MizuImage
              :src="images.building"
              alt="Building exterior"
              :ratio="ratio.value"
              variant="glass"
            />
          </div>
        </div>
      </section>

      <!-- ======================================
           Image Fit
           ====================================== -->

      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Image Fit</h3>

          <p>
            Cover fills the available frame and may
            crop the image. Contain preserves the
            complete image within the frame.
          </p>
        </div>

        <div class="docs-image-grid">
          <div class="docs-image-example">
            <h4>Cover</h4>

            <MizuImage
              :src="images.portrait"
              alt="Portrait photograph"
              ratio="16/9"
              fit="cover"
            />
          </div>

          <div class="docs-image-example">
            <h4>Contain</h4>

            <MizuImage
              :src="images.portrait"
              alt="Portrait photograph"
              ratio="16/9"
              fit="contain"
            />
          </div>
        </div>
      </section>

      <!-- ======================================
           Immersive Preview
           ====================================== -->

      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Immersive Preview</h3>

          <p>
            Click an image to open the frosted-glass
            lightbox. The background uses the same
            translucent blur treatment as MizuUI Dialog.
          </p>

          <p>
            The glass toolbar appears when the mouse
            moves and automatically fades away after
            2.5 seconds of inactivity.
          </p>

          <p>
            Press Escape to close the preview and
            return focus to the original image.
          </p>
        </div>

        <div class="docs-preview">
          <div class="docs-image-feature">
            <MizuImage
              ref="imageRef"
              :src="images.landscape"
              alt="Landscape photograph"
              caption="Interactive image preview"
              ratio="16/9"
              @show="handleShow"
              @hide="handleHide"
            />

            <Button
              label="Open Preview"
              color="mizu"
              @click="openPreview"
            />
          </div>
        </div>

        <pre class="docs-image-code"><code>{{ immersiveCode }}</code></pre>
      </section>

      <!-- ======================================
           Preview Options
           ====================================== -->

      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Preview Options</h3>

          <p>
            The caption and toolbar can be independently
            enabled or disabled.
          </p>

          <p>
            When the toolbar is disabled, a minimal
            frosted-glass close button remains available.
          </p>
        </div>

        <div class="docs-image-grid">
          <!-- No Caption -->
          <div class="docs-image-example">
            <h4>Without Caption</h4>

            <MizuImage
              :src="images.landscape"
              alt="Landscape photograph"
              caption="Landscape"
              ratio="16/9"
              :show-caption="false"
            />

            <p class="docs-image-description">
              The image caption remains visible in the
              normal display but is hidden in the lightbox.
            </p>
          </div>

          <!-- Minimal -->
          <div class="docs-image-example">
            <h4>Minimal Preview</h4>

            <MizuImage
              :src="images.building"
              alt="Building exterior"
              ratio="16/9"
              :show-caption="false"
              :show-toolbar="false"
            />

            <p class="docs-image-description">
              No caption or full toolbar.
              A small glass close button appears
              when the mouse moves.
            </p>
          </div>

          <!-- Toolbar Only -->
          <div class="docs-image-example">
            <h4>Toolbar Only</h4>

            <MizuImage
              :src="images.workspace"
              alt="Office workspace"
              caption="Office workspace"
              ratio="16/9"
              :show-caption="false"
              :show-toolbar="true"
            />

            <p class="docs-image-description">
              Full zoom controls without a
              floating caption.
            </p>
          </div>
        </div>

        <pre class="docs-image-code"><code>{{ noCaptionCode }}</code></pre>

        <pre class="docs-image-code"><code>{{ minimalCode }}</code></pre>

        <pre class="docs-image-code"><code>{{ toolbarOnlyCode }}</code></pre>
      </section>

      <!-- ======================================
           Preview Source
           ====================================== -->

      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Preview Source</h3>

          <p>
            Use previewSrc to display a larger image
            when the thumbnail is opened.
          </p>

          <p>
            This is useful for photographs, site plans
            and documents where the preview requires
            more detail than the thumbnail.
          </p>
        </div>

        <div class="docs-preview">
          <div class="docs-image-feature">
            <MizuImage
              :src="images.thumbnail"
              :preview-src="images.full"
              alt="Building exterior"
              caption="High-resolution preview"
              width="16rem"
              ratio="4/3"
            />
          </div>
        </div>

        <pre class="docs-image-code"><code>{{ previewCode }}</code></pre>
      </section>

      <!-- ======================================
           Captions
           ====================================== -->

      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Captions</h3>

          <p>
            Use caption to describe the image.
            Glass and plain display it below the image.
            Overlay displays it on a frosted strip.
          </p>
        </div>

        <div class="docs-image-grid">
          <MizuImage
            :src="images.workspace"
            alt="Office workspace"
            caption="Office workspace"
            variant="glass"
            ratio="16/9"
          />

          <MizuImage
            :src="images.workspace"
            alt="Office workspace"
            caption="Office workspace"
            variant="overlay"
            ratio="16/9"
          />
        </div>
      </section>

      <!-- ======================================
           Preview Disabled
           ====================================== -->

      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Preview Disabled</h3>

          <p>
            Set preview to false when an image
            should remain static and not open
            a lightbox.
          </p>
        </div>

        <div class="docs-preview">
          <div class="docs-image-feature">
            <MizuImage
              :src="images.portrait"
              alt="Portrait photograph"
              variant="plain"
              :preview="false"
              width="14rem"
            />
          </div>
        </div>

        <pre class="docs-image-code"><code>{{ plainCode }}</code></pre>
      </section>

      <!-- ======================================
           Loading and Errors
           ====================================== -->

      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Loading and Errors</h3>

          <p>
            A loading shimmer is displayed while
            an image downloads. Once loaded,
            the image fades into view.
          </p>

          <p>
            If loading fails, a glass placeholder
            displays the alternative text instead
            of the browser's broken-image icon.
          </p>
        </div>

        <div class="docs-image-grid">
          <div class="docs-image-example">
            <h4>Loaded Image</h4>

            <MizuImage
              :src="images.workspace"
              alt="Office workspace"
              ratio="4/3"
              @load="handleLoad"
            />
          </div>

          <div class="docs-image-example">
            <h4>Error Fallback</h4>

            <MizuImage
              src="/images/missing-image.jpg"
              alt="Image unavailable"
              ratio="4/3"
              @error="handleError"
            />
          </div>
        </div>
      </section>

      <!-- ======================================
           Interaction
           ====================================== -->

      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Interaction</h3>

          <p>
            Image emits events when loading succeeds,
            loading fails, or the preview opens
            and closes.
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
            Available properties for the Image component.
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
                <td>src</td>
                <td>String</td>
                <td>required</td>
                <td>Image source URL</td>
              </tr>

              <tr>
                <td>alt</td>
                <td>String</td>
                <td>''</td>
                <td>Alternative text describing the image</td>
              </tr>

              <tr>
                <td>caption</td>
                <td>String</td>
                <td>''</td>
                <td>Optional image caption</td>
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
                <td>auto</td>
                <td>Aspect ratio such as 16/9, 4/3 or 1/1</td>
              </tr>

              <tr>
                <td>fit</td>
                <td>String</td>
                <td>cover</td>
                <td>cover or contain</td>
              </tr>

              <tr>
                <td>width</td>
                <td>String</td>
                <td>100%</td>
                <td>CSS width of the image component</td>
              </tr>

              <tr>
                <td>preview</td>
                <td>Boolean</td>
                <td>true</td>
                <td>Enables the full-screen preview</td>
              </tr>

              <tr>
                <td>previewSrc</td>
                <td>String</td>
                <td>''</td>
                <td>Optional larger image for the lightbox</td>
              </tr>

              <tr>
                <td>showCaption</td>
                <td>Boolean</td>
                <td>true</td>
                <td>Shows the caption in the expanded preview</td>
              </tr>

              <tr>
                <td>showToolbar</td>
                <td>Boolean</td>
                <td>true</td>
                <td>Shows the full glass toolbar in the preview</td>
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
                <td>load</td>
                <td>Event</td>
                <td>Image loaded successfully</td>
              </tr>

              <tr>
                <td>error</td>
                <td>Event</td>
                <td>Image failed to load</td>
              </tr>

              <tr>
                <td>show</td>
                <td>None</td>
                <td>Preview opened</td>
              </tr>

              <tr>
                <td>hide</td>
                <td>None</td>
                <td>Preview closed</td>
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
                <td>open()</td>
                <td>Opens the image preview</td>
              </tr>

              <tr>
                <td>close()</td>
                <td>Closes the image preview</td>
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
            Previewable images can be opened using
            Enter or Space. The lightbox supports
            keyboard zoom controls and Escape
            to close.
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
                <td>Enter / Space</td>
                <td>Open the focused image</td>
              </tr>

              <tr>
                <td>Escape</td>
                <td>Close the preview and restore focus</td>
              </tr>

              <tr>
                <td>+ / =</td>
                <td>Zoom in</td>
              </tr>

              <tr>
                <td>-</td>
                <td>Zoom out</td>
              </tr>

              <tr>
                <td>0</td>
                <td>Reset zoom to 100%</td>
              </tr>

              <tr>
                <td>Double-click</td>
                <td>Toggle between 100% and 200%</td>
              </tr>

              <tr>
                <td>Drag</td>
                <td>Move the image when zoomed in</td>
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
   MizuUI - Image Documentation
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


.docs-section > .docs-image-grid {
  margin-top: 1.5rem;
}


.docs-section > .docs-table-wrapper {
  margin-top: 1.5rem;
}


.docs-section > .docs-image-code {
  margin-top: 1.5rem;
}


.docs-section > .docs-image-code + .docs-image-code {
  margin-top: 1rem;
}


/* ==========================================
   Feature Examples
   ========================================== */

.docs-image-feature {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 1rem;

  width: 100%;
  max-width: 36rem;
}


/* ==========================================
   Image Grid
   ========================================== */

.docs-image-grid {
  display: grid;
  grid-template-columns: repeat(
    auto-fill,
    minmax(min(100%, 240px), 1fr)
  );

  gap: 1.5rem;
  width: 100%;
}


.docs-image-example {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;

  min-width: 0;
}


.docs-image-example h4 {
  margin: 0;

  font-size: 0.9rem;
  font-weight: 600;
  text-transform: capitalize;
  color: var(--mizu-text);
}


.docs-image-description {
  margin: 0;

  font-size: 0.8rem;
  line-height: 1.5;
  color: var(--mizu-text-muted);
}


/* ==========================================
   Code Examples
   ========================================== */

.docs-image-code {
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


.docs-image-code code {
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

  .docs-image-grid {
    gap: 1.25rem;
  }

  .docs-image-code {
    padding: 0.875rem 1rem;
  }
}
</style>