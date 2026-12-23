<script setup>
import {
  computed,
  onMounted,
  onBeforeUnmount,
  ref,
  watch,
} from 'vue'

import Image from '../Image/Image.vue'
import Icon from '../Icon/Icon.vue'

/* ==========================================
   MizuUI - ImageCarousel
   ========================================== */

const props = defineProps({
  images: {
    type: Array,
    default: () => [],
  },

  visible: {
    type: Number,
    default: 1,
    validator: (value) =>
      Number.isInteger(value) &&
      value >= 1 &&
      value <= 6,
  },

  variant: {
    type: String,
    default: 'glass',
    validator: (value) =>
      ['glass', 'overlay', 'plain'].includes(value),
  },

  ratio: {
    type: String,
    default: '16/9',
  },

  fit: {
    type: String,
    default: 'cover',
    validator: (value) =>
      ['cover', 'contain'].includes(value),
  },

  arrows: {
    type: Boolean,
    default: true,
  },

  indicators: {
    type: Boolean,
    default: true,
  },

  autoplay: {
    type: Boolean,
    default: false,
  },

  interval: {
    type: Number,
    default: 4000,
  },

  loop: {
    type: Boolean,
    default: true,
  },

  pauseOnHover: {
    type: Boolean,
    default: true,
  },

  preview: {
    type: Boolean,
    default: true,
  },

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
  'change',
])

/* ==========================================
   State
   ========================================== */

const currentIndex = ref(0)
const isHovered = ref(false)
const isPreviewOpen = ref(false)
const isVisible = ref(true)
const viewportWidth = ref(1024)

let autoplayTimer = null
let resizeObserver = null
let intersectionObserver = null

const rootRef = ref(null)

/* ==========================================
   Images
   ========================================== */

const items = computed(() =>
  props.images.filter(
    (image) =>
      image &&
      typeof image.src === 'string' &&
      image.src.length > 0
  )
)

const total = computed(() => items.value.length)

/* ==========================================
   Responsive Layout
   ========================================== */

const visibleCount = computed(() => {
  const requested = props.visible

  let responsive = requested

  if (viewportWidth.value < 480) {
    responsive = 1
  } else if (viewportWidth.value < 760) {
    responsive = Math.min(requested, 2)
  }

  return Math.min(
    Math.max(1, responsive),
    Math.max(1, total.value)
  )
})

const maxIndex = computed(() =>
  Math.max(0, total.value - visibleCount.value)
)

const canNavigate = computed(() =>
  total.value > visibleCount.value
)

/* ==========================================
   Visible Images
   ========================================== */

const visibleImages = computed(() => {
  if (!total.value) return []

  const result = []

  for (let i = 0; i < visibleCount.value; i++) {
    const index = props.loop
      ? (currentIndex.value + i) % total.value
      : currentIndex.value + i

    if (index >= total.value) break

    result.push({
      ...items.value[index],
      index,
    })
  }

  return result
})

const carouselStyle = computed(() => ({
  '--mizu-carousel-columns': visibleCount.value,
}))

/* ==========================================
   Navigation
   ========================================== */

const canPrevious = computed(() =>
  canNavigate.value &&
  (props.loop || currentIndex.value > 0)
)

const canNext = computed(() =>
  canNavigate.value &&
  (props.loop || currentIndex.value < maxIndex.value)
)

function goTo(index) {
  if (!canNavigate.value) return

  const limit = props.loop
    ? total.value - 1
    : maxIndex.value

  const nextIndex = props.loop
    ? ((index % total.value) + total.value) % total.value
    : Math.max(0, Math.min(index, limit))

  if (nextIndex === currentIndex.value) return

  currentIndex.value = nextIndex

  emit('change', nextIndex)
}

function next() {
  if (!canNext.value) return

  goTo(currentIndex.value + 1)
  restartAutoplay()
}

function previous() {
  if (!canPrevious.value) return

  goTo(currentIndex.value - 1)
  restartAutoplay()
}

/* ==========================================
   Indicators
   ========================================== */

const indicatorCount = computed(() =>
  props.loop
    ? total.value
    : maxIndex.value + 1
)

/* ==========================================
   Autoplay
   ========================================== */

function stopAutoplay() {
  clearInterval(autoplayTimer)
  autoplayTimer = null
}

function startAutoplay() {
  stopAutoplay()

  if (
    !props.autoplay ||
    !canNavigate.value ||
    isPreviewOpen.value ||
    !isVisible.value ||
    (props.pauseOnHover && isHovered.value)
  ) {
    return
  }

  if (
    window.matchMedia?.(
      '(prefers-reduced-motion: reduce)'
    ).matches
  ) {
    return
  }

  autoplayTimer = setInterval(() => {
    if (!props.loop && currentIndex.value >= maxIndex.value) {
      stopAutoplay()
      return
    }

    goTo(currentIndex.value + 1)
  }, Math.max(1000, props.interval))
}

function restartAutoplay() {
  startAutoplay()
}

function handleMouseEnter() {
  isHovered.value = true

  if (props.pauseOnHover) {
    stopAutoplay()
  }
}

