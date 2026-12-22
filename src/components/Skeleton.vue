<script setup>
import { computed } from 'vue'

/* ==========================================
   MizuUI - Skeleton

   Glass-aware loading placeholders built on
   the shared MizuUI design tokens.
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

  // Empty uses the variant default
  width: {
    type: String,
    default: '',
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
    'mizu-glass': props.glass,
    'mizu-skeleton--glass': props.glass,
  },
])

/* ==========================================
   Dimensions

   Only set variables that were provided, so
   CSS fallbacks work for each variant.
   ========================================== */

const skeletonStyle = computed(() => {
  const style = {}

  if (props.width) {
    style['--mizu-skeleton-width'] = props.width
  }

  if (props.height) {
    style['--mizu-skeleton-height'] = props.height
  }

  return style
})

const skeletonCount = computed(() =>
  Number.isInteger(props.count)
    ? Math.min(20, Math.max(1, props.count))
    : 1
)

// Staggered shimmer for multi-line placeholders
function itemStyle(index) {
  return [
    skeletonStyle.value,
    { '--mizu-skeleton-delay': `${(index - 1) * 90}ms` },
  ]
}
</script>

<template>
  <div
    class="mizu-skeleton-group"
    :class="[
      `mizu-skeleton-group--${size}`,
      { 'mizu-skeleton-group--multiple': skeletonCount > 1 },
    ]"
    aria-hidden="true"
  >
    <span
      v-for="index in skeletonCount"
      :key="index"
      :class="classes"
      :style="itemStyle(index)"
    >
      <!-- Colour tint layer -->
      <span class="mizu-skeleton__tint" />

      <!-- Glass light sweep -->
      <span
        v-if="animation === 'shimmer'"
        class="mizu-skeleton__shine"
      />
    </span>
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

.mizu-skeleton-group--sm {
  gap: 0.45rem;
}

.mizu-skeleton-group--lg {
  gap: 0.75rem;
}

/* ==========================================
   Base
   ========================================== */

.mizu-skeleton {
  --mizu-skeleton-color: var(--mizu-mizu);

  --mizu-skeleton-shine:
    color-mix(in srgb, var(--mizu-white) 60%, transparent);

  position: relative;

  display: block;
  flex-shrink: 0;

  width: var(--mizu-skeleton-width, 100%);
  max-width: 100%;

  overflow: hidden;
  isolation: isolate;
}

/* Solid surface when glass is not used */
.mizu-skeleton:not(.mizu-skeleton--glass) {
  background:
    color-mix(in srgb, var(--mizu-border) 75%, transparent);
}

@media (prefers-color-scheme: dark) {
  .mizu-skeleton {
    --mizu-skeleton-shine:
      color-mix(in srgb, var(--mizu-white) 14%, transparent);
  }
}

/* ==========================================
   Colours

   Shared MizuUI tokens only.
   ========================================== */

.mizu-skeleton--mizu   { --mizu-skeleton-color: var(--mizu-mizu); }
.mizu-skeleton--blue   { --mizu-skeleton-color: var(--mizu-blue); }
.mizu-skeleton--green  { --mizu-skeleton-color: var(--mizu-green); }
.mizu-skeleton--red    { --mizu-skeleton-color: var(--mizu-red); }
.mizu-skeleton--amber  { --mizu-skeleton-color: var(--mizu-amber); }
.mizu-skeleton--cyan   { --mizu-skeleton-color: var(--mizu-cyan); }
.mizu-skeleton--purple { --mizu-skeleton-color: var(--mizu-purple); }
.mizu-skeleton--gray   { --mizu-skeleton-color: var(--mizu-gray); }
.mizu-skeleton--black  { --mizu-skeleton-color: var(--mizu-black); }
.mizu-skeleton--white  { --mizu-skeleton-color: var(--mizu-white); }
.mizu-skeleton--pink   { --mizu-skeleton-color: var(--mizu-pink); }

/* ==========================================
   Sizes (text height)
   ========================================== */

