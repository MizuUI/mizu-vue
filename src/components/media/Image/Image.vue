<script setup>
import {
  computed,
  nextTick,
  onBeforeUnmount,
  ref,
  watch,
} from 'vue'
import Icon from '../Icon/Icon.vue'

/* ==========================================
   MizuUI - Image
   ========================================== */

const props = defineProps({
  src: {
    type: String,
    required: true,
  },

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

  ratio: {
    type: String,
    default: 'auto',
  },

  fit: {
    type: String,
    default: 'cover',
    validator: (value) =>
      ['cover', 'contain'].includes(value),
  },

  width: {
    type: String,
    default: '100%',
  },

  preview: {
    type: Boolean,
    default: true,
  },

  previewSrc: {
    type: String,
    default: '',
  },

  /* ==========================================
     Lightbox Options
     ========================================== */

  showCaption: {
    type: Boolean,
    default: true,
  },

  showToolbar: {
    type: Boolean,
    default: true,
  },
})

const emit = defineEmits([
  'load',
  'error',
  'show',
  'hide',
])

/* ==========================================
   Loading
   ========================================== */

const status = ref('loading')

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
  props.preview && status.value === 'loaded'
)

const fullSrc = computed(() =>
  props.previewSrc || props.src
)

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
  '--mizu-image-ratio': props.ratio,
  '--mizu-image-fit': props.fit,
}))

/* ==========================================
   Lightbox State
   ========================================== */

const CLOSE_DURATION = 200
const CONTROLS_DELAY = 2500

const MIN_ZOOM = 1
const MAX_ZOOM = 4
const ZOOM_STEP = 0.5

const dialogRef = ref(null)
const triggerRef = ref(null)

const isOpen = ref(false)
const isClosing = ref(false)

const controlsVisible = ref(true)

const zoom = ref(1)
const offset = ref({ x: 0, y: 0 })
const isDragging = ref(false)

let closeTimer = null
let controlsTimer = null
let dragStart = null

function prefersReducedMotion() {
  return window.matchMedia?.(
    '(prefers-reduced-motion: reduce)'
  ).matches
}

/* ==========================================
   Controls Visibility
   ========================================== */

function clearControlsTimer() {
  clearTimeout(controlsTimer)
  controlsTimer = null
}

function scheduleControlsHide() {
  clearControlsTimer()

  controlsTimer = setTimeout(() => {
    if (!isOpen.value || isClosing.value) return

    const focused = document.activeElement

    if (
      focused?.closest?.(
        '.mizu-image-lightbox__controls'
      )
    ) {
      return
    }

    controlsVisible.value = false
  }, CONTROLS_DELAY)
}

function revealControls() {
  if (!isOpen.value || isClosing.value) return

  controlsVisible.value = true
  scheduleControlsHide()
}

function keepControlsVisible() {
  clearControlsTimer()
  controlsVisible.value = true
}

function handleControlsLeave() {
  scheduleControlsHide()
}

function handleControlsFocusOut(event) {
  if (
    !event.currentTarget.contains(
      event.relatedTarget
    )
  ) {
    scheduleControlsHide()
  }
}

/* ==========================================
   Open
   ========================================== */

async function open() {
  if (!canPreview.value || isOpen.value) return

  clearTimeout(closeTimer)
  clearControlsTimer()

  isClosing.value = false
  controlsVisible.value = true

  resetZoom()

  isOpen.value = true

  await nextTick()

  const dialog = dialogRef.value

  if (!dialog) return

  if (!dialog.open) {
    dialog.showModal()
  }

  dialog.focus()

  scheduleControlsHide()

  emit('show')
}

/* ==========================================
   Close
   ========================================== */

