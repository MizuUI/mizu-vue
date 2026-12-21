<script setup>
import {
  computed,
  nextTick,
  onBeforeUnmount,
  ref,
  watch,
} from 'vue'
import Icon from './Icon.vue'

/* ==========================================
   MizuUI - Image

   Simple usage:
     <Image src="/photo.jpg" alt="Warehouse floor" />

   Click to expand into a frosted-glass lightbox
   with zoom and pan.
   ========================================== */

const props = defineProps({
  src: {
    type: String,
    required: true,
  },

  // Describe the image. Use '' only for decorative images.
  alt: {
    type: String,
    default: '',
  },

  caption: {
    type: String,
    default: '',
  },

  variant: {
    type: String,
    default: 'glass',
    validator: (value) =>
      ['glass', 'overlay', 'plain'].includes(value),
  },

  // e.g. '16/9', '4/3', '1/1'. 'auto' keeps the natural shape.
  ratio: {
    type: String,
    default: 'auto',
  },

  fit: {
    type: String,
    default: 'cover',
    validator: (value) => ['cover', 'contain'].includes(value),
  },

  width: {
    type: String,
    default: '100%',
  },

  // Click to open the lightbox
  preview: {
    type: Boolean,
    default: true,
  },

  // Larger image for the lightbox (optional)
  previewSrc: {
    type: String,
    default: '',
  },
})

const emit = defineEmits(['load', 'error', 'show', 'hide'])

/* ==========================================
   Loading State
   ========================================== */

const status = ref('loading') // loading | loaded | error

watch(
  () => props.src,
  () => {
    status.value = 'loading'
  }
)

function handleLoad(event) {
  status.value = 'loaded'
  emit('load', event)
}

function handleError(event) {
  status.value = 'error'
  emit('error', event)
}

const canPreview = computed(() =>
  props.preview && status.value !== 'error'
)

const fullSrc = computed(() => props.previewSrc || props.src)

/* ==========================================
   Appearance
   ========================================== */

const classes = computed(() => [
  'mizu-image',
  `mizu-image--${props.variant}`,
  `mizu-image--${status.value}`,
  {
    'mizu-glass': props.variant === 'glass',
    'mizu-image--previewable': canPreview.value,
    'mizu-image--fixed-ratio': props.ratio !== 'auto',
  },
])

const rootStyle = computed(() => ({
  '--mizu-image-width': props.width,
  '--mizu-image-ratio': props.ratio === 'auto' ? 'auto' : props.ratio,
  '--mizu-image-fit': props.fit,
}))

/* ==========================================
   Lightbox
   ========================================== */

const CLOSE_DURATION = 200
const MIN_ZOOM = 1
const MAX_ZOOM = 4
const ZOOM_STEP = 0.5

const dialogRef = ref(null)
const isOpen = ref(false)
const isClosing = ref(false)

const zoom = ref(1)
const offset = ref({ x: 0, y: 0 })
const isDragging = ref(false)

let closeTimer = null
let dragStart = null

function prefersReducedMotion() {
  return window.matchMedia?.(
    '(prefers-reduced-motion: reduce)'
  ).matches
}

async function open() {
  if (!canPreview.value || isOpen.value) return

  clearTimeout(closeTimer)
  isClosing.value = false
  resetZoom()

  isOpen.value = true
  await nextTick()

  dialogRef.value?.showModal()
  dialogRef.value?.focus()
  emit('show')
}

function finishClose() {
  clearTimeout(closeTimer)
  isClosing.value = false
  isOpen.value = false

  if (dialogRef.value?.open) {
    dialogRef.value.close()
  }

  emit('hide')
}

function close() {
  if (!isOpen.value || isClosing.value) return

  if (prefersReducedMotion()) {
    finishClose()
    return
  }

  isClosing.value = true
  closeTimer = setTimeout(finishClose, CLOSE_DURATION)
}

function handleCancel(event) {
  event.preventDefault()
  close()
}

// Click on the backdrop or empty stage closes
function handleStageClick(event) {
  if (
    event.target === dialogRef.value ||
    event.target.classList?.contains('mizu-image-lightbox__stage')
  ) {
    close()
  }
}

/* ==========================================
   Zoom and Pan
   ========================================== */

const zoomLabel = computed(() => `${Math.round(zoom.value * 100)}%`)