.mizu-skeleton--sm { --mizu-skeleton-text-height: 0.75rem; }
.mizu-skeleton--md { --mizu-skeleton-text-height: 1rem; }
.mizu-skeleton--lg { --mizu-skeleton-text-height: 1.25rem; }

/* ==========================================
   Shapes
   ========================================== */

.mizu-skeleton--text {
  height: var(
    --mizu-skeleton-height,
    var(--mizu-skeleton-text-height)
  );

  border-radius: var(--mizu-radius);
}

/* Last line of a paragraph is shorter */
.mizu-skeleton-group--multiple
> .mizu-skeleton--text:last-child {
  width: calc(var(--mizu-skeleton-width, 100%) * 0.7);
}

.mizu-skeleton--rectangle {
  height: var(--mizu-skeleton-height, 6rem);
  border-radius: 0;
}

.mizu-skeleton--rounded {
  height: var(--mizu-skeleton-height, 6rem);
  border-radius: 1rem;
}

.mizu-skeleton--circle {
  width: var(--mizu-skeleton-width, 3rem);
  height: var(
    --mizu-skeleton-height,
    var(--mizu-skeleton-width, 3rem)
  );

  aspect-ratio: 1;
  border-radius: 50%;
}

/* ==========================================
   Layers

   Sit above the shared glass material, so
   .mizu-glass is never overridden.
   ========================================== */

.mizu-skeleton__tint,
.mizu-skeleton__shine {
  position: absolute;
  inset: 0;
  z-index: 1;

  border-radius: inherit;
  pointer-events: none;
}

/* ==========================================
   Tint
   ========================================== */

.mizu-skeleton__tint {
  background:
    color-mix(
      in srgb,
      var(--mizu-skeleton-color) 14%,
      transparent
    );
}

/* Mizu uses the real brand gradient */
.mizu-skeleton--mizu .mizu-skeleton__tint {
  background: var(--mizu-gradient);
  opacity: 0.16;
}

/* Lighter tint on glass so the frosting shows */
.mizu-skeleton--glass .mizu-skeleton__tint {
  background:
    color-mix(
      in srgb,
      var(--mizu-skeleton-color) 10%,
      transparent
    );
}

.mizu-skeleton--glass.mizu-skeleton--mizu
.mizu-skeleton__tint {
  background: var(--mizu-gradient);
  opacity: 0.2;
}

/* ==========================================
   Shine

   A frosted light sweep. Mizu adds a soft
   iridescent glow at the edges.
   ========================================== */

.mizu-skeleton__shine {
  background:
    linear-gradient(
      100deg,
      transparent 20%,
      var(--mizu-skeleton-shine) 50%,
      transparent 80%
    );

  transform: translateX(-100%);

  animation:
    mizu-skeleton-shine
    1.8s
    cubic-bezier(0.4, 0, 0.2, 1)
    infinite;

  animation-delay: var(--mizu-skeleton-delay, 0ms);
}

.mizu-skeleton--mizu .mizu-skeleton__shine {
  background:
    linear-gradient(
      100deg,
      transparent 22%,
      color-mix(in srgb, var(--mizu-glow) 35%, transparent) 40%,
      var(--mizu-skeleton-shine) 50%,
      color-mix(in srgb, var(--mizu-glow) 35%, transparent) 60%,
      transparent 78%
    );
}

@keyframes mizu-skeleton-shine {
  to {
    transform: translateX(100%);
  }
}

/* ==========================================
   Pulse
   ========================================== */

.mizu-skeleton--pulse {
  animation:
    mizu-skeleton-pulse
    1.8s ease-in-out infinite;

  animation-delay: var(--mizu-skeleton-delay, 0ms);
}

@keyframes mizu-skeleton-pulse {
  0%,
  100% {
    opacity: 0.6;
  }

  50% {
    opacity: 1;
  }
}

/* ==========================================
   Reduced Motion
   ========================================== */

@media (prefers-reduced-motion: reduce) {
  .mizu-skeleton--pulse {
    animation: none;
    opacity: 1;
  }

  .mizu-skeleton__shine {
    display: none;
  }
}
</style>