function finishClose() {
  if (!isOpen.value) return

  clearTimeout(closeTimer)
  clearControlsTimer()

  closeTimer = null

  isClosing.value = false

  const dialog = dialogRef.value

  if (dialog?.open) {
    dialog.close()
  }

  isOpen.value = false

  isDragging.value = false
  dragStart = null

  emit('hide')

  nextTick(() => {
    triggerRef.value?.focus?.()
  })
}

function close() {
  if (!isOpen.value || isClosing.value) return

  clearControlsTimer()

  if (prefersReducedMotion()) {
    finishClose()
    return
  }

  isClosing.value = true

  closeTimer = setTimeout(
    finishClose,
    CLOSE_DURATION
  )
}

/* ==========================================
   Escape and Backdrop
   ========================================== */

function handleCancel(event) {
  // Preserve the exit animation.
  event.preventDefault()
  close()
}

function handleLightboxKeydown(event) {
  if (event.key === 'Escape') {
    event.preventDefault()
    event.stopPropagation()
    close()
    return
  }

  const actions = {
    '+': zoomIn,
    '=': zoomIn,
    '-': zoomOut,
    '0': resetZoom,
  }

  if (actions[event.key]) {
    event.preventDefault()
    actions[event.key]()
    revealControls()
  }
}

function handleStageClick(event) {
  if (
    event.target === dialogRef.value ||
    event.target.classList?.contains(
      'mizu-image-lightbox__stage'
    )
  ) {
    close()
  }
}

/* ==========================================
   Zoom
   ========================================== */

const zoomLabel = computed(() =>
  `${Math.round(zoom.value * 100)}%`
)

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
  zoom.value = Math.min(
    MAX_ZOOM,
    Math.max(MIN_ZOOM, value)
  )

  if (zoom.value === 1) {
    offset.value = { x: 0, y: 0 }
  }
}

function zoomIn() {
  setZoom(zoom.value + ZOOM_STEP)
  revealControls()
}

function zoomOut() {
  setZoom(zoom.value - ZOOM_STEP)
  revealControls()
}

function resetZoom() {
  zoom.value = 1
  offset.value = { x: 0, y: 0 }
}

function toggleZoom() {
  zoom.value > 1
    ? resetZoom()
    : setZoom(2)

  revealControls()
}

/* ==========================================
   Pan
   ========================================== */