const lightboxImageStyle = computed(() => ({
  transform:
    `translate(${offset.value.x}px, ${offset.value.y}px) ` +
    `scale(${zoom.value})`,
  cursor:
    zoom.value > 1
      ? (isDragging.value ? 'grabbing' : 'grab')
      : 'zoom-in',
}))

function setZoom(value) {
  zoom.value = Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, value))

  if (zoom.value === 1) {
    offset.value = { x: 0, y: 0 }
  }
}

function zoomIn() {
  setZoom(zoom.value + ZOOM_STEP)
}

function zoomOut() {
  setZoom(zoom.value - ZOOM_STEP)
}

function resetZoom() {
  zoom.value = 1
  offset.value = { x: 0, y: 0 }
}

function toggleZoom() {
  zoom.value > 1 ? resetZoom() : setZoom(2)
}

function handlePointerDown(event) {
  if (zoom.value <= 1) return

  isDragging.value = true
  dragStart = {
    x: event.clientX - offset.value.x,
    y: event.clientY - offset.value.y,
  }

  event.currentTarget.setPointerCapture(event.pointerId)
}

function handlePointerMove(event) {
  if (!isDragging.value || !dragStart) return

  offset.value = {
    x: event.clientX - dragStart.x,
    y: event.clientY - dragStart.y,
  }
}

function handlePointerUp() {
  isDragging.value = false
  dragStart = null
}

function handleLightboxKeydown(event) {
  const actions = {
    '+': zoomIn,
    '=': zoomIn,
    '-': zoomOut,
    '0': resetZoom,
  }

  if (actions[event.key]) {
    event.preventDefault()
    actions[event.key]()
  }
}

/* ==========================================
   Cleanup and Public API
   ========================================== */

onBeforeUnmount(() => {
  clearTimeout(closeTimer)

  if (dialogRef.value?.open) {
    dialogRef.value.close()
  }
})

defineExpose({ open, close })
</script>

<template>
  <figure
    :class="classes"
    :style="rootStyle"
  >
    <!-- Image (a button when it can be expanded) -->
    <component
      :is="canPreview ? 'button' : 'div'"
      :type="canPreview ? 'button' : undefined"
      class="mizu-image__frame"
      :aria-label="canPreview ? `View larger: ${alt || caption || 'image'}` : undefined"
      @click="canPreview && open()"
    >
      <!-- Loading shimmer -->
      <span
        v-if="status === 'loading'"
        class="mizu-image__shimmer"
        aria-hidden="true"
      />

      <!-- Error placeholder -->
      <span
        v-if="status === 'error'"
        class="mizu-image__fallback"
        role="img"
        :aria-label="alt || 'Image unavailable'"
      >
        <Icon name="image" />
        <span>{{ alt || 'Image unavailable' }}</span>
      </span>

      <img
        v-show="status !== 'error'"
        class="mizu-image__img"
        :src="src"
        :alt="alt"
        loading="lazy"
        decoding="async"
        @load="handleLoad"
        @error="handleError"
      />

      <!-- Expand badge -->
      <span
        v-if="canPreview"
        class="mizu-image__badge"
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
        >
          <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" />
        </svg>
      </span>

      <!-- Overlay caption -->
      <span
        v-if="variant === 'overlay' && caption"
        class="mizu-image__overlay-caption"
      >
        {{ caption }}
      </span>
    </component>

    <figcaption
      v-if="caption && variant !== 'overlay'"
      class="mizu-image__caption"
    >
      {{ caption }}
    </figcaption>

    <!-- Lightbox -->
    <Teleport to="body">
      <dialog
        v-if="isOpen"
        ref="dialogRef"
        class="mizu-image-lightbox"
        :class="{ 'mizu-image-lightbox--closing': isClosing }"
        tabindex="-1"
        :aria-label="alt || caption || 'Image preview'"
        @cancel="handleCancel"
        @click="handleStageClick"
        @keydown="handleLightboxKeydown"
      >
        <div class="mizu-image-lightbox__stage">
          <img
            class="mizu-image-lightbox__img"
            :class="{ 'mizu-image-lightbox__img--dragging': isDragging }"
            :src="fullSrc"
            :alt="alt"
            :style="lightboxImageStyle"
            draggable="false"
            @dblclick="toggleZoom"
            @pointerdown="handlePointerDown"
            @pointermove="handlePointerMove"
            @pointerup="handlePointerUp"
            @pointercancel="handlePointerUp"
          />
        </div>

        <!-- Caption -->
        <p
          v-if="caption"
          class="mizu-image-lightbox__caption mizu-glass"
        >
          {{ caption }}
        </p>

        <!-- Toolbar -->
        <div
          class="mizu-image-lightbox__toolbar mizu-glass"
          role="toolbar"
          aria-label="Image controls"
        >
          <button
            type="button"
            class="mizu-image-lightbox__tool"
            aria-label="Zoom out"
            :disabled="zoom <= 1"
            @click="zoomOut"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">
              <circle cx="11" cy="11" r="7" />
              <path d="M21 21l-4.3-4.3M8 11h6" />
            </svg>
          </button>

          <span
            class="mizu-image-lightbox__zoom"
            aria-live="polite"
          >
            {{ zoomLabel }}
          </span>

          <button
            type="button"
            class="mizu-image-lightbox__tool"
            aria-label="Zoom in"
            :disabled="zoom >= 4"
            @click="zoomIn"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">
              <circle cx="11" cy="11" r="7" />
              <path d="M21 21l-4.3-4.3M8 11h6M11 8v6" />
            </svg>
          </button>

          <button
            type="button"
            class="mizu-image-lightbox__tool"
            aria-label="Reset zoom"
            :disabled="zoom === 1"
            @click="resetZoom"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M3 12a9 9 0 1 0 3-6.7L3 8" />
              <path d="M3 3v5h5" />
            </svg>
          </button>

          <span class="mizu-image-lightbox__divider" aria-hidden="true" />

          <a
            class="mizu-image-lightbox__tool"
            :href="fullSrc"
            target="_blank"
            rel="noopener"
            aria-label="Open original in a new tab"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M14 3h7v7M21 3l-9 9M19 14v5a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h5" />
            </svg>
          </a>

          <button
            type="button"
            class="mizu-image-lightbox__tool"
            aria-label="Close preview"
            @click="close"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">
              <path d="M18 6L6 18M6 6l12 12" />
            </svg>
          </button>
        </div>
      </dialog>
    </Teleport>
  </figure>