function handleMouseLeave() {
  isHovered.value = false
  startAutoplay()
}

function handlePreviewShow() {
  isPreviewOpen.value = true
  stopAutoplay()
}

function handlePreviewHide() {
  isPreviewOpen.value = false
  startAutoplay()
}

/* ==========================================
   Keyboard
   ========================================== */

function handleKeydown(event) {
  if (event.target.closest('button')) return

  if (event.key === 'ArrowRight') {
    event.preventDefault()
    next()
  }

  if (event.key === 'ArrowLeft') {
    event.preventDefault()
    previous()
  }
}

/* ==========================================
   Watchers
   ========================================== */

watch(
  [
    () => props.autoplay,
    () => props.interval,
    () => props.loop,
    () => props.pauseOnHover,
    visibleCount,
    total,
  ],
  () => {
    const limit = props.loop
      ? Math.max(0, total.value - 1)
      : maxIndex.value

    currentIndex.value = Math.min(
      currentIndex.value,
      limit
    )

    startAutoplay()
  }
)

/* ==========================================
   Lifecycle
   ========================================== */

onMounted(() => {
  if (rootRef.value) {
    resizeObserver = new ResizeObserver((entries) => {
      viewportWidth.value = entries[0].contentRect.width
    })

    resizeObserver.observe(rootRef.value)

    intersectionObserver = new IntersectionObserver(
      ([entry]) => {
        isVisible.value = entry.isIntersecting

        if (isVisible.value) {
          startAutoplay()
        } else {
          stopAutoplay()
        }
      },
      { threshold: 0.1 }
    )

    intersectionObserver.observe(rootRef.value)
  }

  startAutoplay()
})

onBeforeUnmount(() => {
  stopAutoplay()
  resizeObserver?.disconnect()
  intersectionObserver?.disconnect()
})

defineExpose({
  next,
  previous,
  goTo,
})
</script>

<template>
  <section
    ref="rootRef"
    class="mizu-carousel"
    :style="carouselStyle"
    aria-roledescription="carousel"
    aria-label="Image carousel"
    tabindex="0"
    @mouseenter="handleMouseEnter"
    @mouseleave="handleMouseLeave"
    @focusin="stopAutoplay"
    @focusout="startAutoplay"
    @keydown="handleKeydown"
  >
    <!-- ======================================
         Empty State
         ====================================== -->

    <div
      v-if="!total"
      class="mizu-carousel__empty mizu-glass"
    >
      No images available
    </div>

    <template v-else>
      <!-- ====================================
           Images
           ==================================== -->

      <div class="mizu-carousel__viewport">
        <Transition
            name="mizu-carousel-fade"
            mode="out-in"
            >
            <div
                :key="`${currentIndex}-${visibleCount}`"
                class="mizu-carousel__track"
            >
                <div
                v-for="image in visibleImages"
                :key="image.index"
                class="mizu-carousel__item"
                >
                <Image
                    :src="image.src"
                    :preview-src="image.previewSrc || ''"
                    :alt="image.alt || ''"
                    :caption="image.caption || ''"
                    :variant="variant"
                    :ratio="ratio"
                    :fit="fit"
                    :preview="preview"
                    :show-caption="showCaption"
                    :show-toolbar="showToolbar"
                    width="100%"
                    @show="handlePreviewShow"
                    @hide="handlePreviewHide"
                />
                </div>
            </div>
        </Transition>

        <!-- ==================================
             Navigation Arrows
             ================================== -->

        <template v-if="arrows && canNavigate">
          <button
            type="button"
            class="mizu-carousel__arrow mizu-carousel__arrow--previous mizu-glass"
            aria-label="Previous image"
            :disabled="!canPrevious"
            @click="previous"
          >
            <Icon name="chevron-left" />
          </button>

          <button
            type="button"
            class="mizu-carousel__arrow mizu-carousel__arrow--next mizu-glass"
            aria-label="Next image"
            :disabled="!canNext"
            @click="next"
          >
            <Icon name="chevron-right" />
          </button>
        </template>
      </div>

      <!-- ====================================
           Indicators
           ==================================== -->

      <div
        v-if="indicators && canNavigate"
        class="mizu-carousel__indicators"
        aria-label="Carousel navigation"
      >
        <button
          v-for="index in indicatorCount"
          :key="index"
          type="button"
          class="mizu-carousel__indicator"
          :class="{
            'mizu-carousel__indicator--active':
              currentIndex === index - 1,
          }"
          :aria-label="`Go to image ${index}`"
          :aria-current="
            currentIndex === index - 1
              ? 'true'
              : undefined
          "
          @click="goTo(index - 1)"
        />
      </div>
    </template>
  </section>
</template>

<style scoped>
/* ==========================================
   MizuUI - ImageCarousel
   ========================================== */

.mizu-carousel {
  position: relative;

  display: flex;
  flex-direction: column;
  gap: 1rem;

  width: 100%;
  min-width: 0;

  color: var(--mizu-text);
  font-family: var(--mizu-font-family);
}