function handlePointerDown(event) {
  if (
    zoom.value <= 1 ||
    event.button !== 0
  ) {
    return
  }

  isDragging.value = true

  dragStart = {
    x: event.clientX - offset.value.x,
    y: event.clientY - offset.value.y,
  }

  event.currentTarget.setPointerCapture(
    event.pointerId
  )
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

/* ==========================================
   Cleanup
   ========================================== */

onBeforeUnmount(() => {
  clearTimeout(closeTimer)
  clearControlsTimer()

  if (dialogRef.value?.open) {
    dialogRef.value.close()
    emit('hide')
  }
})

defineExpose({
  open,
  close,
})
</script>

<template>
  <figure
    :class="classes"
    :style="rootStyle"
  >
    <!-- ======================================
         Image Frame
         ====================================== -->

    <component
      :is="canPreview ? 'button' : 'div'"
      :ref="(element) => { triggerRef = element }"
      :type="canPreview ? 'button' : undefined"
      class="mizu-image__frame"
      :aria-label="
        canPreview
          ? `View larger: ${alt || caption || 'image'}`
          : undefined
      "
      @click="canPreview && open()"
    >
      <!-- Loading -->
      <span
        v-if="status === 'loading'"
        class="mizu-image__shimmer"
        aria-hidden="true"
      />

      <!-- Error -->
      <span
        v-if="status === 'error'"
        class="mizu-image__fallback"
        role="img"
        :aria-label="alt || 'Image unavailable'"
      >
        <Icon name="image" />
        <span>
          {{ alt || 'Image unavailable' }}
        </span>
      </span>

      <!-- Image -->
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

      <!-- Expand Indicator -->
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
          <path
            d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"
          />
        </svg>
      </span>

      <!-- Overlay Caption -->
      <span
        v-if="variant === 'overlay' && caption"
        class="mizu-image__overlay-caption"
      >
        {{ caption }}
      </span>
    </component>

    <!-- Standard Caption -->
    <figcaption
      v-if="caption && variant !== 'overlay'"
      class="mizu-image__caption"
    >
      {{ caption }}
    </figcaption>

    <!-- ======================================
         Lightbox
         ====================================== -->

    <Teleport to="body">
      <dialog
        v-if="isOpen"
        ref="dialogRef"
        class="mizu-image-lightbox"
        :class="{
          'mizu-image-lightbox--closing': isClosing,
        }"
        tabindex="-1"
        :aria-label="alt || caption || 'Image preview'"
        @cancel="handleCancel"
        @click="handleStageClick"
        @keydown="handleLightboxKeydown"
        @pointermove.passive="revealControls"
      >
        <!-- Image Stage -->
        <div class="mizu-image-lightbox__stage">
          <img
            class="mizu-image-lightbox__img"
            :class="{
              'mizu-image-lightbox__img--dragging':
                isDragging,
            }"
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

        <!-- ==================================
             Floating Glass Controls
             ================================== -->

        <div
          class="mizu-image-lightbox__controls"
          :class="{
            'mizu-image-lightbox__controls--visible':
              controlsVisible,
          }"
          @pointerenter="keepControlsVisible"
          @pointerleave="handleControlsLeave"
          @focusin="keepControlsVisible"
          @focusout="handleControlsFocusOut"
        >
          <!-- Optional Caption -->
          <p
            v-if="showCaption && caption"
            class="mizu-image-lightbox__caption mizu-glass"
          >
            {{ caption }}
          </p>

          <!-- Full Toolbar -->
          <div
            v-if="showToolbar"
            class="mizu-image-lightbox__toolbar mizu-glass"
            role="toolbar"
            aria-label="Image controls"
          >
            <!-- Zoom Out -->
            <button
              type="button"
              class="mizu-image-lightbox__tool"
              aria-label="Zoom out"
              :disabled="zoom <= MIN_ZOOM"
              @click="zoomOut"
            >
              <svg viewBox="0 0 24 24" fill="none"
                stroke="currentColor" stroke-width="2"
                stroke-linecap="round" aria-hidden="true">
                <circle cx="11" cy="11" r="7" />
                <path d="M21 21l-4.3-4.3M8 11h6" />
              </svg>
            </button>

            <!-- Zoom Level -->
            <span
              class="mizu-image-lightbox__zoom"
              aria-live="polite"
            >
              {{ zoomLabel }}
            </span>

            <!-- Zoom In -->
            <button
              type="button"
              class="mizu-image-lightbox__tool"
              aria-label="Zoom in"
              :disabled="zoom >= MAX_ZOOM"
              @click="zoomIn"
            >
              <svg viewBox="0 0 24 24" fill="none"
                stroke="currentColor" stroke-width="2"
                stroke-linecap="round" aria-hidden="true">
                <circle cx="11" cy="11" r="7" />
                <path d="M21 21l-4.3-4.3M8 11h6M11 8v6" />
              </svg>
            </button>

            <!-- Reset -->
            <button
              type="button"
              class="mizu-image-lightbox__tool"
              aria-label="Reset zoom"
              :disabled="zoom === 1"
              @click="resetZoom"
            >
              <svg viewBox="0 0 24 24" fill="none"
                stroke="currentColor" stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round" aria-hidden="true">
                <path d="M3 12a9 9 0 1 0 3-6.7L3 8" />
                <path d="M3 3v5h5" />
              </svg>
            </button>

            <span
              class="mizu-image-lightbox__divider"
              aria-hidden="true"
            />

            <!-- Original -->
            <a
              class="mizu-image-lightbox__tool"
              :href="fullSrc"
              target="_blank"
              rel="noopener"
              aria-label="Open original in a new tab"
            >
              <svg viewBox="0 0 24 24" fill="none"
                stroke="currentColor" stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round" aria-hidden="true">
                <path
                  d="M14 3h7v7M21 3l-9 9M19 14v5a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h5"
                />
              </svg>
            </a>

            <!-- Close -->
            <button
              type="button"
              class="mizu-image-lightbox__tool"
              aria-label="Close preview"
              @click="close"
            >
              <Icon name="times" />
            </button>
          </div>

          <!-- Minimal Close Button -->
          <button
            v-else
            type="button"
            class="mizu-image-lightbox__minimal-close mizu-glass"
            aria-label="Close preview"
            @click="close"
          >
            <Icon name="times" />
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