</template>

<style scoped>
/* ==========================================
   MizuUI - Image
   ========================================== */

.mizu-image {
  display: inline-flex;
  flex-direction: column;
  gap: 0.6rem;

  width: var(--mizu-image-width);
  max-width: 100%;
  margin: 0;

  border-radius: 1.25rem;

  font-family: var(--mizu-font-family);
  color: var(--mizu-text);

  transition:
    transform 0.3s cubic-bezier(0.2, 0.9, 0.3, 1),
    box-shadow 0.3s ease;
}

/* Glass: a frosted frame around the image */
.mizu-image--glass {
  padding: 0.5rem;
}

.mizu-image--glass .mizu-image__caption {
  padding: 0 0.5rem 0.35rem;
}

/* ==========================================
   Frame
   ========================================== */

.mizu-image__frame {
  position: relative;

  display: block;
  width: 100%;
  aspect-ratio: var(--mizu-image-ratio);
  min-height: 6rem;
  padding: 0;
  overflow: hidden;

  border: 0;
  border-radius: 0.875rem;

  background: var(--mizu-glass-bg);
  color: inherit;
  font: inherit;
}

button.mizu-image__frame {
  cursor: zoom-in;
}

button.mizu-image__frame:focus-visible {
  outline: 2px solid var(--mizu-focus);
  outline-offset: 3px;
}

.mizu-image--plain {
  border-radius: 0.875rem;
}

/* ==========================================
   Image
   ========================================== */

.mizu-image__img {
  display: block;
  width: 100%;
  height: 100%;

  object-fit: var(--mizu-image-fit);

  opacity: 0;
  transform: scale(1.02);

  transition:
    opacity 0.45s ease,
    transform 0.6s cubic-bezier(0.2, 0.9, 0.3, 1);
}

/* Natural shape: let the image set the height */
.mizu-image:not(.mizu-image--fixed-ratio) .mizu-image__img {
  height: auto;
}

.mizu-image--loaded .mizu-image__img {
  opacity: 1;
  transform: none;
}

/* ==========================================
   Hover
   ========================================== */