/* ==========================================
   Viewport
   ========================================== */

.mizu-carousel__viewport {
  position: relative;

  width: 100%;
  min-width: 0;
}

/* ==========================================
   Track

   The entire visible group transitions
   together, preserving grid sizing.
   ========================================== */

.mizu-carousel__track {
  position: relative;

  display: grid;
  grid-template-columns:
    repeat(
      var(--mizu-carousel-columns),
      minmax(0, 1fr)
    );

  gap: 1rem;

  width: 100%;
  min-width: 0;
}

/* ==========================================
   Items
   ========================================== */

.mizu-carousel__item {
  min-width: 0;
  width: 100%;
}

/* ==========================================
   Navigation Arrows
   ========================================== */

.mizu-carousel__arrow {
  position: absolute;
  top: 50%;
  z-index: 2;

  display: flex;
  align-items: center;
  justify-content: center;

  width: 2.75rem;
  height: 2.75rem;
  padding: 0;

  border-radius: 50%;

  color: var(--mizu-text);
  font-size: 1.5rem;

  cursor: pointer;

  transform: translateY(-50%);

  transition:
    opacity 0.2s ease,
    background 0.2s ease,
    box-shadow 0.2s ease;
}

.mizu-carousel__arrow--previous {
  left: 0.75rem;
}

.mizu-carousel__arrow--next {
  right: 0.75rem;
}

/* Supports SVG-based icons */
.mizu-carousel__arrow :deep(svg) {
  width: 1.5rem;
  height: 1.5rem;
}

/* Supports icon-font implementations */
.mizu-carousel__arrow :deep(i),
.mizu-carousel__arrow :deep(span) {
  font-size: 1.5rem;
}

.mizu-carousel__arrow:hover:not(:disabled) {
  background: var(--mizu-glass-bg-hover);
}

.mizu-carousel__arrow:disabled {
  opacity: 0.3;
  cursor: not-allowed;
}

.mizu-carousel__arrow:focus-visible {
  outline: 2px solid var(--mizu-focus);
  outline-offset: 3px;
}

/* ==========================================
   Indicators
   ========================================== */

.mizu-carousel__indicators {
  display: flex;
  align-items: center;
  justify-content: center;
  flex-wrap: wrap;

  gap: 0.5rem;
}

.mizu-carousel__indicator {
  width: 0.5rem;
  height: 0.5rem;
  padding: 0;

  border: none;
  border-radius: 9999px;

  background: var(--mizu-text-muted);
  opacity: 0.35;

  cursor: pointer;

  transition:
    width 0.25s ease,
    opacity 0.25s ease,
    background 0.25s ease;
}

.mizu-carousel__indicator--active {
  width: 1.5rem;

  background: var(--mizu-mizu);
  opacity: 1;
}

.mizu-carousel__indicator:hover {
  opacity: 0.8;
}

.mizu-carousel__indicator:focus-visible {
  outline: 2px solid var(--mizu-focus);
  outline-offset: 3px;
}

/* ==========================================
   Empty State
   ========================================== */

.mizu-carousel__empty {
  display: flex;
  align-items: center;
  justify-content: center;

  min-height: 12rem;

  padding: 2rem;

  border-radius: 1.25rem;

  color: var(--mizu-text-muted);
  font-size: 0.875rem;
}

/* ==========================================
   Whole-Group Crossfade

   Fade the complete image group rather
   than individual grid items.

   No absolute positioning is used.
   ========================================== */

.mizu-carousel-fade-enter-active,
.mizu-carousel-fade-leave-active {
  transition:
    opacity 300ms ease,
    filter 300ms ease,
    transform 300ms cubic-bezier(0.2, 0.9, 0.3, 1);
}

/* Starting and ending appearance */
.mizu-carousel-fade-enter-from,
.mizu-carousel-fade-leave-to {
  opacity: 0;

  filter:
    blur(6px)
    saturate(130%);

  transform: scale(0.99);
}

/* Fully visible */
.mizu-carousel-fade-enter-to,
.mizu-carousel-fade-leave-from {
  opacity: 1;
  filter: none;
  transform: none;
}

/* ==========================================
   Responsive
   ========================================== */

@media (max-width: 480px) {
  .mizu-carousel__track {
    gap: 0.5rem;
  }

  .mizu-carousel__arrow {
    width: 2.25rem;
    height: 2.25rem;
  }

  .mizu-carousel__arrow--previous {
    left: 0.5rem;
  }

  .mizu-carousel__arrow--next {
    right: 0.5rem;
  }
}

/* ==========================================
   Reduced Motion
   ========================================== */

@media (prefers-reduced-motion: reduce) {
  .mizu-carousel-fade-enter-active,
  .mizu-carousel-fade-leave-active {
    transition: none;
  }

  .mizu-carousel-fade-enter-from,
  .mizu-carousel-fade-leave-to {
    opacity: 1;
    filter: none;
    transform: none;
  }

  .mizu-carousel__arrow,
  .mizu-carousel__indicator {
    transition: none;
  }
}
</style>