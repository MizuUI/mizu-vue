<script setup>
import { computed } from 'vue'

/* ==========================================
   MizuUI - Skeleton

   Lightweight loading placeholders using
   the shared MizuUI design system.
   ========================================== */

const props = defineProps({
  variant: {
    type: String,
    default: 'text',
    validator: (value) =>
      ['text', 'rectangle', 'rounded', 'circle'].includes(value),
  },

  size: {
    type: String,
    default: 'md',
    validator: (value) =>
      ['sm', 'md', 'lg'].includes(value),
  },

  width: {
    type: String,
    default: '100%',
  },

  height: {
    type: String,
    default: '',
  },

  color: {
    type: String,
    default: 'mizu',
    validator: (value) =>
      [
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
      ].includes(value),
  },

  glass: {
    type: Boolean,
    default: false,
  },

  animation: {
    type: String,
    default: 'shimmer',
    validator: (value) =>
      ['shimmer', 'pulse', 'none'].includes(value),
  },

  count: {
    type: Number,
    default: 1,
    validator: (value) =>
      Number.isInteger(value) &&
      value >= 1 &&
      value <= 20,
  },
})

/* ==========================================
   Appearance
   ========================================== */

const classes = computed(() => [
  'mizu-skeleton',
  `mizu-skeleton--${props.variant}`,
  `mizu-skeleton--${props.size}`,
  `mizu-skeleton--${props.color}`,
  `mizu-skeleton--${props.animation}`,
  {
    'mizu-skeleton--glass': props.glass,
    'mizu-glass': props.glass,
  },
])

/* ==========================================
   Dimensions
   ========================================== */

const skeletonStyle = computed(() => ({
  '--mizu-skeleton-width': props.width,
  '--mizu-skeleton-height':
    props.height || undefined,
}))

const skeletonCount = computed(() =>
  Number.isInteger(props.count)
    ? Math.min(20, Math.max(1, props.count))
    : 1
)
</script>

<template>
  <div
    class="mizu-skeleton-group"
    :class="{
      'mizu-skeleton-group--multiple':
        skeletonCount > 1,
    }"
    aria-hidden="true"
  >
    <span
      v-for="index in skeletonCount"
      :key="index"
      :class="classes"
      :style="skeletonStyle"
    />
  </div>
</template>

<style scoped>
/* ==========================================
   MizuUI - Skeleton
   ========================================== */

.mizu-skeleton-group {
  display: flex;
  flex-direction: column;
  gap: 0.6rem;

  width: 100%;
  min-width: 0;
}

.mizu-skeleton {
  --mizu-skeleton-color: var(--mizu-mizu);

  --mizu-skeleton-width: 100%;
  --mizu-skeleton-height: auto;

  --mizu-skeleton-base:
    color-mix(
      in srgb,
      var(--mizu-skeleton-color) 12%,
      var(--mizu-glass-bg)
    );

  --mizu-skeleton-highlight:
    color-mix(
      in srgb,
      var(--mizu-skeleton-color) 18%,
      var(--mizu-glass-bg-hover)
    );

  position: relative;

  display: block;

  width: var(--mizu-skeleton-width);
  max-width: 100%;

  flex-shrink: 0;

  overflow: hidden;

  background: var(--mizu-skeleton-base);

  isolation: isolate;
}

/* ==========================================
   Colours

   All colours use shared MizuUI tokens.
   ========================================== */

.mizu-skeleton--mizu {
  --mizu-skeleton-color: var(--mizu-mizu);
}

.mizu-skeleton--blue {
  --mizu-skeleton-color: var(--mizu-blue);
}

.mizu-skeleton--green {
  --mizu-skeleton-color: var(--mizu-green);
}

.mizu-skeleton--red {
  --mizu-skeleton-color: var(--mizu-red);
}

.mizu-skeleton--amber {
  --mizu-skeleton-color: var(--mizu-amber);
}

.mizu-skeleton--cyan {
  --mizu-skeleton-color: var(--mizu-cyan);
}

.mizu-skeleton--purple {
  --mizu-skeleton-color: var(--mizu-purple);
}

.mizu-skeleton--gray {
  --mizu-skeleton-color: var(--mizu-gray);
}

.mizu-skeleton--black {
  --mizu-skeleton-color: var(--mizu-black);
}

.mizu-skeleton--white {
  --mizu-skeleton-color: var(--mizu-white);
}

.mizu-skeleton--pink {
  --mizu-skeleton-color: var(--mizu-pink);
}

/* ==========================================
   Sizes

   Primarily affects text placeholders.
   ========================================== */

.mizu-skeleton--sm {
  --mizu-skeleton-text-height: 0.75rem;
}

.mizu-skeleton--md {
  --mizu-skeleton-text-height: 1rem;
}

.mizu-skeleton--lg {
  --mizu-skeleton-text-height: 1.25rem;
}

/* ==========================================
   Text
   ========================================== */

.mizu-skeleton--text {
  height: var(
    --mizu-skeleton-height,
    var(--mizu-skeleton-text-height)
  );

  border-radius: 0.375rem;
}

/* ==========================================
   Rectangle
   ========================================== */

.mizu-skeleton--rectangle {
  height: var(--mizu-skeleton-height, 6rem);
  border-radius: 0;
}

/* ==========================================
   Rounded
   ========================================== */

.mizu-skeleton--rounded {
  height: var(--mizu-skeleton-height, 6rem);
  border-radius: 1rem;
}

/* ==========================================
   Circle
   ========================================== */

.mizu-skeleton--circle {
  width: var(--mizu-skeleton-width);
  height: var(
    --mizu-skeleton-height,
    var(--mizu-skeleton-width)
  );

  aspect-ratio: 1;

  border-radius: 50%;
}

/* ==========================================
   Glass

   Uses the shared glass material without
   redefining its background or blur.
   ========================================== */

.mizu-skeleton--glass {
  --mizu-skeleton-base:
    color-mix(
      in srgb,
      var(--mizu-skeleton-color) 8%,
      var(--mizu-glass-bg)
    );

  --mizu-skeleton-highlight:
    color-mix(
      in srgb,
      var(--mizu-skeleton-color) 14%,
      var(--mizu-glass-bg-hover)
    );
}

/* ==========================================
   Shimmer Animation
   ========================================== */

.mizu-skeleton--shimmer::after {
  content: '';

  position: absolute;
  inset: 0;

  background:
    linear-gradient(
      105deg,
      transparent 25%,
      var(--mizu-skeleton-highlight) 50%,
      transparent 75%
    );

  background-size: 200% 100%;

  transform: translateX(-100%);

  animation:
    mizu-skeleton-shimmer
    1.8s ease-in-out infinite;

  pointer-events: none;
}

@keyframes mizu-skeleton-shimmer {
  to {
    transform: translateX(100%);
  }
}

/* ==========================================
   Pulse Animation
   ========================================== */

.mizu-skeleton--pulse {
  animation:
    mizu-skeleton-pulse
    1.8s ease-in-out infinite;
}

@keyframes mizu-skeleton-pulse {
  0%,
  100% {
    opacity: 0.55;
  }

  50% {
    opacity: 1;
  }
}

/* ==========================================
   No Animation
   ========================================== */

.mizu-skeleton--none {
  animation: none;
}

/* ==========================================
   Reduced Motion
   ========================================== */

@media (prefers-reduced-motion: reduce) {
  .mizu-skeleton,
  .mizu-skeleton::after {
    animation: none;
  }

  .mizu-skeleton--pulse {
    opacity: 1;
  }

  .mizu-skeleton--shimmer::after {
    display: none;
  }
}
</style>