.mizu-image--previewable:hover {
  transform: translateY(-2px);
}

.mizu-image--previewable:hover .mizu-image__img {
  transform: scale(1.03);
}

/* ==========================================
   Loading Shimmer
   ========================================== */

.mizu-image__shimmer {
  position: absolute;
  inset: 0;

  background:
    linear-gradient(
      105deg,
      transparent 30%,
      rgba(255, 255, 255, 0.35) 50%,
      transparent 70%
    ),
    var(--mizu-glass-bg);

  background-size: 250% 100%;

  animation: mizu-image-shimmer 1.4s ease-in-out infinite;
}

@keyframes mizu-image-shimmer {
  from { background-position: 150% 0; }
  to { background-position: -50% 0; }
}

/* ==========================================
   Error Fallback
   ========================================== */

.mizu-image__fallback {
  position: absolute;
  inset: 0;

  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;

  padding: 1rem;

  background:
    radial-gradient(
      120% 90% at 50% 0%,
      rgba(255, 255, 255, 0.35),
      transparent 70%
    ),
    var(--mizu-glass-bg);

  color: var(--mizu-text-muted);

  font-size: 0.85rem;
  text-align: center;
}

.mizu-image__fallback :deep(*:first-child) {
  font-size: 1.75rem;
  opacity: 0.7;
}

/* ==========================================
   Expand Badge
   ========================================== */

.mizu-image__badge {
  position: absolute;
  top: 0.6rem;
  right: 0.6rem;

  display: flex;
  align-items: center;
  justify-content: center;

  width: 2rem;
  height: 2rem;

  border-radius: 50%;

  background: rgba(255, 255, 255, 0.55);
  color: #172033;

  -webkit-backdrop-filter: blur(12px) saturate(160%);
  backdrop-filter: blur(12px) saturate(160%);

  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.8),
    0 4px 12px rgba(15, 23, 42, 0.18);

  opacity: 0;
  transform: scale(0.85);

  transition:
    opacity 0.2s ease,
    transform 0.2s ease;
}

.mizu-image__badge svg {
  width: 14px;
  height: 14px;
}

.mizu-image--previewable:hover .mizu-image__badge,
.mizu-image__frame:focus-visible .mizu-image__badge {
  opacity: 1;
  transform: none;
}

/* ==========================================
   Captions
   ========================================== */

.mizu-image__caption {
  font-size: 0.85rem;
  line-height: 1.5;
  color: var(--mizu-text-muted);
}

.mizu-image__overlay-caption {
  position: absolute;
  left: 0.6rem;
  right: 0.6rem;
  bottom: 0.6rem;

  padding: 0.6rem 0.85rem;

  border-radius: 0.75rem;

  background: rgba(255, 255, 255, 0.55);
  color: #172033;

  -webkit-backdrop-filter: blur(16px) saturate(170%);
  backdrop-filter: blur(16px) saturate(170%);

  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.7),
    0 6px 18px rgba(15, 23, 42, 0.15);

  font-size: 0.85rem;
  font-weight: 500;
  line-height: 1.4;
  text-align: left;
}

@media (prefers-color-scheme: dark) {
  .mizu-image__badge,
  .mizu-image__overlay-caption {
    background: rgba(20, 20, 26, 0.55);
    color: #f5f5f7;

    box-shadow:
      inset 0 1px 0 rgba(255, 255, 255, 0.12),
      0 6px 18px rgba(0, 0, 0, 0.35);
  }
}

/* ==========================================
   Lightbox
   ========================================== */

.mizu-image-lightbox {
  width: 100vw;
  height: 100dvh;
  max-width: none;
  max-height: none;

  margin: 0;
  padding: 0;

  border: 0;
  background: transparent;
  color: var(--mizu-text);

  overflow: hidden;
}

.mizu-image-lightbox[open] {
  display: flex;
  flex-direction: column;
  align-items: center;

  animation: mizu-image-enter 280ms cubic-bezier(0.2, 0.9, 0.3, 1) backwards;
}

.mizu-image-lightbox:focus {
  outline: none;
}

/* Frosted backdrop, matching Dialog */
.mizu-image-lightbox::backdrop {
  background: rgba(235, 240, 250, 0.4);

  -webkit-backdrop-filter: blur(24px) saturate(140%);
  backdrop-filter: blur(24px) saturate(140%);

  animation: mizu-image-fade 280ms ease-out backwards;
}