/* ==========================================
   Glass Frame
   ========================================== */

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

.mizu-image:not(.mizu-image--fixed-ratio)
.mizu-image__img {
  height: auto;
}

.mizu-image--loaded .mizu-image__img {
  opacity: 1;
  transform: none;
}

.mizu-image--plain {
  border-radius: 0.875rem;
}

/* ==========================================
   Hover
   ========================================== */

.mizu-image--previewable:hover {
  transform: translateY(-2px);
}

.mizu-image--previewable:hover
.mizu-image__img {
  transform: scale(1.03);
}

/* ==========================================
   Loading
   ========================================== */

.mizu-image__shimmer {
  position: absolute;
  inset: 0;

  background:
    linear-gradient(
      105deg,
      transparent 30%,
      color-mix(in srgb, var(--mizu-white) 35%, transparent) 50%,
      transparent 70%
    ),
    var(--mizu-glass-bg);

  background-size: 250% 100%;

  animation:
    mizu-image-shimmer
    1.4s ease-in-out infinite;
}

@keyframes mizu-image-shimmer {
  from {
    background-position: 150% 0;
  }

  to {
    background-position: -50% 0;
  }
}

/* ==========================================
   Error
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

  background: var(--mizu-glass-bg);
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

  background: color-mix(in srgb, var(--mizu-white) 55%, transparent);
  color: var(--mizu-text);

  -webkit-backdrop-filter:
    blur(12px) saturate(160%);

  backdrop-filter:
    blur(12px) saturate(160%);

  box-shadow:
    inset 0 1px 0 color-mix(in srgb, var(--mizu-white) 80%, transparent),
    0 4px 12px color-mix(in srgb, var(--mizu-ink) 18%, transparent);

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

.mizu-image--previewable:hover
.mizu-image__badge,
.mizu-image__frame:focus-visible
.mizu-image__badge {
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

  background: color-mix(in srgb, var(--mizu-white) 55%, transparent);
  color: var(--mizu-text);

  -webkit-backdrop-filter:
    blur(16px) saturate(170%);

  backdrop-filter:
    blur(16px) saturate(170%);

  font-size: 0.85rem;
  font-weight: 500;
  text-align: left;
}

@media (prefers-color-scheme: dark) {
  .mizu-image__badge,
  .mizu-image__overlay-caption {
    background: color-mix(in srgb, var(--mizu-scrim) 55%, transparent);
    color: var(--mizu-text);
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

  animation:
    mizu-image-enter
    280ms
    cubic-bezier(0.2, 0.9, 0.3, 1)
    backwards;
}

.mizu-image-lightbox:focus {
  outline: none;
}

/* ==========================================
   Frosted Backdrop
   ========================================== */

.mizu-image-lightbox::backdrop {
  background: color-mix(in srgb, var(--mizu-scrim) 40%, transparent);

  -webkit-backdrop-filter:
    blur(24px) saturate(140%);

  backdrop-filter:
    blur(24px) saturate(140%);

  animation:
    mizu-image-fade
    280ms ease-out backwards;
}

@media (prefers-color-scheme: dark) {
  .mizu-image-lightbox::backdrop {
    background: color-mix(in srgb, var(--mizu-backdrop) 60%, transparent);
  }
}