@media (prefers-color-scheme: dark) {
  .mizu-image-lightbox::backdrop {
    background: rgba(5, 7, 15, 0.6);
  }
}

.mizu-image-lightbox--closing[open] {
  pointer-events: none;
  animation: mizu-image-exit 200ms ease-in forwards;
}

.mizu-image-lightbox--closing[open]::backdrop {
  animation: mizu-image-fade-out 200ms ease-in forwards;
}

/* ==========================================
   Stage
   ========================================== */

.mizu-image-lightbox__stage {
  flex: 1;
  min-height: 0;

  display: flex;
  align-items: center;
  justify-content: center;

  width: 100%;
  padding: 2rem 2rem 0.5rem;
}

.mizu-image-lightbox__img {
  max-width: 100%;
  max-height: 100%;

  border-radius: 1rem;

  box-shadow:
    0 30px 80px rgba(15, 23, 42, 0.35),
    0 8px 24px rgba(15, 23, 42, 0.2);

  user-select: none;
  touch-action: none;

  transition: transform 0.25s cubic-bezier(0.2, 0.9, 0.3, 1);
}

.mizu-image-lightbox__img--dragging {
  transition: none;
}

/* ==========================================
   Caption and Toolbar
   ========================================== */

.mizu-image-lightbox__caption {
  max-width: min(40rem, calc(100vw - 2rem));
  margin: 0.5rem 1rem 0;
  padding: 0.5rem 1rem;

  border-radius: 9999px;

  font-size: 0.875rem;
  text-align: center;
}

.mizu-image-lightbox__toolbar {
  display: flex;
  align-items: center;
  gap: 0.25rem;

  margin: 0.75rem 1rem 1.25rem;
  padding: 0.35rem;

  border-radius: 9999px;
}

.mizu-image-lightbox__tool {
  display: flex;
  align-items: center;
  justify-content: center;

  width: 2.25rem;
  height: 2.25rem;
  padding: 0;

  border: 0;
  border-radius: 50%;

  background: transparent;
  color: var(--mizu-text);

  cursor: pointer;

  transition: background 0.2s ease;
}

.mizu-image-lightbox__tool svg {
  width: 18px;
  height: 18px;
}

.mizu-image-lightbox__tool:hover:not(:disabled) {
  background: var(--mizu-glass-bg-hover);
}

.mizu-image-lightbox__tool:disabled {
  opacity: 0.35;
  cursor: not-allowed;
}

.mizu-image-lightbox__tool:focus-visible {
  outline: 2px solid var(--mizu-focus);
  outline-offset: 1px;
}

.mizu-image-lightbox__zoom {
  min-width: 3.25rem;

  font-size: 0.8rem;
  font-weight: 600;
  font-variant-numeric: tabular-nums;
  text-align: center;
  color: var(--mizu-text-muted);
}

.mizu-image-lightbox__divider {
  width: 1px;
  height: 1.25rem;
  margin: 0 0.25rem;

  background: var(--mizu-glass-border);
}

/* ==========================================
   Animation
   ========================================== */

@keyframes mizu-image-enter {
  from { opacity: 0; transform: scale(0.96); }
  to { opacity: 1; transform: none; }
}

@keyframes mizu-image-exit {
  from { opacity: 1; transform: none; }
  to { opacity: 0; transform: scale(0.97); }
}

@keyframes mizu-image-fade {
  from { opacity: 0; }
  to { opacity: 1; }
}

@keyframes mizu-image-fade-out {
  from { opacity: 1; }
  to { opacity: 0; }
}

/* ==========================================
   Reduced Motion
   ========================================== */

@media (prefers-reduced-motion: reduce) {
  .mizu-image,
  .mizu-image__img,
  .mizu-image__badge,
  .mizu-image-lightbox__img,
  .mizu-image-lightbox__tool {
    transition: none;
  }

  .mizu-image__shimmer,
  .mizu-image-lightbox[open],
  .mizu-image-lightbox[open]::backdrop,
  .mizu-image-lightbox--closing[open],
  .mizu-image-lightbox--closing[open]::backdrop {
    animation: none;
  }

  .mizu-image--previewable:hover,
  .mizu-image--previewable:hover .mizu-image__img {
    transform: none;
  }
}
</style>