.mizu-image-lightbox--closing[open] {
  pointer-events: none;

  animation:
    mizu-image-exit
    200ms ease-in forwards;
}

.mizu-image-lightbox--closing[open]::backdrop {
  animation:
    mizu-image-fade-out
    200ms ease-in forwards;
}

/* ==========================================
   Image Stage
   ========================================== */

.mizu-image-lightbox__stage {
  flex: 1;
  min-height: 0;

  display: flex;
  align-items: center;
  justify-content: center;

  width: 100%;
  padding: 2rem;
}

.mizu-image-lightbox__img {
  max-width: 100%;
  max-height: 100%;

  border-radius: 1rem;

  box-shadow:
    0 30px 80px color-mix(in srgb, var(--mizu-ink) 35%, transparent),
    0 8px 24px color-mix(in srgb, var(--mizu-ink) 20%, transparent);

  user-select: none;
  touch-action: none;

  transition:
    transform 0.25s
    cubic-bezier(0.2, 0.9, 0.3, 1);
}

.mizu-image-lightbox__img--dragging {
  transition: none;
}

/* ==========================================
   Floating Controls
   ========================================== */

.mizu-image-lightbox__controls {
  position: absolute;
  left: 50%;
  bottom: max(1.5rem, env(safe-area-inset-bottom));

  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.75rem;

  max-width: calc(100vw - 2rem);

  opacity: 0;

  transform:
    translateX(-50%)
    translateY(12px);

  pointer-events: none;

  transition:
    opacity 0.3s ease,
    transform 0.3s
    cubic-bezier(0.2, 0.9, 0.3, 1);
}

.mizu-image-lightbox__controls--visible {
  opacity: 1;

  transform:
    translateX(-50%)
    translateY(0);

  pointer-events: auto;
}

/* ==========================================
   Floating Caption
   ========================================== */

.mizu-image-lightbox__caption {
  max-width: min(40rem, calc(100vw - 2rem));

  margin: 0;
  padding: 0.5rem 1rem;

  border-radius: 9999px;

  font-size: 0.875rem;
  line-height: 1.5;
  text-align: center;
}

/* ==========================================
   Glass Toolbar
   ========================================== */

.mizu-image-lightbox__toolbar {
  display: flex;
  align-items: center;
  gap: 0.25rem;

  max-width: 100%;

  padding: 0.35rem;

  border-radius: 9999px;
}

.mizu-image-lightbox__tool {
  display: flex;
  align-items: center;
  justify-content: center;

  flex-shrink: 0;

  width: 2.25rem;
  height: 2.25rem;
  padding: 0;

  border: 0;
  border-radius: 50%;

  background: transparent;
  color: var(--mizu-text);

  cursor: pointer;

  transition:
    background 0.2s ease;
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

.mizu-image-lightbox__tool:focus-visible,
.mizu-image-lightbox__minimal-close:focus-visible {
  outline: 2px solid var(--mizu-focus);
  outline-offset: 2px;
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
   Minimal Close
   ========================================== */

.mizu-image-lightbox__minimal-close {
  display: flex;
  align-items: center;
  justify-content: center;

  width: 2.75rem;
  height: 2.75rem;

  border-radius: 50%;

  color: var(--mizu-text);

  cursor: pointer;
}

/* ==========================================
   Animation
   ========================================== */

@keyframes mizu-image-enter {
  from {
    opacity: 0;
    transform: scale(0.96);
  }

  to {
    opacity: 1;
    transform: none;
  }
}

@keyframes mizu-image-exit {
  from {
    opacity: 1;
    transform: none;
  }

  to {
    opacity: 0;
    transform: scale(0.97);
  }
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
  .mizu-image-lightbox__controls,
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
  .mizu-image--previewable:hover
  .mizu-image__img {
    transform: none;
  }
}
</style>